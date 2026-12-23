// Pure rules engine. A board state is one byte per cell:
//   EMPTY, WALL, or  pieceId | FACE (flipped) | FLAG (lock opened / fuse put out)
// A move = one tile gliding in one straight line. Cost is 1 whatever the distance.
export const EMPTY = 255;
export const WALL = 254;
export const FACE = 32;
export const FLAG = 64;
export const ID = 31;

export const RIGHT = 0, DOWN = 1, LEFT = 2, UP = 3;
export const DX = [1, 0, -1, 0];
export const DY = [0, 1, 0, -1];
export const opp = (d: number) => (d + 2) & 3;

export interface Piece {
  /** home cell per face; -1 = this face is never right; undefined home = tile without a home (rails) */
  home?: [number, number];
  label?: string;      // what is inlaid on the front
  label2?: string;     // and on the back (two-sided tiles)
  ice?: boolean;       // glides until something stops it
  flip?: boolean;      // turns over on every move
  lock?: boolean;      // cannot move until a key tile touches it
  key?: boolean;
  fuse?: number;       // must reach home within this many moves
  rail?: [number, number]; // rail openings per face, bit per direction
  bolt?: boolean;      // screwed to the tray, never moves
}
export interface Gate { a: number; dir: number; b: number } // leaving a through dir enters b, still moving in dir
export interface Track { from: [number, number]; to: [number, number] } // [cell, side]
export interface Level {
  w: number; h: number;
  pieces: Piece[];
  start: number[];     // byte per cell
  gates?: Gate[];
  tracks?: Track[];
  opt?: number;        // best known solution length
  proven?: boolean;    // opt is optimal
  sol?: string;        // the solution, packed
  pic?: string;        // painted board: which illustration
}
export interface State { c: Uint8Array; t: number; dead: boolean }
export interface Move { cell: number; dir: number; dist: number }

