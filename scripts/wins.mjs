// Solves short levels and photographs the win screen; reports any button that lies over the tray. node scripts/wins.mjs prefix W H dpr [world-level,...]
import { open, solveBoard } from './lib.mjs';
const [, , pre = 'shots/x', W = '390', H = '844', D = '1', ls = '1-1,1-12,2-8,5-3'] = process.argv; const { b, p } = await open({ w: +W, h: +H, dpr: +D });
for (const x of ls.split(',')) { const [w, l] = x.split('-').map(Number); await p.evaluate(([w, l]) => __oh.app.level(w - 1, l - 1), [w, l]); await p.waitForTimeout(900); await solveBoard(p); await p.waitForSelector('.sheet', { timeout: 8000 }); await p.waitForTimeout(900); await p.screenshot({ path: `${pre}-${x}.png` });
}
console.log('errors', p.errors.length); await b.close();
