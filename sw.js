// Optional offline cache: network first, falls back to the last good copy when the gym wifi is bad.
const C = 'coach-v3';
self.addEventListener('install', (e) => { self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== C).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then((res) => { const copy = res.clone(); caches.open(C).then((c) => c.put(e.request, copy)); return res; }).catch(() => caches.match(e.request).then((m) => m || caches.match('./index.html') || caches.match('./'))));
});
