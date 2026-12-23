// Builds the journey. Usage: tsx scripts/make-levels.ts [world…]   (keeps the others)
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { makeBoard, Spec, rowGate, colGate } from '../src/core/gen';
import { mulberry32 } from '../src/core/rng';
import { Board, Level } from '../src/core/engine';
import { verify } from '../src/core/solver';
const F = 'src/data/levels.json';
const range = (n: number, f: (i: number) => Spec) => Array.from({ length: n }, (_, i) => f(i));
const snake = (w: number, h: number) => Array.from({ length: w * h }, (_, i) => { const y = Math.floor(i / w), x = i % w; return y * w + (y % 2 ? w - 1 - x : x); });
const cols = (w: number, h: number) => Array.from({ length: w * h }, (_, i) => (i % h) * w + Math.floor(i / h));
const spiral = (w: number, h: number) => { const o: number[] = []; let a = 0, b = 0, c = w - 1, d = h - 1; while (a <= c && b <= d) { for (let x = a; x <= c; x++) o.push(b * w + x); b++; for (let y = b; y <= d; y++) o.push(y * w + c); c--; if (b <= d) { for (let x = c; x >= a; x--) o.push(d * w + x); d--; } if (a <= c) { for (let y = d; y >= b; y--) o.push(y * w + a); a++; } } return o; };
const S = (w: number, h: number, lo: number, hi: number, x: Partial<Spec> = {}): Spec => ({ w, h, lo, hi, nodes: 400000, tries: 60, ...x });
void colGate;
const worlds: Spec[][] = [
  // 1 numbers: sizes grow, then other orders (snake, columns, spiral, gap in the middle)
  [S(3, 3, 1, 1, { steps: 1 }), S(3, 3, 3, 3), S(3, 3, 5, 6), S(3, 3, 8, 9), S(4, 3, 7, 8), S(3, 3, 12, 13), S(4, 3, 11, 13), S(3, 3, 17, 18), S(4, 3, 15, 17), S(3, 3, 14, 16, { gapAt: [4] }),
    S(4, 3, 19, 21), S(3, 3, 22, 24), S(3, 3, 16, 19, { order: snake(3, 3).filter((c) => c !== 8), gapAt: [8] }), S(4, 3, 23, 25), S(4, 4, 18, 21), S(4, 3, 20, 24, { order: cols(4, 3).filter((c) => c !== 11), gapAt: [11] }), S(4, 4, 24, 27), S(4, 3, 28, 31), S(4, 4, 28, 31),
    S(4, 4, 28, 33, { order: spiral(4, 4).slice(0, 15), gapAt: [spiral(4, 4)[15]] })],
];
const old: (Level[] | null)[] = existsSync(F) ? JSON.parse(readFileSync(F, 'utf8')) : [];
const want = process.argv.slice(2).map(Number); const out = Array.from({ length: 8 }, (_, i) => old[i] || null) as (Level[] | null)[];
export function check(lv: Level) { return verify(lv, Board.unpackMoves(lv.sol!)); }
worlds.forEach((sp, w) => {
  if (want.length && !want.includes(w + 1)) return; if (sp.length !== 20) throw new Error(`world ${w + 1}: ${sp.length} levels`);
  out[w] = sp.map((s, l) => { const lv = makeBoard(s, mulberry32(1000 * (w + 1) + l * 17 + 5)); if (!lv || !check(lv)) throw new Error(`${w + 1}-${l + 1} failed`); const ok = lv.opt! >= s.lo && lv.opt! <= s.hi; console.log(`${w + 1}-${l + 1}`, `${s.w}x${s.h}`, 'opt', lv.opt, lv.proven ? '' : '(best found)', ok ? '' : `wanted ${s.lo}-${s.hi}`); return lv; });
});
writeFileSync(F, JSON.stringify(out)); void range; void rowGate;
