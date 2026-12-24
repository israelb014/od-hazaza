// Menus are trays too: big inlaid tiles you press. DOM buttons sit exactly on top of them for focus, remotes and screen readers.
import * as THREE from 'three';
import { Stage, slideAt } from './stage';
import { Theme } from '../data/themes';
import { Atlas, FACE_FONT } from './atlas';
import { surfaceMaterial, SurfMat } from './material';
import { slabGeometry, frameGeometry } from './geo';
import { planar, TH, FRAME, FRAME_H } from './board';
import { iconInner } from '../ui/icons';

export interface TrayItem { x: number; y: number; w: number; h: number; id: string; title: string; sub?: string; icon?: string; num?: string; stars?: number; theme?: Theme; off?: boolean; first?: boolean; aria?: string; badge?: boolean; score?: string; now?: boolean; /** a card: title above, this text in plain type under it */ note?: string }
interface It { dim: number; d: TrayItem; mesh: THREE.Mesh; mat: SurfMat; btn: HTMLButtonElement; y: number; g: number; press: number }

/** Draws one of our 24×24 stroke icons into a canvas. */
export function strokeIcon(g: CanvasRenderingContext2D, name: string, cx: number, cy: number, size: number, lw = 1.9) {
  const wh = /^(\d)x(\d)$/.exec(name); if (wh) { const [w, h] = [+wh[1], +wh[2]], c = size / 4.2, x0 = cx - (w * c) / 2, y0 = cy - (h * c) / 2; g.beginPath(); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (x < w - 1 || y < h - 1) g.roundRect(x0 + (x + 0.16) * c, y0 + (y + 0.16) * c, c * 0.68, c * 0.68, c * 0.12); g.fill(); return; } // the board itself, gap and all
  const src = iconInner(name); g.save(); g.translate(cx - size / 2, cy - size / 2); g.scale(size / 24, size / 24); g.lineWidth = lw; g.lineCap = g.lineJoin = 'round';
  for (const m of src.matchAll(/<(path|circle|rect)([^>]*)>/g)) { const a = (k: string) => (new RegExp(`\\b${k}="([^"]+)"`).exec(m[2]) || [])[1]; const p = new Path2D(m[1] === 'path' ? a('d') : undefined); if (m[1] === 'circle') p.arc(+a('cx')!, +a('cy')!, +a('r')!, 0, 7); if (m[1] === 'rect') p.roundRect(+a('x')!, +a('y')!, +a('width')!, +a('height')!, +(a('rx') || 0)); g.stroke(p); if (name === 'play') g.fill(p); }
  g.restore();
}
function star(g: CanvasRenderingContext2D, x: number, y: number, r: number) { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.44 : r; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); }

