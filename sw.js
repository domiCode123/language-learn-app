'use strict';
const CACHE_NAME = 'nihongo-pwa-v138';
const CACHE_PREFIX = 'nihongo-pwa-';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './lang-de.js',
  './lang-en.js',
  './en-vocab.js',
  './en-content1.js',
  './data-core.js',
  './data-vocab.js',
  './app-practice.js',
  './app-games.js',
  './app-ui.js',
  './manifest.webmanifest',
  './icon.svg',
  './icon-180.png',
  './icon-192.png',
  './icon-512.png',
  './icons/manifest-lavender.webmanifest',
  './icons/manifest-matcha.webmanifest',
  './icons/manifest-midnight.webmanifest',
  './icons/manifest-pastelPink.webmanifest',
  './icons/manifest-peach.webmanifest',
  './icons/manifest-sakura.webmanifest',
  './icons/manifest-sky.webmanifest',
  './icons/icon-lavender-180.png',
  './icons/icon-lavender-192.png',
  './icons/icon-lavender-512.png',
  './icons/icon-matcha-180.png',
  './icons/icon-matcha-192.png',
  './icons/icon-matcha-512.png',
  './icons/icon-midnight-180.png',
  './icons/icon-midnight-192.png',
  './icons/icon-midnight-512.png',
  './icons/icon-pastelPink-180.png',
  './icons/icon-pastelPink-192.png',
  './icons/icon-pastelPink-512.png',
  './icons/icon-peach-180.png',
  './icons/icon-peach-192.png',
  './icons/icon-peach-512.png',
  './icons/icon-sakura-180.png',
  './icons/icon-sakura-192.png',
  './icons/icon-sakura-512.png',
  './icons/icon-sky-180.png',
  './icons/icon-sky-192.png',
  './icons/icon-sky-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.all(
        ASSETS.map(async (asset) => {
          const req = new Request(asset, { cache: 'reload' });
          const res = await fetch(req);
          if (!res || !res.ok) throw new Error(`Precache failed for ${asset}: ${res ? res.status : 'no response'}`);
          await cache.put(asset, res.clone());
        })
      )
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(CACHE_PREFIX) && k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const cached = await cache.match(req);
      if (cached) return cached;
      try {
        const res = await fetch(req);
        if (res && res.status === 200 && res.type === 'basic') {
          cache.put(req, res.clone()).catch(() => {});
        }
        return res;
      } catch {
        if (req.mode === 'navigate') {
          const fallback = await cache.match('./index.html') || await cache.match('./');
          if (fallback) return fallback;
        }
        return new Response('', { status: 503, statusText: 'Offline' });
      }
    })
  );
});
