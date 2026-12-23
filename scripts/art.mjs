// Icons, splash screens, TV banner and store pictures, all photographed from the real game. node scripts/art.mjs [icons|shots]
import { writeFileSync, mkdirSync } from 'node:fs';
import { open, click, solveBoard } from './lib.mjs';
const what = process.argv[2] || 'all'; const RES = 'android/app/src/main/res';
const put = (f, d) => { mkdirSync(f.replace(/\/[^/]*$/, ''), { recursive: true }); writeFileSync(f, Buffer.from(d.split(',')[1], 'base64')); };
/** Resize (and optionally mask to a circle) in the page. */
const scaled = (p, png, w, h, o = {}) => p.evaluate(async ([src, w, h, o]) => {
  const im = new Image(); im.src = src; await im.decode(); let c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').drawImage(im, 0, 0);
  const sr = Math.min(im.width / w, im.height / h); let cw = w * sr, ch = h * sr; let sx = (im.width - cw) / 2, sy = (im.height - ch) / 2;
  while (cw > w * 2) { const n = document.createElement('canvas'); n.width = Math.round(cw / 2); n.height = Math.round(ch / 2); n.getContext('2d').drawImage(c, sx, sy, cw, ch, 0, 0, n.width, n.height); c = n; sx = sy = 0; cw = n.width; ch = n.height; }
  const d = document.createElement('canvas'); d.width = w; d.height = h; const g = d.getContext('2d'); g.imageSmoothingQuality = 'high'; if (o.round) { g.beginPath(); g.arc(w / 2, h / 2, w / 2, 0, 7); g.clip(); } g.drawImage(c, sx, sy, cw, ch, 0, 0, w, h);
  return d.toDataURL(o.jpg ? 'image/jpeg' : 'image/png', 0.86);
}, [png, w, h, o]);
async function scene(p, w, h, start, pad, theme = 0, right = pad) {
  await p.evaluate(async ([w, h, start, pad, theme, right]) => {
    const { BoardView } = await import('/src/view/board.ts'); const { orderedLevel } = await import('/src/core/build.ts'); const { THEMES } = await import('/src/data/themes.ts');
    const a = __oh.app; a.clear?.(); a.redraw = null; a.homeDay = null; a.menu?.dispose?.(); a.menu = null; document.getElementById('ui').style.display = 'none'; window.__art?.dispose?.();
    const lv = orderedLevel(w, h, [w * h - 1]); if (start) lv.start = start; window.__art = new BoardView(a.stage, THEMES[theme], new Proxy({}, { get: () => () => {} }), lv, { ghosts: false });
    a.stage.setInsets({ l: pad, r: right, t: pad, b: pad }, true); a.stage.poke?.(); 
  }, [w, h, start, pad, theme, right]); await p.waitForTimeout(900); return 'data:image/png;base64,' + (await p.screenshot()).toString('base64');
}
if (what !== 'shots') {
  const { b, p } = await open({ w: 1024, h: 1024 }); const tight = await scene(p, 2, 2, null, 0), loose = await scene(p, 2, 2, null, 175), round = await scene(p, 2, 2, null, 105);
  put('build/icon.png', await scaled(p, tight, 512, 512)); put('public/icon-512.png', await scaled(p, tight, 512, 512)); put('public/icon-192.png', await scaled(p, tight, 192, 192)); put('public/icon-mask.png', await scaled(p, loose, 512, 512));
  for (const [d, k] of Object.entries({ mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 })) {
    put(`${RES}/mipmap-${d}/ic_launcher.png`, await scaled(p, tight, 48 * k, 48 * k)); put(`${RES}/mipmap-${d}/ic_launcher_round.png`, await scaled(p, round, 48 * k, 48 * k, { round: true })); put(`${RES}/mipmap-${d}/ic_launcher_foreground.png`, await scaled(p, loose, 108 * k, 108 * k));
  }
  const word = (w, h, s, bg) => p.evaluate(async ([w, h, s, bg]) => { await document.fonts.load(`900 ${s}px "Frank Ruhl Libre Variable"`, 'עוד'); const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); if (bg) { const im = new Image(); im.src = bg; await im.decode(); const k = Math.max(w / im.width, h / im.height); g.drawImage(im, (w - im.width * k) / 2, (h - im.height * k) / 2, im.width * k, im.height * k); } else { g.fillStyle = '#140d09'; g.fillRect(0, 0, w, h); } g.direction = 'rtl'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `900 ${s}px "Frank Ruhl Libre Variable"`; g.fillStyle = '#f6ead6'; if (bg) { g.shadowColor = '#000'; g.shadowBlur = 10; g.fillText('עוד', w * 0.77, h * 0.36); g.fillText('הזזה', w * 0.77, h * 0.64); } else g.fillText('עוד הזזה', w / 2, h / 2); return c.toDataURL('image/png'); }, [w, h, s, bg]);
  put(`${RES}/drawable/splash.png`, await word(480, 320, 64)); for (const [d, k] of Object.entries({ mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 })) { put(`${RES}/drawable-land-${d}/splash.png`, await word(480 * k, 320 * k, 64 * k)); put(`${RES}/drawable-port-${d}/splash.png`, await word(320 * k, 480 * k, 58 * k)); }
  await p.setViewportSize({ width: 1280, height: 720 }); await p.waitForTimeout(700); await p.evaluate(() => __oh.app.stage.setInsets({ l: 20, r: 560, t: 10, b: 10 }, true)); await p.waitForTimeout(600); const ban = 'data:image/png;base64,' + (await p.screenshot()).toString('base64'); put(`${RES}/drawable-xhdpi/banner.png`, await word(320, 180, 52, ban));
  await b.close();
}
if (what !== 'icons') {
  const h = await open({ w: 1600, h: 1000 }); const hero = await scene(h.p, 4, 3, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 255, 10], 0); put('public/media/hero.jpg', await scaled(h.p, hero, 1600, 1000, { jpg: 1 })); await h.p.setViewportSize({ width: 2000, height: 1000 }); await h.p.waitForTimeout(500); const wide = await scene(h.p, 4, 3, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 255, 10], 0, 0, 820); put('public/media/hero-wide.jpg', await scaled(h.p, wide, 2000, 1000, { jpg: 1 })); await h.b.close();
  const { b, p } = await open({ w: 390, h: 780, dpr: 2 }); let i = 0; const shot = async () => put(`public/media/s${++i}.jpg`, await scaled(p, 'data:image/png;base64,' + (await p.screenshot()).toString('base64'), 585, 1170, { jpg: 1 }));
  await shot(); await p.evaluate(() => { __oh.P.st.moves = 1; }); await click(p, 'עוד אחד'); await p.waitForTimeout(1100); await shot(); for (let r = 0; r < 3; r++) { await solveBoard(p); await p.waitForTimeout(1300); } await shot(); await p.locator('.card').first().click(); await p.waitForTimeout(500); await click(p, 'הפסקה'); await click(p, 'שמירה'); await p.waitForTimeout(300); await click(p, 'רגוע'); await p.waitForTimeout(1200); await shot(); await b.close();
}
