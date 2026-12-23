// Plays "one more" with real input for N boards and photographs each board that brings a special rule. node scripts/runshots.mjs prefix W H dpr boards
import { open, solveBoard } from './lib.mjs';
const [, , pre = 'shots/r', W = '390', H = '844', D = '2', N = '16'] = process.argv; const { b, p } = await open({ w: +W, h: +H, dpr: +D }); await p.evaluate(() => __oh.app.startRun(false)); await p.waitForTimeout(900); const ms = [];
for (let r = 0; r < +N; r++) { await p.waitForFunction(() => document.querySelector('.card') || (__oh.app.play && !__oh.app.play.done), null, { timeout: 9000 }); if (await p.locator('.card').count()) { await p.waitForTimeout(350); await p.locator('.card').first().click(); await p.waitForTimeout(900); }
  await p.waitForTimeout(300); const i = await p.evaluate(() => { const a = __oh.app; a.run.time = Math.max(a.run.time, 60); return { round: a.run.round, mods: a.run.mods, opt: a.run.lv.opt, tip: document.querySelector('.tip')?.innerText || '' }; }); console.log(JSON.stringify(i)); if (i.tip) await p.screenshot({ path: `${pre}-${String(i.round).padStart(2, '0')}.png` });
  const t = Date.now(); await solveBoard(p, { gap: 30 }); ms.push(Date.now() - t); await p.waitForTimeout(700); }
console.log('errors', p.errors.length); await b.close();
