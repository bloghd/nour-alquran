const CACHE_NAME = 'nour-alquran-v1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

// هذا الحدث هو ما تبحث عنه أداة PWABuilder لاعتماد التطبيق
self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
