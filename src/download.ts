// The links are fixed at build time (Pages is deployed after its release exists); this only adds file sizes.
import '@fontsource-variable/frank-ruhl-libre/index.css';
import '@fontsource/ibm-plex-sans-hebrew/400.css';
import '@fontsource/ibm-plex-sans-hebrew/600.css';
import './download.css';
fetch(`https://api.github.com/repos/israelb014/od-hazaza/releases/tags/v${__APP_VERSION__}`).then((r) => (r.ok ? r.json() : null)).then((j) => {
  for (const a of j?.assets || []) for (const l of document.querySelectorAll<HTMLAnchorElement>('[data-f]')) if (l.href.endsWith('/' + a.name)) l.querySelector('i')!.textContent = `${Math.round(a.size / 1e6)} MB`;
}).catch(() => {});
