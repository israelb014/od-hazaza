// The physical board: tray, tiles, dragging, momentum, contact and all tile reactions.
import * as THREE from 'three';
import { Board, EMPTY, WALL, ID, FACE, FLAG, State, Move, DX, DY, opp, Level, pushRun } from '../core/engine';
import { Stage, slideAt } from './stage';
import { slabGeometry, frameGeometry } from './geo';
import { surfaceMaterial, SurfMat } from './material';
import { Atlas, pieceFace, FACE_FONT, snowIcon } from './atlas';
import type { Theme } from '../data/themes';

export const TILE = 0.955, TH = 0.3, FRAME = 0.42, FRAME_H = 0.36;
const CELL_PX = 340;

interface Way { x: number; z: number; ox: number; oz: number; sx: number; sz: number; ice: boolean; flip: boolean; v: number; snd: number; /** Place in the order of all moves, and the gesture it came from. */ n: number; g: number }
interface Tile {
  id: number; v: number; cell: number;
  mesh: THREE.Mesh; mat: SurfMat; twin?: THREE.Mesh; twinMat?: SurfMat;
  x: number; z: number; vx: number; vz: number; y: number; vy: number;
  back?: { d0: number; k: number; dir: number; ox: number; oz: number } | null; q: Way[]; seq: number; held: boolean; hx: number; hz: number; hox: number; hoz: number;
  glow: number; glowT: number; shake: number; hop: number; faceUp: boolean;
  home?: THREE.Mesh; bands?: THREE.Group; bandK: number; fuse?: { mesh: THREE.Mesh; g: CanvasRenderingContext2D; tex: THREE.CanvasTexture; n: number; out: number };
  rail: number; bounce: number; dir: number;
  /** What is shown: a lock opens and a fuse goes out when the tile that did it has arrived, not when it set off. */
  flag: boolean; wait: { by: Tile; d: number } | null;
}
export interface BoardEvents {
  /** The player pushed tiles. Return the moves that were accepted. */
  onMoves(moves: Move[]): void;
  onLand(kind: 'hit' | 'home' | 'unlock' | 'flip' | 'gate' | 'quench', power: number, v: number, cell: number): void;
  onSlide(speed: number): void;
  onBlocked(cell: number): void;
  onGrab(): void;
}
export interface BoardOpts { pic?: HTMLCanvasElement | null; labels?: boolean; ghosts?: boolean; cb?: boolean }

export class BoardView {
  readonly root = new THREE.Group();
  private table!: THREE.Mesh;
  xray = false;
  private slideX = 0; private slideTo = 0; private slideDone: (() => void) | null = null;
  private sel: { cell: number; cb: (cell: number) => void } | null = null;
  readonly tiles: Tile[] = [];
  board!: Board;
  private atlas = new Atlas();
  private disposables: { dispose(): void }[] = [];
  private floorMat!: SurfMat;
  private seq = 0;
  private stop: () => void;
  private drag: { tile: Tile; id: number; sx: number; sz: number; px: number; pz: number; axis: number; moved: number; t: number; vel: number; lp: number; lt: number; off: number } | null = null;
  enabled = true;
  state!: State;
  private cursor: THREE.Mesh; private cursorOn = false; activeBlank = -1;
  private hint: { mesh: THREE.Mesh; a: THREE.Vector3; b: THREE.Vector3; t: number; ghost: boolean } | null = null;
  private wave = -1; private waveDone: (() => void) | null = null;
  private balls: { mesh: THREE.Mesh; path: THREE.Vector3[]; t: number; home: THREE.Vector3 }[] = [];
  private dust: THREE.Points; private dustV: Float32Array; private dustLife = 0;
  private streak = 0;
  private slideSmooth = 0;
  private homeGlow = new THREE.Color();
  gates: { a: THREE.Mesh; mat: THREE.MeshBasicMaterial }[] = [];

