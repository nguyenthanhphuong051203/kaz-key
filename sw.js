// Giữ một bản trang trong máy để mở được khi mất mạng. Có mạng thì luôn lấy bản mới.
var N = 'kaz-key-1';
self.addEventListener('install', function (e) { e.waitUntil(caches.open(N).then(function (c) { return c.addAll(['./', 'icon.png']); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) {
    if (r.ok) { var k = r.clone(); caches.open(N).then(function (c) { c.put(e.request, k); }); }
    return r;
  }).catch(function () { return caches.match(e.request, { ignoreSearch: true }).then(function (r) { return r || caches.match('./'); }); }));
});
