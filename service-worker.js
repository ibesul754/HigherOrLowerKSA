const scope = self.registration.scope;
const prefix = 'higher-lower-' + scope;
const CACHE_NAME = prefix + 'v2.5';
const shell = [
  './',
  'index.html',
  'style.css',
  'game.js',
  'config.js',
  'ranking.js',
  'data.json',
  'arabic.woff2',
  'latin.woff2',
  'logo.svg',
  'land.svg',
  'icon-192.png',
  'icon-512.png',
  'manifest.json',
];
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) =>
        cache.addAll(shell.map((path) => new Request(new URL(path, scope), { cache: 'reload' }))),
      )
      .then(() => self.skipWaiting()),
  );
});
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) {
        if (key.startsWith(prefix) && key !== CACHE_NAME) await caches.delete(key);
      }
      await self.clients.claim();
    })(),
  );
});
self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(scope)) return;
  const asset = request.url.startsWith(scope + 'assets/images/');
  if (
    !asset &&
    request.mode !== 'navigate' &&
    !shell.some((path) => request.url === new URL(path, scope).href)
  )
    return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      if (asset) {
        const hit = await cache.match(request);
        if (hit) return hit;
      }
      try {
        const response = await fetch(request, { cache: 'no-cache' });
        if (response.ok && response.type === 'basic') {
          const key = request.mode === 'navigate' ? scope : request;
          await cache.put(key, response.clone()).catch(() => {});
        }
        if (response.ok || response.status < 500) return response;
      } catch {}
      const fallback = await cache.match(request.mode === 'navigate' ? scope : request);
      if (fallback) return fallback;
      if (asset)
        return new Response('<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/>', {
          headers: { 'Content-Type': 'image/svg+xml' },
        });
      return Response.error();
    })(),
  );
});
