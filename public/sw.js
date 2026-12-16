// Only the public offline page is stored. Session and API traffic stays network-only.
const cacheName = 'gymhack-offline-v1';
const fallback = '/offline.html';

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.add(fallback)));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(names => Promise.all(
    names.filter(name => name.startsWith('gymhack-offline-') && name !== cacheName)
      .map(name => caches.delete(name))
  )));
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.mode !== 'navigate' || request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(fetch(request).catch(async () =>
    (await caches.match(fallback, { cacheName })) || Response.error()
  ));
});
