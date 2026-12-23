// Background solving. One worker for boards, one for hints, so a hint never waits for a board.
import W from './worker?worker&inline';
import type { Job } from './worker';
type Body<T> = T extends { id: number } ? Omit<T, 'id'> : never;
let n = 0; const wait = new Map<number, { k: number; ok: (v: unknown) => void; direct: () => Promise<unknown> }>(); const ws: (Worker | null)[] = [null, null];
export function job<T>(j: Body<Job>): Promise<T> {
  const id = ++n, k = j.t === 'hint' ? 0 : 1; const full = { ...j, id } as Job;
  const direct = () => import('./worker').then((m) => m.doJob(full) as T);
  try { if (!ws[k]) { const w = new W(); w.onmessage = (e: MessageEvent<{ id: number; v: unknown }>) => { wait.get(e.data.id)?.ok(e.data.v); wait.delete(e.data.id); }; w.onerror = () => { ws[k] = null; w.terminate(); for (const [i, x] of wait) if (x.k === k) { wait.delete(i); x.direct().then(x.ok, () => x.ok(null)); } }; // a worker that died: the page answers instead
    ws[k] = w; } } catch { return direct(); }
  return new Promise((res) => { wait.set(id, { k, ok: res as (v: unknown) => void, direct }); ws[k]!.postMessage(full); });
}
