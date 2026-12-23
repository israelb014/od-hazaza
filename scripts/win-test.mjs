// Runs the packaged Windows game on a build machine. node scripts/win-test.mjs play app.exe | update old-setup.exe new-version
import { spawn, execFileSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path'; import { chromium } from 'playwright-core';
import { solveBoard } from './lib.mjs';
const [, , mode, file, want] = process.argv; const wait = (ms) => new Promise((r) => setTimeout(r, ms)); fs.mkdirSync('win-shots', { recursive: true });
const start = (exe) => spawn(exe, ['--remote-debugging-port=9377'], { stdio: 'ignore', detached: true });
const kill = () => { try { execFileSync('taskkill', ['/F', '/T', '/IM', 'Od Hazaza.exe'], { stdio: 'ignore' }); } catch { /* not running */ } };
const attach = async (ok = () => true) => { for (let i = 0; i < 180; i++) { try { const b = await chromium.connectOverCDP('http://127.0.0.1:9377'); const p = b.contexts()[0]?.pages()[0]; if (p) { await p.waitForFunction(() => window.__oh?.app, null, { timeout: 60000 }); const v = await ver(p); if (ok(v)) { p.errs = []; p.on('pageerror', (e) => p.errs.push(e.message)); return p; } } } catch { /* not up yet */ } await wait(1000); } throw new Error('no window'); };
const ver = (p) => p.evaluate(() => navigator.userAgent.match(/od-?hazaza\/([\d.]+)/i)?.[1] || '');
const saved = (p) => p.evaluate(() => { const P = JSON.parse(localStorage.getItem('od-hazaza')); return JSON.stringify(P.levels); });
const play = async (p) => { await p.evaluate(() => __oh.app.level(0, 0)); await wait(2500); const n = await solveBoard(p, { gap: 200 }); if (n < 1) throw new Error('board not solved'); await wait(4000); return saved(p); };
const check = (n, ok, x = '') => { console.log(ok ? 'ok  ' : 'BAD ', n, x); if (!ok) process.exitCode = 1; };
if (mode === 'play') {
  start(path.resolve(file)); let p = await attach(); console.log('version', await ver(p)); await p.screenshot({ path: 'win-shots/home.png' }).catch(() => {}); const a = await play(p); check('level solved with the mouse', /"0-0"/.test(a), a); await p.screenshot({ path: 'win-shots/win.png' }).catch(() => {}); check('no page errors', !p.errs.length, p.errs.join('|'));
  await p.evaluate(() => __oh.app.home()); await wait(1500); kill(); await wait(3000); start(path.resolve(file)); p = await attach(); check('progress kept after closing', (await saved(p)) === a); kill();
} else {
  execFileSync(path.resolve(file), ['/S']); const dir = path.join(process.env.LOCALAPPDATA, 'Programs'); const exe = fs.readdirSync(dir).map((d) => path.join(dir, d, 'Od Hazaza.exe')).find((f) => fs.existsSync(f)); check('old version installed', !!exe, exe); kill(); await wait(2000);
  start(exe); let p = await attach(); const old = await ver(p); console.log('version', old); const a = await play(p); await p.evaluate(() => __oh.app.home());
  const btn = p.locator('.foot .f'); await btn.waitFor({ timeout: 300000 }); console.log('offer:', await btn.innerText()); await p.screenshot({ path: 'win-shots/offer.png' }).catch(() => {}); await btn.click().catch(() => {}); await wait(45000);
  // the game restarts by itself, without the debugging port; open it again with the port
  const list = execFileSync('tasklist', ['/FI', 'IMAGENAME eq Od Hazaza.exe']).toString(); check('restarted by itself', /Od Hazaza/.test(list)); kill(); await wait(2000); start(exe); p = await attach(); const now = await ver(p); check('new version runs', now === want, `${old} -> ${now}`); check('progress kept through the update', (await saved(p)) === a, a); await p.screenshot({ path: 'win-shots/updated.png' }).catch(() => {}); kill();
}
process.exit();
