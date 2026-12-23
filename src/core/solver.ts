// A* over the rules engine. weight = 1 proves the optimum; larger weights trade length for speed.
import { Board, FACE, FLAG, ID, WALL, Level, Move } from './engine';

export interface SolveResult { moves: Move[] | null; proven: boolean; nodes: number }
export interface SolveOpts { weight?: number; maxNodes?: number; maxMs?: number; t0?: number; from?: Uint8Array; target?: Uint8Array }

const INF = 60000;

/** dist[face][from] → moves this tile needs on its own (never more than the real cost) */
function pieceTable(b: Board, id: number): Uint16Array | null {
  const p = b.lv.pieces[id];
  if (!p.home) return null;
  const n = b.n, D = new Uint16Array(n * 2).fill(INF);
  const q: number[] = [];
  for (let f = 0; f < 2; f++) if (p.home[f] >= 0) { D[f * n + p.home[f]] = 0; q.push(f * n + p.home[f]); }
  for (let i = 0; i < q.length; i++) {
    const f = Math.floor(q[i] / n), c = q[i] % n;
    for (let d = 0; d < 4; d++) {
      let r = c;
      for (let k = 0; k < b.blanks; k++) {
        r = b.nb[r * 4 + d];
        if (r < 0 || r === c || b.lv.start[r] === WALL) break;
        const nf = p.flip ? 1 - f : f;
        if (D[nf * n + r] === INF) { D[nf * n + r] = D[q[i]] + 1; q.push(nf * n + r); }
      }
    }
  }
  return D;
}

export class Solver {
  readonly tables: (Uint16Array | null)[];
  readonly canon: Uint8Array; // identical tiles share one id in the search
  readonly plain: boolean;    // single gap, no gates: linear conflicts apply
  constructor(readonly b: Board) {
    const L = b.lv;
    this.tables = L.pieces.map((_, i) => pieceTable(b, i));
    this.canon = new Uint8Array(32);
    const seen = new Map<string, number>();
    L.pieces.forEach((p, i) => {
      const k = JSON.stringify([p.home, p.ice, p.flip, p.lock, p.key, p.fuse, p.rail, p.bolt]);
      if (!seen.has(k)) seen.set(k, i);
      this.canon[i] = seen.get(k)!;
    });
    this.plain = b.blanks === 1 && !(L.gates || []).length && L.pieces.every((p) => p.home && !p.flip);
  }

  h(c: Uint8Array, target?: Uint8Array): number {
    const b = this.b, n = b.n;
    let s = 0;
    for (let i = 0; i < n; i++) {
      const v = c[i];
      if (v >= WALL) continue;
      const T = this.tables[v & ID];
      if (T) { const d = T[(v & FACE ? n : 0) + i]; if (d === INF) return INF; s += d; }
    }
    if (this.plain) s += this.conflicts(c);
    if (b.lv.tracks && s === 0) {
      if (target) s += this.railGuess(c, target);
      else if (!b.solvedCells(c)) s = 1;
    } else if (target && b.lv.tracks) s += this.railGuess(c, target);
    return s;
  }
  private railGuess(c: Uint8Array, target: Uint8Array): number {
    const w = this.b.lv.w; let s = 0;
    for (let i = 0; i < target.length; i++) {
      const t = target[i];
      if (t >= WALL) continue;
      const k = this.canon[t & ID] | (t & FACE);
      let best = 99;
      for (let j = 0; j < c.length; j++) {
        if (c[j] >= WALL || (this.canon[c[j] & ID] | (c[j] & FACE)) !== k) continue;
        const d = Math.abs((i % w) - (j % w)) + Math.abs(Math.floor(i / w) - Math.floor(j / w));
        if (d < best) best = d;
      }
      s += best === 99 ? 2 : best;
    }
    return s;
  }
  private conflicts(c: Uint8Array): number {
    const { w, h } = this.b.lv, P = this.b.lv.pieces;
    let s = 0;
    const line: number[] = [];
    const count = () => {
      // fewest tiles that must leave the line so the rest are in order
      let extra = 0;
      for (;;) {
        let worst = -1, wc = 0;
        for (let i = 0; i < line.length; i++) {
          if (line[i] < 0) continue;
          let k = 0;
          for (let j = 0; j < line.length; j++) if (line[j] >= 0 && ((j > i && line[j] < line[i]) || (j < i && line[j] > line[i]))) k++;
          if (k > wc) { wc = k; worst = i; }
        }
        if (worst < 0) return extra;
        line[worst] = -1; extra += 2;
      }
    };
    for (let y = 0; y < h; y++) {
      line.length = 0;
      for (let x = 0; x < w; x++) {
        const v = c[y * w + x];
        const g = v < WALL ? P[v & ID].home![0] : -1;
        line.push(g >= 0 && Math.floor(g / w) === y ? g % w : -1);
      }
      s += count();
    }
    for (let x = 0; x < w; x++) {
      line.length = 0;
      for (let y = 0; y < h; y++) {
        const v = c[y * w + x];
        const g = v < WALL ? P[v & ID].home![0] : -1;
        line.push(g >= 0 && g % w === x ? Math.floor(g / w) : -1);
      }
      s += count();
    }
    return s;
  }

