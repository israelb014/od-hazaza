// One board being played: moves, unlimited undo, exact save and restore.
import { Board, Level, Move, State, ID } from './engine';

export interface SessionSave { lv: Level; log: string; at: number[]; ms: number }
export class Session {
  readonly board: Board;
  state: State;
  /** each gesture (one tap or drag) is one undo step */
  private past: State[] = [];
  private groups: Move[][] = [];
  times: number[] = [];
  ms = 0;
  constructor(readonly lv: Level) { this.board = new Board(lv); this.state = this.board.initial(); }
  get moves() { return this.state.t; }
  get steps() { return this.groups.length; }
  get canUndo() { return this.past.length > 0; }
  get solved() { return this.board.solved(this.state); }
  /** Applies as many of the moves as are legal. Returns them with their true distance. */
  push(ms: Move[]): Move[] {
    const done: Move[] = []; const before = this.state;
    for (const m of ms) {
      if (this.state.dead || this.solved) break;
      const v = this.state.c[m.cell]; const reach = this.board.reach(this.state.c, m.cell, m.dir);
      const n = this.board.apply(this.state, m); if (!n) break;
      done.push({ cell: m.cell, dir: m.dir, dist: this.lv.pieces[v & ID].ice ? reach : Math.min(reach, Math.max(1, m.dist)) }); this.state = n;
    }
    if (done.length) { this.past.push(before); this.groups.push(done); this.times.push(Math.round(this.ms)); }
    return done;
  }
  undo(): boolean { const p = this.past.pop(); if (!p) return false; this.groups.pop(); this.times.pop(); this.state = p; return true; }
  restart() { this.past = []; this.groups = []; this.times = []; this.state = this.board.initial(); this.ms = 0; }
  log(): string { return this.groups.map((g) => this.board.packMoves(g)).join('/'); }
  save(): SessionSave { return { lv: this.lv, log: this.log(), at: this.times, ms: Math.round(this.ms) }; }
  static restore(s: SessionSave): Session {
    const x = new Session(s.lv);
    if (s.log) for (const [i, g] of s.log.split('/').entries()) { x.ms = s.at?.[i] ?? 0; if (!x.push(Board.unpackMoves(g)).length) break; }
    x.ms = s.ms || 0; return x;
  }
}
export function starsFor(moves: number, opt: number): number { return moves <= opt + Math.max(1, Math.floor(opt * 0.12)) ? 3 : moves <= Math.ceil(opt * 1.6) + 2 ? 2 : 1; }
export function starLimits(opt: number): [number, number] { return [opt + Math.max(1, Math.floor(opt * 0.12)), Math.ceil(opt * 1.6) + 2]; }
