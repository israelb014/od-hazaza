// Finds pairs of look-alike tiles in every picture at every cut. Score = share of pixels that clearly differ. node scripts/twins.mjs [limit]
import { open } from './lib.mjs';
const L = +(process.argv[2] || 0.06); const { b, p } = await open({});
const r = await p.evaluate(async (L) => { const { PICTURES, SMALL, drawPicture } = await import('/src/view/pictures.ts'); const out = []; const S = 48;
  for (const { id } of PICTURES) for (const [w, h] of [[3, 3], [4, 3], [4, 4], [5, 4]]) { const src = drawPicture(id, w, h, 1000); const c = document.createElement('canvas'); c.width = w * S; c.height = h * S; const g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; g.drawImage(src, 0, 0, c.width, c.height);
    const T = []; for (let i = 0; i < w * h; i++) T.push(g.getImageData((i % w) * S, Math.floor(i / w) * S, S, S).data);
    let worst = [9, '']; const bad = []; for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) { let n = 0; for (let k = 0; k < S * S * 4; k += 4) { const d = Math.abs(T[i][k] - T[j][k]) + Math.abs(T[i][k + 1] - T[j][k + 1]) + Math.abs(T[i][k + 2] - T[j][k + 2]); if (d > 90) n++; } const f = n / (S * S); if (f < worst[0]) worst = [f, `${i + 1}-${j + 1}`]; if (f < L) bad.push(`${i + 1}-${j + 1}:${f.toFixed(3)}`); }
    out.push([id, `${w}x${h}`, +worst[0].toFixed(3), bad.join(' '), SMALL.includes(id) ? 'small' : '']); } return out; }, L);
for (const x of r) if (x[2] < L) console.log(x.join('  ')); await b.close();
