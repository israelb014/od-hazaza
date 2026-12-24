// A board on screen, in any mode: input → rules → view, sound, touch, clock, hints and saving.
import { Session, starsFor, starLimits, SessionSave } from '../core/session';
import { Board, EMPTY, FACE, FLAG, ID, Level, Move, WALL, State } from '../core/engine';
import { BoardView } from '../view/board';
import type { Stage } from '../view/stage';
import type { Theme } from '../data/themes';
import { audio, Mat } from '../audio/audio';
import { job } from '../core/pool';
import { P, save } from './save';
import { buzz } from './platform';

export interface PlayHooks { changed(): void; moved?(before: State, ms: Move[], after: State): void; solved(): void; burnt(): void; firstMove?(): void }
export class Play {
  sess: Session; view: BoardView; hints = 0; started = false; paused = false; done = false; base = 0;
  private seen = new Set<number>(); private streak = 0; private lastHome = -1e9; private plan: { key: string; moves: Move[] } | null = null; busy = false;
  sound: Mat;
  constructor(readonly stage: Stage, lv: Level, theme: Theme, readonly hooks: PlayHooks, o: { from?: SessionSave; pic?: HTMLCanvasElement | null; labels?: boolean; ghosts?: boolean; sound?: Mat } = {}) {
    this.sess = o.from ? Session.restore(o.from) : new Session(lv); this.started = this.sess.steps > 0; this.sound = o.sound || theme.sound; audio.setMaterial(this.sound);
    this.view = new BoardView(stage, theme, {
      onMoves: (m) => this.move(m), onSlide: (v) => audio.slide(v), onGrab: () => {}, onBlocked: () => { audio.blocked(); buzz('no'); },
      onLand: (k, pow, v, cell) => this.land(k, pow, v, cell),
    }, this.sess.lv, { pic: o.pic, labels: o.labels, ghosts: o.ghosts });
    this.view.xray = P.set.cb; this.sync(); if (o.from) this.view.setState(this.sess.state, true); if (this.sess.state.dead) { this.view.enabled = false; setTimeout(() => { if (!this.done) hooks.burnt(); }, 0); }
  }
  private sync() { for (let c = 0; c < this.sess.board.n; c++) { const v = this.sess.state.c[c]; if (v < WALL && this.sess.board.isHome(c, v)) this.seen.add(v & ID); } }
  /** Steps the board made by itself (magnet): they do not count as the player's moves. */
  free: number[] = [];
  get moves() { return this.base + this.sess.moves - this.free.length; }
  gift(m: Move) { const n = this.sess.steps; this.free.push(n); this.move([m]); if (this.sess.steps === n) this.free.pop(); }
  get opt() { return this.sess.lv.opt || 0; }
  get stars() { return Math.min(this.hints ? 2 : 3, starsFor(this.moves, this.opt)); }
  get limits() { return starLimits(this.opt); }
  private land(k: string, pow: number, v: number, cell: number) {
    const p = this.sess.lv.pieces[v & ID]; const pan = this.view.cx(cell) / 3;
    if (k === 'hit') { audio.hit(pow, p.ice ? 'ice' : p.fuse ? 'ember' : p.flip ? 'stone' : p.lock ? 'metal' : undefined, pan); buzz('land', pow); }
    else if (k === 'unlock') { audio.unlockLock(); buzz('tick'); } else if (k === 'quench') audio.quench(); else if (k === 'flip') audio.whoosh(); else if (k === 'gate') { audio.whoosh(); P.st.gates++; }
    else if (k === 'home') { if (performance.now() < this.quiet) return; const id = v & ID; const now = performance.now(); if (!this.seen.has(id)) { this.seen.add(id); this.streak = now - this.lastHome < 3200 ? this.streak + 1 : 0; this.lastHome = now; this.view.setStreak(this.streak); audio.home(this.streak); buzz('tick'); audio.energy = Math.min(1, this.streak / 6); } }
  }
  move(ms: Move[]) {
    if (this.done || this.paused) return; this.unpeek(); const before = this.sess.state, bk = this.plan ? this.key() : ''; const did = this.sess.push(ms);
    if (!did.length) { if (ms[0]) this.view.shake(ms[0].cell); audio.blocked(); return; }
    if (bk) this.follow(did, bk);
    if (!this.started) { this.started = true; this.hooks.firstMove?.(); }
    const lv = this.sess.lv; P.st.moves += did.length; if (did.length > 1) P.st.pushes++;
    for (const m of did) { const p = lv.pieces[before.c[m.cell] & ID]; if (p.ice) P.st.glides++; if (p.flip) P.st.flips++; }
    const after = this.sess.state; const newly = (f: 'lock' | 'fuse') => { let n = 0; for (let c = 0; c < after.c.length; c++) { const v = after.c[c]; if (v < WALL && v & FLAG && lv.pieces[v & ID][f] && !before.c.some((b) => b < WALL && (b & ID) === (v & ID) && b & FLAG)) n++; } return n; };
    const nl = newly('lock'), nq = newly('fuse'); P.st.locks += nl; P.st.quench += nq;
    this.view.play(did, after); this.hooks.moved?.(before, did, after);
    if (after.dead) { this.view.enabled = false; P.st.burnt++; setTimeout(() => { this.view.burn(); audio.burn(); buzz('big'); }, 120); this.hooks.burnt(); }
    else if (this.sess.solved) this.finish();
    else if (lv.pieces.some((p) => p.fuse)) { let low = 99; for (const v of after.c) if (v < WALL && !(v & FLAG) && lv.pieces[v & ID].fuse) low = Math.min(low, lv.pieces[v & ID].fuse! - after.t); if (low <= 5) audio.tick(low <= 3); }
    this.hooks.changed();
  }
  /** The real tiles glide to where they belong, and back. The game itself does not change. */
  peeking = 0; private quiet = 0; private held: BoardView['hintOf'] = null; private blank = -1;
  peek(ms: number, snap = false, over = false) {
    if (this.done || this.busy || this.paused || this.peeking) return; this.held = this.view.hintOf; this.blank = this.view.activeBlank; const { lv, state } = this.sess, n = this.sess.board.n, c = new Uint8Array(n).fill(EMPTY), rest: number[] = []; for (let i = 0; i < n; i++) if (state.c[i] === WALL) c[i] = WALL;
    for (const v of state.c) if (v < WALL) { const id = v & ID, h = lv.pieces[id].home, face = h ? h.findIndex((x) => x >= 0 && c[x] === EMPTY) : -1; if (h && face >= 0) c[h[face]] = id | (face ? FACE : 0) | (v & FLAG); else rest.push(v); }
    if (rest.length && lv.sol) { const z = new Session(lv); z.push(Board.unpackMoves(lv.sol)); if (z.solved) c.set(z.state.c); else rest.forEach((v) => (c[c.indexOf(EMPTY)] = v)); } else for (const v of rest) c[c.indexOf(EMPTY)] = v;
    if (over) for (let i = 0; i < n; i++) if (c[i] < WALL && (lv.pieces[c[i] & ID].fuse || lv.pieces[c[i] & ID].lock)) c[i] |= FLAG;
    this.view.cancelDrag(); this.view.clearHint(); this.view.enabled = false; this.quiet = Infinity; this.view.setState({ c, t: state.t, dead: false }, snap); this.peeking = window.setTimeout(() => this.unpeek(), ms); this.hooks.changed();
  }
  unpeek(back = true) { if (!this.peeking) return; clearTimeout(this.peeking); this.peeking = 0; this.quiet = 0; if (this.done) return; this.view.activeBlank = this.blank; this.view.enabled = !this.sess.state.dead; if (back) { this.view.setState(this.sess.state); if (this.held) this.view.showHint(this.held.m, this.held.ghost); } this.hooks.changed(); }
  private finish() { this.done = true; this.view.enabled = false; P.st.solved++; this.hooks.solved(); }
  undo(): boolean { this.unpeek(); if (this.done || this.busy || !this.sess.undo()) { audio.blocked(); return false; } this.free = this.free.filter((i) => i < this.sess.steps); P.st.undos++; this.view.enabled = true; this.view.setState(this.sess.state); audio.hit(0.18); buzz('tick'); this.hooks.changed(); return true; }
  /** Mid-board the clock and used hints stay. After a solved board it is a new try from zero. */
  restart() { if (this.busy) return; this.unpeek(false); const ms = this.sess.ms; this.sess.restart(); this.free = []; if (this.done) { this.hints = 0; this.started = false; this.streak = 0; } else this.sess.ms = ms; this.done = false; this.seen.clear(); this.sync(); this.view.enabled = true; this.view.setState(this.sess.state); audio.hit(0.4); this.hooks.changed(); }
  tick(dt: number) { if (!this.paused && !this.done && this.started) this.sess.ms += dt * 1000; }
  private key() { return this.sess.state.c.join() + '|' + (this.sess.lv.pieces.some((p) => p.fuse) ? this.sess.state.t : ''); }
  /** The next moves of a real solution from here. null = none exists, undefined = not found in time. */
  async solve(): Promise<Move[] | null | undefined> {
    const k = this.key(); if (this.plan?.key === k) return this.plan.moves;
    const st = this.sess.state; const r = await job<{ moves: Move[] | null; dead: boolean }>({ t: 'hint', lv: this.sess.lv, c: Array.from(st.c), at: st.t }); if (this.key() !== k || !r) return undefined;
    if (r.moves) { this.plan = { key: k, moves: r.moves }; return r.moves; } return r.dead ? null : undefined;
  }
  /** Keeps a known solution in step with the board, so repeated hints are instant. */
  private follow(ms: Move[], beforeKey: string) { const p = this.plan; if (!p || p.key !== beforeKey) return; for (const m of ms) { const x = p.moves[0]; if (!x || x.cell !== m.cell || x.dir !== m.dir || x.dist !== m.dist) { this.plan = null; return; } p.moves = p.moves.slice(1); } p.key = this.key(); }
  /** Plays moves one after the other. */
  async auto(ms: Move[], gap = 130) { this.unpeek(); this.busy = true; this.view.cancelDrag(); this.view.enabled = false; for (const m of ms) { while (this.paused && !this.done) await new Promise((r) => setTimeout(r, 80)); if (this.done) break; this.move([m]); await new Promise((r) => setTimeout(r, gap)); } this.busy = false; if (!this.done && !this.sess.state.dead) this.view.enabled = true; }
  /** Tools: rewrite the board from its present cells. */
  rebase(cells: Uint8Array, lost: number | null) {
    const lv = this.sess.lv, t = this.sess.state.t, c = cells.slice(); const pieces = lv.pieces; for (let i = 0; i < c.length; i++) if (c[i] < WALL && pieces[c[i] & ID].fuse) c[i] |= FLAG; // a tool puts the fuses out: what was left on them might not be enough any more
    if (lost !== null) { const cell = c.findIndex((v) => v < WALL && (v & ID) === lost); if (lv.pieces[lost].key && !c.some((v) => v < WALL && (v & ID) !== lost && lv.pieces[v & ID].key)) for (let i = 0; i < c.length; i++) if (c[i] < WALL && lv.pieces[c[i] & ID].lock) c[i] |= FLAG; if (cell >= 0) c[cell] = EMPTY; }
    this.base += t - this.free.length; this.free = []; const ms = this.sess.ms; this.sess = new Session({ ...lv, pieces, start: Array.from(c), sol: undefined }); this.sess.ms = ms; this.plan = null; this.view.adopt(this.sess.lv, this.sess.state); if (this.sess.solved) this.finish(); this.hooks.changed();
  }
  dispose(slide = false) { clearTimeout(this.peeking); this.peeking = 0; this.done = true; if (slide) this.view.leave(); else this.view.dispose(); save(); }
}
