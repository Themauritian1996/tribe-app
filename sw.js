// Cache hors ligne (build 71dce269) : réseau d'abord, cache en secours.
const CACHE = "tribe-71dce269";
const FILES = ["./","index.html","css/app.css?v=c9e021bc","manifest.webmanifest","icon-192.png","icon-512.png","firebase-config.js","js/app.bundle.js?v=bbd21bbc","js/cloud.js?v=60f414e8"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).catch(()=>{})); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.hostname.includes("googleapis.com") && !u.hostname.startsWith("fonts")) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok && (u.origin === location.origin || u.hostname.includes("gstatic") || u.hostname.includes("fonts"))) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)).catch(()=>{}); } return r; }).catch(() => caches.match(e.request)));
});
