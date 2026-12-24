// Screens and modes.
import { Stage, Quality } from '../view/stage';
import { TrayMenu, TrayItem } from '../view/tray';
import { FRAME } from '../view/board';
import { THEMES, themeById, Theme } from '../data/themes';
import { ACHIEVEMENTS, SOUND_UNLOCKS, THEME_UNLOCKS, WORLDS, allStars, levelOpen, worldDone, worldOpen, worldStars } from '../data/meta';
import LEVELS from '../data/levels.json';
import { PICTURES, SMALL, drawPicture } from '../view/pictures';
import { Level, Move, Board, ID, EMPTY, WALL } from '../core/engine';
import { dropHints, job } from '../core/pool';
import { Session, SessionSave } from '../core/session';
import { audio, Mat } from '../audio/audio';
import { watchTabs, P, save, saveNow, exportCode, importCode, wipe, Resume } from './save';
import { Play } from './play';
import { Run, BoardSave, Mod, MOD_NAME, RunSave, BOARD_UPS, boardKey } from './run';
import { partnerOf, upgradeById } from './upgrades';
import { DAILY_NAMES, dailyKind, fmtTime, today } from './modes';
import { VERSION, PAGES, buzz, checkForUpdate, exitApp, onBackButton, openUrl, params, platform, Offer } from './platform';
import { Act, focusEl, initInput, lastInput, moveFocus } from '../ui/input';
import { $ui, btn, el, starRow, toast } from '../ui/dom';
import { icon } from '../ui/icons';

const LV = LEVELS as unknown as (Level[] | null)[];
const worldReady = (w: number) => !!LV[w];
const wide = () => innerWidth * 5 >= innerHeight * 6; // the same border as in style.css
interface Layer { el: HTMLElement; back?: () => void; act?: (a: Act) => boolean }
const heb = (n: number) => n.toLocaleString('en-US');

/** Flat face colours for the small goal pictures. */
const FACE: Record<string, string> = { walnut: '#7b4a28', ceramic: '#e9e6df', steel: '#51606d', basalt: '#4a4440', bronze: '#7a5a33', marble: '#ebe4da', lapis: '#22307a' };
export class App {
  stage: Stage; private layers: Layer[] = []; private menu: TrayMenu | null = null; play: Play | null = null; run: Run | null = null;
  private redraw: (() => void) | null = null; private hud: { root: HTMLElement; upd: () => void } | null = null; private hudFocus = false; private offer: Offer | null = null; private mode = ''; private nextRun: { seed: number; b: Promise<{ lv: Level; mods: Mod[] }> } | null = null; private token = 0;
  constructor(canvas: HTMLCanvasElement) {
    this.stage = new Stage(canvas); this.applySettings();
    const c = canvas;
    c.addEventListener('pointerdown', (e) => { audio.unlock(); if (this.layers.length > 1) return; this.leaveHud(); if (!this.sheet && this.play?.peeking) { this.play.unpeek(); return; } if (this.play?.view.pointerDown(e.clientX, e.clientY, e.pointerId)) { try { c.setPointerCapture(e.pointerId); } catch { /* already gone */ } } });
    c.addEventListener('pointermove', (e) => { const l = e.getCoalescedEvents?.() || []; const z = l[l.length - 1] || e; this.play?.view.pointerMove(z.clientX, z.clientY, e.pointerId); });
    c.addEventListener('pointerup', (e) => this.play?.view.pointerUp(e.pointerId)); c.addEventListener('pointercancel', (e) => this.play?.view.pointerUp(e.pointerId, true));
    c.addEventListener('contextmenu', (e) => e.preventDefault());
    addEventListener('pointerdown', () => audio.unlock(), true); addEventListener('keydown', () => audio.unlock(), true);
    initInput((a) => this.act(a)); onBackButton(() => this.act('back'));
    let rt = 0; let was = wide(); addEventListener('resize', () => { this.play?.view.cancelDrag(); clearTimeout(rt); rt = window.setTimeout(() => { if (wide() !== was) { was = wide(); this.redraw?.(); } this.insets(); }, 60); this.insets(); });
    document.addEventListener('visibilitychange', () => { if (!document.hidden) this.newDay(); if (document.hidden) { this.persist(); saveNow(); if (this.run && this.play && !this.play.done && this.layers.length === 1) this.pause(); } }); addEventListener('pagehide', () => { this.persist(); saveNow(); });
    this.stage.add((dt) => { this.tick(dt); return false; }); let last = performance.now(); setInterval(() => { const n = performance.now(); this.clock((n - last) / 1000); last = n; }, 50);
    setInterval(() => { this.newDay(); if (this.play && (this.run || this.play.started) && !this.play.done && !this.play.paused) { this.persist(); save(); } }, 1500);
    watchTabs(() => (this.play && !this.play.done ? this.mode : undefined), () => { this.applySettings(); if (this.menu && this.layers.length === 1) this.redraw?.(); });
    checkForUpdate((o) => { this.offer = o; if (!this.play) this.showOffer(); });
  }
  applySettings() {
    const s = P.set; audio.sfxOn = s.sfx; audio.musicOn = s.music; audio.sfxVol = s.sfxVol; audio.musicVol = s.musicVol; audio.levels(); this.stage.reduced = s.reduced; document.documentElement.classList.toggle('reduced', s.reduced);
    const q = params.get('quality') as Quality | null; const weak = (navigator.hardwareConcurrency || 8) <= 4; this.stage.autoQuality = s.quality === 'auto' && !q; if (!this.stage.autoQuality) this.stage.fullScale(); const want: Quality = q || (s.quality === 'auto' ? (this.stage.soft ? 'low' : weak || this.stage.slowGpu ? 'mid' : 'high') : s.quality); if (want !== this.stage.quality) this.stage.setQuality(want);
  }
  private accent(t: Theme) { const r = document.documentElement.style; r.setProperty('--acc', t.accent); r.setProperty('--bg', t.bg); document.querySelector('meta[name=theme-color]')?.setAttribute('content', t.bg); }
  private song(t: Theme) { audio.setSong(P.set.song >= 0 ? P.set.song : t.music); audio.setMaterial(this.soundOf(t)); }
  private soundOf(t: Theme): Mat { return P.set.sound === 'auto' ? t.sound : (P.set.sound as Mat); }

  // ---------- layers and input ----------
  /** a passing message about the board leaves together with the board */
  private hush() { const t = document.getElementById('toast'); if (t?.dataset.news) t.classList.remove('show'); }
  private clear() { dropHints(); this.heat = this.dark = this.darkTo = 0; this.toasts.splice(0).forEach(clearTimeout); this.hush(); this.sheet = null; this.party = null; this.pickTool = null; this.token++; this.menu?.dispose(); this.menu = null; if (this.play) { this.play.dispose(); this.play = null; } this.run = null; this.hud = null; this.hudFocus = false; $ui().replaceChildren(); this.layers = []; audio.energy = 0; }
  private push(cls: string, back?: () => void, act?: Layer['act']): HTMLElement { const e = el('div', 'layer ' + cls); $ui().append(e); this.layers.push({ el: e, back, act }); return e; }
  private pop() { const l = this.layers.pop(); l?.el.remove(); }
  private focusFirst() { const t = this.layers[this.layers.length - 1]; if (!t) return; const f = t.el.querySelector<HTMLElement>('.f[data-first]:not([disabled])') || t.el.querySelector<HTMLElement>('.f:not([disabled])'); if (f) f.focus({ preventScroll: true }); }
  private keyed = false;
  private leaveHud() { if (this.hudFocus) { this.hudFocus = false; (document.activeElement as HTMLElement)?.blur?.(); } }
  /** A solved board is celebrating: one press of anything ends that, and does nothing else. */
  private party: { armed: boolean; skip: () => void } | null = null;
  act(a0: Act) {
    const a: Act = a0 === 'hold' && !(this.play && this.layers.length === 1 && !this.sheet && !this.play.view.selecting) ? 'ok' : a0; // a long press means something else only on a live board
    audio.unlock(); if (this.play) this.keyed = true; if (a === 'full') { this.fullscreen(); return; } if (this.party) { if (this.party.armed) this.party.skip(); return; } const top = this.layers[this.layers.length - 1]; if (!top) return; 
    if (a === 'gap' && !(this.play && this.layers.length === 1 && !this.sheet && !this.hudFocus)) { const all = [...(this.sheet || (this.hudFocus ? this.hud!.root : top.el)).querySelectorAll<HTMLElement>('.f:not([disabled])')].filter((x) => x.offsetParent); if (all.length) { focusEl(all[(all.indexOf(document.activeElement as HTMLElement) + 1) % all.length]); audio.ui('move'); } return; }
    if (top.act?.(a)) return;
    const dir = a === 'up' || a === 'down' || a === 'left' || a === 'right'; const play = this.play;
    if (play && this.layers.length === 1) {
      if (play.peeking && !this.sheet && !(this.hudFocus && a === 'ok')) { play.unpeek(); if ((dir || a === 'ok') && !this.hudFocus) return; } const v = play.view; if (this.sheet) { if (dir) { moveFocus(this.sheet, a); return; } if (a === 'ok') { this.click(); return; } if (a === 'back' || a === 'pause') { this.sheet.querySelector<HTMLElement>('[data-back]')?.click(); } return; }
      if (v.selecting) { if (dir) v.selMove({ right: 0, down: 1, left: 2, up: 3 }[a]); else if (a === 'ok') v.selOk(); else if (a === 'back') { v.select(null); this.pickTool = null; this.hud?.upd(); } return; }
      if (this.hudFocus) { if (dir) { if (moveFocus(this.hud!.root, a)) audio.ui('move'); return; } if (a === 'ok') { this.click(); return; } if (a === 'back' || a === 'hold') { this.leaveHud(); v.showCursor(true); return; } }
      if (dir) { v.arrow({ right: 0, down: 1, left: 2, up: 3 }[a]); return; }
      if (a === 'gap') { v.nextBlank(); audio.ui('move'); return; } if (a === 'ok') { if (v.nextBlank()) audio.ui('move'); else this.enterHud(); return; } if (a === 'hold') { this.enterHud(); return; }
      if (a === 'undo') { this.undo(); return; } if (a === 'restart') { this.restart(); return; } if (a === 'hint') { this.hint(); return; } if (a === 'back' || a === 'pause') { this.pause(); return; }
      return;
    }
    if (dir && !this.keyed && (document.activeElement as HTMLElement)?.dataset.first) { this.keyed = true; const f = document.activeElement as HTMLElement; f.blur(); focusEl(f); audio.ui('move'); this.stage.invalidate(true); return; } // the first arrow of all only shows where the focus is
    if (dir) { const s = document.activeElement as HTMLInputElement; if (s?.dataset.adj && (a === 'left' || a === 'right')) { s.dispatchEvent(new CustomEvent('adj', { detail: a === 'left' ? 1 : -1 })); return; } if (moveFocus(top.el, a)) audio.ui('move'); return; }
    if (a === 'ok') this.click(); else if (a === 'back' || a === 'pause') { if (top.back) { audio.ui('back'); top.back(); } }
  }
  private click() { const e = document.activeElement as HTMLElement; if (e && e.classList.contains('f')) e.click(); else this.focusFirst(); }
  private enterHud() { if (!this.hud) return; this.hudFocus = true; this.play?.view.showCursor(false); focusEl(this.hud.root.querySelector<HTMLElement>('.f[data-first]:not([disabled])') || this.hud.root.querySelector<HTMLElement>('.f:not([disabled])')); }
  fullscreen() { if (platform() === 'desktop') window.desktop.toggleFullscreen(); else if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.().catch(() => {}); }

  // ---------- framing ----------
  private pad = { l: 14, r: 14, t: 14, b: 14 };
  private insets(snap = true) {
    const cut = window.__ibInsets || { l: 0, r: 0, t: 0, b: 0 }; const r = document.documentElement.style; if (window.__ibInsets) { r.setProperty('--sl', cut.l + 'px'); r.setProperty('--sr', cut.r + 'px'); r.setProperty('--st', cut.t + 'px'); r.setProperty('--sb', cut.b + 'px'); }
    const p = { ...this.pad }; const W = innerWidth, H = innerHeight;
    for (const e of document.querySelectorAll<HTMLElement>('[data-inset]')) { const q = e.getBoundingClientRect(); if (!q.width) continue; const s = e.dataset.inset; if (wide()) { if (s === 'a') p.r = Math.max(p.r, W - q.left + 18); else if (s === 'b') p.l = Math.max(p.l, q.right + 18); else if (s === 't') p.t = Math.max(p.t, q.bottom + 14); } else { if (s === 'a' || s === 't') p.t = Math.max(p.t, q.bottom + 14); else if (s === 'b') p.b = Math.max(p.b, H - q.top + 16); } }
    p.l = Math.max(p.l, cut.l + 10); p.r = Math.max(p.r, cut.r + 10); p.t = Math.max(p.t, cut.t + 10); p.b = Math.max(p.b, cut.b + 10);
    const s = this.sheet; if (s?.dataset.win) { this.hud?.root.querySelectorAll<HTMLElement>('.hud.b,.hud.a .key').forEach((x) => (x.style.visibility = 'hidden')); if (!wide()) p.b = Math.max(p.b, s.getBoundingClientRect().height - 20); } if (s && wide()) p.l = Math.max(p.l, s.querySelector('.rowb')!.getBoundingClientRect().right + 16);
    this.stage.setInsets(p, snap); if (document.querySelector('.note')) { this.menu?.settle(); document.querySelectorAll<HTMLElement>('.note').forEach((x) => { x.style.fontSize = ''; for (let px = parseFloat(getComputedStyle(x).fontSize); px > 11 && x.scrollHeight > x.clientHeight + 1; px -= 0.5) x.style.fontSize = px + 'px'; }); }
  }

