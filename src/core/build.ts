// Builders for solved boards + backwards scrambling.
import { Board, EMPTY, FACE, FLAG, WALL, ID, Level, Piece } from './engine';
import { Rng } from './rng';

/** Solved layout: `order[k]` is the home cell of tile k+1. */
export function orderedLevel(w: number, h: number, blanks: number[], order?: number[], mod?: (p: Piece, i: number) => void, walls: number[] = []): Level {
  const n = w * h, free = new Set([...blanks, ...walls]);
  const cells = order ?? Array.from({ length: n }, (_, i) => i).filter((i) => !free.has(i));
  const start = new Array(n).fill(EMPTY);
  for (const c of walls) start[c] = WALL;
  const pieces: Piece[] = cells.map((c, i) => { const p: Piece = { home: [c, c], label: String(i + 1) }; mod?.(p, i); return p; });
  cells.forEach((c, i) => { start[c] = i | (pieces[i].lock || pieces[i].fuse ? FLAG : 0); });
  return { w, h, pieces, start };
}

/** Walks backwards from the solved board with legal moves only. Returns null if locks / fuses did not all re-arm. */
export function scramble(lv: Level, steps: number, rng: Rng): Level | null {
  const b = new Board(lv);
  let c = Uint8Array.from(lv.start);
  const key = (a: Uint8Array) => a.join();
  const seen = new Set([key(c)]);
  let left = steps, guard = 0;
  const armed = () => { for (const v of c) if (v < WALL && v & FLAG) return false; return true; };
  while ((left > 0 || !armed()) && guard++ < steps * 6 + 200) {
    let ps = b.predecessors(c);
    if (!ps.length) return null;
    const fresh = ps.filter((p) => !seen.has(key(p)));
    if (fresh.length) ps = fresh;
    // re-arming is rare, so take it often when offered
    const arm = ps.filter((p) => count(p) < count(c));
    if (arm.length && rng() < 0.5) ps = arm;
    c = ps[Math.floor(rng() * ps.length)] as Uint8Array<ArrayBuffer>;
    seen.add(key(c));
    left--;
  }
  if (!armed()) return null;
  const out: Level = { ...lv, start: Array.from(c) };
  return new Board(out).solvedCells(c) ? null : out;
}
const count = (c: Uint8Array) => { let k = 0; for (const v of c) if (v < WALL && v & FLAG) k++; return k; };
void FACE; void ID;
