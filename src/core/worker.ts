import { Board, Level, Move } from './engine';
import { Solver } from './solver';
import { runBoard } from '../game/run';
import { classicBoard, dailyBoard } from '../game/modes';
export type Job = { id: number; t: 'hint'; lv: Level; c: number[]; at: number } | { id: number; t: 'run'; seed: number; round: number; ups: string[] } | { id: number; t: 'classic'; w: number; h: number; seed: number } | { id: number; t: 'daily'; day: string };
export function doJob(j: Job): unknown {
  if (j.t === 'run') return runBoard(j.seed, j.round, j.ups);
  if (j.t === 'classic') return classicBoard(j.w, j.h, j.seed);
  if (j.t === 'daily') return dailyBoard(j.day);
  const b = new Board(j.lv); let target: Uint8Array | undefined;
  if (j.lv.tracks && j.lv.sol) { let s = b.initial(); for (const m of Board.unpackMoves(j.lv.sol)) s = b.apply(s, m) || s; target = s.c; }
  const r = new Solver(b).best({ from: Uint8Array.from(j.c), t0: j.at, target, ms: 1600 });
  return { moves: r.moves as Move[] | null, dead: !r.moves && r.proven };
}
const g = self as unknown as { document?: unknown; onmessage: unknown; postMessage(m: unknown): void };
if (typeof g.document === 'undefined') g.onmessage = (e: MessageEvent<Job>) => { let v: unknown = null; try { v = doJob(e.data); } catch (x) { console.error(x); } g.postMessage({ id: e.data.id, v }); };
