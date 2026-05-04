const CACHE_NAME = 'app-cache-v1';
const urlsToCache = [
  '.',
  '.index.html',
  '.manifest.json',
  '.icon-192.png',
  '.icon-512.png'
];

 שלב ההתקנה - שמירת הקבצים בזיכרון המטמון
self.addEventListener('install', event = {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache = {
        return cache.addAll(urlsToCache);
      })
  );
});

 שלב שליפת הנתונים - עבודה באופליין
self.addEventListener('fetch', event = {
  event.respondWith(
    caches.match(event.request)
      .then(response = {
         מחזיר את הקובץ מהמטמון אם קיים, אחרת פונה לרשת
        return response  fetch(event.request);
      })
  );
});