// Reduced motion + colour-blind marks + low quality, one level per world, solved with real input. node scripts/modes.mjs [W H]
import { open, solveBoard } from './lib.mjs';
const [, , W = '390', H = '844'] = process.argv; const { b, p } = await open({ w: +W, h: +H, dpr: 2 });
console.log(await p.evaluate(() => Object.keys(__oh)));
await p.evaluate(() => { const a = __oh.app; a.settings(); }); await p.waitForTimeout(300);
for (const t of ['הפחתת תנועה', 'סימון ברור']) await p.locator(`.line:has-text("${t}")`).click();
for (let i = 0; i < 3; i++) await p.locator('.line:has-text("איכות תצוגה")').click();
await p.screenshot({ path: 'shots/md-set.png' });
for (let w = 0; w < 8; w++) { await p.evaluate((w) => __oh.app.level(w, 9), w); await p.waitForTimeout(900); await p.screenshot({ path: `shots/md-${w}.png` }); const n = await solveBoard(p); await p.waitForTimeout(250); if (w < 2) await p.screenshot({ path: `shots/md-win${w}.png` }); console.log('w', w + 1, 'moves', n); await p.waitForTimeout(1200); }
console.log('errors', p.errors.length); await b.close();
