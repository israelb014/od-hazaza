// generated at build time
const CACHE = 'od-hazaza-1.0.0';
const FILES = ["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","assets/frank-ruhl-libre-hebrew-wght-normal-DI6KQ-EX.woff2","assets/frank-ruhl-libre-latin-ext-wght-normal-Cm9sFwa3.woff2","assets/frank-ruhl-libre-latin-wght-normal-gL3h_YCz.woff2","assets/ibm-plex-sans-hebrew-cyrillic-ext-400-normal-D3gEG5uX.woff2","assets/ibm-plex-sans-hebrew-hebrew-400-normal-DtcEHBoE.woff2","assets/ibm-plex-sans-hebrew-latin-ext-400-normal-CWZcAcQ-.woff2","assets/ibm-plex-sans-hebrew-hebrew-600-normal-C_LU4WLU.woff2","assets/ibm-plex-sans-hebrew-cyrillic-ext-600-normal-Ckyl0Env.woff2","assets/ibm-plex-sans-hebrew-latin-600-normal-D8In27CT.woff2","assets/ibm-plex-sans-hebrew-latin-400-normal-LNOA4mnG.woff2","assets/ibm-plex-sans-hebrew-cyrillic-ext-700-normal-CH0kHm8W.woff2","assets/ibm-plex-sans-hebrew-latin-ext-600-normal-DhIRDdWU.woff2","assets/ibm-plex-sans-hebrew-hebrew-700-normal-BkQFwguy.woff2","assets/ibm-plex-sans-hebrew-latin-ext-700-normal-BZ2SIu7a.woff2","assets/ibm-plex-sans-hebrew-latin-700-normal-DLIo8124.woff2","assets/main-B-TOML35.css","assets/600-BXHmzsLw.css","assets/main-td3buROA.js","assets/600-iCrNDi5A.js","assets/worker-BnavziSl.js"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))));
});
self.addEventListener('message', (e) => { if (e.data === 'skip') self.skipWaiting(); else if (e.data === 'ver') e.ports[0].postMessage('1.0.0'); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('od-hazaza-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).catch(() => caches.match(req, { ignoreSearch: true, ignoreVary: true }).then((r) => r || caches.match('index.html'))));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true, ignoreVary: true }).then((r) => r || fetch(req)));
});
