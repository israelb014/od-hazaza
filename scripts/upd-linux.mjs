// Runs an old AppImage with its own home folder, plays a move, accepts the update, and checks that progress survived. node scripts/upd-linux.mjs old.AppImage
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path'; import { chromium } from 'playwright-core';
const src = process.argv[2], dir = path.resolve('shots/upd/run'); fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir + '/home', { recursive: true }); const app = dir + '/' + path.basename(src); fs.copyFileSync(src, app); fs.chmodSync(app, 0o755);
const env = { ...process.env, HOME: dir + '/home', XDG_CONFIG_HOME: dir + '/home/.config', XDG_CACHE_HOME: dir + '/home/.cache' };
const start = (f) => spawn(f, ['--remote-debugging-port=9377', '--no-sandbox'], { env, stdio: ['ignore', fs.openSync(dir + '/log.txt', 'a'), fs.openSync(dir + '/log.txt', 'a')], detached: true });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const attach = async () => { for (let i = 0; i < 60; i++) { try { const b = await chromium.connectOverCDP('http://127.0.0.1:9377'); const p = b.contexts()[0]?.pages()[0]; if (p) { await p.waitForFunction(() => window.__oh?.app, null, { timeout: 20000 }); return { b, p }; } } catch { /* not up yet */ } await wait(500); } throw new Error('no window'); };
let c = start(app); let { b, p } = await attach(); console.log('old runs');
await p.evaluate(() => __oh.app.level(0, 0)); await wait(1200); await p.keyboard.press('ArrowLeft'); await wait(300); const had = await p.evaluate(() => localStorage.getItem('od-hazaza').length); await p.evaluate(() => __oh.app.home());
let seen = ''; for (let i = 0; i < 240 && !seen; i++) { await wait(1000); seen = await p.evaluate(() => [...document.querySelectorAll('.f')].map((e) => e.textContent).filter((t) => /עדכו|גרסה/.test(t)).join('|')); } console.log('offer:', seen); await p.screenshot({ path: 'shots/upd/offer.png' });
console.log(fs.readdirSync(dir));
const before = await p.evaluate(() => localStorage.getItem('od-hazaza')); await p.locator('.f', { hasText: /עדכו|גרסה/ }).last().click().catch((e) => console.log(e.message.slice(0, 200))); await wait(12000); console.log(fs.readdirSync(dir));
try { process.kill(-c.pid); } catch { /* already gone */ } await wait(2000); const nw = fs.readdirSync(dir).find((f) => f.endsWith('.AppImage')); c = start(dir + '/' + nw); ({ b, p } = await attach()); await wait(1500);
const after = await p.evaluate(() => localStorage.getItem('od-hazaza')); console.log('file', nw, 'size', fs.statSync(dir + '/' + nw).size, 'save kept', JSON.stringify(JSON.parse(before).lv ?? null) === JSON.stringify(JSON.parse(after).lv ?? null), before.length, after.length); console.log('page', await p.evaluate(() => document.body.innerText.slice(0, 200)), await p.evaluate(() => (window.__oh.ver || '')));
await p.screenshot({ path: 'shots/upd/new.png' }); try { process.kill(-c.pid); } catch { /* already gone */ } process.exit(0);
