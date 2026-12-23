import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import levels from '../src/data/levels.json';
import { Board, Level } from '../src/core/engine';
import { verify } from '../src/core/solver';
import { Session, starsFor } from '../src/core/session';
import { boardKey, runBoard, Run } from '../src/game/run';
import { classicBoard, dailyBoard, dailyKind } from '../src/game/modes';
import { UPGRADES } from '../src/game/upgrades';
import { ACHIEVEMENTS as ACH } from '../src/data/meta';
import { fresh, joinProfile, migrate } from '../src/game/save';

const worlds = levels as unknown as (Level[] | null)[];
describe('journey', () => {
  worlds.forEach((w, i) => { if (!w) return; it(`world ${i + 1}: 20 levels, every stored solution really solves its level`, () => {
    expect(w.length).toBe(20);
    w.forEach((lv, l) => { const sol = Board.unpackMoves(lv.sol!); expect(sol.length, `${i + 1}-${l + 1}`).toBe(lv.opt); expect(verify(lv, sol), `${i + 1}-${l + 1}`).toBe(true); const b = new Board(lv); expect(b.solved(b.initial())).toBe(false); });
    expect(new Set(w.map((lv) => lv.start.join())).size).toBe(20);
  }); });
  it('all 160 levels are here, each with a proven shortest solution', () => { expect(worlds.filter(Boolean).length).toBe(8); expect(worlds.flat().every((lv) => lv?.proven)).toBe(true); });
  it('three stars at the best known length, one star always', () => { expect(starsFor(10, 10)).toBe(3); expect(starsFor(999, 10)).toBe(1); });
});
describe('one more', () => {
  it('boards of every round and upgrade mix are solvable and repeatable', () => {
    for (let r = 0; r < 26; r++) for (const ups of [[], ['gap2'], ['fire', 'gate'], ['joker', 'skates'], ['master', 'gamble']]) { const a = runBoard(99 + r, r, ups); expect(verify(a.lv, Board.unpackMoves(a.lv.sol!)), `${r} ${ups}`).toBe(true); if (r % 5 === 0) expect(runBoard(99 + r, r, ups)).toEqual(a); }
  }, 60000);
  it('upgrades that are not listed as board upgrades do not change boards', () => {
    for (const u of UPGRADES) for (const r of [3, 8, 13]) if (boardKey(5, r, [u.id]) === boardKey(5, r, [])) expect(runBoard(5, r, [u.id]).lv.start, u.id).toEqual(runBoard(5, r, []).lv.start);
  }, 60000);
  it('opens a run with the clock at rest, but not for ever', () => {
    const r = new Run(7); r.begin(runBoard(7, 0, [])); for (let i = 0; i < 10; i++) r.tick(1); expect(r.time).toBe(90); for (let i = 0; i < 20; i++) r.tick(1); expect(r.time).toBeLessThan(90);
  });
  it('has at least 30 upgrades and a run survives save and restore', () => {
    expect(UPGRADES.length).toBe(40); expect(new Set(UPGRADES.map((u) => u.id)).size).toBe(UPGRADES.length);
    const r = new Run(7); r.begin(runBoard(7, 0, [])); r.tick(5); r.solved(9); r.ups.push('tank'); const s = JSON.parse(JSON.stringify(r.save())); expect(Run.restore(s).save()).toEqual(r.save());
  });
});
describe('daily and classic', () => {
  it('two weeks of daily boards: solvable, same on every call', () => {
    const kinds = new Set<string>(); for (let d = 1; d <= 14; d++) { const day = `2027-01-${String(d).padStart(2, '0')}`; const x = dailyBoard(day); kinds.add(dailyKind(day)); expect(verify(x.lv, Board.unpackMoves(x.lv.sol!)), day).toBe(true); if (d < 4) expect(dailyBoard(day)).toEqual(x); } expect(kinds.size).toBeGreaterThan(3);
  }, 120000);
  it('classic boards come from legal backwards moves only: parity is always solvable', () => {
    for (const [w, h] of [[3, 3], [4, 3], [4, 4], [5, 4]]) for (let s = 0; s < 20; s++) { const lv = classicBoard(w, h, s); const a = lv.start; let inv = 0; const v = a.filter((x) => x !== 255); for (let i = 0; i < v.length; i++) for (let j = i + 1; j < v.length; j++) if (v[i] > v[j]) inv++; const row = h - Math.floor(a.indexOf(255) / w); expect(w % 2 ? inv % 2 : (inv + row) % 2).toBe(w % 2 ? 0 : 1); }
  });
});
describe('saving', () => {
  it('restores a half played board exactly, including undo', () => {
    const lv = worlds[0]![15]; const s = new Session(lv); const sol = Board.unpackMoves(lv.sol!); for (const m of sol.slice(0, 7)) { s.ms += 321; s.push([m]); } const x = Session.restore(JSON.parse(JSON.stringify(s.save())));
    expect(Array.from(x.state.c)).toEqual(Array.from(s.state.c)); expect(x.moves).toBe(7); expect(x.ms).toBe(s.ms); while (x.undo()); expect(x.moves).toBe(0); expect(Array.from(x.state.c)).toEqual(lv.start);
  });
  it('an old or partial save keeps everything the player earned', () => {
    const p = migrate({ v: 0, levels: { '1-3': { s: 3, m: 5, ms: 900 } }, st: { moves: 77 }, set: { music: false }, ach: { first: 1 } }); expect(p.levels['1-3'].s).toBe(3); expect(p.st.moves).toBe(77); expect(p.st.solved).toBe(0); expect(p.set.music).toBe(false); expect(p.set.sfx).toBe(true); expect(p.ach.first).toBe(1); expect(migrate(null)).toEqual(fresh());
  });
  it('forty achievements with unique ids', () => { expect(ACH.length).toBe(40); expect(new Set(ACH.map((a: { id: string }) => a.id)).size).toBe(40); });
});
describe('release files', () => {
  it('ibgames.json and the manifest are valid, and nothing loads from a CDN', () => { const j = JSON.parse(readFileSync('ibgames.json', 'utf8')); expect(j.name).toBe('עוד הזזה'); expect(['wip', 'ready']).toContain(j.status); JSON.parse(readFileSync('public/manifest.webmanifest', 'utf8')); expect(readFileSync('index.html', 'utf8')).not.toMatch(/https?:\/\//); });
});

describe('nothing is paid twice, nothing is lost', () => {
  const home = (ups: string[]) => { const r = new Run(3); r.ups = ups; const b = runBoard(3, 1, ups); r.round = 1; r.begin(b); const bd = new Board(b.lv); let s = bd.initial(); const ms = Board.unpackMoves(b.lv.sol!); return { r, b, bd, get s() { return s; }, step(i: number) { const n = bd.apply(s, ms[i])!; r.moved(s, [ms[i]], n); s = n; }, n: ms.length }; };
  it('closing in the middle of a board does not pay its bonuses again', () => {
    const x = home(['homesec', 'rowsec', 'colsec', 'corner']); for (let i = 0; i < x.n - 2; i++) x.step(i); x.r.time = 40; const tiles = x.r.tiles; const q = Run.restore(JSON.parse(JSON.stringify(x.r.save()))); q.begin(x.b); q.restoreBoard(JSON.parse(JSON.stringify(x.r.boardState())));
    expect(q.boardState()).toEqual(x.r.boardState()); const m = x.bd.moves(x.s)[0], n = x.bd.apply(x.s, m)!; const back = x.bd.moves(n).find((k) => k.cell !== m.cell && x.bd.apply(n, k)!.c.join() === x.s.c.join())!; q.moved(x.s, [m], n); q.moved(n, [back], x.bd.apply(n, back)!); expect(q.time - 40).toBeLessThan(3); expect(q.tiles - tiles).toBeLessThan(2);
  });
  it('rewind gives back what the clock really lost, and pushing the same tiles again pays once', () => {
    const x = home(['rewind', 'slow', 'slow', 'slow', 'push']); x.r.time = 50; const s = x.s; const m = x.bd.moves(s)[0], n = x.bd.apply(s, m)!;
    for (let i = 0; i < 5; i++) { x.r.moved(s, [m], n); x.r.mark(1); for (let k = 0; k < 100; k++) x.r.tick(0.15); x.r.rewind(1); } expect(x.r.time).toBeCloseTo(50, 3);
    x.r.time = 50; const y = home(['push']); y.r.time = 50; for (let i = 0; i < 9; i++) y.r.moved(s, [m, m], n); expect(y.r.time).toBeCloseTo(51, 3);
  });
  it('two open tabs keep the progress of both, and a wipe stays a wipe', () => {
    const a = fresh(), b = fresh(); a.levels['0-0'] = { s: 2, m: 5, ms: 100 }; b.levels['0-0'] = { s: 3, m: 4, ms: 200 }; b.levels['0-1'] = { s: 1, m: 9, ms: 9 }; b.best.score = 70; b.best.ups = ['swap']; joinProfile(a, JSON.parse(JSON.stringify(b)));
    expect(a.levels).toEqual({ '0-0': { s: 3, m: 4, ms: 100 }, '0-1': { s: 1, m: 9, ms: 9 } }); expect(a.best).toMatchObject({ score: 70, ups: ['swap'] }); const w = fresh(); w.gen = 5; joinProfile(a, w); expect(a.levels).toEqual({}); joinProfile(a, b); expect(a.levels).toEqual({});
  });
});

describe('fourth review', () => {
  it('a damaged or hostile code never breaks the profile', () => {
    const p = migrate({ levels: { '0-0': null, '0-1': { s: '<img src=x>', m: 1, ms: 1 }, '0-2': { s: 9, m: 4, ms: 5 } }, daily: 7, classic: { '3x3': { ms: 5, moves: 6, msMoves: 6, ghost: { save: { lv: 3 } } }, '4x4': 'x' }, best: { score: 'a', round: 4, streak: null, ups: ['swap', '<b>', 3] }, st: { moves: {} }, set: { theme: '"><script>', sfxVol: 'loud', music: 0 }, seen: [1, 'thm:ice'], ach: { first: 'x' }, resume: 5 });
    expect(p.levels).toEqual({ '0-2': { s: 3, m: 4, ms: 5 } }); expect(p.daily).toEqual({}); expect(p.classic).toEqual({ '3x3': { ms: 5, moves: 6, msMoves: 6 } }); expect(p.best).toEqual({ score: 0, round: 4, streak: 0, ups: ['swap'] }); expect(p.st).toEqual(fresh().st); expect(p.set).toEqual(fresh().set); expect(p.seen).toEqual(['thm:ice']); expect(p.ach).toEqual({}); expect(p.resume).toEqual({});
  });
  it('a real profile with a ghost survives the check untouched', () => {
    const p = fresh(); const lv = worlds[0]![3]; const s = new Session(lv); s.push([Board.unpackMoves(lv.sol!)[0]]); p.classic['4x3'] = { ms: 9, msMoves: 3, moves: 3, ghost: { save: s.save() } }; p.levels['7-19'] = { s: 2, m: 30, ms: 1 }; p.daily['2026-12-23'] = { s: 1, m: 3, ms: 4 }; p.best = { score: 5, round: 3, streak: 2, ups: ['gap2'] }; p.known = { hint: 2 }; p.gen = 4; p.seen = ['snd:stone']; const j = JSON.parse(JSON.stringify(p)); expect(migrate(j)).toEqual(j);
  });
  it('a second gap is always one more, also on ice and two-sided boards', () => {
    const gaps = (r: number, ups: string[]) => runBoard(41, r, ups).lv.start.filter((v) => v === 255).length; for (let r = 0; r < 22; r++) expect(gaps(r, ['gap2']), String(r)).toBe(gaps(r, []) + 1);
  }, 60000);
  it('sliding to and fro cannot feed the clock for ever, and two freezes add up', () => {
    const r = new Run(3); r.ups = ['push', 'freeze', 'recharge']; r.begin(runBoard(3, 0, [])); r.time = 20; const bd = r.board, s = bd.initial(), m = bd.moves(s)[0]; for (let i = 0; i < 40; i++) { const n = bd.apply(s, m)!; n.t = i + 1; r.moved(s, [m, m], n); } expect(r.time).toBe(25);
    r.useTool('freeze'); r.useTool('freeze'); expect(r.frozen).toBe(10);
  });
  it('a line that was whole from the start pays nothing', () => {
    for (let k = 0; k < 60; k++) { const r = new Run(k); r.ups = ['rowsec', 'colsec']; r.round = 1; r.begin(runBoard(k, 1, [])); const bd = r.board; const s = bd.initial(); const was = r.boardState(); const m = Board.unpackMoves(r.lv.sol!)[0]; r.time = 20; r.moved(s, [m], bd.apply(s, m)!); const now = r.boardState(); expect(r.time - 20).toBe(2 * (now.rows.length - was.rows.length + now.cols.length - was.cols.length)); }
  });
});
