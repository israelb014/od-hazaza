// Everything inlaid into tiles is drawn here: numbers, rails, keys, Hebrew labels.
import * as THREE from 'three';
import type { Piece } from '../core/engine';

export const FACE_FONT = '"Frank Ruhl Libre Variable", "Frank Ruhl Libre", serif';
export async function loadFonts() {
  await Promise.all([
    document.fonts.load(`900 80px "Frank Ruhl Libre Variable"`, 'עוד הזזה 0123456789'),
    document.fonts.load(`600 20px "IBM Plex Sans Hebrew"`, 'אבג 123'),
    document.fonts.load(`400 20px "IBM Plex Sans Hebrew"`, 'אבג 123'),
  ]).catch(() => {});
}

type G = CanvasRenderingContext2D;
export interface Face { draw: (g: G, s: number) => void }

function num(g: G, t: string, s: number, y = 0.5, size = 0.66, x = 0.5) {
  g.font = `900 ${s * (t.length > 1 ? size * 0.86 : size)}px ${FACE_FONT}`;
  g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.direction = 'ltr';
  const m = g.measureText(t);
  g.fillText(t, s * x + (m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2, s * y + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
}
function keyIcon(g: G, x: number, y: number, r: number) {
  g.save(); g.translate(x, y); g.lineWidth = r * 0.42;
  g.beginPath(); g.arc(-r * 1.1, 0, r * 0.72, 0, 7); g.stroke();
  g.fillRect(-r * 0.45, -r * 0.2, r * 2.4, r * 0.4); g.fillRect(r * 1.05, 0, r * 0.34, r * 0.8); g.fillRect(r * 1.6, 0, r * 0.35, r * 0.62);
  g.restore();
}
function turnIcon(g: G, s: number, lw = 0.05, r = 0.19) {
  g.save(); g.translate(s / 2, s / 2); g.lineWidth = s * lw; g.lineCap = 'round';
  for (const k of [0, Math.PI]) { g.save(); g.rotate(k); g.beginPath(); g.arc(0, 0, s * r, -2.7, -0.55); g.stroke(); g.translate(s * r * Math.cos(-0.45), s * r * Math.sin(-0.45)); g.rotate(1.15); g.beginPath(); g.moveTo(s * 0.075, 0); g.lineTo(-s * 0.05, -s * 0.085); g.lineTo(-s * 0.05, s * 0.085); g.closePath(); g.fill(); g.restore(); }
  g.restore();
}
export function snowIcon(g: G, x: number, y: number, r: number) {
  g.save(); g.translate(x, y); g.lineWidth = r * 0.26; g.lineCap = 'round';
  for (let i = 0; i < 6; i++) { g.rotate(Math.PI / 3); g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -r); g.moveTo(-r * 0.34, -r * 0.88); g.lineTo(0, -r * 0.54); g.lineTo(r * 0.34, -r * 0.88); g.stroke(); }
  g.restore();
}
/** Two rails and sleepers along a straight or a curve. */
function rail(g: G, m: number, s: number) {
  const gap = 0.105 * s, wd = 0.052 * s, c = s / 2;
  const straight = (rot: number) => {
    g.save(); g.translate(c, c); g.rotate(rot);
    for (let i = 0; i < 5; i++) { const x = -s / 2 + (i + 0.5) * s / 5; g.save(); g.globalAlpha = 1; g.fillStyle = '#0f0'; g.fillRect(x - s * 0.028, -gap * 1.75, s * 0.056, gap * 3.5); g.restore(); }
    g.fillStyle = '#f00'; g.fillRect(-s / 2, -gap - wd / 2, s, wd); g.fillRect(-s / 2, gap - wd / 2, s, wd);
    g.restore();
  };
  if (m === 15) { straight(0); straight(Math.PI / 2); return; }
  if (m === 5) return straight(0);
  if (m === 10) return straight(Math.PI / 2);
  // curve around the corner shared by its two openings: bits R1 D2 L4 U8
  const cx = m & 1 ? s : 0, cy = m & 2 ? s : 0;
  const a0 = m === 3 ? Math.PI : m === 6 ? -Math.PI / 2 : m === 12 ? 0 : Math.PI / 2;
  g.save(); g.translate(cx, cy);
  for (let i = 0; i < 4; i++) { g.save(); g.rotate(a0 + (i + 0.5) * Math.PI / 8); g.fillStyle = '#0f0'; g.fillRect(s / 2 - gap * 1.75, -s * 0.028, gap * 3.5, s * 0.056); g.restore(); }
  g.strokeStyle = '#f00'; g.lineWidth = wd;
  for (const r of [s / 2 - gap, s / 2 + gap]) { g.beginPath(); g.arc(0, 0, r, a0, a0 + Math.PI / 2); g.stroke(); }
  g.restore();
}

export function pieceFace(p: Piece, back: boolean): Face {
  return { draw: (g, s) => {
    const mask = p.rail ? p.rail[back ? 1 : 0] : 0;
    if (mask) rail(g, mask, s);
    const label = back ? p.label2 : p.label;
    g.fillStyle = g.strokeStyle = '#f00';
    if (label) {
      if (p.key) { num(g, label, s, 0.40, 0.52); g.fillStyle = '#0f0'; g.beginPath(); g.roundRect(s * 0.28, s * 0.685, s * 0.44, s * 0.23, s * 0.115); g.fill(); g.fillStyle = '#f00'; keyIcon(g, s * 0.495, s * 0.795, s * 0.085); }
      else if (p.lock) num(g, label, s, 0.37, 0.58); // the bar lies under the number
      else if (p.fuse) num(g, label, s, 0.6, 0.62, 0.45); // the countdown sits above it
      else num(g, label, s, (p.flip || p.ice) && !mask && label.length > 1 ? 0.45 : 0.5, mask ? 0.3 : (p.flip || p.ice) && label.length > 1 ? 0.66 : 0.74);
    } else if (back && !mask) { if (p.label) { turnIcon(g, s, 0.045, 0.31); num(g, p.label, s, 0.5, 0.42); } else turnIcon(g, s); }
    else if (p.key) keyIcon(g, s * 0.5, s * 0.5, s * 0.15);
    if (p.flip && !back && !mask) { g.save(); g.translate(s * 0.58, s * 0.58); turnIcon(g, s * 0.42, 0.085); g.restore(); }
    if (p.ice && !p.lock && !mask && label) snowIcon(g, s * (p.flip ? 0.17 : 0.83), s * 0.83, s * 0.082);
    if (p.bolt) for (const [x, y] of [[0.13, 0.13], [0.87, 0.13], [0.13, 0.87], [0.87, 0.87]]) { g.beginPath(); g.arc(x * s, y * s, s * 0.052, 0, 7); g.fill(); }
  } };
}
export function textFace(lines: { t: string; y: number; size: number }[], icon?: (g: G, s: number) => void): (g: G, w: number, h: number) => void {
  return (g, w, h) => {
    g.fillStyle = '#f00'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.direction = 'rtl';
    for (const l of lines) {
      let px = l.size * h; g.font = `900 ${px}px ${FACE_FONT}`;
      const mw = g.measureText(l.t).width; if (mw > w * 0.86) { px *= (w * 0.86) / mw; g.font = `900 ${px}px ${FACE_FONT}`; }
      g.fillText(l.t, w / 2, l.y * h);
    }
    icon?.(g, Math.min(w, h));
  };
}

export class Atlas {
  readonly canvas = document.createElement('canvas');
  readonly tex: THREE.CanvasTexture;
  private g: G;
  private x = 0; private y = 0; private rowH = 0;
  constructor(readonly size = 2048) {
    this.canvas.width = this.canvas.height = size;
    this.g = this.canvas.getContext('2d')!;
    this.g.fillStyle = '#000'; this.g.fillRect(0, 0, size, size);
    this.tex = new THREE.CanvasTexture(this.canvas);
    this.tex.flipY = false; this.tex.generateMipmaps = true; this.tex.minFilter = THREE.LinearMipmapLinearFilter; this.tex.anisotropy = 4;
  }
  /** Reserves a cell, draws into it, returns its uv rectangle. */
  add(w: number, h: number, draw: (g: G, w: number, h: number) => void, soft = 2.2): THREE.Vector4 {
    if (this.x + w > this.size) { this.x = 0; this.y += this.rowH; this.rowH = 0; }
    const g = this.g, x = this.x, y = this.y;
    g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
    const tmp = document.createElement('canvas'); tmp.width = w; tmp.height = h;
    const t = tmp.getContext('2d')!; t.globalCompositeOperation = 'lighter'; draw(t, w, h);
    g.fillStyle = '#000'; g.fillRect(x, y, w, h);
    g.filter = `blur(${soft}px)`; g.globalCompositeOperation = 'lighter'; g.drawImage(tmp, x, y);
    g.restore();
    this.x += w; this.rowH = Math.max(this.rowH, h);
    this.tex.needsUpdate = true;
    return new THREE.Vector4(x / this.size, y / this.size, w / this.size, h / this.size);
  }
  dispose() { this.tex.dispose(); }
}
