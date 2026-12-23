// All sound is synthesised here: struck materials (modal synthesis), friction, bells and slow generative music.
export type Mat = 'wood' | 'ceramic' | 'ice' | 'metal' | 'bronze' | 'stone' | 'ember' | 'glass';
interface Modal { f: number; r: number[]; g: number[]; d: number[]; noise: number; nf: number; thump: number; tf: number; gain: number; slide: [number, number, number] }
const M: Record<Mat, Modal> = {
  wood: { f: 410, r: [1, 2.42, 4.1, 6.3], g: [1, 0.55, 0.3, 0.14], d: [0.050, 0.032, 0.020, 0.012], noise: 0.5, nf: 2400, thump: 0.75, tf: 118, gain: 0.95, slide: [620, 0.8, 0.10] },
  ceramic: { f: 1480, r: [1, 1.71, 2.83, 4.3], g: [1, 0.6, 0.42, 0.2], d: [0.075, 0.05, 0.03, 0.018], noise: 0.42, nf: 5200, thump: 0.5, tf: 150, gain: 0.62, slide: [2300, 1.1, 0.05] },
  ice: { f: 1980, r: [1, 1.48, 2.36, 3.71, 5.2], g: [0.8, 0.7, 0.5, 0.35, 0.2], d: [0.13, 0.10, 0.07, 0.04, 0.02], noise: 0.5, nf: 7000, thump: 0.38, tf: 135, gain: 0.5, slide: [3600, 0.6, 0.07] },
  metal: { f: 690, r: [1, 1.52, 2.41, 3.83, 5.4], g: [0.8, 0.7, 0.55, 0.32, 0.2], d: [0.19, 0.15, 0.10, 0.06, 0.03], noise: 0.45, nf: 4200, thump: 0.55, tf: 125, gain: 0.55, slide: [1500, 2.2, 0.06] },
  bronze: { f: 372, r: [1, 1.99, 2.76, 4.07, 5.43], g: [0.9, 0.5, 0.5, 0.3, 0.16], d: [0.34, 0.22, 0.15, 0.08, 0.04], noise: 0.4, nf: 2600, thump: 0.6, tf: 96, gain: 0.55, slide: [900, 1.8, 0.07] },
  stone: { f: 860, r: [1, 1.83, 3.1, 4.6], g: [0.9, 0.6, 0.4, 0.2], d: [0.034, 0.024, 0.016, 0.01], noise: 0.6, nf: 3200, thump: 0.85, tf: 104, gain: 0.8, slide: [1250, 0.7, 0.08] },
  ember: { f: 255, r: [1, 2.2, 3.7, 5.9], g: [1, 0.5, 0.34, 0.2], d: [0.045, 0.03, 0.02, 0.012], noise: 0.7, nf: 1700, thump: 1, tf: 88, gain: 0.95, slide: [480, 0.6, 0.12] },
  glass: { f: 1640, r: [1, 1.34, 2.09, 2.92, 4.4], g: [0.8, 0.6, 0.5, 0.35, 0.18], d: [0.22, 0.17, 0.11, 0.06, 0.03], noise: 0.3, nf: 6000, thump: 0.5, tf: 128, gain: 0.45, slide: [2700, 1.6, 0.045] },
};
interface Song { root: number; scale: number[]; chords: number[][]; b: number[][]; vol: number; bar: number; pad: OscillatorType; cut: number; pluck: 'kalimba' | 'bell' | 'string' | 'glass' | 'low'; dens: number; oct: number }
// chords are scale degrees
const SONGS: Song[] = [
  { root: 50, scale: [0, 2, 4, 5, 7, 9, 11], chords: [[0, 2, 4, 6], [3, 5, 7, 9], [5, 7, 9, 11], [4, 6, 8, 10]], b: [[1, 3, 5, 8], [4, 6, 8, 10], [2, 4, 6, 9], [5, 7, 9, 11]], vol: 1.05, bar: 6.4, pad: 'triangle', cut: 700, pluck: 'string', dens: 0.5, oct: 1 },
  { root: 53, scale: [0, 2, 4, 6, 7, 9, 11], chords: [[0, 2, 4, 8], [1, 3, 5, 8], [5, 7, 9, 11], [4, 6, 8, 11]], b: [[2, 4, 6, 9], [5, 7, 9, 11], [3, 5, 7, 9], [4, 6, 8, 11]], vol: 0.85, bar: 6, pad: 'sine', cut: 1400, pluck: 'kalimba', dens: 0.62, oct: 2 },
  { root: 49, scale: [0, 2, 3, 5, 7, 8, 10], chords: [[0, 4, 7, 9], [5, 7, 9, 11], [2, 4, 6, 9], [3, 5, 7, 8]], b: [[6, 8, 10, 12], [2, 4, 6, 9], [5, 7, 9, 12], [4, 6, 8, 11]], vol: 1.0, bar: 8, pad: 'sine', cut: 2200, pluck: 'glass', dens: 0.36, oct: 2 },
  { root: 45, scale: [0, 2, 3, 5, 7, 9, 10], chords: [[0, 2, 4, 6], [3, 5, 7, 9], [0, 2, 4, 8], [6, 8, 10, 11]], b: [[5, 7, 9, 11], [2, 4, 6, 9], [3, 5, 7, 9], [4, 6, 8, 11]], vol: 1.45, bar: 4.8, pad: 'sawtooth', cut: 420, pluck: 'low', dens: 0.7, oct: 1 },
  { root: 47, scale: [0, 1, 4, 5, 7, 8, 10], chords: [[0, 2, 4, 7], [1, 3, 5, 7], [0, 2, 4, 6], [6, 8, 10, 12]], b: [[3, 5, 7, 10], [1, 3, 5, 8], [5, 7, 9, 12], [1, 3, 5, 7]], vol: 1.15, bar: 7, pad: 'triangle', cut: 620, pluck: 'string', dens: 0.42, oct: 1 },
  { root: 51, scale: [0, 2, 4, 5, 7, 9, 11], chords: [[0, 4, 8, 9], [5, 9, 11, 14], [3, 7, 9, 12], [4, 7, 8, 11]], b: [[1, 5, 8, 10], [4, 8, 11, 13], [2, 6, 9, 11], [5, 7, 9, 12]], vol: 0.95, bar: 7.4, pad: 'sine', cut: 1100, pluck: 'bell', dens: 0.36, oct: 1 },
  { root: 43, scale: [0, 1, 3, 5, 7, 8, 10], chords: [[0, 4, 7, 9], [1, 5, 8, 10], [0, 4, 6, 9], [3, 5, 7, 10]], b: [[5, 7, 9, 12], [6, 8, 10, 12], [2, 4, 6, 9], [1, 5, 8, 10]], vol: 1.5, bar: 5.6, pad: 'sawtooth', cut: 330, pluck: 'low', dens: 0.6, oct: 2 },
  { root: 48, scale: [0, 2, 4, 6, 7, 9, 10], chords: [[0, 2, 4, 6], [1, 3, 5, 7], [6, 8, 10, 12], [4, 6, 8, 11]], b: [[3, 5, 7, 10], [1, 3, 5, 8], [5, 7, 9, 11], [4, 6, 8, 10]], vol: 1.05, bar: 6.6, pad: 'triangle', cut: 1500, pluck: 'bell', dens: 0.55, oct: 2 },
];
const hz = (n: number) => 440 * 2 ** ((n - 69) / 12);

