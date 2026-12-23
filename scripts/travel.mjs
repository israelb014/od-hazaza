// The materials a run travels through: one picture per material and the worst frame around each change. node scripts/travel.mjs prefix W H dpr
import { open, solveBoard } from './lib.mjs';
const [, , pre = 'shots/t', W = '390', H = '844', D = '2'] = process.argv; const { b, p } = await open({ w: +W, h: +H, dpr: +D }); await p.evaluate(() => __oh.app.startRun(false)); await p.waitForTimeout(900);
await p.evaluate(() => { window.gap = 0; let l = performance.now(); const f = () => { const n = performance.now(); window.gap = Math.max(window.gap, n - l); l = n; requestAnimationFrame(f); }; requestAnimationFrame(f); });
let last = ''; for (let r = 0; r < 25; r++) { await p.waitForFunction(() => document.querySelector('.card') || (__oh.app.play && !__oh.app.play.done), null, { timeout: 9000 });
  let warm = 0; if (await p.locator('.card').count()) { await p.waitForTimeout(1500); warm = await p.evaluate(() => { const g = gap; gap = 0; return g; }); await p.locator('.card').first().click(); await p.waitForTimeout(1200); }
  const i = await p.evaluate(() => { const a = __oh.app; a.run.time = Math.max(a.run.time, 70); const g = gap; gap = 0; return { round: a.run.round, theme: a.play.view.theme.id, song: a.play && 0, g: Math.round(g) }; });
  if (i.theme !== last) { last = i.theme; console.log(i.round, i.theme, 'frame while baking', Math.round(warm), 'at change', i.g); await p.screenshot({ path: `${pre}-${String(i.round).padStart(2, '0')}.png` }); }
  await solveBoard(p, { gap: 20 }); await p.waitForTimeout(500); }
console.log('errors', p.errors.length); await b.close();
