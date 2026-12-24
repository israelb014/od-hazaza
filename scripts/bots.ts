// Bots of different skill play "one more" with the real run code. Usage: tsx scripts/bots.ts [runs]
import { Run, runBoard } from '../src/game/run';
import { Solver } from '../src/core/solver';
import { Board, State } from '../src/core/engine';
import { UPGRADES } from '../src/game/upgrades';
import { mulberry32 } from '../src/core/rng';
interface Bot { clock?: [number, number][]; name: string; move: number; think: number; waste: number }
const BOTS: Bot[] = [{ name: 'beginner', move: 0.95, think: 4.5, waste: 0.42 }, { name: 'steady', move: 0.62, think: 3, waste: 0.28 }, { name: 'good', move: 0.42, think: 2, waste: 0.15 }, { name: 'expert', move: 0.27, think: 1.1, waste: 0.06 }];
export function play(bot: Bot, seed: number, force?: string, ban?: string) {
  const r = mulberry32(seed * 7919 + 13); const run = new Run(seed); const per: number[] = []; if (force) run.ups.push(force);
  while (!run.over && run.round < 60) {
    const b = runBoard(run.seed, run.round, run.ups); run.begin(b); const bd = new Board(b.lv); let s: State = bd.initial(); const t0 = run.elapsed; let moves = 0;
    if (!run.tick(bot.think * (0.7 + r() * 0.6))) break;
    const sv = new Solver(bd); const fuse = b.lv.pieces.some((p) => p.fuse); let plan = Board.unpackMoves(b.lv.sol!); let guard = 0;
    if (run.toolsLeft.freeze) while (run.toolsLeft.freeze) run.useTool('freeze');
    if (run.toolsLeft.lift && plan.length > 6) { while (run.toolsLeft.lift && plan.length > 6) { run.useTool('lift'); plan = plan.slice(Math.ceil(plan.length * 0.3)); } }
    if (run.toolsLeft.swap && plan.length > 6) { run.useTool('swap'); plan = plan.slice(Math.ceil(plan.length * 0.35)); }
    const canon = plan.length === Board.unpackMoves(b.lv.sol!).length;
    while (canon ? !bd.solved(s) : plan.length) {
      if (guard++ > 400) break; let dt = bot.move * (0.6 + r() * 0.8); if (r() < 0.12) dt += bot.think * 0.5; if (!run.tick(dt)) break;
      if (!canon) { plan.shift(); moves++; continue; }
      if (run.toolsLeft.guide && plan.length > 3) { run.useTool('guide'); for (let i = 0; i < 3; i++) { const m = plan.shift()!; const n = bd.apply(s, m)!; run.moved(s, [m], n); s = n; moves++; } continue; }
      if (run.n('finish') && plan.length <= 3) { for (const m of plan) s = bd.apply(s, m)!; moves += plan.length; break; }
      let m = plan[0]; const ms = bd.moves(s);
      if (!fuse && r() < bot.waste && ms.length) { m = ms[Math.floor(r() * ms.length)]; }
      const n = bd.apply(s, m); if (!n || n.dead) { m = plan[0]; const k = bd.apply(s, m)!; run.moved(s, [m], k); s = k; plan.shift(); moves++; continue; }
      run.moved(s, [m], n); s = n; moves++;
      if (m === plan[0]) plan.shift(); else { const q = sv.solve({ from: s.c, t0: s.t, weight: 1.5, maxNodes: 20000 }); if (!q.moves) break; plan = q.moves; }
    }
    if (run.over) break; (bot.clock ||= []).push([run.round, run.time]); run.solved(moves); per.push(run.elapsed - t0);
    while (run.wantsPick) { let left = 0; do { const o = run.offer().filter((u) => u.id !== ban); left = run.take(o[Math.floor(r() * o.length)].id, Math.max(0, left - 1)); } while (left > 0); }
  }
  return { round: run.round, score: run.score, sec: run.elapsed, per };
}
const avg = (a: number[]) => a.reduce((x, y) => x + y, 0) / Math.max(1, a.length);
if (process.argv[1]?.endsWith('bots.ts')) {
  const N = +(process.argv[2] || 30);
  if (process.argv[3] !== 'ups') for (const b of BOTS.filter((x) => !process.env.BOT || x.name === process.env.BOT)) { const rs = Array.from({ length: N }, (_, i) => play(b, i + 1)); const R = rs.map((x) => x.round).sort((a, c) => a - c); console.log(b.name.padEnd(9), 'rounds avg', avg(R).toFixed(1), 'p10/50/90', R[Math.floor(N * 0.1)], R[Math.floor(N * 0.5)], R[Math.floor(N * 0.9)], '| run', (avg(rs.map((x) => x.sec)) / 60).toFixed(1) + 'm', '| board s by round', [0, 3, 6, 9, 12, 15, 20].map((k) => { const v = rs.map((x) => x.per[k]).filter((x) => x); return v.length > 2 ? avg(v).toFixed(0) : '-'; }).join(' '), '| clock left', [0, 1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 15, 20].map((k) => { const v = (b.clock || []).filter((x) => x[0] === k).map((x) => x[1]); return v.length > 2 ? avg(v).toFixed(0) : '-'; }).join(' ')); }
  if (process.argv[3] === 'ups') { const K = +(process.argv[4] || 0), KN = +(process.argv[5] || 1); const M = +(process.env.M || 30), bot = BOTS[+(process.env.B || 1)]; const base = avg(Array.from({ length: M }, (_, i) => play(bot, i + 500).round)); if (!K) console.log('base', base.toFixed(1)); const out = UPGRADES.filter((u) => !process.env.UPS || process.env.UPS.split(',').includes(u.id)).filter((_, i) => i % KN === K).map((u) => [u.id, avg(Array.from({ length: M }, (_, i) => play(bot, i + 500, u.id).round)) - base] as const).sort((a, b) => b[1] - a[1]); console.log(out.map(([i, d]) => `${i} ${d >= 0 ? '+' : ''}${d.toFixed(1)}`).join('\n')); }
}
