// node scripts/shot.mjs out.png W H url [dpr] [js]
import { launch } from './browser.mjs';
const [, , out, W, H, url, dpr = '1', js] = process.argv;
const b = await launch(); const p = await b.newPage({ viewport: { width: +W, height: +H }, deviceScaleFactor: +dpr });
p.on('console', (m) => { if (['error', 'warning'].includes(m.type())) console.log(m.type(), m.text().slice(0, 1800)); }); p.on('pageerror', (e) => console.log('PAGEERROR', e.stack));
await p.goto(url); await p.waitForFunction(() => window.__oh, null, { timeout: 20000 }).catch(() => console.log('no __oh')); await p.waitForTimeout(1200);
if (js) { console.log(JSON.stringify(await p.evaluate(js))); await p.waitForTimeout(700); }
await p.screenshot({ path: out }); await b.close();
