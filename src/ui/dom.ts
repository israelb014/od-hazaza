import { icon } from './icons';
export const $ui = () => document.getElementById('ui')!;
export function el<K extends keyof HTMLElementTagNameMap = 'div'>(tag: K, cls = '', html = ''): HTMLElementTagNameMap[K] { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; }
export function btn(cls: string, label: string, ic: string | null, on: () => void, first = false): HTMLButtonElement { const b = el('button', 'f ' + cls, (ic ? icon(ic) : '') + (cls.includes('key') ? '' : `<span>${label}</span>`)); if (cls.includes('key')) b.setAttribute('aria-label', label); if (first) b.dataset.first = '1'; b.addEventListener('click', on); return b; }
export const starRow = (n: number) => `<span class="stars" aria-label="${n} כוכבים">${icon('star').repeat(n)}</span>`;
let tt = 0;
export function toast(t: string, ms = 2600, on?: () => void) { const e = document.getElementById('toast')!; e.textContent = t; delete e.dataset.news; e.classList.add('show'); e.onclick = on || null; e.style.pointerEvents = on ? 'auto' : 'none'; clearTimeout(tt); if (ms) tt = window.setTimeout(() => e.classList.remove('show'), ms); }
