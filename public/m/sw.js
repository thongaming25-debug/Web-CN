// Jen-Z Staff service worker (scope /m/). Network only: staff data must always
// be live, so nothing is cached. It exists so the app is installable.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
