// Smriti phone app: keeps the opening screen and icons on the phone so the app starts instantly.
// Notes themselves always come live from Google (nothing private is stored here).
const CACHE = 'smriti-shell-v2';
const FILES = ['./', './index.html', './manifest.webmanifest', './icons/smriti-192.png', './icons/smriti-512.png',
  './icons/smriti-maskable-192.png', './icons/smriti-maskable-512.png', './icons/smriti-180.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin || e.request.method !== 'GET') return; // Google's pages are never touched
  e.respondWith(
    fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});
