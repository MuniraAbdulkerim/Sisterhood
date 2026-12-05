// Offline cache for the app shell only. Never cache anything that talks to the server.
var C = 'sisterhood-v2';
var FILES = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'];
var LIVE = ['/chat', '/safety', '/opportunities', '/admin', '/health'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(C).then(function (c) {
    // one missing file must not break the whole install
    return Promise.all(FILES.map(function (f) { return c.add(f).catch(function () {}); }));
  }));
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
  if (e.request.method !== 'GET' || u.origin !== self.location.origin) return;
  for (var i = 0; i < LIVE.length; i++) {
    if (u.pathname.indexOf(LIVE[i]) === 0) return;   // always go to the network, never a stale copy
  }
  e.respondWith(
    fetch(e.request).then(function (res) {
      if (res && res.ok && res.type === 'basic') {
        var cp = res.clone();
        caches.open(C).then(function (c) { c.put(e.request, cp); });
      }
      return res;
    }).catch(function () {
      return caches.match(e.request).then(function (r) { return r || caches.match('index.html'); });
    })
  );
});