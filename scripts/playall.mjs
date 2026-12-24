// Plays every journey level with a real pointer from its stored solution. node scripts/playall.mjs [worlds]
import { open, doMove } from './lib.mjs';
const ws = (process.argv[2] || '1,2,3,4,5,6,7,8').split(',').map(Number); const { b, p } = await open({ w: 390, h: 844 }); let bad = 0, moves = 0;
for (const w of ws) for (let l = 1; l <= 20; l++) {
  const sol = await p.evaluate(async ([w, l]) => { const { Board } = await import('/src/core/engine.ts'); __oh.app.level(w - 1, l - 1); return Board.unpackMoves(__oh.app.play.sess.lv.sol); }, [w, l]); await p.waitForTimeout(260); await p.waitForFunction(() => !__oh.app.play.peeking);
  for (const m of sol) { const n0 = await p.evaluate(() => __oh.app.play.moves); await doMove(p, m, m.dist > 1); await p.waitForFunction((n) => __oh.app.play.moves === n, n0 + 1, { timeout: 900 }).catch(() => {}); const n1 = await p.evaluate(() => __oh.app.play.moves); if (n1 !== n0 + 1) { console.log(`${w}-${l} move ${JSON.stringify(m)} counted ${n1 - n0}`); break; } moves++; }
  await p.waitForTimeout(120); const r = await p.evaluate(([w, l]) => ({ done: __oh.app.play.done, s: __oh.app.play.stars }), [w, l]); if (!r.done || r.s !== 3) { bad++; console.log(`FAIL ${w}-${l}`, JSON.stringify(r)); }
}
console.log('levels', ws.length * 20, 'moves', moves, 'bad', bad, 'errors', p.errors.length); await b.close(); process.exit(bad ? 1 : 0);