export class Board {
  readonly n: number;
  readonly nb: Int16Array;
  readonly grid: Int16Array; // neighbours without gates (key contact, rails)
  readonly hasFuse: boolean;
  readonly hasLock: boolean;
  readonly blanks: number;
  constructor(readonly lv: Level) {
    const { w, h } = lv;
    this.n = w * h;
    this.nb = new Int16Array(this.n * 4).fill(-1);
    for (let c = 0; c < this.n; c++) for (let d = 0; d < 4; d++) {
      const x = (c % w) + DX[d], y = Math.floor(c / w) + DY[d];
      if (x >= 0 && y >= 0 && x < w && y < h) this.nb[c * 4 + d] = y * w + x;
    }
    this.grid = this.nb.slice();
    for (const g of lv.gates || []) { this.nb[g.a * 4 + g.dir] = g.b; this.nb[g.b * 4 + opp(g.dir)] = g.a; }
    this.hasFuse = lv.pieces.some((p) => p.fuse);
    this.hasLock = lv.pieces.some((p) => p.lock);
    this.blanks = lv.start.filter((v) => v === EMPTY).length;
  }
  initial(): State {
    const s: State = { c: Uint8Array.from(this.lv.start), t: 0, dead: false };
    this.settle(s.c);
    return s;
  }
  piece(v: number): Piece | null { return v >= WALL ? null : this.lv.pieces[v & ID]; }
  isHome(cell: number, v: number): boolean {
    const p = this.lv.pieces[v & ID];
    return !!p.home && p.home[v & FACE ? 1 : 0] === cell;
  }
  /** Opens locks touched by a key and puts out fuses that are home. */
  settle(c: Uint8Array): void {
    if (!this.hasFuse && !this.hasLock) return;
    for (let i = 0; i < this.n; i++) {
      const v = c[i];
      if (v >= WALL || v & FLAG) continue;
      const p = this.lv.pieces[v & ID];
      if (p.fuse && this.isHome(i, v)) c[i] |= FLAG;
      else if (p.lock) for (let d = 0; d < 4; d++) {
        const q = this.grid[i * 4 + d];
        if (q >= 0 && c[q] < WALL && this.lv.pieces[c[q] & ID].key) { c[i] |= FLAG; break; }
      }
    }
  }
  movable(v: number): boolean {
    if (v >= WALL) return false;
    const p = this.lv.pieces[v & ID];
    return !p.bolt && !(p.lock && !(v & FLAG));
  }
  /** How far the tile could glide in that direction. */
  reach(c: Uint8Array, cell: number, dir: number): number {
    let k = 0, q = this.nb[cell * 4 + dir];
    while (q >= 0 && q !== cell && c[q] === EMPTY && k < 8) { k++; q = this.nb[q * 4 + dir]; }
    return k;
  }
  at(cell: number, dir: number, dist: number): number {
    for (let i = 0; i < dist; i++) cell = this.nb[cell * 4 + dir];
    return cell;
  }
  /** Returns the next state, or null when the move is illegal. */
  apply(s: State, m: Move): State | null {
    if (s.dead) return null;
    const v = s.c[m.cell];
    if (!this.movable(v)) return null;
    const max = this.reach(s.c, m.cell, m.dir);
    if (!max) return null;
    const p = this.lv.pieces[v & ID];
    const k = p.ice ? max : Math.min(max, Math.max(1, m.dist));
    const to = this.at(m.cell, m.dir, k);
    const c = s.c.slice();
    c[m.cell] = EMPTY;
    c[to] = p.flip ? v ^ FACE : v;
    this.settle(c);
    const t = s.t + 1;
    return { c, t, dead: this.hasFuse && this.burnt(c, t) };
  }
  burnt(c: Uint8Array, t: number): boolean {
    for (let i = 0; i < this.n; i++) {
      const v = c[i];
      if (v >= WALL || v & FLAG) continue;
      const f = this.lv.pieces[v & ID].fuse;
      if (f && t >= f) return true;
    }
    return false;
  }
  moves(s: State): Move[] {
    const out: Move[] = [];
    if (s.dead) return out;
    for (let cell = 0; cell < this.n; cell++) {
      const v = s.c[cell];
      if (!this.movable(v)) continue;
      const ice = this.lv.pieces[v & ID].ice;
      for (let d = 0; d < 4; d++) {
        const k = this.reach(s.c, cell, d);
        if (!k) continue;
        if (ice) out.push({ cell, dir: d, dist: k });
        else for (let i = 1; i <= k; i++) out.push({ cell, dir: d, dist: i });
      }
    }
    return out;
  }
  /** Follows a rail from its entrance. Returns visited cells and whether it reaches an exit. */
  trace(c: Uint8Array, tr: Track): { cells: number[]; ok: boolean } {
    const cells: number[] = [];
    let cell = tr.from[0], side = tr.from[1];
    for (let guard = 0; guard < this.n * 2; guard++) {
      const v = c[cell];
      if (v >= WALL) return { cells, ok: false };
      const p = this.lv.pieces[v & ID];
      const m = p.rail ? p.rail[v & FACE ? 1 : 0] : 0;
      if (!(m & (1 << side))) return { cells, ok: false };
      const out = m === 15 ? opp(side) : 31 - Math.clz32(m & ~(1 << side));
      cells.push(cell);
      if (cell === tr.to[0] && out === tr.to[1]) return { cells, ok: true };
      const q = this.grid[cell * 4 + out];
      if (q < 0) return { cells, ok: false };
      cell = q; side = opp(out);
    }
    return { cells, ok: false };
  }
  solved(s: State): boolean {
    if (s.dead) return false;
    return this.solvedCells(s.c);
  }
  solvedCells(c: Uint8Array): boolean {
    for (let i = 0; i < this.n; i++) {
      const v = c[i];
      if (v < WALL && this.lv.pieces[v & ID].home && !this.isHome(i, v)) return false;
    }
    for (const tr of this.lv.tracks || []) if (!this.trace(c, tr).ok) return false;
    return true;
  }
  /** All states one legal move before c (used to build boards backwards from the solved one). */
  predecessors(c: Uint8Array): Uint8Array[] {
    const out: Uint8Array[] = [];
    const same = (a: Uint8Array, b: Uint8Array) => { for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false; return true; };
    const flagged: number[] = [];
    for (let i = 0; i < this.n; i++) if (c[i] < WALL && c[i] & FLAG) flagged.push(i);
    for (let cell = 0; cell < this.n; cell++) {
      const v = c[cell];
      if (v >= WALL || this.lv.pieces[v & ID].bolt) continue;
      const p = this.lv.pieces[v & ID];
      for (let d = 0; d < 4; d++) {
        const k = this.reach(c, cell, opp(d));
        for (let i = 1; i <= k; i++) {
          const from = this.at(cell, opp(d), i);
          const prev = c.slice();
          prev[cell] = EMPTY;
          prev[from] = p.flip ? v ^ FACE : v;
          for (const clear of [-1, ...flagged]) {
            const q = prev.slice();
            if (clear >= 0) q[clear === cell ? from : clear] &= ~FLAG;
            const norm = q.slice(); this.settle(norm);
            if (!same(norm, q)) continue; // such a state would already have opened / gone out
            const nx = this.apply({ c: q, t: -1e6, dead: false }, { cell: from, dir: d, dist: i });
            if (nx && same(nx.c, c)) out.push(q);
          }
        }
      }
    }
    return out;
  }
  packMoves(ms: Move[]): string { return ms.map((m) => m.cell.toString(36) + 'rdlu'[m.dir] + (m.dist > 1 ? m.dist : '')).join('.'); }
  static unpackMoves(s: string): Move[] {
    return s ? s.split('.').map((x) => ({ cell: parseInt(x[0], 36), dir: 'rdlu'.indexOf(x[1]), dist: x.length > 2 ? +x.slice(2) : 1 })) : [];
  }
}

/** The run of tiles pushed when `cell` moves toward dir: the tiles between it and the first gap, nearest the gap first. */
export function pushRun(b: Board, c: Uint8Array, cell: number, dir: number): number[] | null {
  const run: number[] = [];
  let q = cell;
  for (let i = 0; i <= b.n; i++) {
    if (q < 0 || c[q] === WALL) return null;
    if (c[q] === EMPTY) return run.length ? run.reverse() : null;
    if (!b.movable(c[q]) || run.includes(q)) return null;
    run.push(q);
    q = b.nb[q * 4 + dir];
  }
  return null;
}