  constructor(readonly stage: Stage, readonly theme: Theme, readonly ev: BoardEvents, public lv: Level, readonly opts: BoardOpts = {}) {
    stage.scene.add(this.root);
    this.board = new Board(lv);
    this.homeGlow.set(theme.inlay);
    this.cursor = this.makeCursor();
    const N = 90; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3).fill(-50), 3)); this.dustV = new Float32Array(N * 3);
    const pm = new THREE.PointsMaterial({ color: new THREE.Color(theme.inlay).multiplyScalar(1.6), size: 0.05, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, map: softDot() });
    this.dust = new THREE.Points(g, pm); this.dust.frustumCulled = false; this.dust.visible = false; this.root.add(this.dust); this.disposables.push(g, pm);
    this.build();
    this.stop = stage.add(this.tick);
  }
  get w() { return this.lv.w; } get h() { return this.lv.h; }
  cx(c: number) { return (c % this.w) - (this.w - 1) / 2; }
  cz(c: number) { return Math.floor(c / this.w) - (this.h - 1) / 2; }
  get outerW() { return this.w + 0.06 + FRAME * 2; } get outerD() { return this.h + 0.06 + FRAME * 2; }

  private maps(kind: Theme['tile'], scale = 5) { return this.stage.baker.get(kind, scale, this.stage.texSize); }
  private build() {
    const { theme: t, stage, lv } = this;
    stage.setTheme(t); this.fresh = stage.newCloth;
    // table
    const tb = surfaceMaterial({ maps: this.maps(t.table, 7), scale: 7, tint: t.tableTint, env: 0.5, bump: 1, table: true }); tb.u.uIn.value.set(this.outerW / 2, this.outerD / 2);
    const tg = new THREE.PlaneGeometry(60, 60); tg.rotateX(-Math.PI / 2); planar(tg);
    const table = new THREE.Mesh(tg, tb); table.position.y = -0.16; table.receiveShadow = true; this.table = table; stage.scene.add(table); this.disposables.push(tg, tb);
    // tray floor with faint goal marks
    const fl = this.floorMat = surfaceMaterial({ maps: this.maps(t.floor, 4), scale: 4, tint: t.floorTint, floor: true, inlay: this.floorAtlas(), inlayColor: new THREE.Color(t.inlay).multiplyScalar(0.22), inlayMetal: 0.2, inlayRough: 0.6, env: 0.5 });
    const fg = new THREE.PlaneGeometry(lv.w + 0.1, lv.h + 0.1); fg.rotateX(-Math.PI / 2); planar(fg);
    fl.u.uRect.value.set(0, 0, 1, 1); fl.u.uIn.value.set(lv.w / 2 + 0.03, lv.h / 2 + 0.03);
    const floor = new THREE.Mesh(fg, fl); floor.receiveShadow = true; this.root.add(floor); this.disposables.push(fg, fl);
    // frame, with a metal line let into its top
    const fm = surfaceMaterial({ maps: this.maps(t.frame, 5), scale: 5, tint: t.frameTint, metal: t.frameMetal, clearcoat: t.frameCoat });
    fm.u.uOff.value.set(0.7, 1.3);
    const g = frameGeometry(lv.w + 0.06, lv.h + 0.06, FRAME, FRAME_H + 0.16, 0.13, 0.3, 0.07);
    const frame = new THREE.Mesh(g, fm); frame.position.y = -0.16; frame.castShadow = frame.receiveShadow = true; this.root.add(frame); this.disposables.push(g, fm);
    const lm = surfaceMaterial({ maps: this.maps('brass', 5), scale: 5, metal: 1, tint: new THREE.Color(t.trim).lerp(new THREE.Color(0xffffff), 0.45), rough: 0.9 });
    const lg = frameGeometry(lv.w + 0.06 + 0.27, lv.h + 0.06 + 0.27, 0.035, 0.03, 0.2, 0.235, 0.008);
    this.trim = lm; const line = new THREE.Mesh(lg, lm); line.position.y = FRAME_H - 0.022; line.receiveShadow = true; this.root.add(line); this.disposables.push(lg, lm);
    this.buildGates(lm); this.buildTracks(lm);
    for (let c = 0; c < this.board.n; c++) if (lv.start[c] === WALL) this.buildWall(c, fm);
    const s0 = this.board.initial();
    for (let c = 0; c < this.board.n; c++) if (s0.c[c] < WALL) this.makeTile(c, s0.c[c]);
    this.state = s0;
    this.activeBlank = s0.c.lastIndexOf(EMPTY);
    this.refresh(true);
    stage.fit(this.outerW + (lv.gates?.length || lv.tracks ? 0.3 : 0.1), this.outerD + 0.1, FRAME_H);
    stage.invalidate(true);
  }
  private floorAtlas(): THREE.Texture {
    const { w, h, pieces } = this.lv, S = 256;
    const cv = document.createElement('canvas'); cv.width = w * S; cv.height = h * S; const g = cv.getContext('2d')!;
    g.fillStyle = '#000'; g.fillRect(0, 0, cv.width, cv.height);
    if (this.opts.ghosts !== false) {
      g.fillStyle = g.strokeStyle = '#f00'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.filter = 'blur(1.2px)';
      for (const p of pieces) if (p.home && p.label && p.home[0] >= 0) {
        const x = p.home[0] % w, y = Math.floor(p.home[0] / w);
        g.font = `900 ${S * 0.4}px ${FACE_FONT}`; const m = g.measureText(p.label);
        g.fillText(p.label, (x + 0.5) * S, (y + 0.5) * S + m.actualBoundingBoxAscent / 2);
      }
    }
    const tx = new THREE.CanvasTexture(cv); tx.flipY = false; tx.anisotropy = 4; this.disposables.push(tx); return tx;
  }
  private buildWall(c: number, m: SurfMat) {
    const g = slabGeometry(1.02, 1.02, FRAME_H, 0.1, 0.05); const b = new THREE.Mesh(g, m); b.position.set(this.cx(c), FRAME_H / 2, this.cz(c)); b.castShadow = b.receiveShadow = true; this.root.add(b); this.disposables.push(g);
  }
  private buildGates(brass: SurfMat) {
    const gs = this.lv.gates || []; const cols = [0x6f9bff, 0xffb347, 0x5fe0b0, 0xff7a9c];
    gs.forEach((gt, i) => {
      for (const [cell, dir] of [[gt.a, gt.dir], [gt.b, opp(gt.dir)]]) {
        const vert = dir === 1 || dir === 3;
        const x = this.cx(cell) + DX[dir] * (0.53 + FRAME / 2), z = this.cz(cell) + DY[dir] * (0.53 + FRAME / 2);
        const hood = slabGeometry(vert ? 1.12 : FRAME + 0.05, vert ? FRAME + 0.05 : 1.12, 0.16, 0.09, 0.045);
        const hm = new THREE.Mesh(hood, brass); hm.position.set(x, FRAME_H + 0.04, z); hm.castShadow = hm.receiveShadow = true; this.root.add(hm); this.disposables.push(hood);
        // the glowing mouth on the inner wall
        const mg = new THREE.PlaneGeometry(0.94, 0.30); const mm = new THREE.MeshBasicMaterial({ map: mouthTexture(), color: new THREE.Color(cols[i % 4]).multiplyScalar(1.3), transparent: true, toneMapped: false });
        const mo = new THREE.Mesh(mg, mm); mo.position.set(this.cx(cell) + DX[dir] * 0.522, 0.17, this.cz(cell) + DY[dir] * 0.522); mo.rotation.y = dir === 0 ? -Math.PI / 2 : dir === 2 ? Math.PI / 2 : dir === 1 ? Math.PI : 0; this.root.add(mo);
        // pips on the hood name the pair, so colour is never the only clue
        for (let k = 0; k <= i; k++) { const pg = new THREE.CircleGeometry(0.045, 20); pg.rotateX(-Math.PI / 2); const p = new THREE.Mesh(pg, mm.clone()); (p.material as THREE.MeshBasicMaterial).map = null; const o = (k - i / 2) * 0.16; p.position.set(x + (vert ? o : 0), FRAME_H + 0.125, z + (vert ? 0 : o)); this.root.add(p); this.disposables.push(pg, p.material as THREE.Material); }
        this.gates.push({ a: mo, mat: mm }); this.disposables.push(mg, mm);
      }
    });
  }
  private buildTracks(brass: SurfMat) {
    (this.lv.tracks || []).forEach((tr, n) => {
      for (const [[cell, dir], entry] of [[tr.from, true], [tr.to, false]] as [[number, number], boolean][]) {
        const vert = dir === 1 || dir === 3;
        const g = slabGeometry(vert ? 0.62 : FRAME + 0.04, vert ? FRAME + 0.04 : 0.62, 0.12, 0.07, 0.03); const m = new THREE.Mesh(g, brass);
        const x = this.cx(cell) + DX[dir] * (0.53 + FRAME / 2), z = this.cz(cell) + DY[dir] * (0.53 + FRAME / 2);
        m.position.set(x, FRAME_H - 0.02, z); m.castShadow = m.receiveShadow = true; this.root.add(m); this.disposables.push(g);
        const cg = entry ? new THREE.SphereGeometry(0.15, 32, 20) : new THREE.TorusGeometry(0.13, 0.03, 12, 32); if (!entry) cg.rotateX(Math.PI / 2);
        const cm = new THREE.MeshPhysicalMaterial({ color: n ? 0xff8a4a : entry || (this.lv.tracks || []).length > 1 ? 0xdfe6ee : this.theme.inlay, metalness: 1, roughness: entry ? 0.08 : 0.25 });
        const b = new THREE.Mesh(cg, cm); b.position.set(x, FRAME_H + (entry ? 0.17 : 0.06), z); b.castShadow = true; this.root.add(b); this.disposables.push(cg, cm);
        if (entry) this.balls.push({ mesh: b, path: [], t: -1, home: b.position.clone() });
        // the second pair is copper: a ball with a belt, a ring within a ring
        if (n) { const xg = new THREE.TorusGeometry(entry ? 0.146 : 0.07, entry ? 0.022 : 0.024, 12, 36); if (!entry) xg.rotateX(Math.PI / 2); else xg.rotateX(1.1); const xm = new THREE.MeshPhysicalMaterial({ color: entry ? 0x2a1208 : 0xff9a5c, metalness: entry ? 0.2 : 1, roughness: 0.3 }); b.add(new THREE.Mesh(xg, xm)); this.disposables.push(xg, xm); }
      }
    });
  }

  private tileMaterial(id: number): SurfMat {
    const t = this.theme, p = this.lv.pieces[id], pic = this.opts.pic;
    const gate = !!this.lv.gates?.length;
    let kind = t.tile, o = { tint: t.tileTint, rough: t.tileRough, metal: t.metal, clearcoat: t.coat, bump: t.bump };
    let inlayColor: THREE.ColorRepresentation = t.inlay, inlayMetal = t.inlayMetal, inlayRough = t.inlayRough;
    if (p.ice) { kind = 'ice'; o = { tint: 0xffffff, rough: 1, metal: 0, clearcoat: 1, bump: 1.4 }; inlayColor = 0x0c3a58; inlayMetal = 0; inlayRough = 0.2; }
    else if (p.fuse) { kind = 'basalt'; o = { tint: 0x9a8a84, rough: 1, metal: 0, clearcoat: 0, bump: 1.4 }; inlayColor = 0xf3c9a0; inlayMetal = 0.2; inlayRough = 0.45; }
    else if (p.flip) { kind = 'marble'; o = { tint: 0xffffff, rough: 1, metal: 0, clearcoat: 0.8, bump: 0.4 }; inlayColor = 0x8a5718; inlayMetal = 1; }
    else if (p.lock && t.id !== 'locks') { kind = 'bronze'; o = { tint: 0xffffff, rough: 1, metal: 0.85, clearcoat: 0, bump: 1.2 }; inlayColor = 0xfbe9ba; inlayMetal = 0.25; inlayRough = 0.4; }
    else if (p.bolt) { kind = 'steel'; o = { tint: 0x6a6f76, rough: 1.2, metal: 1, clearcoat: 0, bump: 0.6 }; inlayColor = 0xd8dde2; }
    else if (pic && t.metal) { kind = 'ceramic'; o = { tint: 0xffffff, rough: 1, metal: 0, clearcoat: 1, bump: 0.4 }; } // a painting on metal goes dark: it is always painted on glaze
    const m = surfaceMaterial({ maps: this.maps(kind), scale: 5, inlay: this.atlas.tex, inlayColor, inlayMetal, inlayRough, pic: pic ? this.picTex() : null, clip: gate, twoTone: !!p.flip, clearRough: 0.1, ...o });
    if (pic) { m.u.uPicRect.value.set(-this.w / 2, -this.h / 2, this.w, this.h); m.clearcoat = 1; }
    if (gate) m.u.uClip.value.set(-this.w / 2 - FRAME * 0.8, -this.h / 2 - FRAME * 0.8, this.w / 2 + FRAME * 0.8, this.h / 2 + FRAME * 0.8);
    return m;
  }
  private _pic: THREE.CanvasTexture | null = null;
  private picTex() {
    if (!this._pic) { const t = this._pic = new THREE.CanvasTexture(this.opts.pic!); t.flipY = false; t.anisotropy = 8; this.disposables.push(t); }
    return this._pic;
  }
  private makeTile(c: number, v: number) {
    const id = v & ID, p = this.lv.pieces[id];
    const mat = this.tileMaterial(id);
    const showLabel = this.opts.labels !== false;
    const q = showLabel ? p : { ...p, label: undefined, label2: undefined };
    mat.u.uRect.value.copy(this.atlas.add(CELL_PX, CELL_PX, (g, s) => pieceFace(q, false).draw(g, s)));
    if (p.flip) mat.u.uRect2.value.copy(this.atlas.add(CELL_PX, CELL_PX, (g, s) => pieceFace(q, true).draw(g, s)));
    // the grain runs on across the finished board
    const hm = p.home ? (p.home[0] >= 0 ? p.home[0] : p.home[1]) : (id * 7) % this.board.n;
    mat.u.uOff.value.set(this.cx(hm), this.cz(hm));
    const geo = tileGeo();
    const mesh = new THREE.Mesh(geo, mat); mesh.castShadow = mesh.receiveShadow = true; this.root.add(mesh);
    const t: Tile = { id, v, cell: c, mesh, mat, x: this.cx(c), z: this.cz(c), vx: 0, vz: 0, y: 0, vy: 0, q: [], seq: 0, held: false, hx: 0, hz: 0, hox: 0, hoz: 0, glow: 0, glowT: 0, shake: 0, hop: 0, faceUp: !(v & FACE), bandK: 1, rail: 0, bounce: 0, dir: 0, flag: !!(v & FLAG), wait: null };
    if (!t.faceUp) this.swapFaces(t);
    if (this.lv.gates?.length) { t.twinMat = mat; t.twin = new THREE.Mesh(geo, mat); t.twin.visible = false; t.twin.castShadow = t.twin.receiveShadow = true; this.root.add(t.twin); }
    if (p.lock) this.addBands(t);
    if (p.fuse) this.addFuse(t);
    if (p.ice && this.opts.pic) this.addFlake(t);
    this.tiles.push(t);
    this.disposables.push(mat);
  }
  private swapFaces(t: Tile) { const u = t.mat.u; const a = u.uRect.value.clone(); u.uRect.value.copy(u.uRect2.value); u.uRect2.value.copy(a); u.uDark.value *= -1; }
  private addBands(t: Tile) {
    const g = new THREE.Group(); const m = surfaceMaterial({ maps: this.maps('steel'), scale: 5, metal: 1, tint: 0x8d9299, rough: 1.1 }); this.disposables.push(m);
    const z = 0.27, bg = slabGeometry(0.95, 0.15, 0.06, 0.035, 0.018); const bar = new THREE.Mesh(bg, m); bar.position.set(0, TH / 2 + 0.02, z); bar.castShadow = true; g.add(bar);
    const pm = new THREE.MeshPhysicalMaterial({ color: 0xd8a24e, metalness: 1, roughness: 0.3 });
    const rg = new THREE.SphereGeometry(0.034, 20, 10, 0, 7, 0, Math.PI / 2); for (const x of [-0.37, 0.37]) { const r = new THREE.Mesh(rg, pm); r.position.set(x, TH / 2 + 0.048, z); g.add(r); }
    const pg = new THREE.CylinderGeometry(0.135, 0.148, 0.09, 40); const pl = new THREE.Mesh(pg, pm); pl.position.set(0, TH / 2 + 0.05, z); pl.castShadow = true; g.add(pl);
    const kg = new THREE.ShapeGeometry(keyhole()); kg.rotateX(-Math.PI / 2); const km = new THREE.MeshBasicMaterial({ color: 0x0a0705 }); const k = new THREE.Mesh(kg, km); k.scale.setScalar(0.82); k.position.set(0, TH / 2 + 0.097, z); g.add(k);
    this.disposables.push(bg, rg);
    this.disposables.push(pg, pm, kg, km);
    t.mesh.add(g); t.bands = g;
  }
  private addFuse(t: Tile) {
    const cv = document.createElement('canvas'); cv.width = cv.height = 160; const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
    const pg = new THREE.CircleGeometry(0.175, 40); pg.rotateX(-Math.PI / 2); const pm = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, transparent: true });
    const m = new THREE.Mesh(pg, pm); m.position.set(0.275, TH / 2 + 0.012, -0.275); t.mesh.add(m);
    t.fuse = { mesh: m, g: cv.getContext('2d')!, tex, n: -1, out: 0 }; this.disposables.push(tex, pg, pm);
  }
  /** On a painted tile the frost itself is hard to see, so a frozen one wears a badge. */
  private frost: THREE.CanvasTexture | null = null;
  private addFlake(t: Tile) {
    if (!this.frost) { // rime that grows in from the edges, so ice is told from glaze by the whole tile
      const cv = document.createElement('canvas'); cv.width = cv.height = 256; const g = cv.getContext('2d')!; g.fillStyle = 'rgba(150,212,245,.24)'; g.beginPath(); g.roundRect(0, 0, 256, 256, 30); g.fill(); g.lineCap = 'round';
      for (let i = 0; i < 260; i++) { const e = i % 4, a = Math.random() * 256, d = 10 + Math.random() ** 2 * 62, w = (Math.random() - 0.5) * 34; const [x, y, X, Y] = e === 0 ? [a, 0, a + w, d] : e === 1 ? [a, 256, a + w, 256 - d] : e === 2 ? [0, a, d, a + w] : [256, a, 256 - d, a + w]; const l = g.createLinearGradient(x, y, X, Y); l.addColorStop(0, 'rgba(238,250,255,.85)'); l.addColorStop(1, 'rgba(238,250,255,0)'); g.strokeStyle = l; g.lineWidth = 2 + Math.random() * 4; g.beginPath(); g.moveTo(x, y); g.lineTo(X, Y); g.stroke(); }
      this.frost = new THREE.CanvasTexture(cv); this.frost.colorSpace = THREE.SRGBColorSpace; this.disposables.push(this.frost);
    }
    const fg = new THREE.PlaneGeometry(0.89, 0.89); fg.rotateX(-Math.PI / 2); const fm = new THREE.MeshBasicMaterial({ map: this.frost, transparent: true, depthWrite: false, toneMapped: false }); const fr = new THREE.Mesh(fg, fm); fr.position.y = TH / 2 + 0.006; t.mesh.add(fr); this.disposables.push(fg, fm);
    const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d')!; g.fillStyle = '#0c3a58'; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill(); g.strokeStyle = '#dff3ff'; g.lineWidth = 6; g.beginPath(); g.arc(64, 64, 58, 0, 7); g.stroke(); snowIcon(g, 64, 64, 38);
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; const pg = new THREE.CircleGeometry(0.12, 36); pg.rotateX(-Math.PI / 2); const pm = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, transparent: true });
    const m = new THREE.Mesh(pg, pm); m.position.set(0.3, TH / 2 + 0.012, 0.3); t.mesh.add(m); this.disposables.push(tex, pg, pm);
  }
  /** A light line with a dark edge, readable on any material: marks a tile that is home. */
  private ringTex: THREE.CanvasTexture | null = null;
  private ring(t: Tile) {
    if (!this.ringTex) { const cv = document.createElement('canvas'); cv.width = cv.height = 256; const g = cv.getContext('2d')!; for (const [c, w] of [['#1a0f06', 13], ['#ffd98a', 7]] as [string, number][]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.roundRect(9, 9, 238, 238, 28); g.stroke(); } this.ringTex = new THREE.CanvasTexture(cv); this.ringTex.colorSpace = THREE.SRGBColorSpace; this.ringTex.anisotropy = 4; this.disposables.push(this.ringTex); }
    const pg = new THREE.PlaneGeometry(0.925, 0.925); pg.rotateX(-Math.PI / 2); const pm = new THREE.MeshBasicMaterial({ map: this.ringTex, transparent: true, depthWrite: false, toneMapped: false }); this.disposables.push(pg, pm);
    const m = new THREE.Mesh(pg, pm); m.position.y = TH / 2 + 0.008; t.mesh.add(m); return m;
  }
  private drawFuse(t: Tile, n: number, max: number, out: boolean) {
    const f = t.fuse!, k = out ? -2 : n <= 0 && this.state.dead ? -3 : n; if (f.n === k) return; f.n = k;
    const g = f.g; g.clearRect(0, 0, 160, 160); g.fillStyle = '#120c0a'; g.beginPath(); g.arc(80, 80, 78, 0, 7); g.fill();
    if (!out && n <= 0 && this.state.dead) { g.strokeStyle = '#ff6a3c'; g.lineWidth = 15; g.lineCap = 'round'; g.beginPath(); g.moveTo(50, 50); g.lineTo(110, 110); g.moveTo(110, 50); g.lineTo(50, 110); g.stroke(); }
    else if (out) { g.strokeStyle = '#8f8a84'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(48, 82); g.lineTo(72, 106); g.lineTo(114, 58); g.stroke(); }
    else {
      const hot = n <= 5; g.strokeStyle = '#3a241a'; g.lineWidth = 13; g.beginPath(); g.arc(80, 80, 68, 0, 7); g.stroke();
      g.strokeStyle = hot ? '#ff5a26' : '#ffb35c'; g.beginPath(); g.arc(80, 80, 68, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.max(0, n / max)); g.stroke();
      g.fillStyle = hot ? '#ffd9c2' : '#ffe9c9'; g.font = `900 ${n > 9 ? 74 : 92}px ${FACE_FONT}`; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; const m = g.measureText(String(n)); g.fillText(String(n), 80, 80 + m.actualBoundingBoxAscent / 2);
    }
    f.tex.needsUpdate = true;
  }
  private makeCursor() {
    const cv = document.createElement('canvas'); cv.width = cv.height = 256; const g = cv.getContext('2d')!;
    g.strokeStyle = '#fff'; g.lineWidth = 9; g.shadowColor = '#fff'; g.shadowBlur = 16;
    for (const [x, y, a, b] of [[40, 40, 1, 1], [216, 40, -1, 1], [40, 216, 1, -1], [216, 216, -1, -1]]) { g.beginPath(); g.moveTo(x + a * 46, y); g.lineTo(x + a * 12, y); g.quadraticCurveTo(x, y, x, y + b * 12); g.lineTo(x, y + b * 46); g.stroke(); }
    const tx = new THREE.CanvasTexture(cv); const pg = new THREE.PlaneGeometry(0.96, 0.96); pg.rotateX(-Math.PI / 2);
    const pm = new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false, color: new THREE.Color(this.theme.accent).multiplyScalar(1.4), toneMapped: false });
    const m = new THREE.Mesh(pg, pm); m.position.y = 0.012; m.visible = false; this.root.add(m); this.disposables.push(tx, pg, pm); return m;
  }

  // ---------- state ----------
  tileAt(cell: number) { return this.tiles.find((t) => t.cell === cell); }
  private gest = 0;
  /** Shows moves that were already applied by the game. `after` is the resulting state. */
  play(moves: Move[], after: State, snd = 1) {
    let by: Tile | undefined; this.gest++;
    for (const m of moves) {
      const t = this.tileAt(m.cell); if (!t) continue;
      const p = this.lv.pieces[t.id];
      const to = this.board.at(m.cell, m.dir, m.dist);
      const last = t.q[t.q.length - 1];
      const bx = last ? last.x + last.ox : this.cx(m.cell), bz = last ? last.z + last.oz : this.cz(m.cell);
      const x = bx + DX[m.dir] * m.dist, z = bz + DY[m.dir] * m.dist;
      t.q.push({ x, z, ox: this.cx(to) - x, oz: this.cz(to) - z, sx: bx, sz: bz, ice: !!p.ice, flip: !!p.flip, v: 0, snd, n: ++this.seq, g: this.gest });
      t.cell = to; t.seq = this.seq; t.dir = m.dir; t.held = false; by = t;
      this.activeBlank = m.cell;
      t.hx = t.hz = t.hox = t.hoz = 0;
    }
    this.clearHint(); this.turnT = -1;
    this.commit(after, by);
  }
  /** The lesson of the fuse: it burns down to nothing once and winds back, before the first move. */
  private burnt = 0; private burnT = -1;
  showFuse() { this.burnT = 0; this.stage.invalidate(); }
  /** The lesson of two-sided tiles: each turns over once and back, before the first move. */
  private turnT = -1;
  showTurn() { this.turnT = 0; this.stage.invalidate(); }
  /** Adopt a state: per-tile bytes, fuses, rails. */
  private commit(s: State, by?: Tile) {
    this.burnT = -1; this.burnt = 0;
    this.state = s;
    for (const t of this.tiles) { t.v = s.c[t.cell]; const on = !!(t.v & FLAG); if (!on || !by) { t.flag = on; t.wait = null; } else if (!t.flag && !t.wait) t.wait = { by, d: 0 }; }
    this.refresh(false);
    this.stage.invalidate(true);
  }
  /** Jump to any state (undo, restart, resume). Tiles travel there directly. */
  setState(s: State, snap = false) {
    this.turnT = -1; this.seq++; this.gest++;
    const by = new Map(this.tiles.map((t) => [t.id, t]));
    this.drag = null; this.clearLast(); for (const b of this.balls) { b.mesh.position.copy(b.home); b.t = -1; }
    for (let c = 0; c < this.board.n; c++) if (s.c[c] < WALL) {
      const t = by.get(s.c[c] & ID)!; const moved = t.cell !== c;
      t.cell = c; t.held = false; t.hx = t.hz = t.hox = t.hoz = 0;
      const up = !(s.c[c] & FACE);
      if (snap) { t.q.length = 0; t.x = this.cx(c); t.z = this.cz(c); t.vx = t.vz = 0; if (up !== t.faceUp) { t.faceUp = up; this.swapFaces(t); } }
      else if (moved) {
        if (t.q.some((w) => w.flip)) { const n = t.q.filter((w) => w.flip).length; if (n % 2) { t.faceUp = !t.faceUp; this.swapFaces(t); } }
        t.q = [{ x: this.cx(c), z: this.cz(c), ox: 0, oz: 0, sx: t.x, sz: t.z, ice: false, flip: up !== t.faceUp, v: 0, snd: 0.35, n: t.q[0]?.n ?? this.seq, g: this.gest }]; t.seq = this.seq; // one place in the order for all of them: they pass together
      }
      // same cell, other face: a loop of moves can bring a tile home turned over
      else if ((t.q.filter((w) => w.flip).length % 2 ? !t.faceUp : t.faceUp) !== up) { t.faceUp = !t.faceUp; this.swapFaces(t); }
    }
    this.clearHint();
    this.activeBlank = s.c[this.activeBlank] === EMPTY ? this.activeBlank : s.c.lastIndexOf(EMPTY);
    this.commit(s);
  }
  private refresh(first: boolean) {
    const s = this.state;
    for (const t of this.tiles) {
      const p = this.lv.pieces[t.id];
      if (first) t.glow = 0;
      if (p.lock && !(t.v & FLAG)) t.bandK = Math.max(t.bandK, 1);
      if (t.fuse) { const out = t.flag; this.drawFuse(t, Math.max(0, p.fuse! - s.t - Math.round(this.burnt)), p.fuse!, out); }
    }
    if (this.lv.tracks) {
      const lit = new Set<number>(); for (const tr of this.lv.tracks) for (const c of this.board.trace(s.c, tr).cells) lit.add(c);
      for (const t of this.tiles) t.rail = lit.has(t.cell) ? 1 : 0;
    }
    if (this.cursorOn && !this.sel) this.placeCursor();
  }

  // ---------- input ----------
  pointerDown(px: number, py: number, id: number): boolean {
    if (!this.enabled || this.drag) return false;
    if (this.sel) { const p = this.stage.pick(px, py, TH); if (!p) return false; const x = Math.round(p.x + (this.w - 1) / 2), y = Math.round(p.z + (this.h - 1) / 2); if (x < 0 || y < 0 || x >= this.w || y >= this.h) return false; this.selOk(y * this.w + x); return true; }
    const p = this.stage.pick(px, py, TH); if (!p) return false;
    const x = Math.round(p.x + (this.w - 1) / 2), y = Math.round(p.z + (this.h - 1) / 2);
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return false;
    const t = this.tileAt(y * this.w + x); if (!t) return false;
    const now = performance.now();
    this.drag = { tile: t, id, sx: p.x, sz: p.z, px: p.x, pz: p.z, axis: -1, moved: 0, t: now, vel: 0, lp: 0, lt: now, off: 0 };
    this.showCursor(false);
    this.ev.onGrab(); this.stage.invalidate();
    return true;
  }
  /** Free cells ahead of a tile once everything between is pushed together. 0 when something cannot move. */
  private room(cell: number, dir: number): { max: number; ahead: { t: Tile; slack: number }[] } {
    const ahead: { t: Tile; slack: number }[] = []; const c = this.state.c; let gaps = 0, q = cell, max = 0;
    for (let i = 0; i < 12; i++) {
      q = this.board.nb[q * 4 + dir]; if (q < 0 || q === cell || c[q] === WALL) break;
      if (c[q] === EMPTY) { gaps++; max = gaps; continue; }
      if (!this.board.movable(c[q])) break;
      ahead.push({ t: this.tileAt(q)!, slack: gaps });
    }
    return { max, ahead: ahead.filter((a) => a.slack < max) };
  }
  pointerMove(px: number, py: number, id: number) {
    const d = this.drag; if (!d || d.id !== id) return; if (!this.enabled) { this.cancelDrag(); return; }
    const p = this.stage.pick(px, py, TH); if (!p) return;
    d.px = p.x; d.pz = p.z;
    const dx = p.x - d.sx, dz = p.z - d.sz; d.moved = Math.max(d.moved, Math.hypot(dx, dz));
    const c = this.state.c;
    if (!this.board.movable(c[d.tile.cell])) { if (d.moved > 0.12) { d.tile.hx = clamp(dx * 0.05, 0.02); d.tile.hz = clamp(dz * 0.05, 0.02); d.tile.held = true; } this.stage.invalidate(); return; }
    // choose an axis: the one the finger prefers, if the tile can go there
    if (d.axis < 0 || Math.abs(d.off) < 0.06) {
      if (Math.hypot(dx, dz) < 0.035) return;
      const canX = this.room(d.tile.cell, 0).max + this.room(d.tile.cell, 2).max > 0, canZ = this.room(d.tile.cell, 1).max + this.room(d.tile.cell, 3).max > 0;
      const wantX = Math.abs(dx) >= Math.abs(dz);
      const axis = wantX ? (canX ? 0 : canZ && Math.abs(dz) > 0.12 ? 1 : 0) : canZ ? 1 : canX && Math.abs(dx) > 0.12 ? 0 : 1;
      if (axis !== d.axis) { this.releaseHeld(); d.axis = axis; }
    }
    this.applyDrag();
  }
  private releaseHeld() { for (const t of this.tiles) if (t.held) { const d0 = Math.hypot(t.hx, t.hz); if (d0 > 0.03 && (t.hox || t.hoz || this.lv.pieces[t.id].flip)) t.back = { d0, k: Math.min(1, d0), dir: t.dir, ox: t.hox, oz: t.hoz }; t.x += t.hx; t.z += t.hz; t.held = false; t.hx = t.hz = 0; t.hox = t.hoz = 0; if (!t.q.length) t.q.push({ x: this.cx(t.cell), z: this.cz(t.cell), ox: 0, oz: 0, sx: t.x, sz: t.z, ice: false, flip: false, v: 0, snd: 0, n: ++this.seq, g: this.gest }); } }
  /** Taken by the finger before its slide was over: whatever that slide still had to do happens now. */
  private settle(t: Tile) {
    const q = t.q.splice(0); if (q.filter((w) => w.flip).length % 2) { t.faceUp = !t.faceUp; this.swapFaces(t); } const real = q.filter((w) => w.snd); if (!real.length) return;
    for (const w of real) { if (w.flip) this.ev.onLand('flip', 0.4, t.v, t.cell); if (w.ox || w.oz) this.ev.onLand('gate', 0.6, t.v, t.cell); }
    this.ev.onLand('hit', 0.3, t.v, t.cell); if (this.lv.pieces[t.id].home && this.board.isHome(t.cell, t.v)) { t.glow = Math.max(t.glow, 0.75); this.ev.onLand('home', 0.4, t.v, t.cell); }
  }
  /** Lets go of whatever the finger holds, without a move. */
  cancelDrag() { if (!this.drag) return; this.drag = null; this.releaseHeld(); this.stage.invalidate(true); }
  private applyDrag() {
    const d = this.drag!; const horiz = d.axis === 0;
    let o = horiz ? d.px - d.sx : d.pz - d.sz;
    const dir = horiz ? (o >= 0 ? 0 : 2) : (o >= 0 ? 1 : 3); const sg = o >= 0 ? 1 : -1; const a = Math.abs(o);
    const { max, ahead } = this.room(d.tile.cell, dir);
    const now = performance.now();
    const off = a <= max ? a : max + 0.05 * (1 - Math.exp(-(a - max) * 1.6)) * (max ? 0.5 : 1); // a wall is a wall, with a hair of give
    if (now > d.lt) { const v = (o - d.lp) / ((now - d.lt) / 1000); d.vel = d.vel * 0.55 + v * 0.45; d.lp = o; d.lt = now; }
    const touched = new Set<Tile>();
    const put = (t: Tile, s: number) => { touched.add(t); if (!t.held) { t.held = true; t.vx = t.vz = 0; this.settle(t); t.x = this.cx(t.cell); t.z = this.cz(t.cell); } t.hx = horiz ? sg * s : 0; t.hz = horiz ? 0 : sg * s; t.dir = dir; this.twinFor(t, dir, s); };
    const speed = Math.abs(off - Math.abs(d.off));
    put(d.tile, off);
    for (const x of ahead) if (off > x.slack) put(x.t, off - x.slack);
    for (const t of this.tiles) if (t.held && !touched.has(t)) { t.held = false; t.hx = t.hz = 0; t.x = this.cx(t.cell); t.z = this.cz(t.cell); if (t.twin) t.twin.visible = false; }
    this.slideSmooth = Math.max(this.slideSmooth, Math.min(1, speed * 7));
    d.off = sg * off;
    this.stage.invalidate(true);
    if (max > 0) {
      const ice = this.lv.pieces[d.tile.id].ice || ahead.some((x) => off > x.slack && this.lv.pieces[x.t.id].ice);
      if (off >= max - 0.012 || (ice && off > 0.4)) this.commitDrag(dir, ice ? Math.max(1, Math.round(off)) : max, true);
    }
  }
  private twinFor(t: Tile, dir: number, s: number) {
    if (!t.twin) return;
    const k = Math.ceil(s - 1e-3); if (k < 1) { t.hox = t.hoz = 0; return; }
    const to = this.board.at(t.cell, dir, k); if (to < 0) { t.hox = t.hoz = 0; return; }
    t.hox = this.cx(to) - (this.cx(t.cell) + DX[dir] * k); t.hoz = this.cz(to) - (this.cz(t.cell) + DY[dir] * k);
  }
  private commitDrag(dir: number, k: number, keep: boolean) {
    const d = this.drag!; const { ahead } = this.room(d.tile.cell, dir);
    const list = [{ t: d.tile, slack: 0 }, ...ahead].filter((x) => k > x.slack).reverse();
    const moves: Move[] = list.map((x) => ({ cell: x.t.cell, dir, dist: k - x.slack }));
    const held = list.map((x) => ({ t: x.t, hx: x.t.hx, hz: x.t.hz }));
    const vel = clamp(d.vel, 16);
    const tile = d.tile;
    this.ev.onMoves(moves); // → play()
    for (const h of held) { h.t.x = h.t.q.length ? h.t.q[h.t.q.length - 1].sx + h.hx : h.t.x; h.t.z = h.t.q.length ? h.t.q[h.t.q.length - 1].sz + h.hz : h.t.z; h.t.held = false; h.t.hx = h.t.hz = 0; if (dir === 0 || dir === 2) h.t.vx = vel; else h.t.vz = vel; }
    if (this.drag !== d) return;
    if (keep && this.enabled && !this.lv.pieces[tile.id].ice) { d.sx = d.px; d.sz = d.pz; d.off = 0; d.axis = -1; d.lp = 0; d.vel = 0; d.moved = 1; } else this.drag = null;
  }
  pointerUp(id: number, cancel = false) {
    const d = this.drag; if (!d || d.id !== id) return; if (!this.enabled) { this.cancelDrag(); return; }
    const t = d.tile, c = this.state.c;
    if (!cancel && d.moved < 0.10 && performance.now() - d.t < 600) { this.drag = null; this.releaseHeld(); this.tap(t.cell, d.px - this.cx(t.cell), d.pz - this.cz(t.cell)); return; }
    if (!this.board.movable(c[t.cell])) { this.drag = null; this.releaseHeld(); if (d.moved > 0.2) { this.ev.onBlocked(t.cell); this.shake(t.cell); } return; }
    if (d.axis >= 0 && !cancel) {
      if (performance.now() - d.lt > 90) d.vel = 0;
      const o = d.off, dir = d.axis === 0 ? (o >= 0 ? 0 : 2) : (o >= 0 ? 1 : 3); const { max } = this.room(t.cell, dir);
      const v = d.vel * Math.sign(o || 1); const proj = Math.abs(o) + v * 0.07;
      const k = Math.min(max, Math.max(proj > 0.34 ? 1 : 0, Math.round(proj)));
      if (k > 0 && !(v < -2.5)) { this.commitDrag(dir, k, false); this.drag = null; return; }
      if (!max && d.moved > 0.25) this.ev.onBlocked(t.cell);
    }
    this.drag = null; this.releaseHeld(); this.stage.invalidate(true);
  }
  get dragging() { return !!this.drag; }
  /** Tap: push the run toward the nearest gap; the tapped side decides when there are two. */
  tap(cell: number, fx = 0, fz = 0) {
    if (!this.enabled) return;
    let best: { run: number[]; dir: number; s: number } | null = null;
    for (let d = 0; d < 4; d++) {
      const run = pushRun(this.board, this.state.c, cell, d); if (!run) continue;
      const s = run.length * 10 - (DX[d] * fx + DY[d] * fz) * 4; if (!best || s < best.s) best = { run, dir: d, s };
    }
    if (!best) { this.shake(cell); this.ev.onBlocked(cell); return; }
    this.ev.onMoves(best.run.map((c) => ({ cell: c, dir: best!.dir, dist: 1 })));
  }
  /** Arrow keys: a tile travels in that direction into the active gap. */
  arrow(dir: number): boolean {
    if (!this.enabled || this.activeBlank < 0) return false;
    this.showCursor(true);
    const c = this.state.c; let q = this.activeBlank, k = 0;
    for (;;) { q = this.board.nb[q * 4 + opp(dir)]; k++; if (q < 0 || k > 8 || c[q] === WALL) { this.bump(dir); return false; } if (c[q] !== EMPTY) break; }
    if (!this.board.movable(c[q])) { this.shake(q); this.ev.onBlocked(q); return false; }
    this.ev.onMoves([{ cell: q, dir, dist: k }]);
    return true;
  }
  private bump(dir: number) { const b = this.cursor; b.position.x += DX[dir] * 0.05; b.position.z += DY[dir] * 0.05; this.ev.onBlocked(this.activeBlank); this.stage.invalidate(); setTimeout(() => this.placeCursor(), 70); }
  nextBlank(): boolean {
    const bl: number[] = []; this.state.c.forEach((v, i) => { if (v === EMPTY) bl.push(i); });
    this.showCursor(true);
    if (bl.length < 2) return false;
    this.activeBlank = bl[(bl.indexOf(this.activeBlank) + 1) % bl.length]; this.placeCursor(); return true;
  }
  showCursor(on: boolean) { this.cursorOn = on; this.cursor.visible = on; if (on) this.placeCursor(); this.stage.invalidate(); }
  private placeCursor() { if (this.activeBlank >= 0) this.cursor.position.set(this.cx(this.activeBlank), 0.012, this.cz(this.activeBlank)); this.stage.invalidate(); }
  shake(cell: number) { const t = this.tileAt(cell); if (t) { t.shake = 1; this.stage.invalidate(); } }

  /** Pulsing pointer from a tile to where it should go. */
  hintOf: { m: Move; ghost: boolean } | null = null; private land: THREE.Mesh | null = null;
  showHint(m: Move, ghost = false) {
    this.clearHint(); this.hintOf = { m, ghost };
    const g = new THREE.PlaneGeometry(0.9, 0.9); g.rotateX(-Math.PI / 2); const mat = new THREE.MeshBasicMaterial({ map: ghost ? touchTexture() : arrowTexture(), transparent: true, depthWrite: false, depthTest: false, toneMapped: false, color: ghost ? 0xffffff : new THREE.Color(this.theme.accent).lerp(new THREE.Color(0xffffff), 0.45) });
    const mesh = new THREE.Mesh(g, mat); mesh.renderOrder = 11; if (!ghost) mesh.rotation.y = [0, -Math.PI / 2, Math.PI, Math.PI / 2][m.dir];
    const a = new THREE.Vector3(this.cx(m.cell), TH + 0.05, this.cz(m.cell)); const b = a.clone().add(new THREE.Vector3(DX[m.dir] * m.dist, 0, DY[m.dir] * m.dist));
    if (!ghost) { // the arrow leaves from the tile's edge, so the number stays readable; a frame marks where the tile will stop
      a.x += DX[m.dir] * 0.42; a.z += DY[m.dir] * 0.42; b.set(a.x + DX[m.dir] * 0.26, a.y, a.z + DY[m.dir] * 0.26);
      const to = this.board.at(m.cell, m.dir, m.dist); if (to >= 0) { const sp = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: landTexture(), transparent: true, depthWrite: false, toneMapped: false, color: mat.color })); sp.position.set(this.cx(to), 0.02, this.cz(to)); sp.renderOrder = 10; this.root.add(sp); this.land = sp; }
    }
    mesh.position.copy(a); this.root.add(mesh); this.hint = { mesh, a, b, t: 0, ghost }; this.stage.invalidate();
  }
  /** A dialog lies over the board: the pointer waits. */
  hintVisible(on: boolean) { if (this.hint) { this.hint.mesh.visible = on; if (this.land) this.land.visible = on; this.stage.invalidate(); } }
  clearHint() { this.hintOf = null; if (this.land) { this.root.remove(this.land); (this.land.material as THREE.Material).dispose(); this.land = null; } if (this.hint) { this.root.remove(this.hint.mesh); this.hint.mesh.geometry.dispose(); (this.hint.mesh.material as THREE.Material).dispose(); this.hint = null; } }

  /** A finished picture gets the piece that was left out of the box: it drops into the last gap. */
  private lastBits: { mesh: THREE.Mesh; mat: SurfMat; cell: number; in: boolean }[] = [];
  private addLast() {
    if (!this.opts.pic || this.lastBits.length) return; const plain = Math.max(0, this.lv.pieces.findIndex((p) => !p.ice && !p.fuse && !p.flip && !p.lock && !p.bolt));
    for (let c = 0; c < this.board.n; c++) if (this.state.c[c] === EMPTY) { const mat = this.tileMaterial(plain); mat.u.uOff.value.set(this.cx(c), this.cz(c)); const mesh = new THREE.Mesh(tileGeo(), mat); mesh.castShadow = mesh.receiveShadow = true; mesh.visible = false; this.root.add(mesh); this.lastBits.push({ mesh, mat, cell: c, in: false }); }
  }
  private dropLast(t: number) {
    this.lastBits.forEach((b, i) => { const k = clamp01((t - 0.12 - i * 0.1) / 0.3); b.mesh.visible = k > 0; b.mesh.position.set(this.cx(b.cell), TH / 2 + 0.004 + 1.5 * (1 - k * k), this.cz(b.cell)); if (k >= 1 && !b.in) { b.in = true; const n = this.tiles.find((x) => !this.lv.pieces[x.id].ice) || this.tiles[0]; this.ev.onLand('hit', 0.9, n.v, b.cell); if (!this.stage.reduced) this.stage.kick.y -= 0.8; } });
  }
  private clearLast() { for (const b of this.lastBits) { this.root.remove(b.mesh); b.mat.dispose(); } this.lastBits = []; }

  celebrate(): Promise<void> {
    this.clearHint(); this.showCursor(false); this.addLast(); if (this.stage.reduced) this.dropLast(9);
    return new Promise((res) => {
      this.wave = 0; this.waveDone = res;
      for (const [i, ball] of this.balls.entries()) {
        const tr = this.lv.tracks![i], cells = this.board.trace(this.state.c, tr).cells; const P: THREE.Vector3[] = [ball.mesh.position.clone()];
        // the ball keeps to the rails: straight across, or a quarter circle around the corner, just as they are drawn
        let side = tr.from[1]; const at = (c: number, dx: number, dz: number) => new THREE.Vector3(this.cx(c) + dx, TH + 0.15, this.cz(c) + dz);
        cells.forEach((c, i) => {
          const n = cells[i + 1], out = n === undefined ? tr.to[1] : [0, 1, 2, 3].find((d) => this.board.grid[c * 4 + d] === n) ?? opp(side); const a = [DX[side] / 2, DY[side] / 2], b = [DX[out] / 2, DY[out] / 2], turn = out !== opp(side);
          for (let k = i ? 1 : 0; k <= 8; k++) { const q = k / 8, u = q * Math.PI / 2, ca = 1 - Math.sin(u), cb = 1 - Math.cos(u); P.push(turn ? at(c, a[0] * ca + b[0] * cb, a[1] * ca + b[1] * cb) : at(c, a[0] * (1 - 2 * q), a[1] * (1 - 2 * q))); }
          side = opp(out);
        });
        P.push(new THREE.Vector3(this.cx(tr.to[0]) + DX[tr.to[1]] * 0.75, FRAME_H + 0.2, this.cz(tr.to[0]) + DY[tr.to[1]] * 0.75));
        ball.path = new THREE.CatmullRomCurve3(P, false, 'catmullrom', 0.5).getSpacedPoints(160); ball.t = 0;
      }
      if (!this.stage.reduced) this.burst();
      this.stage.invalidate(true);
    });
  }
  /** How many waves the celebration has: more than one closes a world. */
  grand = 1;
  skipCelebration() { if (this.waveDone) { this.grand = 1; this.dropLast(9); this.stage.invalidate(true); const f = this.waveDone; this.waveDone = null; this.wave = -1; for (const b of this.balls) if (b.t >= 0 && b.path.length) { b.mesh.position.copy(b.path[b.path.length - 1]); b.t = -1; } for (const t of this.tiles) t.hop = 0; f(); } }
  burst(n = 90) {
    const p = this.dust.geometry.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < n; i++) { p.setXYZ(i, (Math.random() - 0.5) * this.w, 0.35, (Math.random() - 0.5) * this.h); this.dustV[i * 3] = (Math.random() - 0.5) * 1.6; this.dustV[i * 3 + 1] = 1.2 + Math.random() * 2.8; this.dustV[i * 3 + 2] = (Math.random() - 0.5) * 1.6; }
    p.needsUpdate = true; this.dust.visible = true; this.dustLife = 1;
  }
  setStreak(n: number) { this.streak = n; }
  pulse(cell: number, k = 1) { const t = this.tileAt(cell); if (t) { t.glow = Math.max(t.glow, k); this.stage.invalidate(); } }
  burn(): void { for (const t of this.tiles) if (t.fuse && !(t.v & FLAG)) { t.shake = 1.6; if (this.lv.pieces[t.id].fuse! - this.state.t > 0) t.glow = 2; } if (!this.stage.reduced) this.burst(60); }

  // ---------- frame ----------
  private tick = (dt: number, now: number): boolean => {
    let live = false, slide = 0, move = false;
    const reduced = this.stage.reduced;
    const order = this.tiles.filter((t) => t.q.length).sort((a, b) => a.q[0].n - b.q[0].n);
    for (const t of order) {
      live = move = true;
      const steps = Math.max(1, Math.ceil(dt / 0.004)), h = dt / steps;
      for (let i = 0; i < steps && t.q.length; i++) this.step(t, h);
      slide = Math.max(slide, Math.hypot(t.vx, t.vz) / 14);
    }
    this.slideSmooth = Math.max(this.slideSmooth * Math.exp(-dt * 16), slide);
    this.ev.onSlide(this.slideSmooth);
    if (this.slideSmooth > 0.01) live = true;
    if (this.wave >= 0) {
      live = true; this.wave += dt * (reduced ? 2.5 : 1); if (this.lastBits.some((b) => !b.in)) this.dropLast(this.wave);
      const end = this.balls.length ? 1.75 : 1.05;
      for (const t of this.tiles) { const k = (this.wave - (this.cx(t.cell) + this.cz(t.cell) + (this.w + this.h) / 2) * 0.055) / 0.42; t.hop = k > 0 && k < 1 && !reduced ? Math.sin(k * Math.PI) * 0.16 : 0; if (k > 0 && k < 1) t.glow = Math.max(t.glow, Math.sin(k * Math.PI) * 1.5); }
      move = true;
      if (this.wave > end && this.grand > 1 && !reduced) { this.grand--; this.wave = 0; this.burst(); } else if (this.wave > end) { this.wave = -1; const f = this.waveDone; this.waveDone = null; f?.(); }
    }
    for (const b of this.balls) if (b.t >= 0) {
      live = move = true; b.t = Math.min(1, b.t + dt / 1.35); const e = b.t * b.t * (3 - 2 * b.t), P = b.path; b.mesh.position.copy(P[Math.min(P.length - 1, Math.floor(e * (P.length - 1)))]); if (b.t >= 1) b.t = -1;
    }
    if (this.dustLife > 0) {
      live = true; this.dustLife -= dt * 0.75; const p = this.dust.geometry.attributes.position as THREE.BufferAttribute; const V = this.dustV;
      for (let i = 0; i < p.count; i++) { V[i * 3 + 1] -= 4.2 * dt; p.setXYZ(i, p.getX(i) + V[i * 3] * dt, p.getY(i) + V[i * 3 + 1] * dt, p.getZ(i) + V[i * 3 + 2] * dt); }
      p.needsUpdate = true; (this.dust.material as THREE.PointsMaterial).opacity = Math.max(0, this.dustLife); if (this.dustLife <= 0) this.dust.visible = false;
    }
    if (this.turnT >= 0) { live = move = true; this.turnT += dt; if (this.turnT > 2) this.turnT = -1; }
    if (this.burnT >= 0) {
      live = true; const a = this.burnT, b = this.burnT += dt, n = Math.max(...this.lv.pieces.map((p) => p.fuse || 0)); this.burnt = b < 0.3 ? 0 : b < 1.5 ? n * (b - 0.3) / 1.2 : b < 2.1 ? n : b < 2.5 ? n * (2.5 - b) / 0.4 : 0;
      if (a < 1.5 && b >= 1.5) for (const t of this.tiles) if (t.fuse) { t.shake = reduced ? 0 : 1.2; t.glow = 1.6; } if (b >= 2.5) this.burnT = -1; this.refresh(false);
    }
    if (this.hint) {
      live = true; const H = this.hint; H.t += dt; const per = H.ghost ? 1.5 : 1.1, k = (H.t % per) / per; const e = clamp01((k - 0.18) / 0.5); const s = e * e * (3 - 2 * e);
      H.mesh.position.lerpVectors(H.a, H.b, s); if (this.land) (this.land.material as THREE.MeshBasicMaterial).opacity = 0.55 + 0.4 * Math.sin(k * Math.PI); (H.mesh.material as THREE.MeshBasicMaterial).opacity = clamp01(k / 0.12) * clamp01((1 - k) / 0.22) * 0.95; const sc = H.ghost ? 1.15 - 0.25 * clamp01(k / 0.15) : 1; H.mesh.scale.set(sc, 1, sc);
    }
    if (this.cloth) { live = true; this.cloth += dt; const k = clamp01(this.cloth / 0.42), u = (this.table.material as SurfMat).u.uWipe; u.value = k < 1 ? 9 - 23 * k * (2 - k) : -99; if (k >= 1) this.cloth = 0; }
    if (Math.abs(this.slideTo - this.slideX) > 0.004) { this.slideX += (this.slideTo - this.slideX) * (1 - Math.exp(-dt * (this.slideTo ? 9 : 13))); this.put(this.slideX); live = move = true; if (this.slideDone && this.slideX < -9.5 && (this.out += dt) > 0.4) { const f = this.slideDone; this.slideDone = null; f(); return false; } } else if (this.slideX !== this.slideTo) { this.slideX = this.slideTo; this.put(this.slideTo); live = move = true; }
    if (this.cursorOn) (this.cursor.material as THREE.MeshBasicMaterial).opacity = 0.9;
    const L = this.lv.pieces; const st = this.state;
    for (const t of this.tiles) {
      const p = L[t.id];
      // height: lifts a little under the finger, dips when it locks home
      const ty = (t.held && this.drag?.tile === t ? 0.035 : 0) + t.hop; t.vy += ((ty - t.y) * 900 - t.vy * 44) * Math.min(dt, 0.02); t.y += t.vy * Math.min(dt, 0.02); if (Math.abs(ty - t.y) > 0.0005 || Math.abs(t.vy) > 0.004) { live = move = true; } else t.y = ty;
      if (t.wait) { live = true; if (!t.wait.by.q.length || (t.wait.d += dt * 0.12) > 0.06) t.wait.d += dt; if (t.wait.d > 0.06) { t.wait = null; t.flag = true; this.refresh(false); if (p.lock) t.vy += 0.9; this.ev.onLand(p.lock ? 'unlock' : 'quench', 0.6, t.v, t.cell); } }
      if (t.shake > 0) { t.shake = Math.max(0, t.shake - dt * 4.2); live = move = true; }
      const sh = t.shake > 0 ? Math.sin(t.shake * 26) * 0.022 * t.shake : 0;
      t.glow *= Math.exp(-dt * 3.6); if (t.glow < 0.01) t.glow = 0; else live = true;
      if (Math.abs(t.glowT - t.rail) > 0.01) { t.glowT += (t.rail - t.glowT) * (1 - Math.exp(-dt * 11)); live = true; }
      let x = t.x + t.hx, z = t.z + t.hz, rot = 0, ax = 0;
      // let go half-way: the turn, and the half that shows at the far gate, go back together with the slide
      if (t.back) { const w = t.q[0]; if (t.held || !w || w.flip || w.ox || w.oz) t.back = null; else t.back.k = Math.min(t.back.k, Math.min(1, t.back.d0) * clamp01(Math.hypot(t.x - w.x, t.z - w.z) / t.back.d0)); }
      // turning over
      if (p.flip) {
        let k = 0, dir = t.dir; const w = t.q[0];
        if (t.held) k = Math.min(1, Math.hypot(t.hx, t.hz)); else if (w?.flip) k = clamp01(Math.hypot(t.x - w.sx, t.z - w.sz) / Math.max(0.001, Math.min(1, Math.hypot(w.x - w.sx, w.z - w.sz)))); else if (t.back) { k = t.back.k; dir = t.back.dir; } else if (this.turnT >= 0 && !w) { const a = clamp01((this.turnT - 0.25) / 0.5) - clamp01((this.turnT - 1.4) / 0.5); k = a * a * (3 - 2 * a); dir = 0; }
        if (k > 0) { if (w && !t.back) dir = Math.abs(w.x - w.sx) > Math.abs(w.z - w.sz) ? (w.x > w.sx ? 0 : 2) : w.z > w.sz ? 1 : 3; rot = k * Math.PI; ax = dir; t.mat.u.uMir.value.set(dir === 0 || dir === 2 ? 1 : 0, dir === 1 || dir === 3 ? 1 : 0); }
      }
      const lift = rot ? Math.sin(rot) * 0.40 : 0;
      t.mesh.position.set(x + sh, TH / 2 + t.y + lift + 0.004, z);
      if (p.flip) { t.mesh.rotation.set(ax === 1 ? rot : ax === 3 ? -rot : 0, 0, ax === 0 ? -rot : ax === 2 ? rot : 0); }
      if (t.twin) { const w = t.q[0]; const ox = t.held ? t.hox : t.back ? t.back.ox : w ? w.ox : 0, oz = t.held ? t.hoz : t.back ? t.back.oz : w ? w.oz : 0; const on = !!(ox || oz); t.twin.visible = on; if (on) { t.twin.position.set(x + ox, t.mesh.position.y, z + oz); t.twin.rotation.copy(t.mesh.rotation); } }
      // light
      const home = p.home && this.board.isHome(t.cell, t.v) ? 1 : 0;
      const pale = p.ice || (p.flip ? t.faceUp : !p.fuse && !p.lock && ['marble', 'ceramic'].includes(this.theme.tile)); // light on a light tile would wash its number out, so there the edge shines instead
      const g = (t.glow * 0.9 + t.glowT * 0.55) * (p.ice ? 0.03 : pale ? 0.12 : 1); const u = t.mat.u; (u.uGlow.value as THREE.Color).copy(this.homeGlow).multiplyScalar(g);
      (u.uRim.value as THREE.Color).copy(this.homeGlow).multiplyScalar(t.glow * (pale ? 0.10 : 0.20) + (p.key ? 0.05 : 0) + (this.xray && home ? 0.2 : 0)); if (this.xray && home && !t.home) t.home = this.ring(t); if (t.home) t.home.visible = this.xray && !!home;
      if (p.fuse) { const out = t.flag, ash = st.dead && !out && p.fuse - st.t <= 0; const dm = u.uDim.value as number, dt2 = ash ? 0.3 : 1; if (Math.abs(dm - dt2) > 0.01) { u.uDim.value = dm + (dt2 - dm) * (1 - Math.exp(-dt * 9)); live = true; } else u.uDim.value = dt2; const heat = out || ash ? 0 : 0.35 + 0.65 * clamp01((st.t + this.burnt) / p.fuse); const cur = u.uEmber.value as number; const next = cur + (heat - cur) * (1 - Math.exp(-dt * 5)); if (Math.abs(next - heat) > 0.01) { u.uEmber.value = next; live = true; } else u.uEmber.value = heat; }
      if (t.bands) { const open = t.flag ? 0 : 1; if (Math.abs(t.bandK - open) > 0.003) { t.bandK += (open - t.bandK) * (1 - Math.exp(-dt * 9)); live = move = true; } else t.bandK = open; const k = t.bandK; t.bands.visible = k > 0.02; t.bands.scale.set(Math.max(0.01, k), 1, Math.max(0.01, k)); t.bands.rotation.y = (1 - k) * 1.6; t.bands.position.y = (1 - k) * 0.12; }
    }
    if (move || this.drag) { const tl = this.floorMat.u.uTiles.value as THREE.Vector2[]; this.tiles.forEach((t, i) => tl[i].set(t.x + t.hx, t.z + t.hz)); this.stage.invalidate(true); }
    void now;
    return live;
  };
  private step(t: Tile, h: number) {
    const w = t.q[0]; const horiz = Math.abs(w.x - t.x) > Math.abs(w.z - t.z) ? true : Math.abs(w.x - w.sx) > Math.abs(w.z - w.sz);
    const more = t.q.length > 1; const om = (w.ice ? 26 : 38) * (1 + 0.5 * Math.min(6, this.gest - w.g)), ze = 0.92;
    const px = t.x, pz = t.z;
    const lim = w.ice ? 13 : 30;
    t.vx += (om * om * (w.x - t.x) - 2 * ze * om * t.vx) * h; t.vz += (om * om * (w.z - t.z) - 2 * ze * om * t.vz) * h;
    t.vx = clamp(t.vx, lim); t.vz = clamp(t.vz, lim);
    let nx = t.x + t.vx * h, nz = t.z + t.vz * h;
    // moves happen in the order they were made: a later one waits until the earlier ones have left, or are through, its way
    if (!w.ox && !w.oz) for (const o of this.tiles) if (o !== t && o.q.length && o.q[0].n < w.n) {
      for (let k = -1; k < o.q.length && (k < 0 || o.q[k].n < w.n); k++) {
        const ox = k < 0 ? o.x : o.q[k].x + o.q[k].ox, oz = k < 0 ? o.z : o.q[k].z + o.q[k].oz, ddx = nx - ox, ddz = nz - oz;
        if (Math.abs(ddx) >= TILE || Math.abs(ddz) >= TILE) continue;
        if (horiz) { if (Math.abs(ddx) >= Math.abs(px - ox)) continue; const e = ox + (Math.sign(px - ox) || -1) * TILE; nx = Math.abs(px - ox) < TILE ? px : e; t.vx = k < 0 && nx === e ? o.vx : 0; }
        else { if (Math.abs(ddz) >= Math.abs(pz - oz)) continue; const e = oz + (Math.sign(pz - oz) || -1) * TILE; nz = Math.abs(pz - oz) < TILE ? pz : e; t.vz = k < 0 && nz === e ? o.vz : 0; }
      }
    }
    t.x = nx; t.z = nz;
    const sp = Math.hypot(t.vx, t.vz); w.v = Math.max(w.v, sp);
    const rem = horiz ? (w.x - t.x) * Math.sign(w.x - w.sx || 1) : (w.z - t.z) * Math.sign(w.z - w.sz || 1);
    const near = Math.abs(w.x - t.x) + Math.abs(w.z - t.z);
    if (more ? near < 0.14 : near < 0.008 || (rem < 0 && sp > 0.4) || (near < 0.02 && sp < 0.5)) {
      t.q.shift();
      t.x = w.x + w.ox; t.z = w.z + w.oz;
      if (!t.q.length) { t.vx = t.vz = 0; }
      if (w.flip) { t.faceUp = !t.faceUp; this.swapFaces(t); if (w.snd) this.ev.onLand('flip', 0.6, t.v, t.cell); }
      if (w.snd) {
        const dist = Math.hypot(w.x - w.sx, w.z - w.sz); const pow = Math.min(1, 0.25 + w.v / 26) * w.snd * (w.ice ? 0.5 + 0.35 * dist : 1);
        this.ev.onLand('hit', pow, t.v, t.cell);
        if (w.ox || w.oz) this.ev.onLand('gate', 0.8, t.v, t.cell);
        if (!this.stage.reduced) { const s = pow * 1.1; if (horiz) this.stage.kick.x += Math.sign(w.x - w.sx) * -s; else this.stage.kick.y += Math.sign(w.z - w.sz) * -s; }
        if (!t.q.length && this.lv.pieces[t.id].home && this.board.isHome(t.cell, t.v)) { t.glow = Math.max(t.glow, 0.75 + Math.min(1.2, this.streak * 0.12)); t.vy = -0.5; this.ev.onLand('home', pow, t.v, t.cell); }
      }
    }
  }
  /** Slide the whole tray in from the side, or out and away. */
  private put(s: number) { const [x, z] = slideAt(s); this.root.position.x = x; this.root.position.z = z; if (this.lv.gates?.length) for (const t of this.tiles) { t.mat.u.uPos.value.set(x, z); t.twinMat?.u.uPos.value.set(x, z); } for (const b of this.lastBits) b.mat.u.uPos.value.set(x, z); this.floorMat.u.uPos.value.set(x, z); (this.table.material as SurfMat).u.uPos.value.set(x, z); }
  private trim!: SurfMat;
  /** The metal line in the frame glows like a coal, 0 to 1. */
  ember(k: number) { (this.trim.u.uRim.value as THREE.Color).setRGB(3.4 * k, 0.75 * k, 0.12 * k); this.stage.invalidate(); }
  /** The new cloth comes in with the new tray. */