  // ---------- menus ----------
  home() {
    this.clear(); P.active = undefined; save(); this.redraw = () => this.home(); const t = themeById(P.set.theme); this.accent(t); this.song(t); const e = this.push('', () => this.exit());
    const b = el('div', 'brand', '<h1>עוד הזזה</h1>'); b.dataset.inset = 'a'; e.append(b); const w = wide(); const best = P.best.round; const run = P.resume.run as { run: RunSave } | undefined;
    const day = this.homeDay = today(), dd = P.daily[day]; const wNow = Math.max(0, Array.from({ length: 8 }, (_, i) => i).filter((i) => worldReady(i) && worldOpen(P, i)).pop() || 0);
    const it: TrayItem[] = [
      { id: 'run', title: 'עוד אחד', sub: run ? `ממשיכים מלוח ${run.run.round + 1}` : best ? `השיא: לוח ${best}` : 'לוחות מהירים', icon: 'play', x: w ? 2 : 1, y: 0, w: 2, h: 2, first: true },
      { id: 'journey', title: 'מסע', sub: allStars(P) ? `${WORLDS[wNow].name}, ${allStars(P)} כוכבים` : "160 שלבים", icon: 'path', x: w ? 0 : 1, y: w ? 0 : 2, w: 2, h: 1 },
      { id: 'daily', title: 'יומי', sub: dd ? `נפתר ב-${dd.m}` : DAILY_NAMES[dailyKind(day)], icon: dd ? 'check' : 'calendar', x: w ? 1 : 0, y: w ? 1 : 0, w: 1, h: 1 }, { id: 'classic', title: 'קלאסי', icon: 'clock', x: 0, y: 1, w: 1, h: 1 },
      { id: 'calm', title: 'רגוע', icon: 'leaf', x: w ? 3 : 0, y: 2, w: 1, h: 1 }, { id: 'box', title: 'אוסף', icon: 'trophy', x: w ? 2 : 2, y: w ? 2 : 3, w: 1, h: 1 }, { id: 'set', title: 'הגדרות', icon: 'gear', x: 1, y: w ? 2 : 3, w: 1, h: 1 },
    ];
    this.pad = w ? { l: 20, r: 20, t: 20, b: 20 } : { l: 14, r: 14, t: 14, b: 40 };
    this.menu = new TrayMenu(this.stage, t, w ? 4 : 3, w ? 3 : 4, it, e, (id) => { audio.ui('open'); buzz('tick'); ({ run: () => this.startRun(!!P.resume.run), journey: () => this.worlds(), daily: () => this.daily(), classic: () => this.classicMenu(), calm: () => this.calm(true), box: () => this.collection(), set: () => this.settings() } as Record<string, () => void>)[id]?.(); });
    if (this.offer) { const o = this.offer; const f = el('div', 'foot'); f.append(btn('btn', o.version ? `גרסה ${o.version}: ${o.label}` : o.label, 'download', () => this.applyOffer())); f.style.pointerEvents = 'none'; e.append(f); if (!w) f.dataset.inset = 'b'; }
    this.insets(); this.focusFirst(); if (!this.nextRun) this.prepRun();
  }
  private exit() { if (platform() === 'web') return; const e = this.push('', () => { this.pop(); this.focusFirst(); }); const v = el('div', 'veil'), p = el('div', 'panel'); p.append(el('h2', '', 'לצאת מהמשחק?'), btn('btn main', 'להישאר', null, () => { this.pop(); this.focusFirst(); }, true), btn('btn', 'יציאה', 'exit', () => { saveNow(); exitApp(); })); v.append(p); e.append(v); this.focusFirst(); }
  /** Midnight passed while the home screen was open: today's daily is another board. */
  private homeDay = '';
  private newDay() { if (this.homeDay !== today() && this.menu && this.layers.length === 1 && document.querySelector('.brand')) this.home(); }
  private showOffer() { if (this.menu && this.redraw && this.layers.length === 1 && document.querySelector('.brand')) this.home(); }
  private updating = false;
  private applyOffer() { const o = this.offer; if (!o) return; saveNow(); toast(o.busy, 8000); if (this.updating) return; this.updating = true; o.apply((k) => toast(`${o.busy}: ${k}%`, 8000)).finally(() => (this.updating = false)).catch(() => toast('העדכון לא הצליח. אפשר להוריד מדף ההורדות', 5000, () => openUrl(PAGES + 'download/'))); }
  private head(title: string, back: () => void, sum = '') { const h = el('div', 'head'); h.append(btn('key', 'חזרה', 'back', () => { audio.ui('back'); back(); }), el('h2', '', title)); if (sum) h.append(el('div', 'sum', sum)); return h; }

  worlds() {
    this.clear(); P.active = undefined; this.redraw = () => this.worlds(); const t = themeById(P.set.theme); this.accent(t); this.song(t); const back = () => this.home(); const e = this.push('', back); const h = this.head('מסע', back, `<span class="num">${allStars(P)}</span>${icon('star')}`); h.dataset.inset = 't'; e.append(h); const w = wide(); let first = 0; for (let i = 0; i < 8; i++) if (worldReady(i) && worldOpen(P, i)) first = i;
    const it: TrayItem[] = WORLDS.map((d, i) => { const open = worldReady(i) && worldOpen(P, i); return { id: String(i), title: d.name, sub: !worldReady(i) ? 'בגרסה הבאה' : open ? `${worldStars(P, i)} מתוך 60` : worldOpen(P, i - 1) ? `עוד ${10 - worldDone(P, i - 1)} שלבים` : '', ...(open && worldReady(i) ? { score: `${worldStars(P, i)}/60` } : {}), icon: open ? d.icon : 'lock', x: w ? 3 - (i % 4) : 1 - (i % 2), y: w ? Math.floor(i / 4) : Math.floor(i / 2), w: 1, h: 1, theme: themeById(d.theme), off: !open, first: i === first }; });
    this.pad = { l: 18, r: 18, t: 14, b: 22 }; this.menu = new TrayMenu(this.stage, t, w ? 4 : 2, w ? 2 : 4, it, e, (id) => { audio.ui('open'); this.world(+id); }); this.insets(); this.focusFirst();
  }
  world(w: number) {
    this.clear(); this.redraw = () => this.world(w); const d = WORLDS[w], t = themeById(d.theme); this.accent(t); this.song(t); const back = () => this.worlds(); const e = this.push('', back); const h = this.head(d.name, back, `<span class="num">${worldStars(P, w)}</span>${icon('star')}`); h.dataset.inset = 't'; e.append(h); const f = el('div', 'foot', d.rule); f.dataset.inset = wide() ? 't' : 'b'; e.append(f);
    const W = wide() ? 5 : 4; const it: TrayItem[] = []; let last = 0; for (let l = 0; l < 20; l++) if (levelOpen(P, w, l)) { last = l; it.push({ id: String(l), title: `שלב ${l + 1}`, num: String(l + 1), stars: P.levels[`${w}-${l}`]?.s || 0, x: l % W, y: Math.floor(l / W), w: 1, h: 1, aria: `שלב ${l + 1}, ${P.levels[`${w}-${l}`]?.s || 0} כוכבים` }); }
    const at = it[it.length - 1]; at.first = true; at.now = !at.stars; void last; this.pad = { l: 14, r: 14, t: 14, b: 18 }; this.menu = new TrayMenu(this.stage, t, W, 20 / W, it, e, (id) => { audio.ui('open'); this.level(w, +id); }, { ghosts: true }); this.insets(); this.focusFirst();
  }

