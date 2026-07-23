/* 오늘의 할일 — service worker (offline app shell + runtime cache) */
var CACHE = 'oneul-v2';
var PRECACHE = [
  './', './index.html', './recommendations.json', './manifest.webmanifest',
  './assets/icons/icon-192.png', './assets/icons/icon-512.png', './assets/icons/icon-maskable-512.png',
  './assets/characters/character-a.png', './assets/characters/character-b.png', './assets/characters/character-c.png',
  './assets/characters/states/character-a-reading.png',
  './assets/characters/states/character-a-workout.png',
  './assets/characters/states/character-a-daily.png',
  './assets/characters/states/character-a-rest.png',
  './assets/characters/states/character-a-work.png',
  './assets/characters/states/character-b-reading.png',
  './assets/characters/states/character-b-workout.png',
  './assets/characters/states/character-b-daily.png',
  './assets/characters/states/character-b-rest.png',
  './assets/characters/states/character-b-work.png',
  './assets/characters/states/character-c-reading.png',
  './assets/characters/states/character-c-workout.png',
  './assets/characters/states/character-c-daily.png',
  './assets/characters/states/character-c-rest.png',
  './assets/characters/states/character-c-work.png',
  './assets/sfx/click1.wav', './assets/sfx/rollover3.wav', './assets/sfx/switch18.wav'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE)
      .then(function (c) { return Promise.all(PRECACHE.map(function (u) { return c.add(u).catch(function () {}); })); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (keys) { return Promise.all(keys.map(function (k) { if (k !== CACHE) return caches.delete(k); })); })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url;
  try { url = new URL(req.url); } catch (_) { return; }

  // never touch API traffic (admin panel commits to GitHub) — always hit the network
  if (url.hostname === 'api.github.com') return;

  // App shell + recommendations: network-first so updates land, cache fallback for offline.
  var isDoc = req.mode === 'navigate' || url.pathname === '/' || url.pathname === '/index.html';
  var isRecs = url.pathname === '/recommendations.json';
  if (isDoc || isRecs) {
    e.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
        return res;
      }).catch(function () {
        return caches.match(req).then(function (m) { return m || caches.match('./index.html'); });
      })
    );
    return;
  }

  // Everything else (local assets, CDN libs, fonts): cache-first, then network (and cache it).
  e.respondWith(
    caches.match(req).then(function (m) {
      if (m) return m;
      return fetch(req).then(function (res) {
        if (res && (res.ok || res.type === 'opaque')) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () { return m; });
    })
  );
});
