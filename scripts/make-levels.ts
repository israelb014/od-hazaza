// Builds the journey. Usage: tsx scripts/make-levels.ts [world…]   (keeps the others)
import { existsSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { makeBoard, Spec, rowGate, colGate } from '../src/core/gen';
import { mulberry32 } from '../src/core/rng';
import { Board, ID, Level } from '../src/core/engine';
import { verify } from '../src/core/solver';
const F = 'src/data/levels.json';
const snake = (w: number, h: number) => Array.from({ length: w * h }, (_, i) => { const y = Math.floor(i / w), x = i % w; return y * w + (y % 2 ? w - 1 - x : x); });
const cols = (w: number, h: number) => Array.from({ length: w * h }, (_, i) => (i % h) * w + Math.floor(i / h));
const spiral = (w: number, h: number) => { const o: number[] = []; let a = 0, b = 0, c = w - 1, d = h - 1; while (a <= c && b <= d) { for (let x = a; x <= c; x++) o.push(b * w + x); b++; for (let y = b; y <= d; y++) o.push(y * w + c); c--; if (b <= d) { for (let x = c; x >= a; x--) o.push(d * w + x); d--; } if (a <= c) { for (let y = d; y >= b; y--) o.push(y * w + a); a++; } } return o; };
interface L extends Spec { pic?: string; need?: Partial<Use> }
/** What the solution really does: a level about ice must glide, a level about gates must use one. */
interface Use { glide: number; gate: number; flip: number; lock: number; push: number }
const S = (w: number, h: number, lo: number, hi: number, x: Partial<L> = {}): L => ({ w, h, lo, hi, nodes: 400000, tries: 60, ...x });
const worlds: L[][] = [
  // 1 numbers: sizes grow, then other orders (snake, columns, spiral, gap in the middle)
  [S(3, 3, 1, 1, { steps: 1 }), S(3, 3, 3, 3), S(3, 3, 5, 6), S(3, 3, 8, 9), S(4, 3, 7, 8), S(3, 3, 12, 13), S(4, 3, 11, 13), S(3, 3, 17, 18), S(4, 3, 15, 17), S(3, 3, 14, 16, { gapAt: [4] }),
    S(4, 3, 19, 21), S(3, 3, 22, 24), S(3, 3, 16, 19, { order: snake(3, 3).filter((c) => c !== 8), gapAt: [8] }), S(4, 3, 23, 25), S(4, 4, 18, 21), S(4, 3, 20, 24, { order: cols(4, 3).filter((c) => c !== 11), gapAt: [11] }), S(4, 4, 24, 27), S(4, 3, 28, 31), S(4, 4, 28, 31),
    S(4, 4, 28, 33, { order: spiral(4, 4).slice(0, 15), gapAt: [spiral(4, 4)[15]] })],
  // 2 picture: every level is another illustration, at sizes where no two tiles look alike
  ([['pomegranate', 3, 3, 2, 2], ['peacock', 3, 3, 4, 5], ['fish', 3, 3, 8, 9], ['grapes', 4, 3, 8, 9], ['doves', 3, 3, 13, 14], ['gazelle', 4, 3, 12, 14], ['boat', 3, 3, 17, 18], ['city', 3, 3, 20, 21], ['sun', 4, 3, 17, 19], ['night', 3, 3, 15, 16], ['orange', 4, 3, 21, 23], ['olive', 3, 3, 23, 24], ['vase', 4, 4, 18, 21], ['hoopoe', 3, 3, 25, 26], ['butterfly', 4, 3, 25, 27], ['mandala', 4, 4, 23, 25], ['lighthouse', 3, 3, 27, 28], ['turtle', 4, 3, 29, 31], ['anemone', 4, 4, 27, 30], ['tree', 5, 4, 27, 32]] as [string, number, number, number, number][]).map(([pic, w, h, lo, hi]) => S(w, h, lo, hi, lo < 6 ? { pic, steps: lo } : { pic })),
  // 3 ice: open boards first, so a glide is seen, then pillars and pictures
  [S(3, 3, 1, 2, { gaps: 3, ice: 2, need: { glide: 1 } }), S(3, 3, 3, 4, { steps: 5, gaps: 3, ice: 4, need: { glide: 2 } }), S(3, 3, 5, 6, { gaps: 2, ice: 2, need: { glide: 1 } }), S(4, 3, 6, 7, { gaps: 3, ice: 7, need: { glide: 3 } }), S(3, 3, 8, 10, { gaps: 2, ice: 4, need: { glide: 2 } }), S(4, 3, 9, 10, { gaps: 2, ice: 4, need: { glide: 2 } }), S(4, 3, 10, 12, { gaps: 3, ice: 9, need: { glide: 4 } }), S(3, 3, 12, 14, { gaps: 2, ice: 7, need: { glide: 3 } }), S(4, 3, 13, 14, { gaps: 2, ice: 5, need: { glide: 3 } }), S(3, 3, 10, 12, { gaps: 2, ice: 3, pic: 'doves', need: { glide: 2 } }),
    S(4, 3, 14, 16, { gaps: 2, ice: 10, need: { glide: 4 } }), S(4, 4, 12, 14, { gaps: 3, ice: 5, need: { glide: 4 } }), S(4, 3, 12, 15, { gaps: 2, walls: [5], ice: 5, need: { glide: 2 } }), S(4, 3, 16, 18, { gaps: 2, ice: 6, need: { glide: 3 } }), S(4, 4, 14, 16, { gaps: 3, walls: [5, 10], ice: 6, need: { glide: 3 } }), S(4, 3, 15, 17, { gaps: 2, ice: 5, pic: 'orange', need: { glide: 3 } }), S(4, 4, 16, 18, { gaps: 3, ice: 8, need: { glide: 4 } }), S(3, 3, 16, 18, { gaps: 2, ice: 7, need: { glide: 3 } }), S(4, 3, 19, 22, { gaps: 2, ice: 10, need: { glide: 5 } }),
    S(4, 4, 18, 22, { gaps: 4, gapAt: [5, 6, 9, 10], ice: 12, need: { glide: 6 } })], // a frozen ring round an empty pond
  // 4 rails: longer lines, then two at once, then ice on the line
  [S(3, 3, 1, 2, { rail: { len: 3, plain: 9 } }), S(3, 3, 3, 4, { rail: { len: 4, plain: 9 } }), S(3, 3, 5, 6, { rail: { len: 5, plain: 9 } }), S(4, 3, 6, 7, { rail: { len: 5, plain: 9 } }), S(3, 3, 8, 9, { rail: { len: 6, plain: 1 } }), S(4, 3, 9, 10, { rail: { len: 6, plain: 4 } }), S(4, 3, 10, 12, { rail: { len: 7, plain: 3 } }), S(3, 3, 11, 13, { rail: { len: 7, plain: 1 } }), S(4, 3, 12, 14, { rail: { len: 7, plain: 1 } }), S(4, 3, 9, 11, { gaps: 2, ice: 3, rail: { len: 6, plain: 3 }, need: { glide: 2 } }),
    S(4, 3, 13, 15, { rail: { len: 8, plain: 2 } }), S(4, 4, 11, 13, { rail: { len: 7, plain: 5 } }), S(4, 3, 12, 14, { rail: { len: 4, plain: 3, tracks: 2 } }), S(4, 4, 13, 15, { rail: { len: 8, plain: 4 } }), S(4, 3, 14, 16, { rail: { len: 9, plain: 1 } }), S(4, 3, 11, 14, { gaps: 2, ice: 5, rail: { len: 8, plain: 1 }, need: { glide: 2 } }), S(4, 4, 14, 17, { rail: { len: 5, plain: 4, tracks: 2 } }), S(4, 4, 14, 17, { walls: [5], rail: { len: 8, plain: 3 } }), S(4, 3, 15, 18, { rail: { len: 5, plain: 1, tracks: 2 } }),
    S(4, 4, 17, 21, { rail: { len: 7, plain: 1, tracks: 2 } })], // two long lines share one tray
  // 5 locks
  [S(3, 3, 2, 3, { steps: 3, lock: 1, need: { lock: 1 } }), S(3, 3, 4, 5, { lock: 1, need: { lock: 1 } }), S(3, 3, 7, 8, { lock: 1, need: { lock: 1 } }), S(4, 3, 8, 10, { lock: 1, need: { lock: 1 } }), S(3, 3, 11, 12, { lock: 2, need: { lock: 1 } }), S(4, 3, 12, 14, { lock: 2, need: { lock: 1 } }), S(3, 3, 14, 16, { lock: 2, need: { lock: 2 } }), S(4, 3, 11, 13, { gaps: 2, ice: 3, lock: 1, need: { lock: 1, glide: 2 } }), S(4, 3, 16, 18, { lock: 2, need: { lock: 1 } }), S(3, 3, 14, 17, { lock: 1, pic: 'fish', need: { lock: 1 } }),
    S(4, 3, 18, 20, { lock: 3, need: { lock: 2 } }), S(4, 3, 9, 12, { lock: 1, rail: { len: 6, plain: 4 } }), S(4, 4, 15, 18, { lock: 3, key: 2, need: { lock: 2 } }), S(3, 3, 19, 22, { lock: 2, need: { lock: 2 } }), S(4, 3, 14, 17, { gaps: 2, ice: 4, lock: 2, need: { lock: 1, glide: 2 } }), S(4, 3, 20, 23, { lock: 3, need: { lock: 2 } }), S(4, 4, 11, 14, { lock: 2, rail: { len: 7, plain: 5 } }), S(4, 3, 19, 22, { lock: 2, pic: 'sun', need: { lock: 2 } }), S(4, 4, 20, 23, { lock: 4, key: 2, need: { lock: 3 } }),
    S(4, 4, 22, 28, { lock: 6, key: 1, need: { lock: 4 } })], // one key, six locks
  // 6 two-sided
  [S(3, 3, 2, 3, { gaps: 2, flip: 1, need: { flip: 2 } }), S(3, 3, 4, 5, { gaps: 2, flip: 1, need: { flip: 2 } }), S(3, 3, 6, 7, { gaps: 2, flip: 2, need: { flip: 3 } }), S(4, 3, 7, 8, { gaps: 2, flip: 2, need: { flip: 3 } }), S(3, 3, 9, 11, { gaps: 2, flip: 3, need: { flip: 4 } }), S(4, 3, 10, 12, { gaps: 2, flip: 3, need: { flip: 4 } }), S(3, 3, 12, 14, { gaps: 2, flip: 5, need: { flip: 6 } }), S(4, 3, 12, 14, { gaps: 2, flip: 5, need: { flip: 6 } }), S(4, 3, 11, 13, { gaps: 2, flip: 3, ice: 3, need: { flip: 3, glide: 2 } }), S(4, 3, 14, 16, { gaps: 2, flip: 5, need: { flip: 7 } }),
    S(4, 3, 13, 15, { gaps: 2, flip: 3, lock: 1, need: { flip: 3, lock: 1 } }), S(3, 3, 14, 17, { gaps: 2, flip: 7, need: { flip: 10 } }), S(4, 3, 9, 12, { gaps: 2, flip: 3, rail: { len: 6, plain: 3 }, need: { flip: 3 } }), S(4, 4, 13, 16, { gaps: 3, flip: 6, need: { flip: 7 } }), S(4, 3, 16, 18, { gaps: 2, flip: 6, need: { flip: 8 } }), S(4, 3, 15, 17, { gaps: 2, flip: 4, ice: 4, need: { flip: 4, glide: 2 } }), S(4, 3, 10, 13, { gaps: 2, flip: 5, rail: { len: 7, plain: 2 }, need: { flip: 4 } }), S(4, 3, 16, 19, { gaps: 2, flip: 4, lock: 2, need: { flip: 4, lock: 1 } }), S(4, 3, 18, 20, { gaps: 2, flip: 8, need: { flip: 11 } }),
    S(4, 3, 19, 23, { gaps: 2, flip: 10, need: { flip: 19 } })], // every tile has two sides
  // 7 fuse
  [S(3, 3, 2, 3, { steps: 3, fuse: 1, slack: 5 }), S(3, 3, 5, 6, { fuse: 1, slack: 4 }), S(3, 3, 8, 9, { fuse: 1, slack: 4 }), S(4, 3, 9, 11, { fuse: 1, slack: 4 }), S(3, 3, 12, 13, { fuse: 2, slack: 4 }), S(4, 3, 13, 15, { fuse: 2, slack: 3 }), S(3, 3, 15, 17, { fuse: 2, slack: 3 }), S(4, 3, 11, 13, { gaps: 2, ice: 4, fuse: 1, slack: 3, need: { glide: 2 } }), S(4, 3, 16, 18, { fuse: 2, slack: 3 }), S(4, 3, 14, 16, { fuse: 1, slack: 3, lock: 1, need: { lock: 1 } }),
    S(3, 3, 18, 20, { fuse: 3, slack: 2 }), S(4, 3, 12, 14, { gaps: 2, flip: 3, fuse: 1, slack: 3, need: { flip: 3 } }), S(4, 3, 18, 21, { fuse: 3, slack: 2 }), S(4, 4, 16, 19, { fuse: 2, slack: 3 }), S(4, 3, 17, 20, { fuse: 2, slack: 2, pic: 'vase' }), S(4, 3, 15, 18, { gaps: 2, ice: 4, fuse: 2, slack: 2, need: { glide: 2 } }), S(4, 3, 18, 21, { fuse: 2, slack: 2, lock: 2, need: { lock: 1 } }), S(4, 3, 15, 18, { gaps: 2, flip: 4, fuse: 2, slack: 2, need: { flip: 4 } }), S(4, 3, 21, 24, { fuse: 4, slack: 2 }),
    S(4, 4, 21, 25, { fuse: 7, slack: 2 })], // seven burning at once
  // 8 gates
  [S(3, 3, 1, 2, { steps: 2, gates: [rowGate(3, 1)], need: { gate: 1 } }), S(3, 3, 3, 4, { gates: [rowGate(3, 1)], need: { gate: 1 } }), S(3, 3, 6, 8, { gates: [rowGate(3, 1)], need: { gate: 2 } }), S(4, 3, 8, 9, { gates: [rowGate(4, 1)], need: { gate: 2 } }), S(3, 3, 10, 12, { gates: [rowGate(3, 1), colGate(3, 3, 1)], need: { gate: 3 } }), S(4, 3, 12, 14, { gates: [colGate(4, 3, 2)], need: { gate: 2 } }), S(4, 3, 11, 13, { gaps: 2, ice: 4, gates: [rowGate(4, 1)], need: { gate: 2, glide: 3 } }), S(3, 3, 13, 16, { gates: [rowGate(3, 0, 2)], need: { gate: 3 } }), S(4, 3, 14, 16, { lock: 2, gates: [rowGate(4, 1)], need: { gate: 2, lock: 1 } }), S(4, 3, 15, 17, { gates: [rowGate(4, 0), rowGate(4, 2)], need: { gate: 3 } }),
    S(4, 3, 12, 15, { gaps: 2, flip: 4, gates: [colGate(4, 3, 1)], need: { gate: 2, flip: 3 } }), S(4, 3, 15, 18, { gates: [rowGate(4, 1), colGate(4, 3, 1)], pic: 'mandala', need: { gate: 3 } }), S(4, 3, 14, 17, { fuse: 2, slack: 2, gates: [rowGate(4, 1)], need: { gate: 2 } }), S(4, 4, 15, 18, { gates: [rowGate(4, 1), colGate(4, 4, 2)], need: { gate: 3 } }), S(4, 3, 9, 13, { rail: { len: 7, plain: 2 }, gates: [rowGate(4, 1)], need: { gate: 2 } }), S(4, 3, 14, 17, { gaps: 2, ice: 3, flip: 3, gates: [rowGate(4, 1)], need: { gate: 2, glide: 2, flip: 2 } }), S(4, 3, 17, 20, { gates: [rowGate(4, 0, 2), rowGate(4, 2, 0)], need: { gate: 4 } }), S(4, 3, 15, 19, { lock: 2, fuse: 2, slack: 2, gates: [rowGate(4, 1)], need: { gate: 2, lock: 1 } }), S(4, 4, 18, 21, { gates: [rowGate(4, 0), rowGate(4, 3), colGate(4, 4, 0), colGate(4, 4, 3)], need: { gate: 5 } }),
    S(4, 4, 14, 20, { nodes: 150000, gaps: 2, ice: 3, flip: 3, lock: 2, fuse: 2, slack: 3, gates: [rowGate(4, 1), colGate(4, 4, 2)], need: { gate: 3, glide: 2, flip: 2, lock: 1 } })], // every rule in the game
];
const old: (Level[] | null)[] = existsSync(F) ? JSON.parse(readFileSync(F, 'utf8')) : [];
export function check(lv: Level) { return verify(lv, Board.unpackMoves(lv.sol!)); }
function used(lv: Level): Use {
  const b = new Board(lv); let s = b.initial(); const u: Use = { glide: 0, gate: 0, flip: 0, lock: 0, push: 0 };
  for (const v of lv.start) { const p = b.piece(v); if (p?.lock && !b.isHome(lv.start.indexOf(v), v)) u.lock++; }
  for (const m of Board.unpackMoves(lv.sol!)) { const p = lv.pieces[s.c[m.cell] & ID]; const k = p.ice ? b.reach(s.c, m.cell, m.dir) : m.dist; let c = m.cell, g = false; for (let i = 0; i < k; i++) { if (b.nb[c * 4 + m.dir] !== b.grid[c * 4 + m.dir]) g = true; c = b.nb[c * 4 + m.dir]; } if (g) u.gate++; if (p.ice && k > 1) u.glide++; if (p.flip) u.flip++; s = b.apply(s, m)!; }
  return u;
}
const missOf = (s: L, lv: Level) => { const u = used(lv); let miss = Math.max(0, s.lo - lv.opt!, lv.opt! - s.hi); for (const [q, n] of Object.entries(s.need || {})) miss += 2 * Math.max(0, n! - u[q as keyof Use]); return miss + (lv.proven ? 0 : 0.5); };
/** Levels already on disk that still fit their recipe are kept, so a released level never changes under a player. FRESH=1 rebuilds. */
function make(w: number): Level[] {
  const seen = new Set<string>(); const have: Level[] = process.env.FRESH ? [] : existsSync(`${F}.${w + 1}`) ? JSON.parse(readFileSync(`${F}.${w + 1}`, 'utf8')) : old[w] || [];
  return worlds[w].map((s, l) => {
    let best: Level | null = null, bs = 1e9; const o = have[l]; if (o && o.w === s.w && o.h === s.h && !missOf(s, o) && check(o)) { seen.add(o.start.join()); return o; }
    for (let k = 0; k < 160; k++) {
      const lv = makeBoard({ ...s, tries: 4 }, mulberry32(1000 * (w + 1) + l * 17 + 5 + k * 7919)); if (!lv || !check(lv) || seen.has(lv.start.join())) continue;
      const miss = missOf(s, lv);
      if (miss < bs) { bs = miss; best = lv; } if (!miss) break;
    }
    if (!best) throw new Error(`${w + 1}-${l + 1} failed`); if (s.pic) best.pic = s.pic; seen.add(best.start.join());
    console.log(`${w + 1}-${l + 1}`, `${s.w}x${s.h}`, 'opt', best.opt, best.proven ? '' : '(best found)', bs ? `MISS ${bs} ${JSON.stringify(used(best))} wanted ${s.lo}-${s.hi} ${JSON.stringify(s.need || {})}` : ''); return best;
  });
}
const args = process.argv.slice(2);
if (args[0] === '--one') writeFileSync(`${F}.${args[1]}`, JSON.stringify(make(+args[1] - 1)));
else {
  // one process per world, merged at the end
  worlds.forEach((sp, w) => { if (sp.length !== 20) throw new Error(`world ${w + 1}: ${sp.length} levels`); });
  const want = args.length ? args.map(Number) : worlds.map((_, i) => i + 1);
  Promise.all(want.map((w) => new Promise<void>((ok, no) => spawn('npx', ['tsx', 'scripts/make-levels.ts', '--one', String(w)], { stdio: 'inherit' }).on('exit', (c) => (c ? no(new Error(`world ${w}`)) : ok()))))).then(() => {
    const out = Array.from({ length: 8 }, (_, i) => old[i] || null) as (Level[] | null)[]; for (const w of want) { out[w - 1] = JSON.parse(readFileSync(`${F}.${w}`, 'utf8')); unlinkSync(`${F}.${w}`); } writeFileSync(F, JSON.stringify(out));
  });
}
