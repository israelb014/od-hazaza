import { Session, type SessionSave } from '../core/session';
import type { RunSave } from './run';
import { UPGRADES } from './upgrades';
export interface LevelRec { s: number; m: number; ms: number }
export interface ClassicRec { ms: number; msMoves: number; moves: number; ghost?: { save: SessionSave } }
export interface Settings { sfx: boolean; music: boolean; sfxVol: number; musicVol: number; haptics: boolean; reduced: boolean; cb: boolean; quality: 'auto' | 'low' | 'mid' | 'high'; theme: string; pic: string; song: number; sound: string }
export type Resume = { mode: 'journey'; w: number; l: number; s: SessionSave; hints: number } | { mode: 'run'; run: RunSave; s: SessionSave | null; extra?: unknown } | { mode: 'daily'; day: string; s: SessionSave; hints: number } | { mode: 'classic' | 'calm'; s: SessionSave; race?: boolean; pic?: string | null; hints: number };
export interface Profile {
  v: number; levels: Record<string, LevelRec>; best: { score: number; round: number; streak: number; ups?: string[] }; classic: Record<string, ClassicRec>; daily: Record<string, LevelRec>;
  ach: Record<string, number>; seen: string[]; upsUsed: Record<string, number>; known: Record<string, number>;
  st: { moves: number; solved: number; ms: number; runs: number; undos: number; hints: number; tiles: number; flips: number; glides: number; locks: number; quench: number; gates: number; burnt: number; clean: number; pushes: number; calm: number; races: number; bestStreak: number; three: number };
  /** Changes when progress is wiped or loaded from a code, so another open tab does not bring the old one back. */
  gen?: number;
  set: Settings; active?: Resume['mode']; resume: Partial<Record<Resume['mode'], Resume>>;
}
const KEY = 'od-hazaza';
export const fresh = (): Profile => ({
  v: 1, levels: {}, best: { score: 0, round: 0, streak: 0 }, classic: {}, daily: {}, ach: {}, seen: [], upsUsed: {}, known: {},
  st: { moves: 0, solved: 0, ms: 0, runs: 0, undos: 0, hints: 0, tiles: 0, flips: 0, glides: 0, locks: 0, quench: 0, gates: 0, burnt: 0, clean: 0, pushes: 0, calm: 0, races: 0, bestStreak: 0, three: 0 },
  set: { sfx: true, music: true, sfxVol: 0.9, musicVol: 0.6, haptics: true, reduced: false, cb: false, quality: 'auto', theme: 'walnut', pic: 'pomegranate', song: -1, sound: 'auto' }, resume: {},
});
type Rec = Record<string, unknown>;
const obj = (x: unknown): Rec => (x && typeof x === 'object' && !Array.isArray(x) ? (x as Rec) : {});
const word = (x: unknown): x is string => typeof x === 'string' && /^[\w:-]{1,40}$/.test(x);
const nums = (x: unknown): Record<string, number> => Object.fromEntries(Object.entries(obj(x)).filter(([k, v]) => word(k) && Number.isFinite(v))) as Record<string, number>;
/** Keeps the fields of the right kind, takes the rest from the default. */
const like = <T extends object>(d: T, x: unknown): T => { const o = obj(x), out = { ...d } as Rec; for (const k in d) { const v = o[k], t = typeof (d as Rec)[k]; if (typeof v === t && (t !== 'number' || Number.isFinite(v)) && (t !== 'string' || word(v))) out[k] = v; } return out as T; };
const recs = (x: unknown): Record<string, LevelRec> => { const out: Record<string, LevelRec> = {}; for (const [k, v] of Object.entries(obj(x))) { const r = nums(v); if (word(k) && r.s >= 1 && Number.isFinite(r.m)) out[k] = { s: Math.min(3, Math.floor(r.s)), m: r.m, ms: r.ms || 0 }; } return out; };
const classics = (x: unknown): Record<string, ClassicRec> => { const out: Record<string, ClassicRec> = {}; for (const [k, v] of Object.entries(obj(x))) { const r = nums(v); if (!word(k) || !Number.isFinite(r.ms) || !Number.isFinite(r.moves)) continue; const g = obj(obj(v).ghost).save as SessionSave | undefined; let ok = false; try { ok = !!g && Session.restore(g).board.n > 0; } catch { /* a ghost that cannot run is left out */ } out[k] = { ms: r.ms, msMoves: r.msMoves ?? r.moves, moves: r.moves, ...(ok ? { ghost: { save: g! } } : {}) }; } return out; };
/** A saved board comes back only if it can really be played; anything else is left out, and the rest of the progress stays. */
const plays = (x: unknown): boolean => { try { const v = x as SessionSave; if (!v?.lv?.pieces?.length || !v.lv.start?.length) return false; const q = Session.restore(v); return q.board.n === v.lv.w * v.lv.h && q.state.c.length === q.board.n && q.state.c.some((c) => c === 255); } catch { return false; } };
const resumes = (x: unknown): Profile['resume'] => {
  const out: Rec = {}; for (const [k, v] of Object.entries(obj(x))) {
    const r = obj(v); if (r.mode !== k) continue; if (k !== 'run' || r.s) { if (!plays(r.s)) { if (k !== 'run') continue; r.s = null; delete r.extra; } }
    if (k === 'journey' && !(Number.isInteger(r.w) && Number.isInteger(r.l) && (r.w as number) >= 0 && (r.w as number) < 8 && (r.l as number) >= 0 && (r.l as number) < 20)) continue; if (k === 'daily' && typeof r.day !== 'string') continue;
    if (k === 'run') { const u = obj(r.run); if (!['seed', 'round', 'time', 'score'].every((q) => Number.isFinite(u[q])) || !Array.isArray(u.ups)) continue; const known = (a: unknown) => (Array.isArray(a) ? a.filter((id) => UPGRADES.some((q) => q.id === id)) : undefined); r.run = { ...u, ups: known(u.ups), ...(u.pending ? { pending: known(u.pending) } : {}) }; if (u.pending && !(r.run as { pending: string[] }).pending?.length) delete (r.run as Rec).pending; }
    out[k] = r;
  } return out as Profile['resume'];
};
/** Any older or partial save is merged onto today's shape: nothing the player earned is dropped. */
export function migrate(x: unknown): Profile {
  const f = fresh(); if (!x || typeof x !== 'object') return f; const o = x as Partial<Profile>;
  const ups = o.best?.ups; const set = like(f.set, o.set); if (!['auto', 'low', 'mid', 'high'].includes(set.quality)) set.quality = 'auto';
  return { v: 1, best: { ...like(f.best, o.best), ...(Array.isArray(ups) ? { ups: ups.filter(word) } : {}) }, st: like(f.st, o.st), set, levels: recs(o.levels), classic: classics(o.classic), daily: recs(o.daily), ach: nums(o.ach), upsUsed: nums(o.upsUsed), known: nums(o.known), resume: resumes(o.resume), seen: Array.isArray(o.seen) ? o.seen.filter(word) : [], ...(Number.isFinite(o.gen) ? { gen: o.gen } : {}), ...(word(o.active) ? { active: o.active } : {}) };
}
export let P: Profile = fresh();
export function load() { let first = false; try { first = !localStorage.getItem(KEY); P = migrate(JSON.parse(localStorage.getItem(KEY) || 'null')); } catch { try { P = migrate(JSON.parse(localStorage.getItem(KEY + '.bak') || 'null')); } catch { P = fresh(); } } if (first && matchMedia('(prefers-reduced-motion: reduce)').matches) P.set.reduced = true; }
let timer = 0;
export function saveNow() { clearTimeout(timer); timer = 0; try { const s = JSON.stringify(P); const old = localStorage.getItem(KEY); if (old && Math.random() < 0.05) localStorage.setItem(KEY + '.bak', old); localStorage.setItem(KEY, s); window.desktop?.saved?.(); } catch { /* storage full or blocked: keep playing */ } }
export function save() { if (!timer) timer = window.setTimeout(saveNow, 250); }
export function exportCode(): string { const { resume, ...rest } = P; void resume; return 'ODH1.' + btoa(unescape(encodeURIComponent(JSON.stringify(rest)))); }
export function importCode(s: string): boolean {
  try { const t = s.replace(/\s+/g, ''); if (!t.startsWith('ODH1.')) return false; const o = JSON.parse(decodeURIComponent(escape(atob(t.slice(5))))); if (!o || typeof o.levels !== 'object') return false; P = migrate({ ...o, resume: {}, active: undefined }); P.gen = Date.now(); saveNow(); return true; } catch { return false; }
}
export function wipe() { const s = P.set; const f = fresh(); P = f; P.set = { ...s, theme: f.set.theme, pic: f.set.pic, song: f.set.song, sound: f.set.sound }; P.gen = Date.now(); saveNow(); }
const top = (a: Record<string, number>, b: Record<string, number>) => { for (const k in b) if (typeof b[k] === 'number') a[k] = Math.max(a[k] || 0, b[k]); };
/** Progress written by another tab joins ours; nothing earned in either is lost. `keep` is the mode being played here. */
export function joinProfile(me: Profile, x: unknown, keep?: string): void {
  const o = migrate(x); if ((o.gen || 0) !== (me.gen || 0)) { if ((o.gen || 0) > (me.gen || 0)) { const set = me.set; Object.assign(me, o); me.set = Object.assign(set, o.set); } return; }
  for (const [mine, his] of [[me.levels, o.levels], [me.daily, o.daily]]) for (const k in his) { const a = mine[k], b = his[k]; mine[k] = a ? { s: Math.max(a.s, b.s), m: Math.min(a.m, b.m), ms: Math.min(a.ms, b.ms) } : b; }
  for (const k in o.classic) { const a = me.classic[k], b = o.classic[k]; const f = a && a.ms <= b.ms ? a : b; me.classic[k] = { ...f, moves: Math.min(a?.moves ?? 1e9, b.moves) }; }
  if (o.best.score > me.best.score) me.best.ups = o.best.ups; const { ups, ...n } = o.best; void ups; top(me.best as unknown as Record<string, number>, n); top(me.st, o.st); top(me.upsUsed, o.upsUsed); top(me.known, o.known);
  me.ach = { ...o.ach, ...me.ach }; me.seen = [...new Set([...me.seen, ...o.seen])]; Object.assign(me.set, o.set);
  const r = { ...o.resume } as Record<string, unknown>; if (keep) { const own = me.resume[keep as Resume['mode']]; if (own) r[keep] = own; else delete r[keep]; } me.resume = r as Profile['resume'];
}
export function watchTabs(playing: () => string | undefined, after: () => void) { addEventListener('storage', (e) => { if (e.key !== KEY || !e.newValue) return; try { joinProfile(P, JSON.parse(e.newValue), playing()); after(); } catch { /* not ours */ } }); }