  // ---------- journey ----------
  level(w: number, l: number, from?: Extract<Resume, { mode: 'journey' }>) {
    const r = from || (P.resume.journey as Extract<Resume, { mode: 'journey' }> | undefined); const res = r && r.mode === 'journey' && r.w === w && r.l === l ? r : null; const prev = this.play && this.mode === 'journey' ? this.play : null; if (prev) { this.play = null; prev.dispose(true); } this.clear(); this.mode = 'journey'; this.cur = { w, l };
    const lv = res ? res.s.lv : LV[w]![l]; const d = WORLDS[w], t = themeById(d.theme); this.accent(t); this.song(t); const isPic = !!lv.pic; const pic = lv.pic ? this.pic(lv.pic, lv.w, lv.h) : null; const back = () => this.world(w);
    const p = this.play = new Play(this.stage, lv, t, { changed: () => this.hud?.upd(), firstMove: () => p.view.clearHint(), burnt: () => this.burnt(), solved: () => this.wonLevel(w, l) }, { from: res?.s, pic, labels: !isPic, ghosts: !isPic, sound: P.set.sound === 'auto' ? undefined : this.soundOf(t) }); p.hints = res?.hints || 0; if (prev) p.view.enter();
    this.push('', () => this.pause()); this.redraw = () => { this.buildHud(l === 19 ? 'מאסטר' : `${d.name} ${l + 1}`, '', true, isPic ? pic : this.needsGoal(lv) ? this.goalPic(lv) : null); }; this.redraw(); this.after = back;
    if (l === 0 && !res && !p.started) this.demo(); else if (!isPic && this.needsGoal(lv) && !p.started) p.peek(1700, true); // an unusual finish is shown on the tiles themselves first
  }
  /** First level of a world teaches by showing: a touch glides along the answer until the player moves. */
  private demo() {
    const p = this.play!, plan = Board.unpackMoves(p.sess.lv.sol!), P0 = p.sess.lv.pieces, fuse = P0.some((q) => q.fuse), special = fuse || P0.some((q) => q.flip || q.lock); let n = 0;
    const point = (ms: number, f: () => Move | undefined) => { const k = ++n; setTimeout(() => { if (p.paused && k === n && this.play === p) { point(300, f); return; } const m = f(); if (m && k === n && this.play === p && !p.done && !p.peeking && !p.view.dragging) p.view.showHint(m, true); }, ms); };
    const turn = P0.some((q) => q.flip); if (fuse) p.view.showFuse(); else if (turn) p.view.showTurn(); if (plan[0]) point(fuse ? 2600 : turn ? 2200 : 500, () => (p.started ? undefined : plan[0]));
    // after a move the board has the stage: what turned over, opened or went out is seen before the finger comes back
    const o = p.hooks.changed; p.hooks.changed = () => { o(); n++; if (p.done || p.peeking || this.play !== p) return; const at = performance.now(), k = n; p.solve().then((m) => { if (m?.length && k === n) point(Math.max(0, (special ? 1150 : 420) - (performance.now() - at)), () => m[0]); }); };
  }
  private needsGoal(lv: Level) { return !lv.tracks && lv.pieces.some((q, i) => q.home && q.home[0] >= 0 && q.home[0] !== i); }
  private after: () => void = () => this.home();
  private wonLevel(w: number, l: number) {
    const p = this.play!; const k = `${w}-${l}`, s = p.stars, old = P.levels[k]; if (s === 3 && (old?.s || 0) < 3) P.st.three++; P.levels[k] = { s: Math.max(s, old?.s || 0), m: Math.min(p.moves, old?.m ?? 1e9), ms: Math.min(p.sess.ms, old?.ms ?? 1e9) }; delete P.resume.journey; saveNow(); if (l + 1 < 20) { /* next board is already on disk */ }
    const full = !old && Array.from({ length: 20 }, (_, i) => P.levels[`${w}-${i}`]).every(Boolean), all = full && WORLDS.every((_, i) => worldDone(P, i) === 20), n = worldReady(w + 1);
    const head = all ? `<h2>המסע הושלם</h2><p>160 שלבים, <b class="num">${allStars(P)}</b> כוכבים מתוך 480</p>` : full ? `<h2>העולם הושלם</h2><p>${WORLDS[w].name}, <b class="num">${worldStars(P, w)}</b> כוכבים מתוך 60</p>` : ''; if (full) p.view.grand = all ? 3 : 2;
    const done = worldDone(P, w), opened = !old && done === 10 && n, left = 10 - done, st = el('div', 'strip' + (old ? '' : ' fresh'), `<div>${Array.from({ length: 20 }, (_, i) => `<i class="k${P.levels[`${w}-${i}`]?.s || 0}${i === l ? ' now' : ''}"></i>`).join('')}</div>${n && left > 0 ? `<span>${left === 1 ? 'עוד שלב אחד פותח' : `עוד ${left} שלבים פותחים`} את ${WORLDS[w + 1].name}</span>` : ''}`);
    st.setAttribute('role', 'img'); st.setAttribute('aria-label', `${done} מתוך 20 שלבים`); const parts: HTMLElement[] = [st]; if (opened) { const o = el('button', 'f opened', `<span><small>נפתח עולם</small><b>${WORLDS[w + 1].name}</b></span><i class="lk">${icon('lock')}</i>`); o.prepend(this.swatch(themeById(WORLDS[w + 1].theme))); o.addEventListener('click', () => { audio.ui('open'); o.closest('.sheet')?.remove(); this.sheet = null; this.level(w + 1, 0); this.insets(); }); parts.push(o); setTimeout(() => { if (o.isConnected) { audio.unlockLock(); buzz('big'); } }, 900); }
    const more = s < 3 ? `<br>${p.hints ? 'בלי רמז מגיעים לשלושה כוכבים' : `שלושה כוכבים: עד <b class="num">${p.limits[0]}</b>`}` : '';
    this.celebrate(() => { if (full) setTimeout(() => audio.solve(all ? 8 : 5), 250); this.sheetWin(s, `${p.moves === 1 ? 'מהלך <b>אחד</b>' : `<b class="num">${p.moves}</b> מהלכים`}. ${p.moves <= p.opt ? (p.moves < p.opt ? 'קצר מכל פתרון שהכרנו' : 'זה הפתרון הקצר ביותר') : `הכי קצר: <b class="num">${p.opt}</b>`}${more}`, l < 19 ? 'השלב הבא' : n ? 'העולם הבא' : 'חזרה למסע', () => (l < 19 ? this.level(w, l + 1) : n ? this.level(w + 1, 0) : this.worlds()), () => { p.restart(); }, () => this.world(w), head, parts); });
  }
  private sheet: HTMLElement | null = null;
  private celebrate(then: () => void) {
    const p = this.play!; this.leaveHud(); const party: NonNullable<App['party']> = this.party = { armed: false, skip: () => p.view.skipCelebration() }; setTimeout(() => { if (this.play !== p) return; party.armed = true; audio.solve(this.run ? this.run.streak : 0); buzz('big'); let went = false; const go = () => { if (went || this.play !== p) return; went = true; off(); then(); }; const off = () => { removeEventListener('pointerdown', party.skip, true); if (this.party === party) this.party = null; }; addEventListener('pointerdown', party.skip, true); p.view.celebrate().then(go); }, 150);
  }
  private sheetWin(stars: number | null, info: string, next: string, onNext: () => void, onAgain: (() => void) | null, onBack: () => void, extra = '', parts: HTMLElement[] = [], side?: HTMLElement, again = '') {
    const news = this.checkAch(false, true); const s = this.sheet = el('div', 'sheet'); s.dataset.win = '1'; const close = (f: () => void) => () => { audio.ui('ok'); s.remove(); this.sheet = null; this.hud?.root.querySelectorAll<HTMLElement>('.hud.b,.hud.a .key').forEach((x) => (x.style.visibility = '')); f(); this.insets(); };
    if (stars !== null) { s.append(el('div', 'big3', [0, 1, 2].map((i) => icon('star', i < stars ? 'on' : '')).join(''))); for (let i = 0; i < stars; i++) setTimeout(() => audio.star(i), i * 120 + 60); }
    if (extra) s.prepend(el('div', 'done', extra)); s.append(el('div', 'res', info), ...parts); if (news.length) s.append(this.news(news)); const r = el('div', 'rowb'); r.append(btn('btn main', next, null, close(onNext), true)); if (onAgain) { const a = btn('btn', again || 'שוב', again ? 'ghost' : 'restart', close(onAgain)); r.append(a); } s.append(r); const b = btn('btn flat', 'לתפריט', null, close(onBack)); b.dataset.back = '1'; if (side) { const f = el('div', 'rowf'); f.append(side, b); s.append(f); } else s.append(b); this.layers[0].el.append(s); (s.querySelector('.main') as HTMLElement).focus({ preventScroll: true });
    this.pad.b = 14; this.insets(false);
  }
  private burnt() {
    const p = this.play!; if (this.run) { setTimeout(() => { if (this.play !== p || !this.run || !p.sess.state.dead) return; this.run.time = Math.max(0.1, this.run.time - 4); this.popAt('4-', null); p.restart(); }, 700); return; }
    const show = () => { if (this.play !== p || !p.sess.state.dead || this.sheet) return; if (this.layers.length > 1) { setTimeout(show, 200); return; } const s = this.sheet = el('div', 'sheet'); const c = (f: () => void) => () => { s.remove(); this.sheet = null; f(); this.insets(); }; s.append(el('h2', '', 'הפתיל נגמר')); const r = el('div', 'rowb'); r.append(btn('btn main', 'ביטול מהלך', 'undo', c(() => p.undo()), true), btn('btn', 'מהתחלה', 'restart', c(() => p.restart()))); s.append(r); r.querySelectorAll('button')[1].dataset.back = '1'; this.layers[0].el.append(s); this.insets(false); (r.firstChild as HTMLElement).focus({ preventScroll: true }); }; setTimeout(show, 650);
  }

  // ---------- in-game controls ----------
  private pic(id: string, w: number, h: number) { return drawPicture(id, w, h); }
  /** A small picture of the finished board, for goals that are not simply 1, 2, 3 in rows. */
  private goalPic(lv: Level): HTMLCanvasElement { const t = this.play!.view.theme, hex = (v: number) => '#' + v.toString(16).padStart(6, '0'); const c = el('canvas'); const S = 64; c.width = lv.w * S; c.height = lv.h * S; const g = c.getContext('2d')!; g.fillStyle = '#20140c'; g.fillRect(0, 0, c.width, c.height); g.textAlign = 'center'; g.textBaseline = 'middle'; lv.pieces.forEach((q) => { if (!q.home || q.home[0] < 0) return; const x = (q.home[0] % lv.w) * S, y = Math.floor(q.home[0] / lv.w) * S; const pale = q.flip || q.ice; g.fillStyle = pale ? (q.ice ? '#cfe6f3' : '#ebe4da') : FACE[t.tile] || '#7b4a28'; g.beginPath(); g.roundRect(x + 3, y + 3, S - 6, S - 6, 8); g.fill(); g.fillStyle = q.ice ? '#1d4f86' : q.flip ? '#8a5718' : hex(t.inlay); g.font = '900 38px "Frank Ruhl Libre Variable"'; g.fillText(q.label || '', x + S / 2, y + S / 2 + 3); }); return c; }
  /** Outside the journey a rule may turn up before its lesson: say it in a few words, the first three times. */
  private tipOf: { p: Play; t: string } | null = null;
  private tip(root: HTMLElement) {
    const p = this.play!, keys = ['key', 'pad'].includes(document.documentElement.dataset.in || ''); if (keys && !this.hudFocus) p.view.showCursor(true); if (this.tipOf?.p !== p) {
      const lv = p.sess.lv, q = lv.pieces, on = [q.some((x) => x.ice) && 2, q.some((x) => x.rail) && 3, q.some((x) => x.lock) && 4, q.some((x) => x.flip) && 5, q.some((x) => x.fuse) && 6, !!lv.gates?.length && 7].filter((x): x is number => !!x && (this.mode === 'daily' || this.mode === 'run'));
      const news = on.filter((w) => !P.levels[`${w}-0`] && (P.known[w] || 0) < 3); for (const w of news) P.known[w] = (P.known[w] || 0) + 1; const t = news.map((w) => `<div>${WORLDS[w].rule}</div>`);
      if (keys && !t.length && (P.known.keys || 0) < 3) { P.known.keys = (P.known.keys || 0) + 1; t.push('<div>החיצים מזיזים אריח, אישור עובר לכפתורים</div>'); }
      if (this.mode === 'run' && !t.length && this.run?.round === 1 && !p.started && (P.known.clean || 0) < 2) { P.known.clean = (P.known.clean || 0) + 1; t.push(`<div>עד ${this.run.cleanMax} מהלכים זה פתרון נקי. רצף נקי מעלה את הניקוד</div>`); }
      if (t.length) save(); this.tipOf = { p, t: t.join('') };
      if (!keys && !P.st.moves && this.mode !== 'journey') setTimeout(() => { if (this.play === p && !p.started && !p.done) p.solve().then((m) => { if (m?.length && this.play === p && !p.started && !p.view.dragging) p.view.showHint(m[0], true); }, () => {}); }, 700); // the very first board of all: a finger shows how, whatever mode it is
    }
    if (this.tipOf.t) { const e = el('div', 'tip', this.tipOf.t); e.dataset.inset = wide() ? 't' : 'b'; root.append(e); }
  }
  private buildHud(title: string, rule: string, stars: boolean, goal: HTMLCanvasElement | null) {
    const host = this.layers[0].el; this.hudFocus = false; this.hud?.root.remove(); const root = el('div'); const p = this.play!;
    const a = el('div', goal ? 'hud a g' : 'hud a'); a.dataset.inset = 'a'; const pause = btn('key', 'הפסקה', 'pause', () => this.pause()); const mid = el('div', 'mid', `<h2>${title}</h2>${rule ? `<div class="rule">${rule}</div>` : ''}`); const lim = el('div', 'lims'); if (stars) mid.append(lim); const cnt = el('div', 'count', '<span class="n num"></span><span class="l">מהלכים</span>'); a.append(pause, mid);
    if (goal) { const c = document.createElement('canvas'); const k = wide() ? Math.min(150, innerHeight * 0.2) : innerWidth < 374 ? 58 : 74; const s = Math.max(goal.width, goal.height); const W = (goal.width / s) * k, H = (goal.height / s) * k; const dpr = Math.min(3, devicePixelRatio || 1); c.width = W * dpr; c.height = H * dpr; c.style.width = W + 'px'; c.style.height = H + 'px'; const g = c.getContext('2d')!; g.imageSmoothingQuality = 'high'; g.drawImage(goal, 0, 0, c.width, c.height); c.className = 'goal'; const x = el('button', 'f peek'); x.setAttribute('aria-label', 'הצגת הלוח הפתור'); x.append(c); x.insertAdjacentHTML('beforeend', icon('eye')); x.addEventListener('click', () => { if (this.sheet || p.done) return; if (p.peeking) p.unpeek(); else { this.dropTool(); p.peek(2600); audio.ui('move'); } }); a.append(x); }
    const calm = this.mode === 'calm'; if (!calm) a.append(cnt); const b = el('div', 'hud b'); b.dataset.inset = 'b';
    const key = (n: string, ic: string, f: () => void, first = false) => { const x = btn('key', n, ic, () => { f(); }, first); x.append(el('small', '', n)); return x; }; const un = key('ביטול', 'undo', () => this.undo(), true), hi = key('רמז', 'hint', () => this.hint()), re = key('מהתחלה', 'restart', () => this.restart()); hi.dataset.hint = '1'; b.append(re, un, hi); root.append(a, b); this.tip(root); host.prepend(root);
    const time = el('div', 'time num'), old = P.classic[`${p.sess.lv.w}x${p.sess.lv.h}`]; if (this.mode === 'classic') { mid.classList.add('cl'); mid.append(time); if (old?.ms) mid.append(el('div', 'rule', `שיא <span class="num">${fmtTime(old.ms)}</span>`)); } const n = cnt.querySelector('.n')!;
    const upd = () => { root.querySelector('.peek')?.classList.toggle('on', !!p.peeking); n.textContent = String(p.moves); un.toggleAttribute('disabled', !p.sess.canUndo); re.toggleAttribute('disabled', !p.sess.steps); if (stars) { const [t3, t2] = p.limits; const k = p.moves <= t3 && !p.hints ? 3 : p.moves <= t2 ? 2 : 1; const h = `<span>${starRow(k)}${k > 1 ? `<small>עד</small><span class="num">${k > 2 ? t3 : t2}</span>` : ''}</span>`; if (lim.dataset.k !== String(k)) { lim.dataset.k = String(k); lim.innerHTML = h; } } if (this.mode === 'classic') { time.textContent = fmtTime(p.sess.ms); time.classList.toggle('late', !!old?.ms && p.sess.ms > old.ms); } };
    this.hud = { root, upd }; upd(); this.pad = { l: 12, r: 12, t: 12, b: 12 }; this.insets();
  }
  /** A tool waiting for its tile lets go when the board changes under it. */
  private dropTool() { if (!this.pickTool) return; this.pickTool = null; this.play?.view.select(null); this.hud?.upd(); }
  undo() { const p = this.play; if (!p || p.done || this.sheet || p.paused || (this.run && p.sess.state.dead)) return; this.dropTool(); if (this.run && this.run.n('rewind') && p.sess.canUndo) { const n = p.sess.steps, r = this.run; if (p.undo()) r.rewind(n); return; } p.undo(); }
  restart() { const p = this.play; if (!p || p.done || this.sheet || p.paused || !p.sess.steps || (this.run && p.sess.state.dead)) return; this.dropTool(); p.restart(); }
  private asking: Play | null = null;
  async hint() {
    const p = this.play; if (!p || p.done || p.paused || this.sheet || p.busy) return; p.unpeek(); if (this.run) { if (this.run.toolsLeft.guide) this.tool('guide'); else toast('ב"עוד אחד" הרמז מגיע עם השדרוג מצפן'); return; }
    if (this.asking === p) return; this.asking = p; const wait = setTimeout(() => this.play === p && this.hud?.root.querySelector('[data-hint]')?.classList.add('wait'), 180); const m = await p.solve().catch(() => undefined); clearTimeout(wait); if (this.asking === p) this.asking = null; if (this.play === p) this.hud?.root.querySelector('[data-hint]')?.classList.remove('wait');
    if (this.play !== p || p.done || p.paused) return; p.unpeek(); if (m === null) { toast('מכאן אין פתרון. כדאי לבטל מהלך'); audio.blocked(); return; } if (!m) { toast('לא נמצא רמז בזמן. נסה שוב אחרי מהלך'); return; }
    p.hints++; P.st.hints++; if (p.hints === 1 && ['journey', 'daily'].includes(this.mode) && (P.known.hint || 0) < 2) { P.known.hint = (P.known.hint || 0) + 1; toast('עם רמז אפשר להגיע עד 2 כוכבים'); document.getElementById('toast')!.dataset.news = '1'; } p.view.showHint(m[0]); audio.ui('move'); this.hud?.upd();
  }
  pause() {
    const p = this.play; if (!p || this.sheet || this.layers.length > 1) return; if (p.done) return; p.unpeek(); p.paused = true; this.hush(); p.view.cancelDrag(); p.view.hintVisible(false); this.persist(); saveNow(); audio.ui('open'); const go = () => { this.pop(); this.hudFocus = false; this.insets(false); p.paused = false; p.view.hintVisible(true); if (!p.view.selecting && (lastInput === 'key' || lastInput === 'pad')) p.view.showCursor(true); };
    const e = this.push('', go); const v = el('div', 'veil' + (this.run || this.mode === 'classic' ? '' : ' clear')), b = el('div', 'panel menu'); b.append(el('h2', '', 'הפסקה'), btn('btn main', 'ממשיכים', null, go, true));
    b.append(btn('btn', 'מהתחלה', 'restart', () => { go(); if (this.run) { this.run.over = true; this.endRun(true); } else p.restart(); }));
    const tog = (k: 'sfx' | 'music', n: string, ic: string) => { const x = btn('btn' + (P.set[k] ? '' : ' flat'), '', ic, () => { P.set[k] = !P.set[k]; this.applySettings(); save(); lab(); }); const lab = () => { x.querySelector('span')!.textContent = `${n}: ${P.set[k] ? 'פועל' : 'כבוי'}`; x.classList.toggle('flat', !P.set[k]); }; lab(); return x; };
    if (this.run) b.lastElementChild!.querySelector('span')!.textContent = 'סיום הריצה'; b.append(tog('sfx', 'צלילים', 'sound'), tog('music', 'מוזיקה', 'music'), btn('btn', this.run ? 'שמירה ויציאה' : 'יציאה', 'exit', () => { audio.ui('back'); this.persist(); const f = this.after; f(); })); v.append(b); e.append(v); if (v.classList.contains('clear')) { b.dataset.inset = 'b'; this.insets(false); } this.focusFirst();
  }

