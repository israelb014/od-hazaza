// Keyboard-only start: photographs the first boards as a remote-control player sees them. node scripts/keys.mjs prefix W H dpr
import { open } from './lib.mjs';
const [, , pre = 'shots/k', W = '1920', H = '1080', D = '1'] = process.argv; const { b, p } = await open({ w: +W, h: +H, dpr: +D }); const k = async (...a) => { for (const x of a) { await p.keyboard.press(x); await p.waitForTimeout(250); } };
await k('ArrowLeft', 'ArrowUp'); await p.screenshot({ path: `${pre}-1.png` }); await k('Enter'); await p.waitForTimeout(700); await k('Enter'); await p.waitForTimeout(700); await k('Enter'); await p.waitForTimeout(1400); await p.screenshot({ path: `${pre}-2.png` }); await k('ArrowUp'); await p.waitForTimeout(3000); await p.screenshot({ path: `${pre}-3.png` }); await k('Enter'); await p.waitForTimeout(1500); await p.screenshot({ path: `${pre}-4.png` });
console.log('errors', p.errors.length); await b.close();
