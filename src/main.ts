import '@fontsource-variable/frank-ruhl-libre';
import '@fontsource/ibm-plex-sans-hebrew/400.css';
import '@fontsource/ibm-plex-sans-hebrew/600.css';
import '@fontsource/ibm-plex-sans-hebrew/700.css';
import './style.css';
import { loadFonts } from './view/atlas';
import { App } from './game/app';
import { audio } from './audio/audio';
import { load, P } from './game/save';

document.documentElement.dataset.in = 'touch';
(async () => {
  load();
  await loadFonts();
  try {
    const app = new App(document.getElementById('gl') as HTMLCanvasElement);
    window.__oh = { app, audio, get P() { return P; } };
    app.boot();
  } catch (e) {
    console.error(e);
    document.getElementById('ui')!.innerHTML = '<div style="position:absolute;inset:0;display:grid;place-items:center;padding:30px;text-align:center;font-size:20px">המשחק צריך תצוגה עם WebGL 2. כדאי לנסות דפדפן מעודכן או את גרסת ההורדה.</div>';
  }
})();