  /** Remember the exact board, whatever happens next. */
  persist() {
    const p = this.play; if (!p) return; P.active = this.mode as Resume['mode']; if (this.run) { if (!this.run.over) P.resume.run = { mode: 'run', run: this.run.save(), ...(p.done ? { s: null } : { s: p.sess.save(), extra: { base: p.base, free: p.free, mods: this.run.mods, ...this.run.boardState() } }) }; save(); return; } if (p.done || (!p.started && !p.hints)) return; const s = p.sess.save(); const m = this.mode; const c = this.cur;
    if (m === 'journey') P.resume.journey = { mode: 'journey', w: +c.w!, l: +c.l!, s, hints: p.hints }; else if (m === 'daily') P.resume.daily = { mode: 'daily', day: String(c.day), s, hints: p.hints }; else if (m === 'classic') P.resume.classic = { mode: 'classic', s, race: !!c.race, hints: p.hints }; else if (m === 'calm') P.resume.calm = { mode: 'calm', s, pic: c.pic as string | null, hints: p.hints }; save();
  }
  private cur: { w?: number; l?: number; day?: string; race?: boolean; pic?: string | null } = {};

  // ---------- one more ----------
  private prepRun() { const seed = (Math.random() * 2 ** 31) | 0; this.nextRun = { seed, b: job({ t: 'run', seed, round: 0, ups: [] }) }; }
  /** Boards made ahead of time in the worker. */
  private ready = new Map<string, Promise<{ lv: Level; mods: Mod[] }>>();
  private board(r: Run, extra: string[] = [], round = r.round) {
    const ups = [...r.ups, ...extra], key = boardKey(r.seed, round, ups); const hit = this.ready.get(key); if (hit) return hit;
    const b = job<{ lv: Level; mods: Mod[] }>({ t: 'run', seed: r.seed, round, ups }); this.ready.set(key, b); if (this.ready.size > 10) this.ready.delete(this.ready.keys().next().value!); return b;
  }
  /** A run travels: each upgrade moves it to the next material, opened in the collection or not. The music follows more slowly. */
  runTheme(r: Run, round = r.round, per = 3): Theme { const base = Math.max(0, THEMES.findIndex((t) => t.id === P.set.theme)); return THEMES[(base + Math.floor(round / per)) % THEMES.length]; }
  async startRun(resume = false) {
    const sv = P.resume.run as Extract<Resume, { mode: 'run' }> | undefined; this.clear(); const tk = this.token; this.mode = 'run'; this.after = () => this.home(); this.redraw = () => this.runHud();
    if (resume && sv) { this.run = Run.restore(sv.run); this.push('', () => this.pause()); if (this.run.pending || (!sv.s && this.run.wantsPick)) this.pickUp(this.run.due); else await this.nextBoard(tk, sv); return; }
    delete P.resume.run; if (!this.nextRun) this.prepRun(); const n = this.nextRun!; this.nextRun = null; this.run = new Run(n.seed); this.ready.set(boardKey(n.seed, 0, []), n.b); P.st.runs++; this.push('', () => this.pause()); await this.nextBoard(tk, null);
  }
  private async nextBoard(tk: number, sv: Extract<Resume, { mode: 'run' }> | null, hold = false, enter = false) {
    const r = this.run!; const x = sv?.s ? (sv.extra as ({ base: number; free?: number[]; mods: Mod[] } & Partial<BoardSave>) | undefined) : undefined; const b = sv?.s ? { lv: sv.s.lv, mods: x?.mods || [] } : await this.board(r); if (this.token !== tk || this.run !== r) return;
    const prev = this.play; const t = this.runTheme(r); this.accent(t); this.song(this.runTheme(r, r.round, 6)); audio.setMaterial(this.soundOf(t)); if (prev) { this.play = null; prev.dispose(prev.view.theme.id === t.id); } r.begin(b); if (x) r.restoreBoard(x);
    const p: Play = this.play = new Play(this.stage, b.lv, t, { changed: () => this.hud?.upd(), burnt: () => this.burnt(), solved: () => this.runSolved(), moved: (a, ms, z) => { const f = this.firstMv; if (f && ms.length === 1 && ms[0].cell === f.cell && ms[0].dir === f.dir) { r.time = Math.min(r.cap, r.time + 1); this.popAt('1+', null); } this.firstMv = null; r.moved(a, ms, z); r.mark(p.sess.steps); this.flush(); this.passive(p); } }, { from: sv?.s || undefined, sound: this.soundOf(t) }); if (x) { p.base = x.base; p.free = x.free || []; } if (prev || enter) p.view.enter(); this.redraw = () => this.runHud(); p.view.xray = P.set.cb || r.n('xray') > 0; p.paused = hold; this.runHud(); if (p.view.newCloth) this.hud!.root.classList.add('late'); this.firstMv = null;
    if (r.n('first') && !p.sess.steps && !p.base && b.lv.sol) { const m = Board.unpackMoves(b.lv.sol)[0]; this.firstMv = m; if (m) p.view.showHint(m); }
    if (document.hidden && !hold) this.pause(); this.persist(); setTimeout(() => { if (this.run === r && !r.over) void this.board(r, [], r.round + 1); }, 60);
  }
  private firstMv: { cell: number; dir: number } | null = null; private pickTool: string | null = null; private fuseT = 0;
  private passive(p: Play) { const r = this.run!; clearTimeout(this.fuseT); if (p.done || p.sess.state.dead || p.busy) return; this.fuseT = window.setTimeout(() => { if (this.play !== p || p.done || p.busy || p.paused) return; if (p.view.dragging) { this.passive(p); return; } const m = r.magnetMove(p.sess.state); if (m) { p.gift(m); return; } if (r.n('finish') && this.near(p)) p.solve().then((s) => { if (s && s.length && s.length <= 3 && this.play === p && !p.done && !p.busy) p.auto(s, 110); }); }, 130); }
  private near(p: Play) { let off = 0; const b = p.sess.board; for (let c = 0; c < b.n; c++) { const v = p.sess.state.c[c]; if (v < WALL && p.sess.lv.pieces[v & ID].home && !b.isHome(c, v)) off++; } return off <= 3; }
  private runSolved() {
    const r = this.run!, p = this.play!; const s = r.solved(p.moves); P.best.streak = Math.max(P.best.streak, r.bestStreak); const secs = this.flush(true), record = P.best.score > 0 && r.score > P.best.score && r.score - s.points <= P.best.score; this.gain(s.points, secs, record ? 'עברת את השיא' : s.clean ? (r.streak > 1 ? `נקי, רצף ${r.streak}` : 'פתרון נקי') : ''); if (record) setTimeout(() => audio.solve(3), 380); if (s.clean) P.st.clean++; delete P.resume.run; P.resume.run = { mode: 'run', run: r.save(), s: null }; save(); this.checkAch(true); const tk = this.token;
    void this.board(r);
    audio.solve(r.streak); buzz('big'); this.leaveHud(); const party: NonNullable<App['party']> = this.party = { armed: false, skip: () => p.view.skipCelebration() }; const off = () => { removeEventListener('pointerdown', party.skip, true); if (this.party === party) this.party = null; }; const go = () => { off(); if (this.token !== tk || this.play !== p) return; if (r.wantsPick) this.pickUp(0); else void this.nextBoard(tk, null); }; setTimeout(() => { if (this.party !== party) return; party.armed = true; addEventListener('pointerdown', party.skip, true); }, 120); p.view.celebrate().then(go); setTimeout(() => p.view.skipCelebration(), 620);
  }
  /** The three offers are tiles in a tray, like everything else here. The next material is painted meanwhile. */
  private pickUp(extra: number, slide = false) {
    const r = this.run!, tk = this.token; r.due = extra; const offer = r.pending ? r.pending.map(upgradeById) : r.offer(); for (const u of offer) if (BOARD_UPS.includes(u.id)) void this.board(r, [u.id]);
    P.resume.run = { mode: 'run', run: r.save(), s: null }; save(); const t = this.runTheme(r, Math.max(0, r.round - 1)), nt = this.runTheme(r); if (extra <= 1) { this.stage.warm(nt); audio.prep(this.soundOf(nt)); }
    const prev = this.play; if (prev) { this.play = null; prev.dispose(true); } this.menu?.dispose(); this.menu = null; this.hud?.root.remove(); this.hud = null; this.hudFocus = false; while (this.layers.length > 1) this.pop(); document.querySelectorAll('.gain').forEach((x) => x.remove());
    this.accent(t); const e = this.push('', () => {}, (a) => a === 'back' || a === 'pause'); const w = wide(), n = offer.length, h = w ? (n > 3 ? 2.1 : 1.85) : n > 3 ? 1.3 : 1.45; let picked = false; this.redraw = () => { if (!picked) this.pickUp(extra); };
    const head = el('div', 'ptitle', `<h2>${extra ? (extra === 1 ? 'עוד אחד לבחירה' : `עוד ${extra} לבחירה`) : 'בוחרים שדרוג'}</h2>`); head.dataset.inset = 't'; e.append(head); e.classList.toggle('light', ['marble', 'ceramic'].includes(t.tile));
    const items: TrayItem[] = offer.map((u, k) => { const c = r.n(u.id), mate = partnerOf(u.id, r.ups); return { id: u.id, title: u.name + (c ? ` ${c + 1}` : ''), icon: u.icon, aria: `${u.name}. ${u.text}`, note: `${u.text}${mate ? `<em>${icon(mate.icon)}משתלב עם ${mate.name}</em>` : ''}`, x: w ? (n - 1 - k) * 2 : 0, y: w ? 0 : k * h, w: w ? 2 : 3, h, first: !k }; });
    this.pad = w ? { l: 24, r: 24, t: 20, b: 24 } : { l: 12, r: 12, t: 14, b: 24 };
    const m = this.menu = new TrayMenu(this.stage, t, w ? n * 2 : 3, w ? h : n * h, items, e, (id) => {
      if (picked) return; picked = true; audio.ui('open'); audio.hit(0.7); buzz('land', 0.8); P.upsUsed[id] = (P.upsUsed[id] || 0) + 1; const left = r.take(id, Math.max(0, extra - 1)); r.due = left; P.resume.run = { mode: 'run', run: r.save(), s: null }; saveNow(); this.newUp = id; m.choose(id); this.checkAch(true);
      setTimeout(() => { if (this.token !== tk || this.run !== r) return; if (this.menu === m) this.menu = null; m.leave(); if (left > 0) this.pickUp(left, true); else { while (this.layers.length > 1) this.pop(); void this.nextBoard(tk, null, false, true); } }, this.stage.reduced ? 120 : 300);
    });
    this.insets(); if (prev || slide) m.enter(); this.focusFirst();
  }
  /** The upgrade just taken, so its sign in the corner can show itself once. */
  private newUp = '';
  private tool(id: string) {
    const r = this.run, p = this.play; if (!r || !p || p.done || p.busy || p.paused || !r.toolsLeft[id]) return; this.leaveHud(); if (id !== this.pickTool) this.dropTool();
    if (id === 'freeze') { r.useTool(id); audio.quench(); this.flush(); this.hud?.upd(); return; }
    if (id === 'guide') { p.solve().then((m) => { if (p.paused) return; if (!m || this.play !== p || p.done || !r.toolsLeft.guide) { if (m === null) toast('מכאן אין פתרון. כדאי לבטל מהלך'); return; } r.useTool(id); this.flush(); this.hud?.upd(); void p.auto(m.slice(0, 3), 190).then(() => this.play === p && !p.done && this.passive(p)); }); return; }
    if (this.pickTool === id) { this.pickTool = null; p.view.select(null); this.hud?.upd(); return; } this.pickTool = id; let a = -1; this.hud?.upd();
    const keys = ['key', 'pad'].includes(document.documentElement.dataset.in || ''); p.view.select((cell) => {
      const c = p.sess.state.c.slice(); if (c[cell] >= WALL) return; const end = (cells: Uint8Array, lost: number) => { this.pickTool = null; p.view.select(null); r.useTool(id); r.board = new Board(p.sess.lv); audio.lift(); buzz('land'); p.rebase(cells, lost); r.lv = p.sess.lv; r.board = p.sess.board; this.flush(); this.hud?.upd(); };
      if (id === 'lift') { end(c, c[cell] & ID); return; }
      if (a < 0) { a = cell; p.view.mark(cell); audio.hit(0.4); return; } if (a === cell) return; const x = c[a]; c[a] = c[cell]; c[cell] = x; let last = -1; for (const q of c) if (q < WALL && !p.sess.lv.pieces[q & ID].key) last = Math.max(last, q & ID); end(c, last);
    }, keys);
  }
  private endRun(byHand = false) {
    const r = this.run!; const p = this.play; this.stage.warm(themeById(P.set.theme)); if (p) { p.done = true; p.view.enabled = false; p.view.select(null); } this.pickTool = null; audio.energy = 0; const oldS = P.best.score, oldR = P.best.round; P.best = { score: Math.max(oldS, r.score), round: Math.max(oldR, r.round), streak: Math.max(P.best.streak, r.bestStreak), ups: r.score > oldS ? r.ups.slice() : P.best.ups }; delete P.resume.run; P.st.tiles += r.tiles; saveNow(); if (!this.nextRun) this.prepRun(); const near = this.nearly(r, p, oldS, oldR); const news = this.checkAch(true, true);
    while (this.layers.length > 1) this.pop(); audio.burn(); buzz('big'); this.leaveHud(); const tk = this.token, show = () => { if (this.token === tk && this.run === r) this.showEnd(r, oldS, near, news); };
    if (byHand || this.stage.reduced) show(); else { this.darkTo = 1; setTimeout(show, 620); } // the light goes out over the unfinished board, then the result
  }
  private showEnd(r: Run, oldS: number, near: string, news: string[]) {
    const e = this.push('', () => this.home()); const v = el('div', 'veil'), f = el('div', 'fin'); const isBest = r.score > oldS && r.score > 0; if (isBest) setTimeout(() => audio.solve(2), 650); const sum = el('div', 'score num', '0'); this.shown = 0; this.countTo(sum, r.score);
    const row = el('div', 'rowf'); row.append(btn('btn flat', 'לתפריט', null, () => { audio.ui('back'); this.home(); })); if (r.round > 0) row.append(btn('btn flat', 'שיתוף', null, () => { audio.ui('ok'); this.share(`עוד הזזה, "עוד אחד"\n${heb(r.score)} נקודות, ${r.round === 1 ? 'לוח אחד' : `${r.round} לוחות`}, ${fmtTime(r.elapsed * 1000)}\n${PAGES}`); }));
    f.append(sum, ...(isBest || oldS ? [el('div', 'best', isBest ? 'שיא חדש' : `השיא: <span class="num">${heb(oldS)}</span>`)] : []), el('div', 'facts', `<span><b class="num">${r.round}</b>לוחות</span><span><b class="num">${r.clean}</b>נקיים</span><span><b class="num">${fmtTime(r.elapsed * 1000)}</b>זמן</span>`), ...(r.ups.length ? [this.built(r.ups)] : []), ...(news.length ? [this.news(news)] : []), el('div', 'near', near), btn('btn main', 'עוד אחד', null, () => { audio.ui('ok'); void this.startRun(); }, true), row); v.append(f); e.append(v); this.focusFirst();
  }
  /** The upgrades of this run, with a count when one was taken more than once. */
  private built(ups: string[]) { const c = el('div', 'chips'); for (const id of new Set(ups)) { const u = upgradeById(id), n = ups.filter((x) => x === id).length; if (!u || id === 'double') continue; const x = el('div', 'chip up', icon(u.icon) + (n > 1 ? `<b class="num">${n}</b>` : '')); x.setAttribute('role', 'img'); x.setAttribute('aria-label', u.name + (n > 1 ? ` ${n}` : '')); x.title = u.name; c.append(x); } return c; }
  /** What was almost reached: the closest of several goals. */
  private nearly(r: Run, p: Play | null, oldS: number, oldR: number): string {
    const o: [number, string][] = []; if (p && !p.sess.solved) { let off = 0; const b = p.sess.board; for (let c = 0; c < b.n; c++) { const v = p.sess.state.c[c]; if (v < WALL && p.sess.lv.pieces[v & ID].home && !b.isHome(c, v)) off++; } if (off && off <= 4) o.push([off * 0.06, off === 1 ? 'אריח אחד בלבד היה חסר ללוח הזה' : `${off} אריחים היו חסרים ללוח הזה`]); }
    if (r.score < oldS) o.push([1 - r.score / oldS, `עוד ${heb(oldS - r.score)} נקודות והיה שיא`]); if (r.round < oldR) o.push([(oldR - r.round) / oldR + 0.05, oldR - r.round === 1 ? 'לוח אחד היה חסר לשיא הלוחות' : `${oldR - r.round} לוחות היו חסרים לשיא הלוחות`]); const toUp = 3 - (r.round % 3); o.push([toUp * 0.14, toUp === 1 ? 'לוח אחד לפני השדרוג הבא' : `${toUp} לוחות לפני השדרוג הבא`]);
    for (const a of ACHIEVEMENTS) if (!P.ach[a.id]) { const k = a.at(P) / a.goal; if (k >= 0.7 && k < 1) o.push([1 - k + 0.1, `הישג קרוב: "${a.name}", ${heb(a.at(P))} מתוך ${heb(a.goal)}`]); }
    return o.sort((a, b) => a[0] - b[0]).filter((x, i, a) => !x[1].startsWith('הישג') || a.findIndex((y) => y[1].startsWith('הישג')) === i).slice(0, 2).map((x) => x[1]).join('<br>');
  }
  private runHud() {
    const r = this.run!, p = this.play!; this.hudFocus = false; this.hud?.root.remove(); const root = el('div'); const a = el('div', 'runtop'); a.dataset.inset = 'a'; const ck = el('div', 'clock', '<i></i><div class="t"></div>'), sc = el('div', 'sc num'), rd = el('div', 'rd'), ch = el('div', 'chips'); const pz = btn('key', 'הפסקה', 'pause', () => this.pause());
    if (wide()) a.append(pz, rd, ck, sc, ch); else a.append(ck, pz, sc, rd, ch); for (const m of r.mods) ch.append(el('div', 'chip', icon({ ice: 'snow', flip: 'swap', lock: 'key', fuse: 'flame', gate: 'gate' }[m]) + MOD_NAME[m])); const own = [...new Set(r.ups)].filter((u) => u !== 'double' && !(u in r.toolsLeft)), fit = wide() ? (innerHeight <= 480 ? Math.max(3, 8 - 2 * r.mods.length) : 99) : Math.max(2, Math.floor((innerWidth - 28 - r.mods.length * 108) / 42)), few = own.length > fit; if (few) own.splice(0, own.length - fit + 1); // the newest stay in sight
    if (few) ch.append(el('div', 'chip up', `<span class="num">+${new Set(r.ups.filter((u) => u !== 'double' && !(u in r.toolsLeft))).size - own.length}</span>`)); for (const u of own) { const x = el('div', 'chip up' + (u === this.newUp ? ' new' : ''), icon(upgradeById(u).icon)); x.title = upgradeById(u).name; ch.append(x); }
    const b = el('div', 'hud b'); b.dataset.inset = 'b'; const key = (n: string, ic: string, f: () => void) => { const x = btn('key', n, ic, f); x.append(el('small', '', n)); return x; }; const un = key('ביטול', 'undo', () => this.undo()); un.dataset.first = '1'; const re = key('מהתחלה', 'restart', () => this.restart()); b.append(re, un); const tb: Record<string, HTMLElement> = {}; for (const t of Object.keys(r.toolsLeft)) { const u = upgradeById(t); const k = key(u.name, u.icon, () => this.tool(t)); k.append(el('b')); tb[t] = k; b.append(k); }
    root.append(a, b); this.tip(root); this.layers[0].el.prepend(root); const bar = ck.querySelector('i')!, tx = ck.querySelector('.t')!; this.clockEl = () => { const k = Math.min(1, r.time / r.cap); if (k > this.clockK + 0.012) { ck.classList.remove('up'); void ck.offsetWidth; ck.classList.add('up'); } this.clockK = k; bar.style.transform = `scaleX(${k.toFixed(4)})`; ck.classList.toggle('low', r.time < 10 && r.frozen <= 0); ck.classList.toggle('ice', r.frozen > 0); const s = String(Math.ceil(r.time)); if (tx.textContent !== s) { tx.textContent = s; if (r.time < 6 && r.time > 0 && r.frozen <= 0 && !p.paused && !p.done) audio.tick(true); } };
    const upd = () => { this.countTo(sc, r.score); rd.innerHTML = `לוח <span class="num">${r.round + (p.done ? 0 : 1)}</span><small${p.moves > r.cleanMax ? ' class="off"' : ''}>מהלכים <span class="num" dir="ltr">${p.moves}/${r.cleanMax}</span></small>${r.streak ? `<small class="stk"><b>רצף <span class="num">${r.streak}</span></b></small>` : ''}`; sc.classList.toggle('rec', P.best.score > 0 && r.score > P.best.score); un.toggleAttribute('disabled', !p.sess.canUndo); re.toggleAttribute('disabled', !p.sess.steps); for (const t in tb) { tb[t].querySelector('b')!.textContent = String(r.toolsLeft[t]); tb[t].toggleAttribute('disabled', !r.toolsLeft[t]); tb[t].classList.toggle('on', this.pickTool === t); } const ask = this.pickTool === 'swap' ? 'בוחרים שני אריחים להחלפה' : this.pickTool === 'lift' ? 'בוחרים אריח להוצאה' : ''; let q = root.querySelector<HTMLElement>('.ask'); if (!ask) q?.remove(); else { if (!q) root.append((q = el('div', 'tip ask'))); q.textContent = ask; } this.clockEl!(); };
    this.newUp = ''; this.hud = { root, upd }; upd(); this.pad = { l: 12, r: 12, t: 12, b: 12 }; this.insets();
  }
  private clockEl: (() => void) | null = null; private clockK = 1; private shown = 0; private countRaf = 0;
  /** The score rolls up to its new value; a new board's counter carries on from the same number. */
  private countTo(e: HTMLElement, v: number) {
    if (v < this.shown || this.stage.reduced) this.shown = v; cancelAnimationFrame(this.countRaf); e.textContent = heb(Math.round(this.shown)); if (this.shown >= v) return;
    const a = this.shown, t0 = performance.now(); const f = (t: number) => { const k = Math.min(1, Math.max(0, t - t0) / 420); this.shown = k < 1 ? a + (v - a) * (1 - (1 - k) ** 3) : v; e.textContent = heb(Math.round(this.shown)); if (k < 1) this.countRaf = requestAnimationFrame(f); }; this.countRaf = requestAnimationFrame(f);
  }
  /** Wall-clock tick: runs even when no frame is drawn. */
  private clock(dt: number) { dt = Math.min(dt, 0.5); const p = this.play; if (!p || document.hidden) return; p.tick(dt); if (!p.paused && !p.done) P.st.ms += dt * 1000; if (this.mode === 'classic' && !p.done && !p.paused) { this.hud?.upd(); this.raceTick(); } const r = this.run; if (r && !p.done && !p.paused && this.layers.length === 1 && !document.hidden) { const alive = r.tick(dt); this.flush(); this.clockEl?.(); if (!alive) this.endRun(); } }
  /** The lamp over the tray: it turns to ember in the last ten seconds, once a second a little more, and goes out when the run ends. */
  private heat = 0; private dark = 0; private darkTo = 0;
  private tick(dt: number) {
    const r = this.run, p = this.play; let h = 0; if (r && p && !p.done && !r.over && r.time < 10 && r.frozen <= 0) { const beat = this.stage.reduced ? 0.5 : 0.5 + 0.5 * Math.cos((1 - (r.time % 1)) * Math.PI * 2); h = Math.min(1, 0.3 + (1 - r.time / 10) * 0.45 + beat * 0.25); } if (r?.over && this.darkTo) h = this.heat;
    const k = 1 - Math.exp(-dt * 9), nh = Math.abs(h - this.heat) < 0.004 ? h : this.heat + (h - this.heat) * k, nd = Math.abs(this.darkTo - this.dark) < 0.004 ? this.darkTo : this.dark + (this.darkTo - this.dark) * k; if (nh === this.heat && nd === this.dark) return; this.heat = nh; this.dark = nd; this.stage.mood(nh, nd); p?.view.ember(nh * (1 - nd));
  }
  /** Shows what the clock got. `solved`: the board is done, so the seconds go into its summary instead. */
  private flush(solved = false): number { const r = this.run; if (!r) return 0; let sum = 0; for (const e of r.events) { if (e.t === 'time') { if (e.cell !== undefined) { if (e.v >= 0.3) this.popAt(`${+e.v.toFixed(1)}+`, e.cell); } else sum += e.v; } else if (e.t === 'freeze') { this.popAt('השעון עומד', null); } } r.events = []; if (sum >= 0.3 && !solved) this.popAt(`${sum < 5 ? +sum.toFixed(1) : Math.round(sum)}+ שניות`, null, false, -1); this.hud?.upd(); return sum; }
  /** What a solved board gave, in one plate: above the tray when there is room, over it when the tray fills the screen. */
  private gain(points: number, secs: number, note: string) {
    const v = this.play!.view, e = el('div', 'gain', `<b class="num">+${heb(points)}</b><div>${note ? `<span class="n">${note}</span>` : ''}${secs >= 1 ? `<span><bdi class="num">+${Math.round(secs)}</bdi> שניות</span>` : ''}</div>`);
    $ui().append(e); const top = this.stage.toScreen(0, 0.3, -(v.h / 2 + FRAME)).y, h = e.offsetHeight, hud = Math.max(0, ...[...document.querySelectorAll('.runtop .key,.runtop .rd,.runtop .chip')].map((x) => x.getBoundingClientRect().bottom)), room = !wide() && top - hud >= h + 4; const c = this.stage.toScreen(0, 0.4, 0);
    const col = wide() ? document.querySelector('.runtop')?.getBoundingClientRect() : null; if (col && col.width >= e.offsetWidth * 0.8 && innerHeight - col.bottom > h + 30) { e.style.left = Math.min(col.left + col.width / 2, innerWidth - e.offsetWidth / 2 - 8) + 'px'; e.style.top = col.bottom + h / 2 + 18 + 'px'; setTimeout(() => e.remove(), 1150); return; }
    e.style.left = c.x + 'px'; e.style.top = (room ? top - h / 2 - Math.min(10, (top - hud - h) / 2) : c.y) + 'px'; if (!room) e.classList.add('over'); setTimeout(() => e.remove(), room ? 1150 : 800);
  }
  private popAt(t: string, cell: number | null, big = false, side = 0) { const e = el('div', 'pop', t.replace(/^([\d.]+)([+-])/, '<span class="num">$2$1</span>')); const v = this.play?.view; let x = innerWidth / 2, y = innerHeight / 2; if (v && cell !== null) { const s = this.stage.toScreen(v.cx(cell), 0.4, v.cz(cell)); x = s.x; y = s.y; } else if (v) { const s = this.stage.toScreen(0, 0.4, side * (v.h / 2 + FRAME)); x = s.x; y = Math.max(40, s.y); if (side < 0 && !wide()) y = Math.max(y, 58 + Math.max(0, ...[...document.querySelectorAll('.runtop .chip')].map((q) => q.getBoundingClientRect().bottom))); } if (big) e.classList.add('big'); e.style.left = x + 'px'; e.style.top = y + 'px'; $ui().append(e); setTimeout(() => e.remove(), 1000); }

