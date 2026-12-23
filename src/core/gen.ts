// Turns a recipe into a verified, solvable board. Deterministic: same recipe + seed → same board everywhere.
import { Board, EMPTY, FLAG, Gate, Level, Move, Piece, State, Track, WALL, ID, opp } from './engine';
import { orderedLevel, scramble } from './build';
import { Solver } from './solver';
import { Rng, pick, shuffle } from './rng';

export interface Spec {
  w: number; h: number; gaps?: number;
  gapAt?: number[]; order?: number[]; walls?: number[];
  ice?: number; flip?: number; flipBoth?: boolean; lock?: number; key?: number; fuse?: number; slack?: number;
  gates?: Gate[]; bolt?: number[];
  joker?: number;         // tiles that fit anywhere
  rail?: { len: number; plain?: number; tracks?: number };
  lo: number; hi: number; // wanted solution length
  steps?: number; tries?: number; nodes?: number;
}

const DIRBIT = [1, 2, 4, 8];
/** A random self-avoiding rail from one edge to another. */
function railPath(w: number, h: number, len: number, rng: Rng, used: Set<number>): { cells: number[]; from: [number, number]; to: [number, number] } | null {
  const n = w * h;
  const edge = (c: number) => { const x = c % w, y = Math.floor(c / w); const s: number[] = []; if (x === w - 1) s.push(0); if (y === h - 1) s.push(1); if (x === 0) s.push(2); if (y === 0) s.push(3); return s; };
  for (let t = 0; t < 400; t++) {
    const c0 = Math.floor(rng() * n); if (used.has(c0) || !edge(c0).length) continue;
    const s0 = pick(rng, edge(c0)); const cells = [c0]; let c = c0; let ban = s0;
    while (cells.length < len) {
      const opt = [0, 1, 2, 3].filter((d) => { if (d === ban) return false; const x = (c % w) + [1, 0, -1, 0][d], y = Math.floor(c / w) + [0, 1, 0, -1][d]; const q = y * w + x; return x >= 0 && y >= 0 && x < w && y < h && !cells.includes(q) && !used.has(q); });
      if (!opt.length) break; const d = pick(rng, opt); c = c + [1, w, -1, -w][d]; cells.push(c); ban = opp(d);
    }
    if (cells.length < len) continue;
    const outs = edge(c).filter((s) => s !== ban && !(c === c0 && s === s0)); if (!outs.length) continue;
    return { cells, from: [c0, s0], to: [c, pick(rng, outs)] };
  }
  return null;
}

