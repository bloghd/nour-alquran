const CACHE_NAME = 'nour-alquran-cache-v1';
const STATIC_ASSETS = [
  '/',
  '/manifest.json',
  '/icon.svg',
  '/quran',
  '/radio',
  '/hadith',
  '/prayer-times',
  '/qibla',
  '/adhkar',
  '/settings'
];

// تثبيت عامل الخدمة وتخزين الأصول الأساسية
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(STATIC_ASSETS);
    })
  );
  self.skipWaiting();
});

// تفعيل وتحديث الكاش القديم
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// استراتيجية Network First مع العودة للكاش عند انقطاع الإنترنت
self.addEventListener('fetch', (event) => {
  // استثناء ملفات البث الصوتي المباشر من التخزين المؤقت
  if (
    event.request.url.includes('/radio') ||
    event.request.url.includes('stream') ||
    event.request.url.includes('everyayah.com')
  ) {
    return;
  }

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        // تحديث الكاش بالنسخة الأحدث إن كانت الاستجابة سليمة
        if (response && response.status === 200 && response.type === 'basic') {
          const responseToCache = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });
        }
        return response;
      })
      .catch(() => {
        // عند انقطاع الاتصال، جلب الصفحة من الكاش المحلي
        return caches.match(event.request).then((cachedResponse) => {
          if (cachedResponse) {
            return cachedResponse;
          }
          if (event.request.mode === 'navigate') {
            return caches.match('/');
          }
        });
      })
  );
});
