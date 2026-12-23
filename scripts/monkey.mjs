// Random taps, drags, keys, resizes and reloads. Fails on any page error, or when pressing "back" repeatedly does not lead home. node scripts/monkey.mjs [seconds] [seed]
import { open } from './lib.mjs';
const S = +(process.argv[2] || 120); let x = +(process.argv[3] || 1); const r = () => { x = (x * 1103515245 + 12345) & 0x7fffffff; return x / 0x7fffffff; }; const sizes = [[390, 844], [844, 390], [1280, 720], [720, 720], [320, 568]];
const { b, p } = await open({ w: 390, h: 844, q: '?noupdate' }); let sz = sizes[0], n = 0, stuck = 0; const seen = {}; const log = []; const t0 = Date.now();
await p.evaluate(() => { const s = __oh; for (let w = 0; w < 8; w++) for (let l = 0; l < 20; l++) if (l < 14) s.P.levels[`${w}-${l}`] = { s: 2, m: 20, ms: 9000 }; __oh.app.home(); });
const where = () => p.evaluate(() => { const a = __oh.app; return `${a.play ? a.mode : 'menu'}/${a.layers.length}/${a.sheet ? 'sheet' : ''}`; });
while (Date.now() - t0 < S * 1000) { const k = r(); n++; let act = '';
  if (k < 0.4) { const f = await p.locator('.f:visible').count(); if (f) { const e = p.locator('.f:visible').nth(Math.floor(r() * f)); act = 'press ' + (await e.getAttribute('aria-label').catch(() => '') || await e.textContent().catch(() => '')); if (/קובץ|שיתוף|מסך מלא|מחיקה/.test(act)) continue; await e.click({ timeout: 400, force: true }).catch(() => {}); } }
  else if (k < 0.75) { const q = [r() * sz[0], r() * sz[1]], d = [(r() - 0.5) * 260, (r() - 0.5) * 260]; act = 'drag'; await p.mouse.move(...q); await p.mouse.down(); for (let i = 1; i < 4; i++) await p.mouse.move(q[0] + d[0] * i / 3, q[1] + d[1] * i / 3); if (r() < 0.9) await p.mouse.up(); }
  else if (k < 0.95) { act = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Enter', 'Escape', 'Backspace', 'KeyU', 'KeyR', 'KeyH', 'Tab', 'Space'][Math.floor(r() * 12)]; await p.keyboard.press(act); }
  else if (k < 0.975) { sz = sizes[Math.floor(r() * 5)]; act = 'size ' + sz; await p.setViewportSize({ width: sz[0], height: sz[1] }); }
  else if (k < 0.98) { act = 'reload'; await p.reload(); await p.waitForFunction(() => window.__oh?.app); }
  log.push(act); if (log.length > 14) log.shift(); await p.waitForTimeout(r() * 120); const w = await where().catch(() => 'reload'); seen[w] = (seen[w] || 0) + 1;
  if (p.errors.length) { console.log('ERROR after', log.join(' | ')); break; }
  if (n % 60 === 0) { await p.mouse.up(); let ok = false; for (let i = 0; i < 14 && !ok; i++) { ok = await p.evaluate(() => !__oh.app.play && !!document.querySelector('.brand')); if (ok) break; const y = p.locator('.btn').filter({ hasText: /^(שמירה ו)?יציאה$|^לתפריט$|^סגירה$|^ביטול$/ }).last(); if (await y.isVisible().catch(() => false)) await y.click({ force: true, timeout: 400 }).catch(() => {}); else if (await p.locator('.card').count()) await p.locator('.card').first().click({ force: true, timeout: 400 }).catch(() => {}); else await p.keyboard.press('Escape'); await p.waitForTimeout(500); } if (!ok) { stuck++; console.log('NO WAY HOME', await where(), log.join(' | ')); await p.screenshot({ path: `shots/stuck-${stuck}.png` }); await p.reload(); await p.waitForFunction(() => window.__oh?.app); } }
}
console.log('actions', n, 'stuck', stuck, 'errors', p.errors.length, JSON.stringify(seen)); await b.close();
