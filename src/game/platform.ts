// Which shell runs the game (browser, Android via Capacitor, desktop via Electron), haptics and update checks.
import { P } from './save';
import { lastInput } from '../ui/input';
export const VERSION: string = __APP_VERSION__;
export const REPO = 'israelb014/od-hazaza';
export const PAGES = 'https://israelb014.github.io/od-hazaza/';
export function platform(): 'web' | 'android' | 'desktop' { return window.desktop ? 'desktop' : window.Capacitor?.isNativePlatform?.() ? 'android' : 'web'; }
const plugin = (n: string) => window.Capacitor?.Plugins?.[n];
export const params = new URLSearchParams(location.search);
let lastBuzz = 0;
/** `pow` 0..1: how hard a tile landed. The controller in hand answers when it is the one playing. */
export function buzz(k: 'tick' | 'land' | 'big' | 'no', pow = 0.7) {
  if (!P.set.haptics) return; const now = performance.now(); if (k !== 'big' && now - lastBuzz < 28) return; lastBuzz = now; const h = plugin('Haptics');
  if (lastInput === 'pad') { const [ms, weak, strong] = k === 'big' ? [170, 0.5, 0.45] : k === 'land' ? [34, 0.12 + pow * 0.3, pow * 0.22] : k === 'no' ? [60, 0.25, 0] : [22, 0.16, 0];
    for (const g of navigator.getGamepads?.() || []) g?.vibrationActuator?.playEffect?.('dual-rumble', { duration: ms, weakMagnitude: weak, strongMagnitude: strong })?.catch(() => {}); return; }
  if (platform() === 'android' && h) { if (k === 'big') h.notification({ type: 'SUCCESS' }).catch(() => {}); else h.impact({ style: k === 'land' && pow > 0.45 ? 'MEDIUM' : 'LIGHT' }).catch(() => {}); }
  else if (navigator.vibrate && matchMedia('(pointer: coarse)').matches) { try { navigator.vibrate(k === 'big' ? [14, 40, 18] : k === 'land' ? Math.round(5 + pow * 8) : k === 'no' ? [6, 24, 6] : 6); } catch { /* not allowed yet */ } }
}
export function openUrl(url: string) { if (platform() === 'desktop') window.desktop.openExternal(url); else window.open(url, '_blank', 'noopener'); }
export function onBackButton(f: () => void) { plugin('App')?.addListener?.('backButton', f); }
export function exitApp() { if (platform() === 'android') plugin('App')?.exitApp?.(); else window.desktop?.quit?.(); }
export function cmpVersion(a: string, b: string) { const p = (v: string) => String(v).replace(/^v/, '').split('.').map((x) => parseInt(x, 10) || 0); const x = p(a), y = p(b); for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) - (y[i] || 0); return 0; }
export interface Offer { version: string; label: string; busy: string; apply: (progress?: (percent: number) => void) => Promise<void> }
export async function checkForUpdate(found: (o: Offer) => void) {
  if (params.has('noupdate')) return; const k = platform();
  if (k === 'desktop') { let version = ''; window.desktop.onUpdate((u: { version: string }) => { version = u.version; }); window.desktop.onReady(() => found({ version, label: 'הפעלה מחדש ועדכון', busy: 'מפעיל מחדש', apply: async () => window.desktop.restart() })); window.desktop.checkUpdates(); return; }
  if (k === 'android') { try { const r = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, { headers: { Accept: 'application/vnd.github+json' } }); if (!r.ok) return; const j = await r.json(); const a = (j.assets || []).find((x: { name: string }) => /\.apk$/.test(x.name)); if (!a || cmpVersion(j.tag_name, VERSION) <= 0) return; found({ version: String(j.tag_name).replace(/^v/, ''), label: 'הורדה והתקנה', busy: 'מוריד את הגרסה החדשה', apply: async (progress) => { const u = plugin('ApkUpdater'), l = await u.addListener('progress', (e: { percent: number }) => progress?.(e.percent)); try { await u.downloadAndInstall({ url: a.browser_download_url }); } finally { l?.remove?.(); } } }); } catch { /* offline: next launch */ } return; }
  if (!('serviceWorker' in navigator) || ['localhost', '127.0.0.1'].includes(location.hostname) && !params.has('sw')) return;
  let reloading = false, same = false, had = !!navigator.serviceWorker.controller; navigator.serviceWorker.addEventListener('controllerchange', () => { if (had && !reloading && !same) { reloading = true; location.reload(); } had = true; });
  // The page itself comes from the network, so it is often new already: then the new worker takes over quietly.
  const offer = (w: ServiceWorker) => { const c = new MessageChannel(); c.port1.onmessage = (e) => { if (e.data === VERSION) { same = true; w.postMessage('skip'); } else ask(w); }; w.postMessage('ver', [c.port2]); };
  const ask = (w: ServiceWorker) => found({ version: '', label: 'רענון לגרסה החדשה', busy: 'מרענן', apply: async () => w.postMessage('skip') });
  navigator.serviceWorker.register('./sw.js').then((reg) => { if (reg.waiting && navigator.serviceWorker.controller) offer(reg.waiting); reg.addEventListener('updatefound', () => { const n = reg.installing; n?.addEventListener('statechange', () => { if (n.state !== 'installed') return; if (navigator.serviceWorker.controller) offer(n); else n.postMessage('skip'); }); }); setInterval(() => reg.update().catch(() => {}), 30 * 60 * 1000); }).catch(() => {});
}
