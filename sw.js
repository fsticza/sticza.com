// The Nuxt 2 version of this site registered a caching service worker at /sw.js.
// This one replaces it in returning visitors' browsers: it drops the old caches
// and unregisters itself. Nothing registers it any more. Keep the file and its
// URL, because a browser that gets a 404 here can keep the old worker.
self.addEventListener('install', () => {
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.map(key => caches.delete(key))))
      .then(() => self.registration.unregister())
  )
})
