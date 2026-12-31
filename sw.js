const CACHE_NAME = 'p2-hero-quest-v25';
const ASSETS = [
  './',
  './index.html',
  './index.css',
  './questions.js',
  './exam_jan2027.js',
  './audio.js',
  './sprites.js',
  './runner.js',
  './tutorial.js',
  './app.js',
  './manifest.json',
  './icon.svg',
  './cloud_sync/google_sheet_sync.gs'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => {})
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
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
