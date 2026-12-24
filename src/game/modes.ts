import { Level } from '../core/engine';
import { makeBoard, rowGate, colGate, Spec } from '../core/gen';
import { orderedLevel, scramble } from '../core/build';
import { hashStr, mulberry32, pick } from '../core/rng';

/** Classic: a deep backwards walk from the solved board. */
export function classicBoard(w: number, h: number, seed: number): Level {
  const r = mulberry32(seed); for (;;) { const lv = scramble(orderedLevel(w, h, [w * h - 1]), 60 + w * h * 22 + Math.floor(r() * 2), r); if (lv) return lv; }
}
export const DAILY_NAMES: Record<string, string> = { plain: 'קלאסי', ice: 'קרח', flip: 'דו צדדי', lock: 'מנעולים', fuse: 'פתיל', gate: 'שערים', rail: 'מסילות', mix: 'ערבוב' };
export function dailyKind(day: string): string { return pick(mulberry32(hashStr('kind' + day)), ['plain', 'ice', 'flip', 'lock', 'fuse', 'gate', 'rail', 'mix']); }
/** Same date → same board on every device. Only node limits are used, never the clock. */
export function dailyBoard(day: string): { lv: Level; kind: string } {
  const kind = dailyKind(day), r = mulberry32(hashStr('daily' + day)); const base = { w: 4, h: 3, lo: 18, hi: 26, nodes: 60000, tries: 14 };
  const S: Record<string, Spec> = {
    plain: { ...base, lo: 26, hi: 34 }, ice: { ...base, gaps: 2, ice: 4, lo: 15, hi: 22 }, flip: { ...base, gaps: 2, flip: 4, lo: 15, hi: 22 }, lock: { ...base, lock: 2 },
    fuse: { ...base, fuse: 2, slack: 3 }, gate: { ...base, gates: [rowGate(4, 1), colGate(4, 3, 1)] }, rail: { ...base, rail: { len: 6, plain: 2 }, lo: 10, hi: 18 }, mix: { ...base, gaps: 2, ice: 2, lock: 1, gates: [rowGate(4, 1)], lo: 14, hi: 22 },
  };
  return { kind, lv: makeBoard(S[kind], r) || makeBoard(S.plain, r)! };
}
export const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
/** Long play time in words. */
export const fmtLong = (ms: number) => { const m = Math.floor(ms / 60000), h = Math.floor(m / 60), r = m % 60; if (!m) return 'פחות מדקה'; const M = r === 1 ? 'דקה' : `${r} דקות`; return h ? `${h === 1 ? 'שעה' : h === 2 ? 'שעתיים' : `${h} שעות`}${r ? ` ו${r === 1 ? 'דקה' : `-${M}`}` : ''}` : M; };
export const fmtTime = (ms: number) => { const s = Math.floor(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
