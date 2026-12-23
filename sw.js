// v7: always fetch app files fresh (no HTTP cache); cache only as offline fallback.
const C = "speak-v119";
self.addEventListener("install", e => { self.skipWaiting(); });
// word pictures keep a cache of their own: a picture's file name changes whenever the picture does, so a stored one is never out of date.
// It survives app updates, and holds the PICS most recently added so that a phone is not filled up.
// (kept away from the version line above, which every release rewrites)
const P = "speak-pics", PICS = 600;
self.addEventListener("activate", e => e.waitUntil((async () => {
  const old = (await caches.keys()).filter(k => k !== C && k !== P);
  for (const k of old) await caches.delete(k);
  await self.clients.claim();
  // pages opened by an older version reload once so the new version shows up without any manual step (a first visit has nothing old, so it is left alone)
  if (old.length) for (const c of await self.clients.matchAll({ type: "window" })) { try { c.navigate(c.url); } catch (e) { } }
})()));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  if (u.pathname.includes("/img/w/")) return e.respondWith((async () => {
    const c = await caches.open(P), hit = await c.match(e.request);
    if (hit) return hit;
    const r = await fetch(e.request);
    if (r.ok) try { await c.put(e.request, r.clone()); const ks = await c.keys(); for (const k of ks.slice(0, Math.max(ks.length - PICS, 0))) c.delete(k); } catch (x) { /* storage is full: the picture is still shown, it is just not kept */ }
    return r;
  })());
  e.respondWith(fetch(e.request, { cache: "no-store" }).then(r => { if (r.ok) { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
