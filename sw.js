// v7: always fetch app files fresh (no HTTP cache); cache only as offline fallback.
const C = "speak-v8";
self.addEventListener("install", e => { self.skipWaiting(); });
self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== C) await caches.delete(k);
  await self.clients.claim();
  // pages opened by an older version reload once so the new version shows up without any manual step
  for (const c of await self.clients.matchAll({ type: "window" })) { try { c.navigate(c.url); } catch (e) { } }
})()));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: "no-store" }).then(r => { if (r.ok) { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
