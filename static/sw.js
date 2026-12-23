// The blog used to have an offline mode (gatsby-plugin-offline). Browsers that
// still have it load this file on their next visit: it deletes the saved copy,
// switches the offline mode off and reloads the page once.
// Can be deleted some months after 2026-12.
self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', event => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.map(key => caches.delete(key)));
      indexedDB.deleteDatabase('keyval-store');
      await self.registration.unregister();
      const pages = await self.clients.matchAll({ type: 'window' });
      pages.forEach(page => page.navigate(page.url));
    })()
  );
});
