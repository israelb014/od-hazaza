// Prints what a running desktop build holds (debug port 9377).
import { chromium } from 'playwright-core';
const b = await chromium.connectOverCDP('http://127.0.0.1:9377'); const p = b.contexts()[0].pages()[0]; await p.waitForFunction(() => window.__oh?.app);
console.log(await p.evaluate(() => { const s = JSON.parse(localStorage.getItem('od-hazaza')); return JSON.stringify({ url: location.href, st: s.st, ach: Object.keys(s.ach || {}), resume: Object.keys(s.resume || {}) }); })); await p.screenshot({ path: 'shots/upd/new.png' }); process.exit(0);