const SR = 48000;
class Audio {
  ctx: AudioContext | null = null;
  private master!: GainNode; private sfx!: GainNode; private mus!: GainNode; private rev!: ConvolverNode; private sfxRev!: GainNode;
  private hits = new Map<string, AudioBuffer[]>(); private notes = new Map<string, AudioBuffer>();
  private slideG: GainNode | null = null; private slideF!: BiquadFilterNode;
  private mat: Mat = 'wood'; private song = 0; private timer = 0; private bar = 0; private next = 0; private lastHit = 0;
  sfxOn = true; musicOn = true; sfxVol = 1; musicVol = 1; energy = 0;

  /** Sounds are computed before the first touch, a slice at a time, so that touch never stutters. */
  private queue: (() => void)[] = []; private warming = 0;
  warm() {
    this.queue = [() => (this.imp ||= this.impulse(2.4, SR)), () => (this.bed ||= this.slideBed()), () => { if (!this.hits.has(this.mat)) this.makeHits(this.mat); }, ...['kalimba', 'low', SONGS[this.song].pluck, 'glass', 'bell'].map((k) => () => this.note(k)), () => { if (!this.hits.has('metal')) this.makeHits('metal'); }, () => this.build()];
    if (!this.warming) { const go = () => { const f = this.queue.shift(); if (!f) { this.warming = 0; return; } f(); this.warming = window.setTimeout(go, 45); }; this.warming = window.setTimeout(go, 60); }
  }
  private imp: AudioBuffer | null = null; private bed: AudioBuffer | null = null;
  private slideBed() { let l = 0; return this.buf(2, (_t, i) => { const w = Math.random() * 2 - 1; l = l * 0.6 + w * 0.4; return l * (0.75 + 0.25 * Math.sin(i / 190) * Math.sin(i / 1230)); }); }
  /** Call from a user gesture. */
  unlock() {
    if (!this.ctx) {
      this.build(); if (!this.pre) return; this.ctx = this.pre; this.bedSrc?.start();
      this.levels(); this.setMaterial(this.mat); this.setSong(this.song);
      document.addEventListener('visibilitychange', () => { if (document.hidden) this.ctx?.suspend(); else this.ctx?.resume(); });
    }
    if (this.ctx.state !== 'running' && !document.hidden) this.ctx.resume().catch(() => {});
  }
  private pre: AudioContext | null = null; private bedSrc: AudioBufferSourceNode | null = null;
  /** The device and the mixer, made while nobody is waiting; silent until unlock(). */
  private build() {
      if (this.pre) return; try { this.pre = new AudioContext({ latencyHint: 'interactive' }); } catch { return; }
      const c = this.pre;
      this.master = c.createGain(); const comp = c.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4; comp.attack.value = 0.002; comp.release.value = 0.16;
      this.master.connect(comp).connect(c.destination); this.master.gain.value = 0.9;
      this.sfx = c.createGain(); this.mus = c.createGain(); this.sfx.connect(this.master); this.mus.connect(this.master);
      this.rev = c.createConvolver(); this.rev.buffer = c.sampleRate === SR && this.imp ? this.imp : this.impulse(2.4, c.sampleRate); const rg = c.createGain(); rg.gain.value = 0.5; this.rev.connect(rg).connect(this.master);
      this.sfxRev = c.createGain(); this.sfxRev.gain.value = 0.10; this.sfx.connect(this.sfxRev).connect(this.rev);
      const nb = (this.bed ||= this.slideBed());
      const src = c.createBufferSource(); src.buffer = nb; src.loop = true; this.slideF = c.createBiquadFilter(); this.slideF.type = 'bandpass'; this.slideG = c.createGain(); this.slideG.gain.value = 0; src.connect(this.slideF).connect(this.slideG).connect(this.sfx); this.bedSrc = src;
  }
  levels() { if (!this.ctx) return; const t = this.ctx.currentTime; this.sfx.gain.setTargetAtTime(this.sfxOn ? this.sfxVol : 0, t, 0.03); this.mus.gain.setTargetAtTime(this.musicOn ? this.musicVol * 0.5 : 0, t, 0.15); if (this.musicOn) this.startMusic(); }
  private impulse(s: number, sampleRate: number) {
    const n = Math.floor(sampleRate * s), b = new AudioBuffer({ numberOfChannels: 2, length: n, sampleRate });
    for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch); let l = 0; for (let i = 0; i < n; i++) { const t = i / n; const k = 0.75 - 0.6 * t; l += k * ((Math.random() * 2 - 1) - l); d[i] = l * (1 - t) ** 3.2 * (i < 400 ? i / 400 : 1); } }
    return b;
  }
  private buf(sec: number, f: (t: number, i: number) => number) { const n = Math.floor(SR * sec), b = new AudioBuffer({ numberOfChannels: 1, length: n, sampleRate: SR }), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = f(i / SR, i); return b; }
  private makeHits(m: Mat) { const out = [0, 1, 2, 3, 4].map(() => this.strike(m)); this.hits.set(m, out); return out; }
  /** The strikes of a material that is about to come, one per idle moment. */
  prep(m: Mat) { const out: AudioBuffer[] = []; const next = () => { if (this.hits.has(m)) return; out.push(this.strike(m)); if (out.length === 5) this.hits.set(m, out); else setTimeout(next, 70); }; setTimeout(next, 700); }
  private strike(m: Mat): AudioBuffer {
      const s = M[m], dt = s.r.map(() => 1 + (Math.random() - 0.5) * 0.05), am = s.r.map(() => 0.7 + Math.random() * 0.6), ph = s.r.map(() => Math.random() * 0.6); let lp = 0, lp2 = 0; const a = Math.min(1, (2 * Math.PI * s.nf) / SR);
      return this.buf(Math.max(...s.d) * 5 + 0.06, (t) => {
        let x = 0; for (let k = 0; k < s.r.length; k++) x += Math.sin(2 * Math.PI * s.f * s.r[k] * dt[k] * t + ph[k]) * s.g[k] * am[k] * Math.exp(-t / s.d[k]);
        const w = Math.random() * 2 - 1; lp += a * (w - lp); lp2 += a * (lp - lp2); x += lp2 * s.noise * 3.2 * Math.exp(-t / 0.006);
        x += Math.sin(2 * Math.PI * (s.tf * t + 1.1 * (1 - Math.exp(-t * 60)))) * s.thump * Math.exp(-t / 0.038);
        return x * 0.36 * s.gain * Math.min(1, t / 0.0006);
      });
  }
  setMaterial(m: Mat) { this.mat = m; if (!this.ctx) { this.warm(); return; } if (!this.hits.has(m)) this.makeHits(m); const [f, q] = M[m].slide; this.slideF.frequency.value = f; this.slideF.Q.value = q; }
  private play(b: AudioBuffer, gain: number, rate = 1, dest: AudioNode = this.sfx, when = 0, pan = 0) {
    const c = this.ctx!; const s = c.createBufferSource(); s.buffer = b; s.playbackRate.value = rate; const g = c.createGain(); g.gain.value = gain; s.connect(g);
    if (pan) { const p = c.createStereoPanner(); p.pan.value = pan; g.connect(p).connect(dest); } else g.connect(dest); s.start(when || c.currentTime); return g;
  }
  /** Tile meets something. `m` overrides the theme material (an ice tile always sounds like ice). */
  hit(pow: number, m?: Mat, pan = 0) {
    if (!this.ctx || !this.sfxOn) return; const k = m || this.mat; const set = this.hits.get(k) || this.makeHits(k);
    const now = performance.now(); if (now - this.lastHit < 14) pow *= 0.5; this.lastHit = now;
    // a soft touch is darker, not only quieter: the contact lasts longer and the high modes stay asleep
    const p = Math.min(1, Math.max(0, pow)), lp = this.ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 0.5; lp.frequency.value = Math.min(18000, M[k].f * (0.7 + 13 * p ** 2) + 500); lp.connect(this.sfx);
    this.play(set[Math.floor(Math.random() * set.length)], 0.24 + p * 0.8, 0.95 + Math.random() * 0.08 + p * 0.03, lp, 0, pan * 0.5);
  }
  slide(v: number) { if (!this.slideG || !this.ctx) return; const s = M[this.mat].slide; this.slideG.gain.setTargetAtTime(v < 0.01 ? 0 : Math.min(1, v) * s[2] * 2.2, this.ctx.currentTime, 0.012); this.slideF.frequency.setTargetAtTime(s[0] * (0.7 + v * 0.7), this.ctx.currentTime, 0.02); }
  private note(kind: string): AudioBuffer {
    let b = this.notes.get(kind); if (b) return b; const f = 261.63, w = 2 * Math.PI * f;
    if (kind === 'kalimba') b = this.buf(1.3, (t) => (Math.sin(w * t) * Math.exp(-t * 4.2) + 0.28 * Math.sin(w * 5.4 * t) * Math.exp(-t * 26) + 0.1 * Math.sin(w * 2 * t) * Math.exp(-t * 7)) * Math.min(1, t / 0.002) * 0.5);
    else if (kind === 'bell') b = this.buf(3, (t) => (Math.sin(w * t + 1.1 * Math.sin(w * 3.5 * t) * Math.exp(-t * 3)) * Math.exp(-t * 1.7) + 0.35 * Math.sin(w * 2.76 * t) * Math.exp(-t * 4)) * Math.min(1, t / 0.002) * 0.36);
    else if (kind === 'glass') b = this.buf(3.4, (t) => (Math.sin(w * t) * 0.7 + Math.sin(w * 2.005 * t) * 0.24 + Math.sin(w * 4.1 * t) * 0.14 * Math.exp(-t * 3)) * Math.exp(-t * 1.4) * Math.min(1, t / 0.03) * 0.42);
    else if (kind === 'low') b = this.buf(1.8, (t) => { let x = 0; for (let k = 1; k < 9; k++) x += Math.sin(w * k * t * (1 + 0.0006 * k * k)) / k * Math.exp(-t * (1.6 + k * 1.5)); return x * Math.min(1, t / 0.002) * 0.36; });
    else { const sr = SR, n = Math.round(sr / f), r = new Float32Array(n); for (let i = 0; i < n; i++) r[i] = Math.random() * 2 - 1; for (let p = 0; p < 3; p++) for (let i = 0; i < n; i++) r[i] = (r[i] + r[(i + 1) % n]) / 2; let j = 0; b = this.buf(2.4, (t) => { const x = r[j]; r[j] = (r[j] + r[(j + 1) % n]) * 0.4985; j = (j + 1) % n; return x * 0.9 * Math.min(1, t / 0.001) * (1 - t / 2.4); }); }
    this.notes.set(kind, b); return b;
  }
  private tone(kind: string, midi: number, gain: number, dest: AudioNode, when = 0, wet = 0, pan = 0) { const g = this.play(this.note(kind), gain, hz(midi) / 261.63, dest, when, pan); if (wet) { const w = this.ctx!.createGain(); w.gain.value = wet; g.connect(w).connect(this.rev); } }
  private deg(d: number, oct = 0) { const s = SONGS[this.song]; return s.root + 12 * (oct + Math.floor(d / 7)) + s.scale[((d % 7) + 7) % 7]; }
  private pluck() { const p = SONGS[this.song].pluck; return p === 'low' || p === 'string' ? 'kalimba' : p; }
  /** A tile reached home; the streak climbs a pentatonic ladder. */
  home(streak: number) { if (!this.ctx || !this.sfxOn) return; const lad = [0, 1, 2, 4, 5]; const i = Math.min(streak, 14); const d = lad[i % 5] + 7 * Math.floor(i / 5); this.tone(this.pluck(), this.deg(d, 2), 0.20 + Math.min(0.16, streak * 0.02), this.sfx, 0, 0.35); }
  solve(streakBonus = 0) { if (!this.ctx || !this.sfxOn) return; const t = this.ctx.currentTime + 0.03; [0, 2, 4, 7, 9, 11, 14].forEach((d, i) => this.tone(this.pluck(), this.deg(d, 1 + (i > 3 ? 0 : 0)) + 12, 0.26, this.sfx, t + i * 0.062, 0.5, (i - 3) * 0.12)); this.tone('low', this.deg(0, 0), 0.4, this.sfx, t, 0.4); if (streakBonus) this.tone('glass', this.deg(14, 2), 0.14, this.sfx, t + 0.5, 0.6); }
  star(i: number) { if (this.ctx && this.sfxOn) this.tone('bell', this.deg([4, 7, 9][i] ?? 9, 2), 0.24, this.sfx, 0, 0.5); }
  ui(k: 'move' | 'ok' | 'back' | 'open' | 'bad' = 'move') { if (!this.ctx || !this.sfxOn) return; if (k === 'move') this.hit(0.05); else if (k === 'bad') this.blocked(); else { this.hit(0.35); this.tone('kalimba', this.deg(k === 'back' ? 0 : k === 'open' ? 4 : 2, 2), 0.10, this.sfx, 0, 0.2); } }
  blocked() { if (!this.ctx || !this.sfxOn) return; const set = this.hits.get(this.mat) || this.makeHits(this.mat); this.play(set[0], 0.3, 0.62); }
  unlockLock() { if (!this.ctx || !this.sfxOn) return; const t = this.ctx.currentTime; const s = this.hits.get('metal') || this.makeHits('metal'); this.play(s[0], 0.5, 1.5, this.sfx, t); this.play(s[1], 0.7, 0.9, this.sfx, t + 0.085); this.tone('bell', this.deg(4, 2), 0.16, this.sfx, t + 0.12, 0.5); }
  quench() { if (!this.ctx || !this.sfxOn) return; this.noise(0.5, 5200, 0.16, 900); }
  burn() { if (!this.ctx || !this.sfxOn) return; this.noise(0.7, 900, 0.5, 120); this.tone('low', this.deg(0, -1), 0.6, this.sfx, 0, 0.5); }
  lift() { this.whoosh(); this.hit(0.7); }
  whoosh() { if (this.ctx && this.sfxOn) this.noise(0.22, 700, 0.10, 2600); }
  tick(hot: boolean) { if (this.ctx && this.sfxOn) this.tone('kalimba', this.deg(hot ? 1 : 0, 3), hot ? 0.12 : 0.06, this.sfx); }
  private noise(dur: number, f0: number, g0: number, f1: number) { const c = this.ctx!, t = c.currentTime; const s = c.createBufferSource(); s.buffer = this.notes.get('white') || (() => { const b = this.buf(1, () => Math.random() * 2 - 1); this.notes.set('white', b); return b; })(); const f = c.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 0.8; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + dur); const g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(g0, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0005, t + dur); s.connect(f).connect(g).connect(this.sfx); s.start(t); s.stop(t + dur); }

  /** Each song plays through its own fader, so a new one can push the old one out instead of piling on top. */
  private bus: GainNode | null = null;
  setSong(i: number) {
    i %= SONGS.length; if (this.bus && i === this.song) return; this.song = i; if (this.ctx) { const old = this.bus; if (old) { old.gain.setTargetAtTime(0, this.ctx.currentTime, 0.28); setTimeout(() => old.disconnect(), 2500); } this.bus = this.ctx.createGain(); this.bus.connect(this.mus); }
    this.bar = 0; this.motif = []; if (this.ctx) this.next = this.ctx.currentTime + 0.4; this.startMusic();
  }
  private startMusic() { if (!this.ctx || !this.bus || this.timer) return; this.next = this.ctx.currentTime + 0.4; this.timer = window.setInterval(() => this.sched(), 500); }
  private motif: (number | null)[] = [];
  private newMotif(dens: number): (number | null)[] { let at = Math.floor(Math.random() * 4); const up = Math.random() < 0.5 ? 1 : -1; return Array.from({ length: 8 }, (_, i) => { if (i && Math.random() > dens * (i % 2 ? 0.7 : 1.15)) return null; const v = at; at = Math.max(0, Math.min(7, at + (Math.random() < 0.7 ? up : -up) * (Math.random() < 0.75 ? 1 : 2))); if (at === v) at = v ? v - 1 : 1; return v; }); }
  private sched() {
    const c = this.ctx!; if (c.state !== 'running' || !this.musicOn) { this.next = Math.max(this.next, c.currentTime + 0.3); return; }
    while (this.next < c.currentTime + 1.2) {
      const s = SONGS[this.song], form = Math.floor(this.bar / 4) % 4, k = this.bar % 4, ch = (form === 2 ? s.b : s.chords)[k], t = this.next, B = s.bar;
      const f = c.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = 0.4; f.frequency.setValueAtTime(s.cut * 0.6, t); f.frequency.linearRampToValueAtTime(s.cut * (1.1 + this.energy * 0.8), t + B * 0.5); f.frequency.linearRampToValueAtTime(s.cut * 0.6, t + B + 2);
      const g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime((s.pad === 'sawtooth' ? 0.050 : s.pad === 'sine' ? 0.085 : 0.075) * s.vol, t + B * 0.38); g.gain.linearRampToValueAtTime(0, t + B + 2.2); f.connect(g); g.connect(this.bus!); this.wire();
      ch.forEach((d, i) => { for (const det of [-4, 5]) { const o = c.createOscillator(); o.type = s.pad; o.frequency.value = hz(this.deg(d, 0)); o.detune.value = det + (i - 1.5) * 1.5; o.connect(f); o.start(t); o.stop(t + B + 2.3); } });
      const b = c.createOscillator(); b.type = 'sine'; b.frequency.value = hz(this.deg(ch[0], -1)); const bg = c.createGain(); bg.gain.setValueAtTime(0, t); bg.gain.linearRampToValueAtTime(0.13 * Math.min(1.15, s.vol), t + 0.5); bg.gain.linearRampToValueAtTime(0, t + B + 0.6); b.connect(bg).connect(this.bus!); b.start(t); b.stop(t + B + 0.7);
      // A short motif is stated, answered, varied and closed over every four bars, so the tune is something to remember.
      if (k === 0 && (form === 0 || form === 2 || !this.motif.length)) this.motif = this.newMotif(s.dens);
      if (this.bar % 16 !== 15) this.motif.forEach((m, i) => {
        if (m === null || (k === 3 && i > 4)) return; if (k === 2 && i % 2 && Math.random() < 0.5) return;
        const n = ch[m % 4] + (m > 3 ? 7 : 0) + (k === 1 && i === 6 ? 1 : 0); this.tone(s.pluck, this.deg(n, s.oct), (i === 0 ? 0.17 : 0.11 + Math.random() * 0.05) * s.vol, this.bus!, t + (i / 8) * B + (Math.random() - 0.5) * 0.03, 0, ((m % 4) - 1.5) * 0.28);
        if (this.energy > 0.5 && i % 4 === 0) this.tone(s.pluck, this.deg(n, s.oct) + 12, 0.05 * s.vol, this.bus!, t + (i / 8) * B + 0.02, 0, 0.5);
      });
      this.bar++; this.next += B;
    }
  }
  private send: GainNode | null = null;
  private wire() { if (this.send) return; this.send = this.ctx!.createGain(); this.send.gain.value = 0.42; this.mus.connect(this.send).connect(this.rev); }
}
export const audio = new Audio();
