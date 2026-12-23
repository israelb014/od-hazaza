import { describe, it, expect } from 'vitest';
import { Board, EMPTY, FLAG, FACE, pushRun, Level } from '../src/core/engine';
import { Solver, verify } from '../src/core/solver';
import { orderedLevel, scramble } from '../src/core/build';
import { mulberry32 } from '../src/core/rng';

/** plain breadth-first search, independent of the A* code */
function bfs(lv: Level, limit = 400000): number {
  const b = new Board(lv);
  let front = [b.initial()], d = 0;
  const seen = new Set([front[0].c.join()]);
  while (front.length && seen.size < limit) {
    const next = [];
    for (const s of front) {
      if (b.solved(s)) return d;
      for (const m of b.moves(s)) { const x = b.apply(s, m)!; const k = x.c.join(); if (!x.dead && !seen.has(k)) { seen.add(k); next.push(x); } }
    }
    front = next; d++;
  }
  return -1;
}
const E8 = [8];
describe('rules', () => {
  it('normal tile moves into the gap', () => {
    const lv = orderedLevel(3, 3, E8); const b = new Board(lv);
    const s = b.apply(b.initial(), { cell: 7, dir: 0, dist: 1 })!;
    expect(s.c[8]).toBe(7); expect(s.c[7]).toBe(EMPTY); expect(b.solved(s)).toBe(false);
  });
  it('ice glides until stopped', () => {
    const lv = orderedLevel(3, 3, [7, 8], undefined, (p, i) => { if (i === 6) p.ice = true; }); const b = new Board(lv);
    expect(b.apply(b.initial(), { cell: 6, dir: 0, dist: 1 })!.c[8]).toBe(6);
  });
  it('two-sided tile turns once per move, whatever the distance', () => {
    const lv = orderedLevel(3, 3, [7, 8], undefined, (p, i) => { if (i === 6) { p.flip = true; p.home = [6, -1]; } }); const b = new Board(lv);
    const s = b.apply(b.initial(), { cell: 6, dir: 0, dist: 2 })!;
    expect(s.c[8]).toBe(6 | FACE);
    const r = b.apply(b.apply(s, { cell: 8, dir: 2, dist: 1 })!, { cell: 7, dir: 2, dist: 1 })!;
    expect(b.solved(r)).toBe(false);
  });
  it('lock opens next to the key and stays open', () => {
    const lv = orderedLevel(3, 3, E8, undefined, (p, i) => { if (i === 7) p.lock = true; if (i === 0) p.key = true; });
    lv.start = [1, 2, 3, 4, 0, 5, 6, 7, EMPTY]; const b = new Board(lv);
    expect(b.initial().c[7] & FLAG).toBe(FLAG);
    lv.start = [0, 1, 2, 3, 4, 5, 6, 7, EMPTY];
    expect(new Board(lv).apply(new Board(lv).initial(), { cell: 7, dir: 0, dist: 1 })).toBeNull();
  });
  it('fuse burns out', () => {
    const lv = orderedLevel(3, 3, E8, undefined, (p, i) => { if (i === 7) p.fuse = 2; }); lv.start = [0, 1, 2, 3, 4, 5, 6, EMPTY, 7]; const b = new Board(lv);
    const ok = b.apply(b.initial(), { cell: 8, dir: 2, dist: 1 })!; expect(b.solved(ok)).toBe(true);
    const a = b.apply(b.initial(), { cell: 6, dir: 0, dist: 1 })!; expect(a.dead).toBe(false);
    expect(b.apply(a, { cell: 7, dir: 2, dist: 1 })!.dead).toBe(true);
  });
  it('gate wraps around', () => {
    const lv = { ...orderedLevel(3, 3, [3]), gates: [{ a: 5, dir: 0, b: 3 }] }; const b = new Board(lv);
    const s = b.apply(b.initial(), { cell: 5, dir: 0, dist: 1 })!; expect(s.c[3]).toBe(4); expect(s.c[5]).toBe(EMPTY);
    expect(b.apply(s, { cell: 3, dir: 2, dist: 1 })!.c[5]).toBe(4);
  });
  it('rail is traced through curves', () => {
    const lv: Level = { w: 2, h: 2, pieces: [{ rail: [6, 6] }, { rail: [12, 12] }, { rail: [3, 3] }], start: [EMPTY, 0, 1, 2], tracks: [{ from: [0, 2], to: [3, 0] }] };
    const b = new Board(lv); expect(b.solved(b.initial())).toBe(false);
    expect(b.trace(Uint8Array.from([0, 2, EMPTY, 1]), { from: [0, 2], to: [0, 1] }).ok).toBe(true);
  });
  it('a push run is nearest-gap first', () => {
    const b = new Board(orderedLevel(4, 3, [11])); expect(pushRun(b, b.initial().c, 8, 0)).toEqual([10, 9, 8]);
  });
});
describe('solver', () => {
  const variants: [string, (r: () => number) => Level][] = [
    ['plain', () => orderedLevel(3, 3, E8)],
    ['two gaps', () => orderedLevel(3, 3, [7, 8])],
    ['ice', (r) => orderedLevel(3, 3, [7, 8], undefined, (p) => { if (r() < 0.5) p.ice = true; })],
    ['flip', (r) => orderedLevel(3, 3, [7, 8], undefined, (p) => { if (r() < 0.4) { p.flip = true; p.home![1] = -1; } })],
    ['lock', (r) => orderedLevel(3, 3, E8, undefined, (p, i) => { if (i === 0) p.key = true; else if (r() < 0.25) p.lock = true; })],
    ['gates', () => ({ ...orderedLevel(3, 3, E8), gates: [{ a: 5, dir: 0, b: 3 }] })],
    ['fuse', (r) => orderedLevel(3, 3, E8, undefined, (p, i) => { if (i === Math.floor(r() * 8)) p.fuse = 60; })],
    ['mix', (r) => ({ ...orderedLevel(3, 3, [4, 8], undefined, (p, i) => { if (i === 1) p.key = true; else if (i === 3) p.lock = true; else if (r() < 0.3) p.ice = true; else if (r() < 0.3) { p.flip = true; p.home![1] = -1; } }), gates: [{ a: 2, dir: 0, b: 0 }] })],
  ];
  for (const [name, make] of variants) it(`${name}: A* matches plain BFS`, () => {
    let done = 0;
    for (let seed = 1; seed < 40 && done < 6; seed++) {
      const r = mulberry32(seed); const lv = scramble(make(r), 14, r); if (!lv) continue;
      const res = new Solver(new Board(lv)).solve(); const d = bfs(lv); if (d < 0) continue;
      expect(res.moves!.length).toBe(d); expect(res.proven).toBe(true); expect(verify(lv, res.moves!)).toBe(true); done++;
    }
    expect(done).toBeGreaterThan(2);
  });
  it('big board: finds a real answer fast', () => {
    const r = mulberry32(5); const lv = scramble(orderedLevel(5, 4, [19]), 400, r)!; const t = Date.now();
    const res = new Solver(new Board(lv)).best({ ms: 1500 });
    expect(res.moves).toBeTruthy(); expect(verify(lv, res.moves!)).toBe(true); console.log('5x4', res.moves!.length, Date.now() - t, 'ms');
  });
});