  // ---------- daily, classic, calm ----------
  async daily() {
    const day = today(); const sv = P.resume.daily as Extract<Resume, { mode: 'daily' }> | undefined; const s = sv && sv.day === day ? sv : null; this.clear(); const tk = this.token; const d = await job<{ lv: Level; kind: string }>({ t: 'daily', day }); if (this.token !== tk) return; this.mode = 'daily'; this.cur = { day }; this.after = () => this.home(); const t = THEMES[({ plain: 0, ice: 2, flip: 5, lock: 4, fuse: 6, gate: 7, rail: 3, mix: 1 } as Record<string, number>)[d.kind]]; this.accent(t); this.song(t);
    const p = this.play = new Play(this.stage, d.lv, t, { changed: () => this.hud?.upd(), burnt: () => this.burnt(), solved: () => { const old = P.daily[day], st = p.stars; P.daily[day] = { s: Math.max(st, old?.s || 0), m: Math.min(p.moves, old?.m ?? 1e9), ms: Math.min(p.sess.ms, old?.ms ?? 1e9) }; delete P.resume.daily; saveNow(); this.celebrate(() => this.dailySheet({ s: st, m: p.moves, ms: p.sess.ms })); } }, { from: s?.s, sound: P.set.sound === 'auto' ? undefined : this.soundOf(t) }); p.hints = s?.hints || 0; this.push('', () => this.pause()); this.redraw = () => this.buildHud('יומי', new Date(day + 'T12:00').toLocaleDateString('he-IL', { day: 'numeric', month: 'long' }) + ', ' + DAILY_NAMES[d.kind], true, null); this.redraw();
    if (P.daily[day] && !s) { p.base = P.daily[day].m; p.peek(2e9, true, true); this.dailySheet(P.daily[day]); } // solved already: the finished board and the result, not an empty retry
  }
  private dailySheet(r: { s: number; m: number; ms: number }) {
    const p = this.play!, day = String(this.cur.day), d = new Date(day + 'T12:00'); d.setDate(d.getDate() - 6); const w = el('div', 'month week');
    for (let i = 0; i < 7; i++) { const k = today(d), q = P.daily[k]; w.append(el('div', 'day' + (q ? ' on' : '') + (k === day ? ' now' : ''), `<i class="dn">${'אבגדהוש'[d.getDay()]}</i>${q ? starRow(q.s) : `<span class="num">${d.getDate()}</span>`}`)); d.setDate(d.getDate() + 1); }
    const share = btn('btn flat', 'שיתוף', 'share', () => { audio.ui('ok'); this.share(`עוד הזזה, ${day.split('-').reverse().join('.')}\n${'★'.repeat(r.s)}${'☆'.repeat(3 - r.s)} ${r.m} מהלכים, ${fmtTime(r.ms)}\n${PAGES}`); });
    this.sheetWin(r.s, `<b class="num">${r.m}</b> מהלכים, <b class="num">${fmtTime(r.ms)}</b>. הכי קצר: <b class="num">${p.opt}</b>`, 'עוד אחד', () => void this.startRun(!!P.resume.run), () => { p.unpeek(false); p.base = 0; p.restart(); }, () => this.home(), '', [w, el('div', 'next', `מחר: ${DAILY_NAMES[dailyKind(today(d))]}`)], share);
  }
  private share(t: string) { if (navigator.share && matchMedia('(pointer: coarse)').matches) navigator.share({ text: t }).catch(() => {}); else (navigator.clipboard?.writeText(t) || Promise.reject()).then(() => toast('התוצאה הועתקה'), () => toast('לא ניתן להעתיק מכאן')); }
  classicMenu() {
    this.clear(); this.redraw = () => this.classicMenu(); const t = themeById(P.set.theme); this.accent(t); this.song(t); const back = () => this.home(); const e = this.push('', back); const h = this.head('קלאסי', back); h.dataset.inset = 't'; e.append(h); const sizes = [[3, 3], [4, 3], [4, 4], [5, 4]]; const rs = P.resume.classic as { s: SessionSave } | undefined; const it: TrayItem[] = []; const w = wide(); const has = (i: number) => !!P.classic[sizes[i].join('x')]?.ghost; const ra = has(0) || has(1), rb = has(2) || has(3); const gr = ra || (w && rb) ? 2 : 1;
    sizes.forEach(([a, b], i) => { const r = P.classic[`${a}x${b}`]; const x = w ? 3 - i : 1 - (i % 2), y = w ? 0 : Math.floor(i / 2) * gr; it.push({ id: `${a}x${b}`, title: `\u2066${a}×${b}\u2069`, sub: r ? `שיא ${fmtTime(r.ms)}` : 'עוד אין שיא', icon: `${a}x${b}`, x, y, w: 1, h: 1, first: i === 1 && !rs }); if (r?.ghost) it.push({ id: `r${a}x${b}`, title: 'מרוץ', sub: `\u2066${a}×${b}\u2069 מול השיא`, icon: 'ghost', x, y: y + 1, w: 1, h: 1 }); });
    let rows = w ? gr : gr + (rb ? 2 : 1); if (rs) { it.push({ id: 'res', title: 'ממשיכים', sub: `\u2066${rs.s.lv.w}×${rs.s.lv.h}\u2069, ${fmtTime(rs.s.ms)}`, icon: 'play', x: 0, y: rows, w: 2, h: 1, first: true }); rows++; }
    this.pad = { l: 18, r: 18, t: 14, b: 22 }; this.menu = new TrayMenu(this.stage, t, w ? 4 : 2, rows, it, e, (id) => { audio.ui('open'); if (id === 'res') void this.classic(0, 0, false, true); else { const race = id[0] === 'r'; const [a, b] = id.replace('r', '').split('x').map(Number); void this.classic(a, b, race); } }); this.insets(); this.focusFirst();
  }
  private ghost: { s: Session; view: HTMLCanvasElement; i: number; groups: string[]; at: number[] } | null = null;
  async classic(w: number, h: number, race: boolean, resume = false) {
    const sv = resume ? (P.resume.classic as Extract<Resume, { mode: 'classic' | 'calm' }>) : null; const rec0 = P.classic[`${w}x${h}`]; this.clear(); const tk = this.token; if (sv) { w = sv.s.lv.w; h = sv.s.lv.h; race = !!sv.race; } const rec = P.classic[`${w}x${h}`] || rec0; const g = race ? rec?.ghost?.save : null; const lv = sv ? sv.s.lv : g ? g.lv : await job<Level>({ t: 'classic', w, h, seed: (Math.random() * 2 ** 31) | 0 }); if (this.token !== tk) return; delete P.resume.classic; this.mode = 'classic'; this.cur = { race }; this.after = () => this.classicMenu(); const t = themeById(P.set.theme); this.accent(t); this.song(t);
    const p = this.play = new Play(this.stage, lv, t, { changed: () => this.hud?.upd(), burnt: () => {}, solved: () => { this.raceBars(); const k = `${w}x${h}`, o = P.classic[k]; const ms = p.sess.ms; const better = !p.hints && (!o || ms < o.ms), fewer = !p.hints && (!o || p.moves < o.moves); if (race && rec && !p.hints && ms < rec.ms) P.st.races++; if (!p.hints) P.classic[k] = { ms: better ? ms : o!.ms, msMoves: better ? p.moves : o!.msMoves, moves: Math.min(p.moves, o?.moves ?? 1e9), ghost: better ? { save: p.sess.save() } : o?.ghost }; delete P.resume.classic; saveNow(); this.celebrate(() => this.sheetWin(null, `<b class="num">${fmtTime(ms)}</b>, <b class="num">${p.moves}</b> מהלכים<br>${p.hints ? 'עם רמז, לכן לא נרשם שיא' : race && rec ? (ms < rec.ms ? `הקדמת את השיא ב-${((rec.ms - ms) / 1000).toFixed(1)} שניות` : `השיא הקדים ב-${((ms - rec.ms) / 1000).toFixed(1)} שניות`) : better && o ? 'שיא זמן חדש' : fewer && o ? 'שיא מהלכים חדש' : o ? `השיא: ${fmtTime(o.ms)}` : 'השיא הראשון שלך כאן'}`, race ? 'מרוץ נוסף' : 'עוד לוח', () => void this.classic(w, h, race), race ? null : P.classic[k]?.ghost ? () => void this.classic(w, h, true) : () => p.restart(), () => this.classicMenu(), '', [], undefined, !race && P.classic[k]?.ghost ? 'מרוץ' : '')); } }, { from: sv?.s, sound: this.soundOf(t) }); p.hints = sv?.hints || 0;
    this.ghost = null; if (g) { const c = el('canvas'); this.ghost = { s: new Session(g.lv), view: c, i: 0, groups: g.log.split('/'), at: g.at }; } this.push('', () => this.pause()); this.redraw = () => { this.buildHud(race ? 'מרוץ' : `<span class="num">${w}×${h}</span>`, '', false, null); if (this.ghost) { const b = this.ghost.view; b.className = 'goal'; const k = wide() ? Math.max(30, innerHeight * 0.045) : 21; b.width = w * 40; b.height = h * 40; b.style.width = w * k + 'px'; b.style.height = h * k + 'px'; const box = el('div', 'gh'); box.append(b); this.hud!.root.querySelector('.hud.a')!.append(box); const bar = el('div', 'race', '<div class="me"><span>הלוח שלך</span><i><u></u></i></div><div class="gh2"><span>השיא</span><i><u></u></i></div>'); if (wide()) box.append(bar); else { this.hud!.root.querySelector('.tip')?.remove(); bar.dataset.inset = 'b'; this.hud!.root.append(bar); } this.drawGhost(); this.insets(); } }; this.redraw();
  }
  /** How much of each board is already home, side by side. */
  private raceBars() { const g = this.ghost, p = this.play, r = this.hud?.root.querySelector('.race'); if (!g || !p || !r) return; const part = (s: Session) => { let k = 0, n = 0; s.state.c.forEach((v, i) => { if (v < WALL) { n++; if (s.board.isHome(i, v)) k++; } }); return k / n; }; const end = g.i >= g.groups.length; r.querySelector<HTMLElement>('.me u')!.style.width = `${part(p.sess) * 100}%`; r.querySelector<HTMLElement>('.gh2 u')!.style.width = `${part(g.s) * 100}%`; if (end && !r.classList.contains('end')) { r.classList.add('end'); r.querySelector('.gh2 span')!.textContent = 'השיא סיים'; if (!p.done) audio.ui('move'); } }
  private raceTick() { const g = this.ghost, p = this.play; if (!g || !p) return; let ch = false; while (g.i < g.groups.length && g.at[g.i] <= p.sess.ms && p.started) { g.s.push(Board.unpackMoves(g.groups[g.i])); g.i++; ch = true; } if (ch) this.drawGhost(); this.raceBars(); }
  private drawGhost() { const g = this.ghost!; const c = g.view.getContext('2d')!; const { w } = g.s.lv; c.fillStyle = '#0a0706'; c.fillRect(0, 0, 400, 400); c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '900 24px "Frank Ruhl Libre Variable"'; g.s.state.c.forEach((v, i) => { if (v === EMPTY) return; const x = (i % w) * 40, y = Math.floor(i / w) * 40; const ok = g.s.board.isHome(i, v); c.fillStyle = ok ? '#e9b765' : '#4b382a'; c.beginPath(); c.roundRect(x + 2, y + 2, 36, 36, 6); c.fill(); c.fillStyle = ok ? '#21140a' : '#d8c6ab'; c.fillText(String((v & ID) + 1), x + 20, y + 22); }); }
  async calm(resume = false, want: string | null = null) {
    const sv = resume ? (P.resume.calm as Extract<Resume, { mode: 'classic' | 'calm' }> | undefined) : undefined; const prev = this.play && this.mode === 'calm' ? this.play : null; if (prev) { this.play = null; prev.dispose(true); } this.clear(); const tk = this.token; const usePic = sv ? sv.pic || null : want ? want : P.st.calm % 2 ? null : this.openPics()[P.st.calm % this.openPics().length]; const lv = sv ? sv.s.lv : await job<Level>({ t: 'classic', w: usePic && SMALL.includes(usePic) ? 3 : 4, h: !usePic && P.st.calm % 3 === 2 ? 4 : 3, seed: (Math.random() * 2 ** 31) | 0 }); if (this.token !== tk) return; delete P.resume.calm; this.mode = 'calm'; this.cur = { pic: usePic }; this.after = () => this.home(); const t = usePic ? THEMES[1] : themeById(P.set.theme); this.accent(t); this.song(t); const pic = usePic ? this.pic(usePic, lv.w, lv.h) : null;
    const p = this.play = new Play(this.stage, lv, t, { changed: () => this.hud?.upd(), burnt: () => {}, solved: () => { P.st.calm++; const k = 'pic:' + usePic, n = usePic ? (P.known[k] = (P.known[k] || 0) + 1) : 0; delete P.resume.calm; saveNow(); this.celebrate(() => this.sheetWin(null, usePic ? (n > 1 ? `הרכבת אותה <b class="num">${n}</b> פעמים` : 'ממוסגרת מעכשיו באוסף') : `<b class="num">${heb(P.st.calm)}</b> לוחות בנחת עד עכשיו`, 'עוד לוח', () => void this.calm(), null, () => this.home(), usePic ? `<h2>${PICTURES.find((x) => x.id === usePic)!.name}</h2>` : '')); } }, { from: sv?.s, pic, labels: !pic, ghosts: !pic, sound: this.soundOf(t) }); p.hints = 1; if (prev) p.view.enter(); this.push('', () => this.pause()); this.redraw = () => this.buildHud('רגוע', '', false, pic); this.redraw();
  }
  openPics() { return PICTURES.filter((_, i) => i < 4 || !!P.levels[`1-${i}`]).map((x) => x.id); }

