import { launch } from './browser.mjs';
export const URL0 = process.env.URL0 || 'http://127.0.0.1:4347/';
export async function open(o = {}) {
  const b = o.browser || await launch(); const ctx = await b.newContext({ viewport: { width: o.w || 390, height: o.h || 844 }, deviceScaleFactor: o.dpr || 1, hasTouch: !!o.touch, locale: 'he-IL' }); const p = await ctx.newPage(); p.errors = [];
  p.on('console', (m) => { if (['error', 'warning'].includes(m.type())) { p.errors.push(m.text().slice(0, 500)); console.log('CONSOLE', m.type(), m.text().slice(0, 500)); } }); p.on('pageerror', (e) => { p.errors.push(e.message); console.log('PAGEERROR', e.stack?.slice(0, 700)); });
  if (o.save) await ctx.addInitScript((s) => { if (!localStorage.getItem('od-hazaza')) localStorage.setItem('od-hazaza', s); }, JSON.stringify(o.save));
  await p.goto(URL0 + (o.q || '')); await p.waitForFunction(() => window.__oh?.app, null, { timeout: 30000 }); await p.waitForTimeout(o.wait ?? 700); return { b, p, ctx };
}
export const cell = (p, c) => p.evaluate((c) => { const a = __oh.app, v = a.play.view; return a.stage.toScreen(v.cx(c), 0.3, v.cz(c)); }, c);
export async function tap(p, c) { const s = await cell(p, c); await p.mouse.click(s.x, s.y); }
/** One solver move done with a real pointer: tap for one step, drag for longer glides. */
export async function doMove(p, m, drag = false) {
  const a = await cell(p, m.cell); if (m.dist === 1 && !drag) { const o = [[14, 0], [0, 14], [-14, 0], [0, -14]][m.dir]; await p.mouse.click(a.x + o[0], a.y + o[1]); return; }
  const d = await p.evaluate((m) => { const a = __oh.app, v = a.play.view; const D = [[1, 0], [0, 1], [-1, 0], [0, -1]][m.dir]; return a.stage.toScreen(v.cx(m.cell) + D[0] * m.dist, 0.3, v.cz(m.cell) + D[1] * m.dist); }, m);
  await p.mouse.move(a.x, a.y); await p.mouse.down(); for (let i = 1; i <= 5; i++) await p.mouse.move(a.x + (d.x - a.x) * i / 5, a.y + (d.y - a.y) * i / 5); await p.mouse.up();
}
export const plan = (p) => p.evaluate(async () => { const x = __oh.app.play; return x && !x.done ? await x.solve() : null; });
export async function solveBoard(p, o = {}) { let n = 0; for (let g = 0; g < 200; g++) { const st = await p.evaluate(() => { const x = __oh.app.play; return !x || x.done ? 'done' : x.busy || x.paused ? 'busy' : 'go'; }); if (st === 'done') return n; if (st === 'busy') { await p.waitForTimeout(60); continue; } const m = await plan(p); if (!m || !m.length) { await p.waitForTimeout(60); continue; } await doMove(p, m[0], o.drag && n % 3 === 0); n++; await p.waitForTimeout(o.gap ?? 45); } return -1; }
export const click = async (p, t) => { await p.locator(`.f:has-text("${t}"), .f[aria-label*="${t}"]`).last().click(); };
