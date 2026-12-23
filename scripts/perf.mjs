// Speed on a slowed-down CPU, start time, memory after many boards, and sound level. node scripts/perf.mjs (after npm run build)
import { spawn } from 'node:child_process';
const srv = spawn('npx', ['vite', 'preview', '--port', '4350', '--strictPort'], { stdio: 'ignore', detached: true }); process.env.URL0 = 'http://127.0.0.1:4350/'; await new Promise((r) => setTimeout(r, 1500));
const { open, plan, doMove, solveBoard, click } = await import('./lib.mjs');
try {
  const { b, p, ctx } = await open({ w: 390, h: 844, dpr: 3 }); const cdp = await ctx.newCDPSession(p);
  for (const rate of [1, 4, 6]) { await cdp.send('Emulation.setCPUThrottlingRate', { rate }); const t0 = Date.now(); await p.reload(); await p.waitForFunction(() => window.__oh?.app && document.querySelector('.f')); const t1 = Date.now() - t0;
    await p.evaluate(() => __oh.app.level(0, 13)); await p.waitForTimeout(1500); await p.evaluate(() => { window.__f = []; let l = performance.now(); const f = (n) => { __f.push(n - l); l = n; requestAnimationFrame(f); }; requestAnimationFrame(f); });
    for (let i = 0; i < 12; i++) { const m = (await plan(p))?.[0]; if (!m) break; await doMove(p, m, true); await p.waitForTimeout(120); }
    const f = (await p.evaluate(() => __f.slice(2))).sort((a, c) => a - c); console.log(`cpu /${rate}: start ${t1} ms, frame p50 ${f[f.length >> 1].toFixed(1)} p95 ${f[Math.floor(f.length * 0.95)].toFixed(1)} max ${f.at(-1).toFixed(0)} ms, quality ${await p.evaluate(() => JSON.stringify([__oh.app.stage.dpr ?? null, __oh.app.stage.texSize]))}`); }
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 }); await cdp.send('HeapProfiler.enable'); const heap = async () => { await cdp.send('HeapProfiler.collectGarbage'); const i = await p.evaluate(() => ({ g: __oh.app.stage.r.info.memory.geometries, t: __oh.app.stage.r.info.memory.textures, pr: __oh.app.stage.r.info.programs.length })); const { usedSize } = await cdp.send('Runtime.getHeapUsage'); return `${(usedSize / 1e6).toFixed(1)} MB, ${JSON.stringify(i)}`; };
  await p.evaluate(() => __oh.app.home()); await p.waitForTimeout(500); console.log('heap start', await heap()); for (let k = 0; k < 3; k++) { for (let w = 0; w < 8; w++) for (let l = 0; l < 20; l += 5) { await p.evaluate(([w, l]) => __oh.app.level(w, l), [w, l]); await p.waitForTimeout(120); } await p.evaluate(() => __oh.app.home()); await p.waitForTimeout(500); console.log('heap after', (k + 1) * 32, 'boards', await heap()); }
  await b.close();
} finally { process.kill(-srv.pid); }