  // ---------- achievements ----------
  private news(t: string[]) { return el('div', 'news', t.map((x) => `<span>${icon('trophy')}${x}</span>`).join('')); }
  private toasts: number[] = [];
  /** `take`: the caller shows the news itself, on the sheet it belongs to. */
  checkAch(quiet = false, take = false): string[] { const got = ACHIEVEMENTS.filter((a) => !P.ach[a.id] && a.at(P) >= a.goal); for (const a of got) P.ach[a.id] = Date.now(); const key = (u: { id: string }) => ('mat' in u ? 'snd:' : 'thm:') + u.id, all = [...THEME_UNLOCKS, ...SOUND_UNLOCKS].filter((u) => u.how);
    if (P.seen.some((x) => !x.includes(':'))) P.seen = all.filter((u) => P.seen.includes(u.id) && u.test(P)).map(key); // older saves used one name for a material and its sound
    const un = all.filter((u) => !P.seen.includes(key(u)) && u.test(P)); for (const u of un) P.seen.push(key(u)); if (got.length || un.length) { save(); const t: string[] = []; if (got.length) t.push(`הישג: ${got.map((a) => a.name).slice(0, 2).join(', ')}`); if (un.length) for (const [snd, one, many] of [[false, 'חומר חדש', 'חומרים חדשים'], [true, 'צליל חדש', 'צלילים חדשים']] as const) { const x = un.filter((u) => 'mat' in u === snd); if (x.length) t.push(`${x.length > 1 ? many : one}: ${x.map((u) => u.name).slice(0, 2).join(', ')}`); }; if (take) return t; t.forEach((x, i) => this.toasts.push(window.setTimeout(() => { toast(x, 2600); document.getElementById('toast')!.dataset.news = '1'; }, (quiet ? (this.run && !this.menu ? 1250 : 0) : 500) + i * 2900))); } return []; }

