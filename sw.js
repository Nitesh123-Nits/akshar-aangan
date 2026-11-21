// Offline support: cache the app shell, then cache other same-origin files (e.g. audio) as they are used.
const CACHE = 'akshar-aangan-v6';
const SHELL = [
  './', 'index.html', 'manifest.webmanifest', 'css/styles.css',
  'js/app.js', 'js/data.js', 'js/numbers.js', 'js/rhymes.js', 'js/maths.js', 'js/maths-ui.js', 'js/ui-kit.js', 'js/visuals.js', 'js/lessons.js', 'js/lessons-ui.js', 'js/stats.js', 'js/progress-ui.js', 'js/audio.js', 'js/progress.js', 'assets/icon.svg',
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  // Range requests (audio seeking on Safari) and cross-origin requests go straight to the network.
  if (req.method !== 'GET' || req.headers.has('range') || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(req).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          if (res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        }),
    ),
  );
});
