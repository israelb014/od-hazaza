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
import { fresh, migrate } from '../src/game/save';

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