private cloth = 0; private fresh = false; get newCloth() { return this.cloth > 0; }
  private out = 0;
  enter() { if (this.stage.reduced) return; if (this.fresh) { this.cloth = 0.001; (this.table.material as SurfMat).u.uWipe.value = 11; } this.slideX = 9; this.slideTo = 0; this.put(9); this.stage.invalidate(true); }
  leave() { this.enabled = false; this.drag = null; this.table.position.y -= 0.006; if (this.stage.reduced) { this.dispose(); return; } this.slideTo = -11.5; this.slideDone = () => this.dispose(); this.stage.invalidate(true); }
  // ---------- choosing a tile (tools) ----------
  select(cb: ((cell: number) => void) | null, frame = true) {
    if (!cb) { this.sel = null; this.cursor.position.y = 0.012; this.showCursor(false); return; }
    const c = this.tiles[Math.floor(this.tiles.length / 2)].cell; this.sel = { cell: c, cb }; if (frame) this.selMark(); else this.showCursor(false); // a finger has chosen nothing yet
  }
  get selecting() { return !!this.sel; }
  private selMark() { const s = this.sel!; this.cursorOn = true; this.cursor.visible = true; this.cursor.position.set(this.cx(s.cell), TH + 0.03, this.cz(s.cell)); this.stage.invalidate(); }
  selMove(dir: number) { const s = this.sel; if (!s) return; let q = this.board.grid[s.cell * 4 + dir]; while (q >= 0 && !this.tileAt(q)) q = this.board.grid[q * 4 + dir]; if (q >= 0) { s.cell = q; this.selMark(); } }
  selOk(cell = this.sel?.cell ?? -1) { const s = this.sel; if (s && this.tileAt(cell)) s.cb(cell); }
  mark(cell: number) { const t = this.tileAt(cell); if (t) { t.glow = 2.4; t.shake = 0.5; if (this.sel) { this.sel.cell = cell; this.selMark(); } this.stage.invalidate(); } }
  /** The game changed the board itself (a tool): new level data, some tiles gone. */
  adopt(lv: Level, s: State) {
    this.lv = lv; this.board = new Board(lv); const ids = new Set<number>(); for (const v of s.c) if (v < WALL) ids.add(v & ID);
    for (let i = this.tiles.length - 1; i >= 0; i--) if (!ids.has(this.tiles[i].id)) { const t = this.tiles[i]; this.tiles.splice(i, 1); const m = t.mesh; let k = 0; const stop = this.stage.add((dt) => { k += dt * 2.6; m.position.y += dt * 5; m.scale.setScalar(Math.max(0.01, 1 - k)); this.stage.invalidate(true); if (k >= 1) { this.root.remove(m); stop(); return false; } return true; }); }
    (this.floorMat.u.uTiles.value as THREE.Vector2[]).forEach((v) => v.set(99, 99)); this.setState(s); this.drag = null;
  }
  private gone = false;
  dispose() {
    if (this.gone) return; this.gone = true;
    this.stage.scene.remove(this.table);
    this.stop(); this.clearHint(); this.stage.scene.remove(this.root); this.disposables.forEach((d) => d.dispose()); this.atlas.dispose(); this.ev.onSlide(0); this.stage.baker.trim();
  }
}