export class TrayMenu {
  readonly root = new THREE.Group(); private tb!: SurfMat; private fl!: SurfMat; private table!: THREE.Mesh; private x = 0; private to = 0; private gone: (() => void) | null = null; private chosen = '';
  private items: It[] = []; private disp: { dispose(): void }[] = []; private atlas: Atlas; private stop: () => void; private t = 0;
  constructor(readonly stage: Stage, readonly theme: Theme, readonly cols: number, readonly rows: number, list: TrayItem[], readonly host: HTMLElement, onPick: (id: string) => void, opt: { ghosts?: boolean } = {}) {
    stage.scene.add(this.root); stage.setTheme(theme); void stage.newCloth; const B = stage.baker, sz = stage.texSize; const maps = (k: Theme['tile'], s: number) => B.get(k, s, sz);
    this.atlas = new Atlas(2048);
    const add = (g: THREE.BufferGeometry, m: THREE.Material, y = 0, cast = true) => { const x = new THREE.Mesh(g, m); x.position.y = y; x.castShadow = cast; x.receiveShadow = true; this.root.add(x); this.disp.push(g, m); return x; };
    const W = cols + 0.06, D = rows + 0.06;
    const tb = this.tb = surfaceMaterial({ maps: maps(theme.table, 7), scale: 7, tint: theme.tableTint, env: 0.5, table: true }); tb.u.uIn.value.set(W / 2 + FRAME, D / 2 + FRAME); const tg = new THREE.PlaneGeometry(60, 60); tg.rotateX(-Math.PI / 2); planar(tg); this.table = add(tg, tb, -0.16, false);
    const fl = this.fl = surfaceMaterial({ maps: maps(theme.floor, 4), scale: 4, tint: theme.floorTint, floor: true, env: 0.5, inlay: this.floorTex(list, opt.ghosts), inlayColor: new THREE.Color(theme.inlay).multiplyScalar(0.2), inlayMetal: 0.2, inlayRough: 0.6 }); fl.u.uRect.value.set(0, 0, 1, 1); fl.u.uIn.value.set(W / 2, D / 2);
    const fg = new THREE.PlaneGeometry(cols + 0.1, rows + 0.1); fg.rotateX(-Math.PI / 2); planar(fg); add(fg, fl, 0, false);
    const fm = surfaceMaterial({ maps: maps(theme.frame, 5), scale: 5, tint: theme.frameTint, metal: theme.frameMetal, clearcoat: theme.frameCoat }); fm.u.uOff.value.set(0.7, 1.3); add(frameGeometry(W, D, FRAME, FRAME_H + 0.16, 0.13, 0.3, 0.07), fm, -0.16);
    const lm = surfaceMaterial({ maps: maps('brass', 5), scale: 5, metal: 1, tint: new THREE.Color(theme.trim).lerp(new THREE.Color(0xffffff), 0.45), rough: 0.9 }); add(frameGeometry(W + 0.27, D + 0.27, 0.035, 0.03, 0.2, 0.235, 0.008), lm, FRAME_H - 0.022, false);
    const px = Math.min(330, Math.floor(2048 / Math.ceil(Math.sqrt(list.reduce((s, i) => s + i.w * i.h, 0) * 1.25)))); let k = 0;
    const holes: THREE.Vector2[] = [];
    for (const d of list) {
      const th = d.theme || theme;
      const mat = surfaceMaterial({ maps: th === theme ? maps(th.tile, 5) : B.get(th.tile, 5, Math.min(1024, sz)), scale: 5, tint: th.tileTint, rough: th.tileRough, metal: th.metal, clearcoat: th.coat, bump: th.bump, inlay: this.atlas.tex, inlayColor: th.id === 'marble' ? 0x94601f : th.inlay, inlayRough: th.inlayRough, inlayMetal: th.inlayMetal });
      const g = slabGeometry(d.w - 0.045, d.h - 0.045, TH, 0.11, 0.05); const m = add(g, mat, TH / 2);
      const cx = d.x + d.w / 2 - cols / 2, cz = d.y + d.h / 2 - rows / 2; m.position.set(cx, TH / 2 + 0.004, cz); mat.u.uOff.value.set(cx + 0.31, cz + 0.2);
      mat.u.uRect.value.copy(this.atlas.add(px * d.w, px * d.h, (c, w, h) => this.face(c, w, h, d), Math.max(1.2, px / 170)));
      if (d.off) mat.u.uDim.value = 0.42;
      const btn = document.createElement('button'); btn.className = 'f tilebtn'; btn.dataset.tile = d.id; btn.setAttribute('aria-label', d.aria || [d.title, d.sub].filter(Boolean).join('. ')); if (d.off) btn.setAttribute('disabled', ''); if (d.first) btn.dataset.first = '1';
      if (d.note) btn.innerHTML = `<span class="note card">${d.note}</span>`;
      const it: It = { dim: d.off ? 0.42 : 1, d, mesh: m, mat, btn, y: 0, g: 0, press: 0 };
      btn.addEventListener('pointerdown', () => { it.press = 1; stage.invalidate(); }); for (const e of ['pointerup', 'pointerleave', 'pointercancel']) btn.addEventListener(e, () => { it.press = 0; stage.invalidate(); });
      btn.addEventListener('focus', () => stage.invalidate()); btn.addEventListener('blur', () => stage.invalidate()); btn.addEventListener('pointerenter', () => stage.invalidate());
      btn.addEventListener('click', () => onPick(d.id)); host.append(btn); this.items.push(it);
      for (let a = 0; a < d.w; a++) for (let b = 0; b < d.h; b++) holes.push(new THREE.Vector2(d.x + a + 0.5 - cols / 2, d.y + b + 0.5 - rows / 2)); k++;
    }
    void k; holes.slice(0, 24).forEach((v, i) => (fl.u.uTiles.value[i] as THREE.Vector2).copy(v));
    this.stop = stage.add(this.tick); stage.fit(W + FRAME * 2 + 0.1, D + FRAME * 2 + 0.1, FRAME_H); stage.invalidate(true); this.root.position.y = stage.reduced ? 0 : -0.0;
  }
  private floorTex(list: TrayItem[], on?: boolean): THREE.Texture {
    const S = 200, c = document.createElement('canvas'); c.width = this.cols * S; c.height = this.rows * S; const g = c.getContext('2d')!; g.fillRect(0, 0, c.width, c.height);
    if (on) { g.fillStyle = '#f00'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `900 ${S * 0.4}px ${FACE_FONT}`; const have = new Set(list.map((i) => `${i.x},${i.y}`)); for (let y = 0; y < this.rows; y++) for (let x = 0; x < this.cols; x++) if (!have.has(`${x},${y}`)) g.fillText(String(y * this.cols + x + 1), (x + 0.5) * S, (y + 0.54) * S); }
    const t = new THREE.CanvasTexture(c); t.flipY = false; this.disp.push(t); return t;
  }
  private face(g: CanvasRenderingContext2D, w: number, h: number, d: TrayItem) {
    g.fillStyle = g.strokeStyle = '#f00'; g.textAlign = 'center'; g.textBaseline = 'middle';
    const text = (t: string, x: number, y: number, px: number, max: number, wt = 900) => { g.font = `${wt} ${px}px ${FACE_FONT}`; const m = g.measureText(t).width; if (m > max) { px = (px * max) / m; g.font = `${wt} ${px}px ${FACE_FONT}`; } g.fillText(t, x, y); if (d.num === undefined) { g.lineJoin = 'round'; g.lineWidth = px * 0.035; g.strokeText(t, x, y); } }; // engraving eats the hair strokes of small letters
    const small = (t: string, x: number, y: number, px: number, max: number) => { const F = '"IBM Plex Sans Hebrew", "Segoe UI", sans-serif'; g.font = `700 ${px}px ${F}`; const m = g.measureText(t).width; if (m > max) g.font = `700 ${(px * max) / m}px ${F}`; g.fillText(t, x, y); }; // small lines: plain strokes stay open when engraved
    const u = Math.min(w, h);
    if (d.note) { g.direction = 'rtl'; if (w > h * 1.6) { if (d.icon) strokeIcon(g, d.icon, w * 0.875, h * 0.5, h * 0.42, 1.7); g.textAlign = 'right'; text(d.title, w * 0.755, h * 0.24, h * 0.26, w * 0.7); } else { if (d.icon) strokeIcon(g, d.icon, w / 2, h * 0.2, h * 0.24, 1.7); text(d.title, w / 2, h * 0.45, h * 0.15, w * 0.88); } return; }
    if (d.num !== undefined) {
      g.direction = 'ltr'; text(d.num, w / 2, h * (d.stars === undefined ? 0.53 : 0.43), u * 0.52, w * 0.8);
      if (d.stars !== undefined) for (let i = 0; i < 3; i++) { const on = i < d.stars; star(g, w / 2 + (i - 1) * u * 0.23, h * 0.81, u * (on ? 0.095 : 0.08)); if (on) g.fill(); else { g.lineWidth = u * 0.018; g.lineJoin = 'round'; g.stroke(); } }
      return;
    }
    g.direction = 'rtl'; const big = d.w * d.h >= 4;
    if (big) { if (d.icon) strokeIcon(g, d.icon, w / 2, h * 0.27, u * 0.26, 1.7); text(d.title, w / 2, h * 0.58, u * 0.25, w * 0.86); if (d.sub) small(d.sub, w / 2, h * 0.79, u * 0.115, w * 0.86); }
    else if (d.w > d.h) { if (d.icon) strokeIcon(g, d.icon, w * 0.83, h * 0.5, h * 0.4, 1.8); text(d.title, w * 0.40, h * (d.sub ? 0.40 : 0.53), h * 0.36, w * 0.6); if (d.sub) small(d.sub, w * 0.40, h * 0.74, h * 0.2, w * 0.62); }
    else { if (d.icon) strokeIcon(g, d.icon, w / 2, h * (d.sub ? 0.28 : 0.35), u * (d.sub ? 0.32 : 0.38), 1.9); /[א-ת]/.test(d.title) && !d.score && !d.theme ? small(d.title, w / 2, h * (d.sub ? 0.60 : 0.76), u * 0.225, w * 0.86) : text(d.title, w / 2, h * (d.sub ? 0.60 : 0.75), u * 0.25, w * 0.84);
      if (d.score) { g.direction = 'ltr'; const px = u * 0.185; g.font = `900 ${px}px ${FACE_FONT}`; const m = g.measureText(d.score).width; text(d.score, w / 2 - px * 0.5, h * 0.84, px, w * 0.7); star(g, w / 2 + m / 2 + px * 0.22, h * 0.825, px * 0.42); g.fill(); }
      else if (d.sub) small(d.sub, w / 2, h * 0.84, u * 0.175, w * 0.82); }
    if (d.badge) { g.beginPath(); g.arc(w * 0.87, h * 0.13, u * 0.05, 0, 7); g.fill(); }
  }
  private tick = (dt: number) => {
    let live = false; this.t += dt; if (Math.abs(this.to - this.x) > 0.004) { this.put(this.x + (this.to - this.x) * (1 - Math.exp(-dt * (this.to ? 9 : 13)))); live = true; if (this.gone && this.x < -9.5 && (this.out += dt) > 0.4) { this.gone = null; this.dispose(); return false; } } else if (this.x !== this.to) { this.put(this.to); live = true; }
    const el = document.activeElement; const showFocus = ['key', 'pad'].includes(document.documentElement.dataset.in || '');
    for (const i of this.items) {
      const foc = !i.d.off && ((showFocus && el === i.btn) || (document.documentElement.dataset.in === 'mouse' && i.btn.matches(':hover'))); const ty = this.chosen ? (i.d.id === this.chosen ? 0.1 : -0.09) : i.press ? -0.07 : foc ? 0.07 : 0; const tg = this.chosen ? (i.d.id === this.chosen ? 1.5 : 0) : foc ? 1 : i.press ? 0.7 : i.d.now ? 0.45 : 0;
      if (Math.abs(ty - i.y) > 0.001) { i.y += (ty - i.y) * (1 - Math.exp(-dt * 22)); live = true; } if (Math.abs(tg - i.g) > 0.01) { i.g += (tg - i.g) * (1 - Math.exp(-dt * 16)); live = true; }
      const td = this.chosen && i.d.id !== this.chosen ? 0.3 : i.d.off ? 0.42 : 1; if (Math.abs(td - i.dim) > 0.01) { i.dim += (td - i.dim) * (1 - Math.exp(-dt * 14)); i.mat.u.uDim.value = i.dim; live = true; }
      i.mesh.position.y = TH / 2 + 0.004 + i.y; const c = new THREE.Color((i.d.theme || this.theme).inlay); (i.mat.u.uGlow.value as THREE.Color).copy(c).multiplyScalar(0.13 + i.g * 0.55); (i.mat.u.uRim.value as THREE.Color).copy(c).multiplyScalar(i.g * 0.2);
    }
    this.place(); if (live) this.stage.invalidate(true); return live;
  };
  private place() {
    const px = this.root.position.x, pz = this.root.position.z;
    for (const i of this.items) { const { x, y, w, h } = i.d; const X = x - this.cols / 2 + px, Z = y - this.rows / 2 + pz; const a = this.stage.toScreen(X, TH, Z), b = this.stage.toScreen(X + w, TH, Z + h); const c = this.stage.toScreen(X, TH, Z + h), e = this.stage.toScreen(X + w, TH, Z); const l = Math.min(a.x, c.x), r = Math.max(b.x, e.x);
      const st = `${l.toFixed(1)}px,${a.y.toFixed(1)}px,${(r - l).toFixed(1)}px,${(b.y - a.y).toFixed(1)}px`; if (i.btn.dataset.p !== st) { i.btn.dataset.p = st; Object.assign(i.btn.style, { left: l + 'px', top: a.y + 'px', width: r - l + 'px', height: b.y - a.y + 'px' }); } }
  }
  private out = 0;
  private put(s: number) { this.x = s; const [x, z] = slideAt(s); this.root.position.x = x; this.root.position.z = z; this.table.position.x = -x; this.table.position.z = -z; this.tb.u.uPos.value.set(x, z); this.fl.u.uPos.value.set(x, z); }
  /** Puts the buttons where the tiles are, now and not on the next frame. */
  settle() { this.place(); }
  /** Only the table: a real background for the pages. */
  bare() { this.to = -60; this.put(-60); this.stage.invalidate(true); return this; }
  /** Slides in from the side, as boards do. */
  enter() { if (this.stage.reduced) return; this.to = 0; this.put(9); this.place(); this.stage.invalidate(true); }
  /** One tile was picked: it rises, the others sink. */
  choose(id: string) { this.chosen = id; this.stage.invalidate(true); }
  leave() { this.items.forEach((i) => i.btn.remove()); this.table.position.y -= 0.006; if (this.stage.reduced) { this.dispose(); return; } this.to = -11.5; this.gone = () => {}; this.stage.invalidate(true); }
  dispose() { this.stop(); this.stage.scene.remove(this.root); this.disp.forEach((d) => d.dispose()); this.atlas.dispose(); this.items.forEach((i) => i.btn.remove()); this.stage.baker.trim(); }
}
