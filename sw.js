// Offline support.
// Network-first: online visitors always get the latest files (never a stale mix of old and new modules),
// and every file that loads is cached so the app still works offline.
const CACHE = 'akshar-aangan-v26';
const SHELL = [
  './',
  'index.html',
  'manifest.webmanifest',
  'css/styles.css',
  'css/fun.css',
  'css/premium.css',
  'css/glow.css',
  'js/app.js',
  'js/data.js',
  'js/numbers.js',
  'js/rhymes.js',
  'js/maths.js',
  'js/maths-ui.js',
  'js/ui-kit.js',
  'js/visuals.js',
  'js/lessons.js',
  'js/lesson-bank.js',
  'js/lessons-ui.js',
  'js/stats.js',
  'js/progress-ui.js',
  'js/audio.js',
  'js/art.js',
  'js/theme.js',
  'js/media.js',
  'js/media-ui.js',
  'js/progress.js',
  'js/cheer.js',
  'js/daily-gen.js',
  'js/daily-ui.js',
  'assets/icon.svg',
];

self.addEventListener('install', (e) => {
  // cache: 'reload' skips the browser's HTTP cache so the precache is never built from stale copies.
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('akshar-aangan-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  // Range requests (audio seeking on Safari) and cross-origin requests go straight to the network.
  if (req.method !== 'GET' || req.headers.has('range') || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req, { cache: 'no-cache' }) // revalidate with the server; a 304 is cheap
      .then((res) => {
        if (res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req).then((hit) => hit || (req.mode === 'navigate' ? caches.match('index.html') : Response.error()))),
  );
});
