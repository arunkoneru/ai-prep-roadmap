// Service worker: makes the app installable and usable offline.
// Network first (so updates show up right away), cached copy when offline.
const CACHE = "aiprep-v2";
const SHELL = ["/", "/index.html", "/styles.css", "/app.js", "/roadmap-data.js", "/manifest.webmanifest", "/icons/logo.svg", "/icons/icon-192.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).catch(() => {}).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== location.origin) return;
  if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/.auth/")) return;
  e.respondWith(
    fetch(e.request).then(res => {
      // Only cache real content, never login redirects.
      if (res.ok && !res.redirected && res.type === "basic") {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
      }
      return res;
    }).catch(() => caches.match(e.request).then(r => r || caches.match("/index.html")))
  );
});
