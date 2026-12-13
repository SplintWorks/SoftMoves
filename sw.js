// Network first, cached copy when offline.
self.addEventListener('install', e => {
  e.waitUntil(caches.open('moves').then(c => c.addAll(['./', 'index.html', 'mediabunny.js'])));
  self.skipWaiting();
});
self.addEventListener('fetch', e => {
  e.respondWith(
    fetch(e.request).then(r => {
      const copy = r.clone();
      if (r.ok) caches.open('moves').then(c => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
