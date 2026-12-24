// The "one more" run: clock, boards, score, upgrades. No DOM, no clock of its own, so bots play the same code.
import { EMPTY, FLAG, ID, Level, Move, State, WALL, Board } from '../core/engine';
import { makeBoard, rowGate, Spec } from '../core/gen';
import { Rng, hashStr, mulberry32, pick, shuffle } from '../core/rng';
import { UPGRADES, Upgrade } from './upgrades';

export interface RunSave { seed: number; round: number; time: number; score: number; ups: string[]; streak: number; bestStreak: number; wind2: boolean; tiles: number; clean: number; elapsed: number; picks: number; pending?: string[]; due?: number }
export interface BoardSave { homes: number[]; rows: number[]; cols: number[]; opened: number[]; magnets: number[]; tools: Record<string, number>; paid?: { push: number; glide: number }; bt: number; started: boolean; touched: boolean; far: number; frozen: number; spent: number; marks: number[] }
export type Mod = 'ice' | 'flip' | 'lock' | 'fuse' | 'gate';
export interface RunEvent { t: 'time' | 'freeze' | 'row' | 'col' | 'tempo'; v: number; why?: string; cell?: number }
export const MOD_NAME: Record<Mod, string> = { ice: 'קרח', flip: 'דו צדדי', lock: 'מנעול', fuse: 'פתיל', gate: 'שער' };

/** The first four boards are a warm-up a newcomer can finish: about 4, 6, 8 and 10 moves. */
const WARM = 4;
export function wantedMoves(round: number) { return round < WARM ? 4.5 + round * 1.9 : Math.min(44, 6 + round * 1.7 - Math.max(0, round - 10) * 0.6); }
/** Only these upgrades change the boards themselves, so any other pick can use a board prepared in advance. */
export const BOARD_UPS = ['small', 'gamble', 'head', 'skates', 'master', 'fire', 'gap2', 'gate', 'joker'];
export const boardKey = (seed: number, round: number, ups: string[]) => `${seed}:${round}:${ups.filter((u) => BOARD_UPS.includes(u)).sort().join()}`;
/** Everything a board needs, from seed + round + the upgrades that change boards. */
export function boardSpec(seed: number, round: number, ups: string[]): { spec: Spec; mods: Mod[]; seed: number } {
  const s = hashStr(`${seed}:${round}`), r = mulberry32(s); const n = (id: string) => ups.filter((u) => u === id).length;
  const breather = n('small') && round % 4 === 3;
  let want = wantedMoves(round) * (n('gamble') ? 1.2 : 1) - n('head') * 3; if (breather) want *= 0.5; want = Math.max(3, want);
  const big = !breather && round >= 6 && (round >= 14 || r() < 0.55); const w = big ? 4 : 3, h = 3;
  const mods: Mod[] = [];
  if (round >= 3 && !breather) {
    const bag: Mod[] = ['ice', 'flip', 'lock', 'gate']; if (round >= 6) bag.push('fuse');
    if (n('skates')) bag.push('ice', 'ice', 'ice'); if (n('master')) bag.push('lock', 'lock', 'lock'); if (n('fire')) bag.push('fuse', 'fuse', 'fuse');
    if (r() < Math.min(0.8, 0.35 + round * 0.03)) mods.push(pick(r, bag));
    if (round >= 11 && r() < 0.4) { const m = pick(r, bag); if (!mods.includes(m)) mods.push(m); }
  }
  const gaps = (mods.includes('ice') || mods.includes('flip') ? 2 : 1) + (n('gap2') ? 1 : 0);
  if (gaps > 1) want *= 0.82; // two gaps: shorter but wider boards
  const spec: Spec = { w, h, gaps, lo: Math.max(2, Math.round(want - 1.5)), hi: Math.round(want + 1.5), nodes: 10000, tries: 8, joker: n('joker') }; if (round < WARM && !mods.length) spec.steps = Math.round(want + r() * 1.4); // short walks do not loop back, so this many steps is this many moves
  if (mods.includes('ice')) spec.ice = 2 + (r() < 0.4 ? 1 : 0); if (mods.includes('flip')) spec.flip = 2; if (mods.includes('lock')) spec.lock = 1 + (round > 12 ? 1 : 0);
  if (mods.includes('fuse')) { spec.fuse = 1; spec.slack = Math.max(4, 9 - Math.floor(round / 6)) + n('fire') * 6; }
  if (mods.includes('gate') || n('gate')) spec.gates = [rowGate(w, 1)];
  return { spec, mods, seed: s };
}
export function runBoard(seed: number, round: number, ups: string[]): { lv: Level; mods: Mod[] } {
  const { spec, mods, seed: s } = boardSpec(seed, round, ups);
  let lv = makeBoard(spec, mulberry32(s ^ 0x5bd1e995));
  if (!lv) lv = makeBoard({ w: 3, h: 3, lo: spec.lo, hi: spec.hi, tries: 30 }, mulberry32(s ^ 77))!;
  return { lv, mods };
}

