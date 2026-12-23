// Opens chosen levels of every world and photographs them. node scripts/worlds.mjs prefix W H dpr [levels] [worlds]
import { open } from './lib.mjs';
const [, , pre = 'shots/w', W = '390', H = '844', D = '2', ls = '1,10,20', ws = '1,2,3,4,5,6,7,8'] = process.argv; const { b, p } = await open({ w: +W, h: +H, dpr: +D });
for (const w of ws.split(',')) for (const l of ls.split(',')) { await p.evaluate(([w, l]) => { __oh.app.level(w - 1, l - 1); }, [+w, +l]); await p.waitForTimeout(l === '1' ? 1100 : 800); await p.screenshot({ path: `${pre}-${w}-${l.padStart(2, '0')}.png` }); }
console.log('errors', p.errors.length); await b.close();
