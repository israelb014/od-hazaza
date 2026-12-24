// Renderer, light, reflections, camera framing and the on-demand frame loop.
import * as THREE from 'three';
import { Baker } from './bake';
import type { Theme } from '../data/themes';
import { surfaceMaterial } from './material';
import { slabGeometry } from './geo';

export type Quality = 'low' | 'mid' | 'high';
export interface Insets { l: number; r: number; t: number; b: number }

const FILL = 0.35;
export class Stage {
  readonly r: THREE.WebGLRenderer;
  readonly scene = new THREE.Scene();
  readonly cam = new THREE.PerspectiveCamera(24, 1, 1, 80);
  readonly baker: Baker;
  readonly key = new THREE.DirectionalLight(0xffffff, 3);
  readonly fill = new THREE.DirectionalLight(0xffffff, FILL);
  private pmrem: THREE.PMREMGenerator;
  private envs = new Map<string, THREE.Texture>();
  private dirty = 3;
  private last = 0;
  private tickers = new Set<(dt: number, now: number) => boolean>();
  quality: Quality = 'high';
  /** No graphics card: everything is drawn by the processor, so the picture is kept small. */
  soft = false; slowGpu = false;
  get tiny() { return this.soft && this.quality === 'low'; }
  reduced = false;
  frames: number[] = [];
  private slow = 0; private autoScale = 1;
  autoQuality = true;
  insets: Insets = { l: 0, r: 0, t: 0, b: 0 };
  private fitW = 5; private fitD = 4; private fitH = 0.4;
  kick = { x: 0, y: 0, z: 0 };
  private dist = 20; private tDist = 20;
  tilt = 0.27;