/** Seconds on the clock when a run opens. */
const START = 80;
/** The share of its own time a board pays back. Later boards pay less, and so does a full clock: a strong player never coasts, and a clock that runs low can still be saved. */
const PAY = (round: number, left: number) => Math.max(0.12, 1.6 - round * 0.068) * (1.6 - 1.35 * Math.min(1, Math.max(0, (left - 15) / 65)));
/** Payments per board. */
const PAID = { push: 5, glide: 6 };
export class Run {
  seed: number; round = 0; time = START; score = 0; ups: string[] = []; streak = 0; bestStreak = 0; wind2 = false; tiles = 0; clean = 0; elapsed = 0; picks = 0;
  pending: string[] | null = null;
  frozen = 0; over = false; lv!: Level; board!: Board; mods: Mod[] = [];
  toolsLeft: Record<string, number> = {};
  events: RunEvent[] = [];
  /** Picks still owed by "two for one". */
  due = 0;
  private far = 0; private spent = 0; private marks: number[] = [];
  private homes = new Set<number>(); private rows = new Set<number>(); private cols = new Set<number>(); private magnets = new Set<number>();
  private recent: number[] = []; private quick: number[] = []; boardTime = 0; private started = false; private opened = new Set<number>(); touched = false;
  constructor(seed: number) { this.seed = seed; }
  n(id: string) { return this.ups.filter((u) => u === id).length; }
  get cap() { return 100 + this.n('tank') * 25; }
  /** Expected seconds for a steady player: also the reward unit. */
  get par() { return 6 + (this.lv.opt || 8) * 1.1; }
  get multiplier() { return (1 + Math.min(this.streak, 10) * 0.1) * (this.n('gamble') ? 2 : 1); }
  /** Most moves that still count as a clean solve. */
  get cleanMax() { const o = this.lv.opt || 8; return o + 2 + Math.floor(o * 0.15); }
  /** The upgrade that slows the clock right now. */
  get half() { return this.tempoOn ? 'tempo' : this.n('last10') && this.time < 10 ? 'last10' : ''; }
  get quarter() { return this.tempoOn && this.n('last10') > 0 && this.time < 10; }
  get tempoOn() { return this.n('tempo') > 0 && this.quick.length >= 5; }