const clamp = (v: number, m: number) => Math.max(-m, Math.min(m, v));
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
let _tg: THREE.BufferGeometry | null = null;
const tileGeo = () => (_tg ||= slabGeometry(TILE, TILE, TH, 0.105, 0.045));
/** at / slab / side attributes for flat planes. */
export function planar(g: THREE.BufferGeometry) {
  const p = g.attributes.position; g.computeBoundingBox(); const b = g.boundingBox!; const at: number[] = [], sl: number[] = [], sd: number[] = [];
  for (let i = 0; i < p.count; i++) { at.push((p.getX(i) - b.min.x) / (b.max.x - b.min.x), (p.getZ(i) - b.min.z) / (b.max.z - b.min.z)); sl.push(p.getX(i), p.getZ(i)); sd.push(0); }
  g.setAttribute('at', new THREE.Float32BufferAttribute(at, 2)); g.setAttribute('slab', new THREE.Float32BufferAttribute(sl, 2)); g.setAttribute('side', new THREE.Float32BufferAttribute(sd, 1));
}
function keyhole() { const s = new THREE.Shape(); s.absarc(0, 0.035, 0.045, -0.35 * Math.PI, 1.35 * Math.PI, false); s.lineTo(-0.045, -0.085); s.lineTo(0.045, -0.085); s.closePath(); return s; }
const texCache = new Map<string, THREE.CanvasTexture>();
function tex(k: string, w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) { let t = texCache.get(k); if (!t) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d')!); t = new THREE.CanvasTexture(c); texCache.set(k, t); } return t; }
export const softDot = () => tex('dot', 64, 64, (g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, '#fff'); r.addColorStop(0.35, 'rgba(255,255,255,.55)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); });
const mouthTexture = () => tex('mouth', 256, 80, (g) => { g.fillStyle = '#fff'; g.beginPath(); g.roundRect(4, 4, 248, 76, [26, 26, 0, 0]); g.fill(); g.fillStyle = '#02030a'; g.filter = 'blur(5px)'; g.beginPath(); g.roundRect(20, 18, 216, 80, [18, 18, 0, 0]); g.fill(); });
const arrowTexture = () => tex('arrow', 256, 256, (g) => { g.lineCap = g.lineJoin = 'round'; const p = () => { g.beginPath(); g.moveTo(62, 128); g.lineTo(186, 128); g.moveTo(138, 76); g.lineTo(190, 128); g.lineTo(138, 180); g.stroke(); }; g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 10; g.strokeStyle = '#1a0f08'; g.lineWidth = 48; p(); g.shadowBlur = 0; g.strokeStyle = '#fff'; g.lineWidth = 28; p(); });
const landTexture = () => tex('land', 256, 256, (g) => { g.lineWidth = 11; g.strokeStyle = '#fff'; g.lineCap = 'round'; g.setLineDash([30, 24]); g.beginPath(); g.roundRect(26, 26, 204, 204, 30); g.stroke(); });
const touchTexture = () => tex('touch', 256, 256, (g) => { const r = g.createRadialGradient(128, 128, 0, 128, 128, 84); r.addColorStop(0, 'rgba(255,255,255,.95)'); r.addColorStop(0.45, 'rgba(255,255,255,.75)'); r.addColorStop(0.7, 'rgba(255,255,255,.22)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 256, 256); g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 7; g.beginPath(); g.arc(128, 128, 78, 0, 7); g.stroke(); });