function solvedBoard(sp: Spec, rng: Rng): Level | null {
  const { w, h } = sp, n = w * h;
  const walls = sp.walls || [];
  if (sp.rail) {
    const used = new Set<number>(walls); const tracks: Track[] = []; const mask = new Array(n).fill(0);
    for (let k = 0; k < (sp.rail.tracks || 1); k++) {
      const p = railPath(w, h, sp.rail.len, rng, used); if (!p) return null;
      p.cells.forEach((c, i) => { used.add(c); const ins = i === 0 ? p.from[1] : [1, w, -1, -w].indexOf(p.cells[i - 1] - c); const out = i === p.cells.length - 1 ? p.to[1] : [1, w, -1, -w].indexOf(p.cells[i + 1] - c); mask[c] = DIRBIT[ins] | DIRBIT[out]; });
      tracks.push({ from: p.from, to: p.to });
    }
    const free = shuffle(rng, Array.from({ length: n }, (_, i) => i).filter((c) => !used.has(c)));
    const gaps = sp.gaps || 1; if (free.length < gaps) return null;
    const start = new Array(n).fill(EMPTY); for (const c of walls) start[c] = WALL; const pieces: Piece[] = [];
    let plain = sp.rail.plain ?? 99;
    for (let c = 0; c < n; c++) {
      if (walls.includes(c) || free.slice(0, gaps).includes(c)) continue;
      const m = mask[c] || (plain-- > 0 ? 0 : pick(rng, [5, 10, 3, 6, 12, 9]));
      start[c] = pieces.length; pieces.push({ rail: [m, m] });
    }
    const on = shuffle(rng, pieces.map((_, i) => i).filter((i) => pieces[i].rail![0]));
    for (let i = 0; i < (sp.flip || 0) && i < on.length; i++) { const p = pieces[on[i]]; p.flip = true; const f = p.rail![0]; p.rail = [f, pick(rng, [5, 10, 3, 6, 12, 9].filter((x) => x !== f))]; }
    const rest = on.slice(sp.flip || 0); for (let i = 0; i < (sp.ice || 0) && i < rest.length; i++) pieces[rest[i]].ice = true;
    const lk = rest.slice(sp.ice || 0); const off = shuffle(rng, pieces.map((_, i) => i).filter((i) => !pieces[i].rail![0]));
    for (let i = 0; i < (sp.lock || 0) && i < lk.length; i++) { pieces[lk[i]].lock = true; start[start.indexOf(lk[i])] = lk[i] | FLAG; }
    if (sp.lock) { const k = off.length ? off[0] : lk[sp.lock]; if (k === undefined) return null; pieces[k].key = true; }
    return { w, h, pieces, start, tracks, gates: sp.gates };
  }
  const gaps = sp.gaps || 1;
  const gapAt = sp.gapAt || Array.from({ length: gaps }, (_, i) => n - 1 - i);
  const lv = orderedLevel(w, h, gapAt, sp.order, undefined, walls);
  const ids = lv.pieces.map((_, i) => i);
  for (const c of sp.bolt || []) { const i = lv.start[c]; lv.pieces[i].bolt = true; ids.splice(ids.indexOf(i), 1); }
  const bag = shuffle(rng, ids.slice());
  const last = lv.pieces.length - 1;
  for (let i = 0; i < (sp.joker || 0); i++) { const k = last - i; lv.pieces[k].home = undefined; lv.pieces[k].label = '★'; if (bag.includes(k)) bag.splice(bag.indexOf(k), 1); }
  const flag = (i: number) => { const c = lv.start.findIndex((v) => v < WALL && (v & ID) === i); lv.start[c] = i | FLAG; };
  for (let i = 0; i < (sp.lock || 0); i++) { const k = bag.pop(); if (k === undefined) break; lv.pieces[k].lock = true; flag(k); }
  if (sp.lock) for (let i = 0; i < (sp.key || 1); i++) { const k = bag.pop(); if (k === undefined) break; lv.pieces[k].key = true; }
  for (let i = 0; i < (sp.fuse || 0); i++) { const k = bag.pop(); if (k === undefined) break; lv.pieces[k].fuse = 999; flag(k); }
  for (let i = 0; i < (sp.flip || 0); i++) { const k = bag.pop(); if (k === undefined) break; const p = lv.pieces[k]; p.flip = true; p.home = [p.home![0], -1]; }
  for (let i = 0; i < (sp.ice || 0); i++) { const k = bag.pop(); if (k === undefined) break; lv.pieces[k].ice = true; }
  if (sp.gates) lv.gates = sp.gates;
  return lv;
}

/** Fuses get the arrival time of a real solution, plus some slack. */
function setFuses(lv: Level, sol: Move[], slack: number) {
  const b = new Board(lv); let s: State = b.initial();
  sol.forEach((m, i) => { const before = s; s = b.apply(s, m)!; for (let c = 0; c < b.n; c++) { const v = s.c[c]; if (v < WALL && v & FLAG && lv.pieces[v & ID].fuse === 999 && !Array.from(before.c).includes(v)) lv.pieces[v & ID].fuse = i + 1 + slack; } });
}

export function makeBoard(sp: Spec, rng: Rng): Level | null {
  let best: Level | null = null, bd = 1e9;
  const tries = sp.tries ?? 24;
  for (let t = 0; t < tries; t++) {
    const base = solvedBoard(sp, rng); if (!base) continue;
    const mid = (sp.lo + sp.hi) / 2;
    const lv = scramble(base, sp.steps ?? Math.round(mid * (1.25 + rng() * 1.4)) + 2, rng); if (!lv) continue;
    const sv = new Solver(new Board(lv));
    let r = sv.solve({ maxNodes: sp.nodes ?? 60000 });
    if (!r.moves && !r.proven) r = sv.solve({ weight: 2.5, maxNodes: (sp.nodes ?? 60000) * 2, target: lv.tracks ? Uint8Array.from(base.start) : undefined });
    if (!r.moves || !r.moves.length) continue;
    // The solution above meets every fuse by construction, and fuses only forbid moves, so an optimal one stays optimal.
    if (sp.fuse) { setFuses(lv, r.moves, sp.slack ?? 3); if (lv.pieces.some((p) => p.fuse === 999)) continue; }
    lv.opt = r.moves.length; lv.proven = r.proven; lv.sol = new Board(lv).packMoves(r.moves);
    const d = lv.opt < sp.lo ? (sp.lo - lv.opt) * 1.5 : lv.opt > sp.hi ? lv.opt - sp.hi : 0;
    if (d < bd) { bd = d; best = lv; }
    if (!d) return lv;
  }
  return best;
}
export const rowGate = (w: number, r: number, r2 = r): Gate => ({ a: r * w + w - 1, dir: 0, b: r2 * w });
export const colGate = (w: number, h: number, c: number, c2 = c): Gate => ({ a: (h - 1) * w + c, dir: 1, b: c2 });
