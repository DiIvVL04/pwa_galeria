const CACHE_NAME = 'camara-galeria-v1';
const urlsToCache = [
  './',
  './index.html',
  './app.js',
  './manifest.json',
  './images/icons/192.png',
  './images/icons/512.png',
  './images/icons/apple-icon-180x180.png'
];

// Instalar
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
  self.skipWaiting();
});

// Activar
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.map(k => k !== CACHE_NAME && caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Estrategia OnlyCache
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(resp => resp || fetch(e.request))
  );
});