  constructor(readonly canvas: HTMLCanvasElement) {
    this.r = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', alpha: false });
    this.r.toneMapping = THREE.ACESFilmicToneMapping;
    this.r.toneMappingExposure = 1.0;
    this.r.shadowMap.enabled = true;
    this.r.shadowMap.type = THREE.PCFShadowMap;
    this.r.shadowMap.autoUpdate = false;
    const gl = this.r.getContext(), info = gl.getExtension('WEBGL_debug_renderer_info'); this.soft = /swiftshader|llvmpipe|software|basic render/i.test(String(info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)));
    this.baker = new Baker(this.r);
    this.slowGpu = this.soft || this.baker.probe() > 4;
    this.pmrem = new THREE.PMREMGenerator(this.r);
    this.key.castShadow = true;
    this.key.position.set(-5.2, 11, -5.6);
    this.key.shadow.radius = 5; this.key.shadow.bias = -0.0006; this.key.shadow.normalBias = 0.02;
    const sc = this.key.shadow.camera; sc.left = sc.bottom = -5.2; sc.right = sc.top = 5.2; sc.near = 2; sc.far = 28;
    this.fill.position.set(6, 6, 5);
    this.scene.add(this.key, this.key.target, this.fill);
    window.addEventListener('resize', () => this.resize());
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); });
    canvas.addEventListener('webglcontextrestored', () => location.reload());
    this.setQuality('high');
    requestAnimationFrame(this.loop);
  }
  /** Back to full sharpness, when the player picks a quality by hand. */
  fullScale() { this.slow = 0; this.smooth = 0; if (this.autoScale !== 1) { this.autoScale = 1; this.resize(); } }
  private smooth = 0; private raises = 0;
  setQuality(q: Quality) {
    this.quality = q;
    const s = q === 'high' ? 2048 : this.tiny ? 512 : 1024;
    if (this.key.shadow.mapSize.x !== s) { this.key.shadow.mapSize.set(s, s); this.key.shadow.map?.dispose(); this.key.shadow.map = null; }
    this.resize();
  }
  get texSize() { return this.tiny ? 384 : this.quality === 'low' || (this.slowGpu && this.autoQuality) ? 1024 : 2048; }
  resize() {
    const w = window.innerWidth, h = window.innerHeight;
    const cap = this.tiny ? 0.8 : this.quality === 'low' ? 1.25 : this.quality === 'mid' ? 1.75 : 2.5;
    this.r.setPixelRatio(Math.min(window.devicePixelRatio || 1, cap) * this.autoScale);
    this.r.setSize(w, h, false);
    this.canvas.style.width = '100%'; this.canvas.style.height = '100%';
    this.cam.aspect = w / h;
    this.frame(true);
  }
  /** Fit a tray of this outer size inside the free part of the screen. */
  fit(w: number, d: number, h = 0.42, snap = false) { this.fitW = w; this.fitD = d; this.fitH = h; this.frame(snap); }
  setInsets(i: Insets, snap = false) { this.insets = i; this.frame(snap); }
  private frame(snap = false) {
    const W = window.innerWidth, H = window.innerHeight, i = this.insets;
    const aw = Math.max(60, W - i.l - i.r), ah = Math.max(60, H - i.t - i.b);
    let lo = 4, hi = 70;
    for (let k = 0; k < 22; k++) {
      const m = (lo + hi) / 2, b = this.bounds(m);
      if ((b.x1 - b.x0) * W / 2 <= aw && (b.y1 - b.y0) * H / 2 <= ah) hi = m; else lo = m;
    }
    this.tDist = hi;
    if (snap || this.reduced) this.dist = hi;
    this.place(); this.invalidate();
  }
  private v = new THREE.Vector3();
  private bounds(dist: number) {
    this.cam.clearViewOffset();
    this.cam.position.set(0, Math.cos(this.tilt) * dist, Math.sin(this.tilt) * dist);
    this.cam.lookAt(0, 0, 0); this.cam.updateMatrixWorld(); this.cam.updateProjectionMatrix();
    const o = { x0: 9, x1: -9, y0: 9, y1: -9 };
    for (const x of [-1, 1]) for (const z of [-1, 1]) for (const y of [0, this.fitH]) {
      this.v.set(x * this.fitW / 2, y, z * this.fitD / 2).project(this.cam);
      o.x0 = Math.min(o.x0, this.v.x); o.x1 = Math.max(o.x1, this.v.x); o.y0 = Math.min(o.y0, this.v.y); o.y1 = Math.max(o.y1, this.v.y);
    }
    return o;
  }
  private place() {
    const W = window.innerWidth, H = window.innerHeight, i = this.insets;
    const b = this.bounds(this.dist);
    const cx = ((b.x0 + b.x1) / 2 * 0.5 + 0.5) * W, cy = (0.5 - (b.y0 + b.y1) / 4) * H;
    const tx = i.l + (W - i.l - i.r) / 2, ty = i.t + (H - i.t - i.b) / 2;
    this.cam.setViewOffset(W, H, cx - tx + this.kick.x, cy - ty + this.kick.y, W, H);
    this.cam.updateMatrixWorld();
  }
  private base: Theme | null = null;
  /** `heat` turns the lamp to ember as time runs out, `dark` puts it out. */
  private was: Theme | null = null; private mix = 1; private swapped = false;
  /** True once, right after the material changed: the next tray brings its own cloth. */
  get newCloth() { const s = this.swapped; this.swapped = false; return s; }
  private hd = [0, 0];
  mood(heat = this.hd[0], dark = this.hd[1]) {
    this.hd = [heat, dark];
    const n = this.base; if (!n) return; const o = this.was, k = this.mix; const L = (a: number, b: number) => (o ? a + (b - a) * k : b); const t = { keyPow: L(o?.keyPow ?? 0, n.keyPow), envPow: L(o?.envPow ?? 0, n.envPow) };
    this.fill.color.set(n.sky); this.key.color.set(n.key); if (o && k < 1) { this.fill.color.lerp(new THREE.Color(o.sky), 1 - k); this.key.color.lerp(new THREE.Color(o.key), 1 - k); } this.key.color.lerp(new THREE.Color(0xff5a24), heat * 0.62); this.key.intensity = t.keyPow * (1 - heat * 0.12) * (1 - dark * 0.86); this.fill.intensity = FILL * (1 - dark * 0.9); this.scene.environmentIntensity = t.envPow * (1 - heat * 0.35) * (1 - dark * 0.8); this.invalidate();
  }
  setTheme(t: Theme) {
    let e = this.envs.get(t.id);
    if (!e) { e = this.makeEnv(t); this.envs.set(t.id, e); }
    this.scene.environment = e; this.scene.environmentIntensity = t.envPow;
    this.scene.background = new THREE.Color(t.bg);
    if (this.base && this.base.id !== t.id) { this.swapped = true; if (!this.reduced) { this.was = this.base; this.mix = 0; const stop = this.add((dt) => { this.mix = Math.min(1, this.mix + dt / 0.4); if (this.mix >= 1) { this.was = null; stop(); } this.mood(); return this.mix < 1; }); } }
    this.base = t; this.mood(0, 0);
    this.invalidate(true);
  }
  /** Paints a theme's surfaces ahead of time, one per idle moment, so the board that uses it opens without a hitch. */
  warm(t: Theme) {
    const jobs: (() => void)[] = [() => { if (!this.envs.has(t.id)) this.envs.set(t.id, this.makeEnv(t)); }, ...([[t.table, 7], [t.floor, 4], [t.frame, 5], [t.tile, 5]] as const).map(([k, s]) => () => { this.baker.get(k, s, this.texSize); })];
    const next = () => { jobs.shift()?.(); if (jobs.length) setTimeout(next, 60); }; setTimeout(next, 420); // after the cards have come in
  }
  /** A small photo studio: soft boxes in a dark room, tinted per theme. */
  private makeEnv(t: Theme): THREE.Texture {
    const s = new THREE.Scene();
    const room = new THREE.Mesh(new THREE.SphereGeometry(20, 24, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { a: { value: new THREE.Color(t.sky) }, b: { value: new THREE.Color(t.warm) } },
      vertexShader: 'varying vec3 p; void main(){ p=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: 'varying vec3 p; uniform vec3 a; uniform vec3 b; void main(){ float u=p.y*.5+.5; vec3 c=mix(vec3(.02),mix(b,a,smoothstep(-.6,.6,-p.x*.6-p.z*.6))*.34,smoothstep(.25,1.,u)); gl_FragColor=vec4(c,1.); }' }));
    s.add(room);
    const box = (c: number, pow: number, w: number, h: number, x: number, y: number, z: number) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(pow), side: THREE.DoubleSide }));
      m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m);
    };
    box(0xffffff, 9, 7, 3.2, -7, 11, -8);
    box(t.warm, 5, 2, 9, 11, 7, -2);
    box(t.sky, 4, 9, 1.6, 2, 8, 12);
    box(t.warm, 2.4, 1.2, 7, -12, 5, 5);
    box(0xffffff, 3, 14, .5, 0, 14, 3.4);
    const rt = this.pmrem.fromScene(s, 0.018, 0.1, 60);
    s.traverse((o) => { const m = o as THREE.Mesh; m.geometry?.dispose(); (m.material as THREE.Material)?.dispose?.(); });
    return rt.texture;
  }
  invalidate(shadow = false) { this.dirty = Math.max(this.dirty, 2); if (shadow) this.r.shadowMap.needsUpdate = true; }
  add(t: (dt: number, now: number) => boolean) { this.tickers.add(t); this.invalidate(); return () => this.tickers.delete(t); }
  private loop = () => {
    requestAnimationFrame(this.loop);
    const now = performance.now();
    const raw = Math.max(0, now - this.last); this.last = now;
    const dt = Math.min(raw, 50) / 1000;
    let live = false;
    for (const t of this.tickers) if (t(dt, now)) live = true;
    if (Math.abs(this.tDist - this.dist) > 0.002) { this.dist += (this.tDist - this.dist) * (1 - Math.exp(-dt * 9)); this.place(); live = true; }
    if (this.kick.x || this.kick.y) { this.kick.x *= Math.exp(-dt * 18); this.kick.y *= Math.exp(-dt * 18); if (Math.abs(this.kick.x) + Math.abs(this.kick.y) < 0.05) this.kick.x = this.kick.y = 0; this.place(); live = true; }
    if (live) this.dirty = 2;
    if (this.dirty <= 0) return;
    this.dirty--;
    this.r.render(this.scene, this.cam);
    if (live && raw < 200) {
      this.frames.push(raw); if (this.frames.length > 240) this.frames.shift();
      if (this.autoQuality) {
        this.slow = this.slow * 0.97 + (raw > 21 ? 1 : 0) * 0.03;
        if (this.slow > 0.55 && this.autoScale > 0.55) { this.autoScale *= 0.86; this.slow = 0; this.smooth = 0; this.resize(); }
        // a passing slowdown should not blur the game for good: try one step up after a long smooth stretch, a few times at most
        this.smooth = this.slow < 0.04 ? this.smooth + 1 : 0; if (this.autoScale < 1 && this.smooth > 900 && this.raises < 3) { this.raises++; this.smooth = 0; this.autoScale = Math.min(1, this.autoScale / 0.86); this.resize(); }
      }
    }
  };
  /** A lit close-up of a theme's material, for the collection. */
  swatch(t: Theme): HTMLCanvasElement {
    const S = 420, rt = new THREE.WebGLRenderTarget(S, S, { samples: 4, colorSpace: THREE.SRGBColorSpace }); const sc = new THREE.Scene(); let e = this.envs.get(t.id); if (!e) { e = this.makeEnv(t); this.envs.set(t.id, e); } sc.environment = e; sc.background = new THREE.Color(t.bg);
    const mats = [t.tile, t.frame].map((k, i) => surfaceMaterial({ maps: this.baker.get(k, 5, this.texSize), scale: 5, tint: i ? t.frameTint : t.tileTint, metal: (i ? t.frameMetal : t.metal), rough: i ? 1 : t.tileRough, clearcoat: i ? t.frameCoat : t.coat, bump: t.bump })); const g = slabGeometry(1.5, 1.5, 0.4, 0.2, 0.08), f = slabGeometry(4, 4, 0.2, 0.1, 0.05); const a = new THREE.Mesh(g, mats[0]), b = new THREE.Mesh(f, mats[1]); a.position.y = 0.3; a.rotation.y = 0.35; sc.add(a, b);
    const l = new THREE.DirectionalLight(t.key, t.keyPow); l.position.set(-3, 6, -3); sc.add(l); const cam = new THREE.PerspectiveCamera(26, 1, 0.1, 30); cam.position.set(0, 5.2, 2.2); cam.lookAt(0, 0.1, 0);
    const tm = this.r.toneMapping; this.r.setRenderTarget(rt); this.r.render(sc, cam); const buf = new Uint8Array(S * S * 4); this.r.readRenderTargetPixels(rt, 0, 0, S, S, buf); this.r.setRenderTarget(null); this.r.toneMapping = tm;
    const c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d')!, im = x.createImageData(S, S); for (let y = 0; y < S; y++) for (let i = 0; i < S * 4; i++) im.data[(S - 1 - y) * S * 4 + i] = i % 4 === 3 ? 255 : buf[y * S * 4 + i]; x.putImageData(im, 0, 0); rt.dispose(); g.dispose(); f.dispose(); mats.forEach((m) => m.dispose()); return c;
  }
  private ray = new THREE.Raycaster();
  private plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  /** Screen point → board plane at height y. */
  pick(px: number, py: number, y = 0.3): THREE.Vector3 | null {
    this.ray.setFromCamera(new THREE.Vector2((px / window.innerWidth) * 2 - 1, 1 - (py / window.innerHeight) * 2), this.cam);
    this.plane.constant = -y;
    return this.ray.ray.intersectPlane(this.plane, new THREE.Vector3());
  }
  toScreen(x: number, y: number, z: number): { x: number; y: number } {
    this.v.set(x, y, z).project(this.cam);
    return { x: (this.v.x * 0.5 + 0.5) * window.innerWidth, y: (0.5 - this.v.y * 0.5) * window.innerHeight };
  }
}

/** Where a tray is while it slides in or out: from the side on a tall screen, from top to bottom on a wide one, where the sides hold the clock and the keys. */
export const slideAt = (s: number): [number, number] => (innerWidth / innerHeight >= 1.2 ? [0, -0.75 * s] : [s, 0]);
