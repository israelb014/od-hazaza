// The finished build in a real browser: exact resume after closing, offline start, keyboard only. Run after `npm run build`.
import { spawn } from 'node:child_process';
const srv = spawn('npx', ['vite', 'preview', '--port', '4349', '--strictPort'], { stdio: 'ignore', detached: true }); process.env.URL0 = 'http://127.0.0.1:4349/'; await new Promise((r) => setTimeout(r, 1800));
const { open, click, plan, doMove, solveBoard } = await import('./lib.mjs'); let bad = 0; const ok = (n, c, x = '') => { console.log(c ? 'ok  ' : 'FAIL', n, x); if (!c) bad++; };
const snap = (p) => p.evaluate(() => { const a = __oh.app, s = a.play?.sess; return s ? JSON.stringify({ c: [...s.state.c], m: s.moves, n: s.steps, score: a.run?.score, round: a.run?.round, ups: a.run?.ups }) : null; });
try {
  const { b, p, ctx } = await open({ w: 390, h: 844, q: '?sw' });
  await click(p, 'עוד אחד'); await p.waitForTimeout(900); await solveBoard(p); await p.waitForTimeout(1500); for (let i = 0; i < 2; i++) { await doMove(p, (await plan(p))[0]); await p.waitForTimeout(160); }
  const a = await snap(p); await p.waitForTimeout(400); await p.close(); const q = await ctx.newPage(); q.errors = []; q.on('pageerror', (e) => q.errors.push(e.message)); await q.goto(process.env.URL0 + '?sw'); await q.waitForFunction(() => window.__oh?.app?.play); await q.waitForTimeout(700); ok('run resumes exactly after closing', a && a === await snap(q), a === await snap(q) ? '' : `${a} / ${await snap(q)}`);
  const t = await q.evaluate(() => __oh.app.run.time); await q.waitForTimeout(1200); ok('clock waits on return', Math.abs(t - await q.evaluate(() => __oh.app.run.time)) < 0.05);
  await q.waitForFunction(() => navigator.serviceWorker.controller, null, { timeout: 15000 }).catch(() => {}); await ctx.setOffline(true); await q.reload(); await q.waitForFunction(() => window.__oh?.app?.play, null, { timeout: 10000 }).catch(() => {}); await q.waitForTimeout(500); ok('starts offline, same board', a === await snap(q)); await ctx.setOffline(false); ok('no page errors', !q.errors.length, q.errors.join()); await b.close();
  const k = await open({ w: 1280, h: 720 }); const p2 = k.p; await p2.keyboard.press('ArrowDown'); await p2.waitForTimeout(100); ok('keyboard shows focus', await p2.evaluate(() => document.activeElement?.classList.contains('f') && document.documentElement.dataset.in === 'key'));
  await p2.keyboard.press('ArrowUp'); await p2.keyboard.press('ArrowRight'); await p2.keyboard.press('Enter'); await p2.waitForTimeout(1200); const s0 = await snap(p2); ok('Enter opens a mode', !!s0 || await p2.evaluate(() => __oh.app.mode !== 'home'));
  if (s0) { for (const key of ['ArrowUp', 'ArrowLeft', 'ArrowDown', 'ArrowRight']) { await p2.keyboard.press(key); await p2.waitForTimeout(130); } ok('arrows move tiles', s0 !== await snap(p2)); await p2.keyboard.press('Escape'); await p2.waitForTimeout(300); ok('Escape pauses', await p2.evaluate(() => __oh.app.play.paused)); }
  await k.b.close();
} catch (e) { console.log('FAIL', e); bad++; } finally { try { process.kill(-srv.pid); } catch { /* gone */ } }
process.exit(bad ? 1 : 0);