  begin(b: { lv: Level; mods: Mod[] }) {
    this.lv = b.lv; this.mods = b.mods; this.board = new Board(b.lv); this.homes.clear(); this.rows.clear(); this.cols.clear(); this.magnets.clear(); this.opened.clear();
    this.recent = []; this.quick = []; this.boardTime = 0; this.started = false; this.touched = false; this.frozen = 0; this.far = 0; this.spent = 0; this.marks = [];
    const uses = this.n('recharge') ? 2 : 1; this.toolsLeft = {}; for (const t of ['swap', 'lift', 'freeze', 'guide']) if (this.n(t) && (t !== 'swap' || this.round % 2 === 1) && (t !== 'lift' || this.round % 2 === 0)) this.toolsLeft[t] = uses;
    const s = this.board.initial(); for (let c = 0; c < this.board.n; c++) if (s.c[c] < WALL && this.home(s, c)) this.homes.add(s.c[c] & ID);
    this.paid = { push: 0, glide: 0 }; for (let y = 0; y < b.lv.h; y++) if (this.line(s, this.row(y))) this.rows.add(y); for (let x = 0; x < b.lv.w; x++) if (this.line(s, this.col(x))) this.cols.add(x); // what was whole from the start was not completed by the player
  }
  /** How many pushes and glides of this board already paid: without an end, sliding one tile to and fro would stop the clock for ever. */
  private paid = { push: 0, glide: 0 };
  private row(y: number) { return Array.from({ length: this.lv.w }, (_, x) => y * this.lv.w + x); }
  private col(x: number) { return Array.from({ length: this.lv.h }, (_, y) => y * this.lv.w + x); }
  private line(s: State, cells: number[]) { return cells.every((c) => s.c[c] === EMPTY || (s.c[c] < WALL && this.home(s, c))) && cells.some((c) => s.c[c] !== EMPTY); }
  private home(s: State, c: number) { const p = this.board.lv.pieces[s.c[c] & ID]; return !p.home || this.board.isHome(c, s.c[c]); }
  private add(v: number, why: string, cell?: number) {
    if (v <= 0) return; const room = this.cap - this.time; const got = Math.min(room, v); this.time += got;
    if (v > got && this.n('overflow')) this.score += Math.round((v - got) * 25);
    this.events.push({ t: 'time', v: got, why, cell }); // what the clock really took, not what was offered
  }
  /** Seconds passed. Returns false when the run is over. */
  tick(dt: number): boolean {
    if (this.over) return false; this.elapsed += dt; this.boardTime += dt;
    if (!this.started && this.round === 0 && this.boardTime < 20) return true; // a run opens with the clock at rest, until the first move
    if (!this.started && this.n('think') && this.boardTime < 6 * this.n('think')) return true;
    if (this.frozen > 0) { this.frozen -= dt; if (this.frozen > 0) return true; }
    const now = this.boardTime; while (this.quick.length && now - this.quick[this.quick.length - 1] > 0.8) this.quick.length = 0;
    let rate = 0.88 ** this.n('slow') * (1 + Math.max(0, this.round - 7) * 0.06 + Math.max(0, this.round - 26) ** 2 * 0.012); // the clock itself speeds up late in a run
    if (this.tempoOn) rate *= 0.5; if (this.n('last10') && this.time < 10) rate *= 0.5;
    this.time -= dt * rate; this.spent += dt * rate;
    if (this.time <= 0) { if (this.n('wind2') && !this.wind2) { this.wind2 = true; this.time = 20; this.events.push({ t: 'time', v: 20, why: 'נשמה שנייה' }); return true; } this.time = 0; this.over = true; return false; }
    return true;
  }
  freeze(s: number, why = '') { this.frozen = Math.max(this.frozen, s); this.events.push({ t: 'freeze', v: s, why }); }
  /** After a gesture. */
  moved(before: State, ms: Move[], after: State) {
    this.started = true; const now = this.boardTime; const last = this.quick[this.quick.length - 1];
    if (last !== undefined && now - last > 0.8) this.quick.length = 0; const fresh = after.t > this.far; this.far = Math.max(this.far, after.t); if (fresh) this.quick.push(now); // moves replayed after an undo earn nothing
    if (fresh && ms.length >= 2 && this.n('push') && this.paid.push < PAID.push) { this.paid.push++; this.add(this.n('push'), 'רכבת'); }
    for (const m of ms) { const p = this.lv.pieces[before.c[m.cell] & ID]; if (fresh && p?.ice && this.n('skates') && this.paid.glide < PAID.glide) { this.paid.glide++; this.freeze(1.5, 'skates'); } }
    const { w, h } = this.lv;
    for (let c = 0; c < this.board.n; c++) {
      const v = after.c[c]; if (v >= WALL) continue; const id = v & ID, p = this.lv.pieces[id];
      if (v & FLAG && !this.opened.has(id) && !Array.from(before.c).includes(v)) { this.opened.add(id); if (p.lock && this.n('master')) this.add(4, 'מנעול', c); if (p.fuse && this.n('fire')) this.add(4, 'כיבוי', c); }
      if (p.home && !this.homes.has(id) && this.board.isHome(c, v)) {
        this.homes.add(id); this.tiles++; this.recent.push(now);
        if (this.n('homesec')) this.add(0.7 * this.n('homesec'), 'הביתה', c);
        const x = c % w, y = Math.floor(c / w); if (this.n('corner') && (x === 0 || x === w - 1) && (y === 0 || y === h - 1)) this.add(1.5 * this.n('corner'), 'פינה', c);
        this.recent = this.recent.filter((t) => now - t < 5); if (this.n('combo') && this.recent.length >= 3) { this.recent = []; this.freeze(3, 'combo'); }
      }
    }
    if (this.n('rowsec')) for (let y = 0; y < h; y++) if (!this.rows.has(y) && this.line(after, this.row(y))) { this.rows.add(y); this.add(2 * this.n('rowsec'), 'שורה', y * w); }
    if (this.n('colsec')) for (let x = 0; x < w; x++) if (!this.cols.has(x) && this.line(after, this.col(x))) { this.cols.add(x); this.add(2 * this.n('colsec'), 'עמודה', x); }
  }
  /** Magnet: a free move the board makes by itself, or null. */
  magnetMove(s: State): Move | null {
    if (!this.n('magnet')) return null;
    for (const m of this.board.moves(s)) { const v = s.c[m.cell], id = v & ID, p = this.lv.pieces[id]; if (this.magnets.has(id) || !p.home || p.ice || p.flip || m.dist !== 1 || this.board.isHome(m.cell, v)) continue; if (this.board.isHome(this.board.at(m.cell, m.dir, 1), v)) { this.magnets.add(id); return m; } }
    return null;
  }
  useTool(id: string): boolean { if (!this.toolsLeft[id]) return false; this.toolsLeft[id]--; this.touched = true; if (id === 'swap' || id === 'lift') { this.far = 0; this.marks = []; } if (this.n('toolbell')) this.add(3, 'כלי'); if (id === 'freeze') this.freeze(Math.max(0, this.frozen) + 5); return true; }
  /** Board solved in `moves`. */
  solved(moves: number): { gain: number; points: number; clean: boolean; fast: boolean; by: string[] } {
    const opt = this.lv.opt || moves; const clean = !this.lv.opt || moves <= this.cleanMax; const fast = this.boardTime < this.par;
    // the later the board, the less of its own time it pays back
    const pay = PAY(this.round, this.time); const eff = Math.max(0.7, Math.min(1, (opt + 2) / moves));
    let gain = this.par * pay * eff;
    const by = [clean && 'clean', clean && 'chain', fast && 'sprint', this.time > 8 && 'interest', !clean && this.streak > 1 && 'keeper', 'gamble'].filter((u): u is string => !!u && this.n(u) > 0); // the upgrades that paid here
    if (clean) { this.streak++; this.clean++; gain += 5 * this.n('clean'); if (this.n('chain')) gain += Math.min(6, this.streak); } else this.streak = this.n('keeper') ? Math.max(0, this.streak - 1) : 0;
    this.bestStreak = Math.max(this.bestStreak, this.streak);
    if (fast) gain += 4 * this.n('sprint'); gain += this.time * 0.12 * this.n('interest');
    const points = Math.round((opt * 10 + (clean ? 50 : 0) + Math.max(0, Math.round((this.par - this.boardTime) * 4))) * this.multiplier);
    this.score += points; this.add(gain, 'לוח'); this.round++;
    return { gain, points, clean, fast, by };
  }
  get wantsPick() { return this.round > 0 && this.round % 3 === 0 && this.picks < this.round / 3; }
  offer(): Upgrade[] {
    const r: Rng = mulberry32(hashStr(`${this.seed}:pick:${this.picks}:${this.ups.length}`)); const k = this.n('pick4') ? 4 : 3;
    const ok = UPGRADES.filter((u) => this.n(u.id) < (u.max || 1) && (!u.needs || u.needs.some((x) => this.n(x))) && this.round >= (u.minRound || 0));
    const bag = shuffle(r, ok.slice()); const out: Upgrade[] = [];
    for (const u of bag) { if (out.length >= k) break; if (out.filter((x) => x.kind === u.kind).length >= 2) continue; out.push(u); }
    for (const u of bag) { if (out.length >= k) break; if (!out.includes(u)) out.push(u); }
    this.pending = out.map((u) => u.id); return out;
  }
  /** Returns how many more picks are due right now. */
  take(id: string, extra = 0): number { this.ups.push(id); if (id === 'tank') this.add(15, 'שעון גדול'); this.pending = null; const left = extra + (id === 'double' ? 2 : 0); if (left <= 0) this.picks = Math.floor(this.round / 3); return left; }
  /** Remembers how much of the clock was gone at each step, for "rewind". */
  mark(steps: number) { this.marks[steps - 1] = this.spent; }
  /** Undoing the step number `steps`: gives back exactly what the clock lost since it was made. */
  rewind(steps: number) { const t0 = this.time; const m = this.marks[steps - 1]; if (m === undefined || !this.n('rewind')) return; this.time = Math.min(this.cap, this.time + Math.max(0, Math.min(20, this.spent - m))); this.spent = m; if (this.time - t0 >= 0.3) this.events.push({ t: 'time', v: this.time - t0, why: 'rewind' }); this.marks.length = steps - 1; }
  /** What this board already paid out, so closing the game in the middle changes nothing. */
  boardState(): BoardSave { return { homes: [...this.homes], rows: [...this.rows], cols: [...this.cols], opened: [...this.opened], magnets: [...this.magnets], tools: { ...this.toolsLeft }, paid: { ...this.paid }, bt: this.boardTime, started: this.started, touched: this.touched, far: this.far, frozen: this.frozen, spent: this.spent, marks: [...this.marks] }; }
  restoreBoard(b: Partial<BoardSave>) {
    // saves from before 0.9.8 lack the sets: count everything as paid
    const all = this.lv.pieces.map((_, i) => i); this.homes = new Set(b.homes || all); this.rows = new Set(b.rows || all); this.cols = new Set(b.cols || all); this.opened = new Set(b.opened || all); this.magnets = new Set(b.magnets || all);
    this.toolsLeft = { ...b.tools }; this.paid = { push: 0, glide: 0, ...b.paid }; this.boardTime = b.bt || 0; this.started = b.started ?? true; this.touched = !!b.touched; this.far = b.far || 0; this.frozen = b.frozen || 0; this.spent = b.spent || 0; this.marks = b.marks || [];
  }
  save(): RunSave { const { seed, round, time, score, ups, streak, bestStreak, wind2, tiles, clean, elapsed, picks, due } = this; return { due, seed, round, time, score, ups, streak, bestStreak, wind2, tiles, clean, elapsed, picks, pending: this.pending || undefined }; }
  static restore(s: RunSave): Run { const r = new Run(s.seed); Object.assign(r, { ...s, pending: s.pending || null }); return r; }
}
