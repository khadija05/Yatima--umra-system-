const CACHE = "yatima-umra-v1";
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(["/index.html"])));
  self.skipWaiting();
});
self.addEventListener("activate", e => e.waitUntil(clients.claim()));
self.addEventListener("fetch", e => {
  if (e.request.url.includes("onrender.com")) return;
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
