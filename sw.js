/* Amor com Putaria — Service Worker v14-4 */
const CACHE = 'amor-putaria-v14-4';
self.addEventListener('install', (e) => { self.skipWaiting(); });
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', (e) => {
  // Network only — no cache for now
  e.respondWith(fetch(e.request));
});
