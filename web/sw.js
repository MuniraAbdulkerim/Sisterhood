var C = 'sisterhood-v2';
var FILES = ['./', 'index.html', 'disguise.js', 'disguise.css',
  'manifest-calculator.webmanifest', 'manifest-weather.webmanifest', 'manifest-notes.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png',
  'icons/calculator-192.png', 'icons/calculator-512.png',
  'icons/weather-192.png', 'icons/weather-512.png',
  'icons/notes-192.png', 'icons/notes-512.png'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(C).then(function (c) { return c.addAll(FILES); }));
  self.skipWaiting();
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (k) {
    return Promise.all(k.filter(function (x) { return x !== C; }).map(function (x) { return caches.delete(x); }));
  }));
  self.clients.claim();
});
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  /* API calls are never cached: a stale /safety/status answer could say "armed" when it is not */
  if (e.request.method !== 'GET' || u.pathname.indexOf('/chat') === 0 || u.pathname.indexOf('/safety') === 0) return;
  e.respondWith(
    fetch(e.request).then(function (res) {
      var cp = res.clone();
      caches.open(C).then(function (c) { c.put(e.request, cp); });
      return res;
    }).catch(function () {
      return caches.match(e.request, { ignoreSearch: true }).then(function (r) { return r || caches.match('index.html'); });
    })
  );
});
