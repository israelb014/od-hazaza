import type { SessionSave } from '../core/session';
import type { RunSave } from './run';
export interface LevelRec { s: number; m: number; ms: number }
export interface ClassicRec { ms: number; msMoves: number; moves: number; ghost?: { save: SessionSave } }
export interface Settings { sfx: boolean; music: boolean; sfxVol: number; musicVol: number; haptics: boolean; reduced: boolean; cb: boolean; quality: 'auto' | 'low' | 'mid' | 'high'; theme: string; pic: string; song: number; sound: string }
export type Resume = { mode: 'journey'; w: number; l: number; s: SessionSave; hints: number } | { mode: 'run'; run: RunSave; s: SessionSave | null; extra?: unknown } | { mode: 'daily'; day: string; s: SessionSave; hints: number } | { mode: 'classic' | 'calm'; s: SessionSave; race?: boolean; pic?: string | null; hints: number };
export interface Profile {
  v: number; levels: Record<string, LevelRec>; best: { score: number; round: number; streak: number; ups?: string[] }; classic: Record<string, ClassicRec>; daily: Record<string, LevelRec>;
  ach: Record<string, number>; seen: string[]; upsUsed: Record<string, number>; known: Record<string, number>;
  st: { moves: number; solved: number; ms: number; runs: number; undos: number; hints: number; tiles: number; flips: number; glides: number; locks: number; quench: number; gates: number; burnt: number; clean: number; pushes: number; calm: number; races: number; bestStreak: number; three: number };
  set: Settings; active?: Resume['mode']; resume: Partial<Record<Resume['mode'], Resume>>;
}
const KEY = 'od-hazaza';
export const fresh = (): Profile => ({
  v: 1, levels: {}, best: { score: 0, round: 0, streak: 0 }, classic: {}, daily: {}, ach: {}, seen: [], upsUsed: {}, known: {},
  st: { moves: 0, solved: 0, ms: 0, runs: 0, undos: 0, hints: 0, tiles: 0, flips: 0, glides: 0, locks: 0, quench: 0, gates: 0, burnt: 0, clean: 0, pushes: 0, calm: 0, races: 0, bestStreak: 0, three: 0 },
  set: { sfx: true, music: true, sfxVol: 0.9, musicVol: 0.6, haptics: true, reduced: false, cb: false, quality: 'auto', theme: 'walnut', pic: 'pomegranate', song: -1, sound: 'auto' }, resume: {},
});
/** Any older or partial save is merged onto today's shape: nothing the player earned is dropped. */
export function migrate(x: unknown): Profile {
  const f = fresh(); if (!x || typeof x !== 'object') return f; const o = x as Partial<Profile>;
  return { ...f, ...o, v: 1, best: { ...f.best, ...o.best }, st: { ...f.st, ...o.st }, set: { ...f.set, ...o.set }, levels: { ...o.levels }, classic: { ...o.classic }, daily: { ...o.daily }, ach: { ...o.ach }, upsUsed: { ...o.upsUsed }, known: { ...o.known }, resume: { ...o.resume }, seen: [...(o.seen || [])] };
}
export let P: Profile = fresh();
export function load() { try { P = migrate(JSON.parse(localStorage.getItem(KEY) || 'null')); } catch { try { P = migrate(JSON.parse(localStorage.getItem(KEY + '.bak') || 'null')); } catch { P = fresh(); } } if (!localStorage.getItem(KEY) && matchMedia('(prefers-reduced-motion: reduce)').matches) P.set.reduced = true; }
let timer = 0;
export function saveNow() { clearTimeout(timer); timer = 0; try { const s = JSON.stringify(P); const old = localStorage.getItem(KEY); if (old && Math.random() < 0.05) localStorage.setItem(KEY + '.bak', old); localStorage.setItem(KEY, s); window.desktop?.saved?.(); } catch { /* storage full or blocked: keep playing */ } }
export function save() { if (!timer) timer = window.setTimeout(saveNow, 250); }
export function exportCode(): string { const { resume, ...rest } = P; void resume; return 'ODH1.' + btoa(unescape(encodeURIComponent(JSON.stringify(rest)))); }
export function importCode(s: string): boolean {
  try { const t = s.replace(/\s+/g, ''); if (!t.startsWith('ODH1.')) return false; const o = JSON.parse(decodeURIComponent(escape(atob(t.slice(5))))); if (!o || typeof o.levels !== 'object') return false; P = migrate(o); saveNow(); return true; } catch { return false; }
}
export function wipe() { const s = P.set; P = fresh(); P.set = s; saveNow(); }
