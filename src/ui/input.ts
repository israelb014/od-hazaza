// Keyboard, gamepad and TV remote all become the same few actions.
export type Act = 'up' | 'down' | 'left' | 'right' | 'ok' | 'hold' | 'back' | 'undo' | 'hint' | 'restart' | 'gap' | 'pause' | 'full';
type H = (a: Act, src: 'key' | 'pad') => void;
let h: H = () => {};
export let lastInput: 'touch' | 'mouse' | 'key' | 'pad' = 'touch';
export const setLast = (v: typeof lastInput) => { lastInput = v; document.documentElement.dataset.in = v; };
const KEYS: Record<string, Act> = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', w: 'up', s: 'down', a: 'left', d: 'right', Enter: 'ok', NumpadEnter: 'ok', ' ': 'ok', Select: 'ok', Escape: 'back', Backspace: 'back', GoBack: 'back', BrowserBack: 'back', z: 'undo', u: 'undo', h: 'hint', r: 'restart', Tab: 'gap', F11: 'full' };
const CODES: Record<string, Act> = { KeyW: 'up', KeyS: 'down', KeyA: 'left', KeyD: 'right', KeyZ: 'undo', KeyU: 'undo', KeyH: 'hint', KeyR: 'restart' }; // works on a Hebrew layout too
export function initInput(handler: H) {
  h = handler; let okT = 0, okHeld = false;
  addEventListener('keydown', (e) => {
    const el = e.target as HTMLElement; if (el.tagName === 'TEXTAREA' || (el.tagName === 'INPUT' && (el as HTMLInputElement).type === 'text')) { if (e.key === 'Escape') el.blur(); return; }
    if ((e.ctrlKey || e.metaKey) && e.code !== 'KeyZ') return;
    const a = CODES[e.code] || KEYS[e.key]; if (!a) return; e.preventDefault(); setLast('key');
    if (a === 'ok') { if (e.repeat) return; okHeld = false; clearTimeout(okT); okT = window.setTimeout(() => { okHeld = true; h('hold', 'key'); }, 480); return; }
    if (e.repeat && !['up', 'down', 'left', 'right', 'undo'].includes(a)) return; h(a, 'key');
  });
  addEventListener('keyup', (e) => { const a = CODES[e.code] || KEYS[e.key]; if (a === 'ok') { const armed = okT; clearTimeout(okT); okT = 0; if (armed && !okHeld) h('ok', 'key'); okHeld = false; } });
  addEventListener('pointerdown', (e) => setLast(e.pointerType === 'mouse' ? 'mouse' : 'touch'), true);
  // --- pads: browser API, or raw events forwarded by the Android shell
  const down = new Map<string, number>(); let native = false;
  const press = (k: string, on: boolean, now: number) => {
    const was = down.get(k); if (!on) { down.delete(k); if (k === 'ok' && was !== undefined && was >= 0) h('ok', 'pad'); return; }
    if (was === undefined) { setLast('pad'); down.set(k, now + 380); if (k !== 'ok') h(k as Act, 'pad'); return; }
    if (k === 'ok') { if (was >= 0 && now > was + 100) { down.set(k, -1); h('hold', 'pad'); } return; }
    if (now > was && ['up', 'down', 'left', 'right', 'undo'].includes(k)) { down.set(k, now + 130); h(k as Act, 'pad'); }
  };
  const MAP: [number, Act][] = [[0, 'ok'], [1, 'back'], [2, 'undo'], [3, 'hint'], [4, 'undo'], [5, 'gap'], [6, 'restart'], [9, 'pause'], [12, 'up'], [13, 'down'], [14, 'left'], [15, 'right']];
  const nat = { k: new Set<number>(), ax: [0, 0, 0, 0] };
  const AND: Record<number, Act> = { 96: 'ok', 23: 'ok', 97: 'back', 4: 'back', 99: 'undo', 100: 'hint', 102: 'undo', 103: 'gap', 104: 'restart', 108: 'pause', 19: 'up', 20: 'down', 21: 'left', 22: 'right' };
  window.__ibpad = (m: { k?: number; down?: boolean; ax?: number[]; gone?: boolean }) => { native = true; if (m.gone) { letGo(); return; } if (m.k !== undefined) { if (m.down) nat.k.add(m.k); else nat.k.delete(m.k); } if (m.ax) nat.ax = m.ax; look(); if (!raf) raf = requestAnimationFrame(poll); }; // looked at right away: a quick press can begin and end between two frames
  /** The pad went away or the game lost focus: nothing is held any more. */
  const letGo = () => { nat.k.clear(); nat.ax = [0, 0, 0, 0]; down.clear(); clearTimeout(okT); okT = 0; };
  addEventListener('blur', letGo); document.addEventListener('visibilitychange', letGo);
  let raf = 0;
  const look = () => {
    const now = performance.now(); const on = new Set<string>(); let any = native; const st = (x: number, y: number) => { if (Math.abs(x) > 0.55 && Math.abs(x) > Math.abs(y)) on.add(x > 0 ? 'right' : 'left'); else if (Math.abs(y) > 0.55) on.add(y > 0 ? 'down' : 'up'); };
    if (native) { for (const k of nat.k) if (AND[k]) on.add(AND[k]); st(nat.ax[0], nat.ax[1]); st(nat.ax[2], nat.ax[3]); }
    else for (const g of navigator.getGamepads?.() || []) if (g && g.connected) { any = true; for (const [i, a] of MAP) if (g.buttons[i]?.pressed) on.add(a); st(g.axes[0] || 0, g.axes[1] || 0); }
    for (const a of new Set([...on, ...down.keys()])) press(a, on.has(a), now);
    return any;
  };
  const poll = () => { raf = look() ? requestAnimationFrame(poll) : 0; };
  addEventListener('gamepadconnected', () => { if (!raf) poll(); });
  if ([...(navigator.getGamepads?.() || [])].some(Boolean)) poll();
}
/** Moves focus to the nearest control in a direction. */
export function moveFocus(scope: HTMLElement, a: 'up' | 'down' | 'left' | 'right'): boolean {
  const all = [...scope.querySelectorAll<HTMLElement>('.f')].filter((e) => !e.hasAttribute('disabled') && e.offsetParent !== null || e.dataset.tile !== undefined && !e.hasAttribute('disabled'));
  if (!all.length) return false; const cur = document.activeElement as HTMLElement; if (!cur || !all.includes(cur)) { focusEl(scope.querySelector<HTMLElement>('.f[data-first]') || all[0]); return true; }
  const r = cur.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2; let best: HTMLElement | null = null, bs = 1e9;
  for (const e of all) { if (e === cur) continue; const q = e.getBoundingClientRect(); const x = q.left + q.width / 2, y = q.top + q.height / 2;
    const dx = x - cx, dy = y - cy; const main = a === 'left' ? r.left - q.right : a === 'right' ? q.left - r.right : a === 'up' ? r.top - q.bottom : q.top - r.bottom; const fwd = a === 'left' ? -dx : a === 'right' ? dx : a === 'up' ? -dy : dy;
    if (fwd < 4 || main < -Math.min(r.height, r.width) * 0.45) continue;
    const off = a === 'left' || a === 'right' ? Math.max(0, Math.max(q.top - r.bottom, r.top - q.bottom)) + Math.abs(dy) * 0.25 : Math.max(0, Math.max(q.left - r.right, r.left - q.right)) + Math.abs(dx) * 0.25;
    const s = Math.max(0, main) + off * 2.2 + fwd * 0.1; if (s < bs) { bs = s; best = e; } }
  if (best) { focusEl(best); return true; } return false;
}
export function focusEl(e: HTMLElement | null) { if (e) { e.focus({ preventScroll: true }); e.scrollIntoView?.({ block: 'nearest', inline: 'nearest' }); } }
