// The first Fiwo website kept itself in the browser with a service worker at this address.
// This one replaces it: it empties those caches (the 63 MB voice too), removes itself and reloads the open pages.
// It touches caches only. Saved progress lives elsewhere and stays.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil((async () => {
  for (const name of await caches.keys()) if (name.startsWith('fiwo-')) await caches.delete(name);
  await self.clients.claim();
  await self.registration.unregister();
  for (const page of await self.clients.matchAll({ type: 'window' })) page.navigate(page.url).catch(() => {});
})()));
