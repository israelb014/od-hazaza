import { launch } from './browser.mjs';
const b = await launch(); const p = await b.newPage({ viewport: { width: 1100, height: 850 } });
p.on('pageerror', e => console.log('ERR', e.stack));
await p.goto('http://127.0.0.1:4347/?t=0'); await p.waitForFunction(() => window.__oh); await p.waitForTimeout(500);
const at = (c) => p.evaluate((c) => { const { v, stage } = __oh; return stage.toScreen(v.cx(c), .3, v.cz(c)); }, c);
const pos = (id) => p.evaluate((id) => { const t = __oh.v.tiles.find(t => t.id === id); return [t.x + t.hx, t.z + t.hz, t.cell]; }, id);
// board: row0 3 8 7 6 / row1 1 2 _ 11 / row2 5 9 4 10 ; gap = cell 6. drag tile '1' (cell 4) right: pushes '2'
const a = await at(4), g = await at(5); await p.mouse.move(a.x, a.y); await p.mouse.down();
for (const f of [.1, .25, .5, .8]) { await p.mouse.move(a.x + (g.x - a.x) * f, a.y); console.log(f, await pos(0), await pos(1)); }
await p.screenshot({ path: 'shots/drag.png' });
await p.mouse.up(); console.log('after up', await p.evaluate(() => [...__oh.s.c]));
// rapid taps: record settle time
const r = await p.evaluate(async () => { const { v } = __oh; const out = []; const t0 = performance.now(); v.arrow(0); 
  await new Promise(res => { const f = () => { const m = v.tiles.filter(t => t.q.length); out.push([+(performance.now() - t0).toFixed(0), m.map(t => +(t.x - v.cx(t.cell)).toFixed(3))]); m.length ? requestAnimationFrame(f) : res(); }; requestAnimationFrame(f); }); return out; });
console.log(JSON.stringify(r));
const q = await p.evaluate(async () => { const { v } = __oh; const t0 = performance.now(); const seq = [1,0,3,2,1,0,3,2,1,1,0,3]; let ok = 0; let overlap = 0; for (const d of seq) { if (v.arrow(d)) ok++; await new Promise(r => setTimeout(r, 25)); for (const a of v.tiles) for (const b of v.tiles) if (a.id < b.id && Math.abs(a.x - b.x) < .93 && Math.abs(a.z - b.z) < .93) overlap++; } const busy = () => v.tiles.some(t => t.q.length); while (busy()) await new Promise(r => setTimeout(r, 5)); return { ok, overlap, ms: performance.now() - t0 }; });
console.log(q, await p.evaluate(() => { const f = __oh.stage.frames.slice(-60); return f.reduce((a, b) => a + b, 0) / f.length; }));
await b.close();
