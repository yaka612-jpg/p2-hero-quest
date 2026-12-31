const CACHE_NAME = 'p2-hero-quest-v26';
const ASSETS = [
  './',
  './index.html',
  './index.css?v=26',
  './questions.js?v=26',
  './exam_jan2027.js?v=26',
  './audio.js?v=26',
  './sprites.js?v=26',
  './runner.js?v=26',
  './tutorial.js?v=26',
  './app.js?v=26',
  './manifest.json',
  './icon.svg',
  './cloud_sync/google_sheet_sync.gs'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        Promise.all(
          ASSETS.map((url) =>
            fetch(new Request(url, { cache: 'reload' }))
              .then((res) => (res && res.ok ? cache.put(url, res) : null))
              .catch(() => {})
          )
        )
      )
      .catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  try {
    const u = new URL(event.request.url);
    if (u.origin !== self.location.origin || u.pathname.includes('/p6/')) return;
  } catch (_) {}
  event.respondWith(
    fetch(event.request, { cache: 'no-cache' })
      .then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone)).catch(() => {});
        }
        return res;
      })
      .catch(() =>
        caches
          .match(event.request)
          .then((hit) => hit || caches.match(event.request, { ignoreSearch: true }))
      )
  );
});
