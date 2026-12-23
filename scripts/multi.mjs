// node scripts/multi.mjs outPrefix W H dpr url1 url2 ...
import { launch } from './browser.mjs';
const [, , out, W, H, dpr, ...urls] = process.argv; const b = await launch();
for (const [i, u] of urls.entries()) { const p = await b.newPage({ viewport: { width: +W, height: +H }, deviceScaleFactor: +dpr }); p.on('console', (m) => { if (['error', 'warning'].includes(m.type())) console.log(i, m.text().slice(0, 900)); }); p.on('pageerror', (e) => console.log(i, 'PAGEERROR', e.message));
  await p.goto(u); await p.waitForFunction(() => window.__oh, null, { timeout: 20000 }); await p.waitForTimeout(900); await p.screenshot({ path: `${out}${i}.png` }); await p.close(); }
await b.close();