  solve(o: SolveOpts = {}): SolveResult {
    const b = this.b, n = b.n, w = o.weight ?? 1, maxNodes = o.maxNodes ?? 3e6, t0 = o.t0 ?? 0;
    const start = o.from ? o.from.slice() : b.initial().c;
    const deadline = o.maxMs ? Date.now() + o.maxMs : Infinity;
    let cap = 1 << 14;
    let arena = new Uint8Array(cap * n), G = new Uint16Array(cap), H = new Uint16Array(cap), par = new Int32Array(cap), mv = new Uint16Array(cap), closed = new Uint8Array(cap);
    let tsize = 1 << 16, table = new Int32Array(tsize).fill(-1);
    let count = 0;
    const canon = this.canon;
    const kb = (v: number) => (v >= WALL ? v : canon[v & ID] | (v & (FACE | FLAG)));
    const hash = (a: Uint8Array, off: number) => { let h = 2166136261; for (let i = 0; i < n; i++) h = Math.imul(h ^ kb(a[off + i]), 16777619); h ^= h >>> 15; return h >>> 0; };
    const find = (a: Uint8Array): number => { // index, or ~slot when new
      let s = hash(a, 0) & (tsize - 1);
      for (;;) {
        const e = table[s];
        if (e < 0) return ~s;
        let eq = true;
        const off = e * n;
        for (let i = 0; i < n; i++) if (kb(arena[off + i]) !== kb(a[i])) { eq = false; break; }
        if (eq) return e;
        s = (s + 1) & (tsize - 1);
      }
    };
    const add = (a: Uint8Array, slot: number, g: number, h: number, p: number, m: number) => {
      if (count === cap) {
        cap *= 2;
        const grow = <T extends Uint8Array | Uint16Array | Int32Array>(o: T, N: T) => { (N as Uint8Array).set(o as Uint8Array); return N; };
        arena = grow(arena, new Uint8Array(cap * n)); G = grow(G, new Uint16Array(cap)); H = grow(H, new Uint16Array(cap));
        par = grow(par, new Int32Array(cap)); mv = grow(mv, new Uint16Array(cap)); closed = grow(closed, new Uint8Array(cap));
      }
      arena.set(a, count * n); G[count] = g; H[count] = h; par[count] = p; mv[count] = m;
      table[slot] = count++;
      if (count * 2 > tsize) {
        tsize *= 2; table = new Int32Array(tsize).fill(-1);
        for (let e = 0; e < count; e++) { let s = hash(arena, e * n) & (tsize - 1); while (table[s] >= 0) s = (s + 1) & (tsize - 1); table[s] = e; }
      }
      return count - 1;
    };
    const buckets: number[][] = [];
    let cur = 0;
    const push = (e: number) => { const f = Math.round(G[e] + w * H[e]); (buckets[f] ||= []).push(e); if (f < cur) cur = f; };
    const h0 = this.h(start, o.target);
    if (h0 >= INF) return { moves: null, proven: true, nodes: 0 };
    push(add(start, ~find(start), 0, h0, -1, 0));
    let nodes = 0;
    const c = new Uint8Array(n);
    for (;;) {
      while (cur < buckets.length && !(buckets[cur] && buckets[cur].length)) cur++;
      if (cur >= buckets.length) return { moves: null, proven: true, nodes };
      const e = buckets[cur].pop()!;
      if (closed[e]) continue;
      closed[e] = 1; nodes++;
      c.set(arena.subarray(e * n, e * n + n));
      if (H[e] === 0 && b.solvedCells(c)) {
        const out: Move[] = [];
        for (let x = e; par[x] >= 0; x = par[x]) out.push({ cell: mv[x] & 31, dir: (mv[x] >> 5) & 3, dist: mv[x] >> 7 });
        return { moves: out.reverse(), proven: w === 1 && !o.target, nodes };
      }
      if (nodes > maxNodes || (nodes % 2048 === 0 && Date.now() > deadline)) return { moves: null, proven: false, nodes };
      const st = { c, t: t0 + G[e], dead: false };
      const g = G[e] + 1;
      for (const m of b.moves(st)) {
        const nx = b.apply(st, m)!;
        if (nx.dead) continue;
        const i = find(nx.c);
        const code = m.cell | (m.dir << 5) | (m.dist << 7);
        if (i >= 0) {
          if (g < G[i]) { G[i] = g; par[i] = e; mv[i] = code; arena.set(nx.c, i * n); closed[i] = 0; push(i); }
          continue;
        }
        const h = this.h(nx.c, o.target);
        if (h >= INF) continue;
        push(add(nx.c, ~i, g, h, e, code));
      }
    }
  }

  /** Best answer within a time budget: tries the exact search first, then greedier ones. */
  best(o: { from?: Uint8Array; t0?: number; target?: Uint8Array; ms?: number } = {}): SolveResult {
    const ms = o.ms ?? 1500;
    const big = this.b.n > 12;
    const plan: [number, number][] = big ? [[1, 0.25], [1.5, 0.3], [2.5, 0.5], [5, 2]] : [[1, 0.6], [2, 0.4], [4, 1]];
    let r: SolveResult = { moves: null, proven: false, nodes: 0 };
    for (const [weight, share] of plan) {
      r = this.solve({ from: o.from, t0: o.t0, weight, maxMs: ms * share, maxNodes: 4e6 });
      if (r.moves || r.proven) return r;
    }
    if (o.target) r = this.solve({ from: o.from, t0: o.t0, weight: 3, maxMs: ms * 2, target: o.target, maxNodes: 4e6 });
    return r;
  }
}

export function verify(lv: Level, moves: Move[]): boolean {
  const b = new Board(lv);
  let s = b.initial();
  for (const m of moves) { const x = b.apply(s, m); if (!x) return false; s = x; }
  return b.solved(s);
}
