// How long a hint takes from random positions of each classic size, and how long the found path is. node scripts/hints.mjs [n] [cpu slowdown]
import { open } from './lib.mjs';
const N = +(process.argv[2] || 6), T = +(process.argv[3] || 1); const { b, p, ctx } = await open({}); const cdp = await ctx.newCDPSession(p); await cdp.send('Emulation.setCPUThrottlingRate', { rate: T });
for (const [w, h] of [[3, 3], [4, 3], [4, 4], [5, 4]]) { const r = []; for (let i = 0; i < N; i++) { await p.evaluate(([w, h]) => { __oh.app.classic(w, h, false); }, [w, h]).catch((e) => console.log(e.message.slice(0, 100))); await p.waitForTimeout(500); const x = await p.evaluate(async () => { const q = __oh.app.play; if (!q) return null; const t = performance.now(); const m = await q.solve(); return [Math.round(performance.now() - t), m ? m.length : m]; }); r.push(x); } console.log(w + 'x' + h, JSON.stringify(r)); }
console.log('errors', p.errors.length); await b.close();