  // ---------- collection and settings ----------
  private pageBase(title: string, back: () => void) { this.clear(); const t = themeById(P.set.theme); this.accent(t); this.stage.setTheme(t); const e = this.push('', back); this.menu = new TrayMenu(this.stage, t, 4, 3, [], e, () => {}).bare(); e.append(el('div', 'back'), this.head(title, back)); const p = el('div', 'page'), c = el('div', 'col'); p.append(c); e.append(p); return c; }
  private tab = 'mat';
  collection(tab = this.tab) {
    this.tab = tab; if (tab === 'mat' && this.sw.size < THEME_UNLOCKS.length) { for (const u of THEME_UNLOCKS) this.swatch(themeById(u.id)); this.stage.baker.trim(); } // before the page: its own table must not be trimmed away
    const c = this.pageBase('אוסף', () => this.home()); this.redraw = null; const tabs = el('div', 'tabs'); for (const [k, n] of [['mat', 'חומרים'], ['pic', 'תמונות'], ['snd', 'צלילים'], ['ach', 'הישגים'], ['st', 'סטטיסטיקה']]) tabs.append(btn('btn' + (k === tab ? ' on' : ''), n, null, () => { audio.ui('move'); this.collection(k); }, k === tab)); c.append(tabs);
    if (tab === 'ach') { const done = ACHIEVEMENTS.filter((a) => P.ach[a.id]).length; c.append(el('div', 'res', `<b class="num">${done}</b> מתוך <b class="num">${ACHIEVEMENTS.length}</b>`)); for (const a of [...ACHIEVEMENTS].sort((x, y) => +!!P.ach[y.id] - +!!P.ach[x.id] || y.at(P) / y.goal - x.at(P) / x.goal)) { const g = !!P.ach[a.id], v = Math.min(a.goal, a.at(P)); const l = el('div', 'f line' + (g ? ' got' : ''), `<div class="ico">${icon(a.icon)}</div><div class="tx"><b>${a.name}</b><span>${a.text}</span>${g || a.goal === 1 ? '' : `<div class="bar"><i style="width:${(100 * v) / a.goal}%"></i></div>`}</div>${g ? icon('check') : a.goal > 1 ? `<div class="val num">${heb(v)}/${heb(a.goal)}</div>` : ''}`); l.tabIndex = -1; c.append(l); } }
    if (tab === 'mat') { c.append(el('div', 'res', 'החומר שנבחר משמש בתפריטים, בקלאסי וברגוע, וכל ריצה מתחילה בו')); const s = el('div', 'swatches'); for (const u of THEME_UNLOCKS) { const ok = u.test(P); const b = el('button', 'f swatch' + (P.set.theme === u.id ? ' on' : '') + (ok ? '' : ' no'), ''); b.append(this.swatch(themeById(u.id)), el('span', '', u.name)); if (!ok) b.append(el('small', '', u.how), el('i', 'lk', icon('lock'))); b.addEventListener('click', () => { if (!ok) { audio.blocked(); toast(u.how); return; } P.set.theme = u.id; save(); this.song(themeById(u.id)); audio.hit(0.8); this.collection('mat'); }); s.append(b); } c.append(s); }
    if (tab === 'pic') { c.append(el('div', 'res', 'בוחרים תמונה ומרכיבים אותה בנחת')); const s = el('div', 'swatches'); const open = this.openPics(); PICTURES.forEach((d, i) => { const ok = open.includes(d.id); const b = el('button', 'f swatch' + (ok ? '' : ' no')); b.addEventListener('click', () => { if (!ok) { audio.blocked(); toast(`נפתחת בעולם תמונה, שלב ${i + 1}`); return; } audio.ui('open'); void this.calm(false, d.id); }); const k = drawPicture(d.id, 1, 1, 220); if (P.known['pic:' + d.id]) b.classList.add('hung'); b.append(k, el('span', '', d.name)); if (!ok) b.append(el('small', '', `עולם תמונה, שלב ${i + 1}`), el('i', 'lk', icon('lock'))); s.append(b); }); c.append(s); }
    if (tab === 'snd') { for (const u of SOUND_UNLOCKS) { const ok = u.test(P), on = P.set.sound === u.id; const l = el('button', 'f line' + (on ? ' got' : ''), `<div class="ico">${icon(ok ? 'sound' : 'lock')}</div><div class="tx"><b>${u.name}</b>${ok ? '' : `<span>${u.how}</span>`}</div>`); l.addEventListener('click', () => { if (!ok) { audio.blocked(); toast(u.how); return; } P.set.sound = u.id; save(); audio.setMaterial(this.soundOf(themeById(P.set.theme))); audio.hit(0.9); this.collection('snd'); }); c.append(l); } }
    if (tab === 'st') { const s = P.st; const L: [string, string][] = [['לוחות שנפתרו', heb(s.solved)], ['מהלכים', heb(s.moves)], ['זמן משחק', fmtTime(s.ms)], ['כוכבים', `${allStars(P)}/480`], ['ריצות', heb(s.runs)], ['שיא ניקוד', heb(P.best.score)], ['הכי הרבה לוחות בריצה', heb(P.best.round)], ['רצף נקי ארוך', heb(P.best.streak)], ['אתגרים יומיים', heb(Object.keys(P.daily).length)], ['החלקות על קרח', heb(s.glides)], ['מנעולים שנפתחו', heb(s.locks)], ['היפוכים', heb(s.flips)], ['פתילים שכובו', heb(s.quench)], ['מעברים בשער', heb(s.gates)], ['ביטולי מהלך', heb(s.undos)], ['רמזים', heb(s.hints)]]; for (const [a, b] of L) { const l = el('div', 'f line', `<div class="tx"><b>${a}</b></div><div class="val num">${b}</div>`); l.tabIndex = -1; c.append(l); if (a === 'שיא ניקוד' && P.best.ups?.length) { const u = el('div', 'f line', '<div class="tx"><b>השדרוגים בשיא</b></div>'); u.tabIndex = -1; u.append(this.built(P.best.ups)); c.append(u); } if (a === 'אתגרים יומיים') c.append(this.month()); } }
    this.focusFirst();
  }
  /** The last five weeks of daily boards. Days without a board stay quiet: nothing is lost by skipping one. */
  private month() {
    const w = el('div', 'f month'); w.tabIndex = -1; const d = new Date(today() + 'T12:00'); d.setDate(d.getDate() - d.getDay() - 28);
    for (const n of ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ש']) w.append(el('i', 'dn', n)); for (let i = 0; i < 35; i++) { const k = today(d), r = P.daily[k]; w.append(el('div', 'day' + (r ? ' on' : '') + (k > today() ? ' next' : '') + (k === today() ? ' now' : ''), `<span class="num">${d.getDate()}</span>${r ? starRow(r.s) : ''}`)); d.setDate(d.getDate() + 1); } return w;
  }
  private sw = new Map<string, HTMLCanvasElement>();
  /** A close-up of the real baked material. */
  private swatch(t: Theme) { let k = this.sw.get(t.id); if (!k) { k = this.stage.swatch(t); this.sw.set(t.id, k); } const c = el('canvas'); c.width = k.width; c.height = k.height; c.getContext('2d')!.drawImage(k, 0, 0); return c; }
  settings() {
    const c = this.pageBase('הגדרות', () => { saveNow(); this.home(); }); this.redraw = null; const s = P.set; const apply = () => { this.applySettings(); save(); };
    const tog = (k: 'sfx' | 'music' | 'haptics' | 'reduced' | 'cb', n: string, d = '') => { const l = el('button', 'f line' + (s[k] ? ' on' : ''), `<div class="tx"><b>${n}</b>${d ? `<span>${d}</span>` : ''}</div><div class="sw"></div>`); l.setAttribute('role', 'switch'); l.setAttribute('aria-checked', String(s[k])); l.addEventListener('click', () => { s[k] = !s[k]; l.classList.toggle('on', s[k]); l.setAttribute('aria-checked', String(s[k])); apply(); audio.ui('move'); if (k === 'haptics') buzz('land'); }); return l; };
    const vol = (k: 'sfxVol' | 'musicVol', n: string) => { const l = el('button', 'f line', ''); l.dataset.adj = '1'; const draw = () => (l.innerHTML = `<div class="tx"><b>${n}</b><div class="bar"><i style="width:${s[k] * 100}%"></i></div></div><div class="val num">${Math.round(s[k] * 100)}</div>`); const set = (v: number) => { s[k] = Math.max(0.1, Math.min(1, Math.round(v * 10) / 10)); draw(); apply(); if (k === 'sfxVol') audio.hit(0.6); }; l.addEventListener('adj', (e) => set(s[k] + 0.1 * (e as CustomEvent).detail)); l.addEventListener('click', (e) => { const r = l.querySelector('.bar')!.getBoundingClientRect(); if (e.detail && e.clientX) set((r.right - e.clientX) / r.width); else set(s[k] >= 1 ? 0.1 : s[k] + 0.1); }); draw(); return l; };
    const cyc = (n: string, o: [string, string][], get: () => string, put: (v: string) => void) => { const l = el('button', 'f line'); l.dataset.adj = '1'; const draw = () => (l.innerHTML = `<div class="tx"><b>${n}</b></div><div class="val">${o.find((x) => x[0] === get())?.[1]}</div>`); const go = (d: number) => { const i = o.findIndex((x) => x[0] === get()); put(o[(i + d + o.length) % o.length][0]); draw(); apply(); audio.ui('move'); }; l.addEventListener('adj', (e) => go((e as CustomEvent).detail)); l.addEventListener('click', () => go(1)); draw(); return l; };
    const first = tog('sfx', 'צלילים'); first.dataset.first = '1'; c.append(first, vol('sfxVol', 'עוצמת צלילים'), tog('music', 'מוזיקה'), vol('musicVol', 'עוצמת מוזיקה'), cyc('סגנון המוזיקה', [['-1', 'לפי החומר'], ...THEMES.filter((_, i) => THEME_UNLOCKS[i].test(P)).map((t) => [String(t.music), t.name] as [string, string])], () => String(s.song), (v) => { s.song = +v; this.song(themeById(s.theme)); }), tog('haptics', 'רטט'), tog('reduced', 'הפחתת תנועה', 'בלי החלקות מסך, ניצוצות ורעידות'), tog('cb', 'סימון ברור לעיוורי צבעים', 'אריחים שבמקום מקבלים מסגרת מוארת'), cyc('איכות תצוגה', [['auto', 'אוטומטית'], ['high', 'גבוהה'], ['mid', 'בינונית'], ['low', 'חסכונית']], () => s.quality, (v) => { s.quality = v as typeof s.quality; }));
    if (platform() !== 'android') { const f = el('button', 'f line', `<div class="tx"><b>מסך מלא</b></div>${icon('full')}`); f.addEventListener('click', () => this.fullscreen()); c.append(f); }
    const ex = el('button', 'f line', `<div class="tx"><b>העברת התקדמות</b><span>קוד שמעביר הכול למכשיר אחר</span></div>${icon('box')}`); ex.addEventListener('click', () => this.transfer()); const ct = el('button', 'f line', '<div class="tx"><b>איך משחקים בכל שלט</b></div>'); ct.addEventListener('click', () => this.controls()); const wp = el('button', 'f line', '<div class="tx"><b>מחיקת ההתקדמות</b></div>'); wp.addEventListener('click', () => this.confirm('למחוק את כל ההתקדמות?', 'מחיקה', () => { wipe(); this.home(); })); const dl = el('button', 'f line', `<div class="tx"><b>גרסה <span class="num" style="color:inherit;font:inherit">${VERSION}</span></b><span>כל הגרסאות להורדה</span></div>${icon('download')}`); dl.addEventListener('click', () => openUrl(PAGES + 'download/')); c.append(ct, ex, dl, wp); this.focusFirst();
  }
  private confirm(q: string, yes: string, f: () => void) { const out = () => { this.pop(); this.focusFirst(); }; const e = this.push('', out); const v = el('div', 'veil'), p = el('div', 'panel'); p.append(el('h2', '', q), btn('btn main', 'ביטול', null, out, true), btn('btn', yes, null, () => { this.pop(); f(); })); v.append(p); e.append(v); this.focusFirst(); }
  private controls() { const out = () => { this.pop(); this.focusFirst(); }; const e = this.push('', out); const v = el('div', 'veil'), p = el('div', 'panel'); p.append(el('h2', '', 'שליטה')); for (const [a, b] of [['מגע ועכבר', 'גוררים אריח, או נוגעים באריח באותה שורה או עמודה של הרווח וכל הרצף זז'], ['מקלדת', 'חצים מזיזים. <span class="ltr">Z</span> ביטול, <span class="ltr">H</span> רמז, <span class="ltr">R</span> מהתחלה, <span class="ltr">Tab</span> רווח הבא, <span class="ltr">Esc</span> הפסקה'], ['שלט משחק', 'חצים או סטיק מזיזים. ריבוע ביטול, משולש רמז, <span class="ltr">R1</span> רווח הבא, <span class="ltr">Options</span> הפסקה'], ['שלט טלוויזיה', 'חצים מזיזים. אישור עובר לרווח הבא או לכפתורים, לחיצה ארוכה תמיד לכפתורים, חזרה להפסקה']]) p.append(el('div', 'line', `<div class="tx"><b>${a}</b><span>${b}</span></div>`)); p.append(btn('btn main', 'הבנתי', null, out, true)); v.append(p); e.append(v); this.focusFirst(); }
  private transfer() {
    const out = () => { this.pop(); this.focusFirst(); }; const e = this.push('', out); const v = el('div', 'veil'), p = el('div', 'panel menu'); const ta = el('textarea'); ta.value = exportCode(); ta.readOnly = false; ta.setAttribute('aria-label', 'קוד התקדמות'); p.append(el('h2', '', 'העברת התקדמות'), el('p', 'res', 'מעתיקים את הקוד, ובמכשיר השני מדביקים כאן ולוחצים "טעינה"'), ta);
    p.append(btn('btn main', 'העתקה', null, () => { (navigator.clipboard?.writeText(ta.value) || Promise.reject()).then(() => toast('הקוד הועתק'), () => { ta.select(); toast('סמן והעתק את הקוד'); }); }, true), btn('btn', 'שמירה לקובץ', 'download', () => { const a = el('a'); a.href = URL.createObjectURL(new Blob([exportCode()], { type: 'text/plain' })); a.download = 'od-hazaza.txt'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }), btn('btn', 'טעינה מקובץ', 'box', () => { const i = el('input'); i.type = 'file'; i.accept = '.txt,text/plain'; i.onchange = () => i.files?.[0]?.text().then((t) => { ta.value = t; toast('הקובץ נקרא. לחץ "טעינה"'); }); i.click(); }), btn('btn', 'טעינה', 'check', () => { const t = ta.value; if (!/^\s*ODH1\./.test(t)) { toast('זה לא קוד של עוד הזזה'); return; } this.confirm('להחליף את ההתקדמות במכשיר הזה?', 'החלפה', () => { if (importCode(t)) { this.applySettings(); this.home(); toast('ההתקדמות נטענה'); } else toast('הקוד לא שלם. העתק אותו שוב'); }); }), btn('btn flat', 'סגירה', null, out)); v.append(p); e.append(v); this.focusFirst();
  }
  /** After a cold start: straight back to the exact board that was open. */
  boot() {
    const a = P.active, r = a && P.resume[a]; if (!r) { this.home(); return; } if (r.mode === 'journey') { if (worldReady(r.w)) this.level(r.w, r.l, r); else this.home(); }
    else if (r.mode === 'run') void this.startRun(true).then(() => { if (this.play && this.layers.length === 1 && !this.play.done) this.pause(); }); else if (r.mode === 'daily') { if (r.day === today()) void this.daily(); else this.home(); } else if (r.mode === 'classic') void this.classic(0, 0, false, true).then(() => this.pause()); else void this.calm(true);
  }
}
