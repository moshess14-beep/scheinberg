// לוח השנה של משפחת שינברג: תמיד קודם מהרשת (כך כל שינוי באתר מגיע מיד), ומהזיכרון רק כשאין אינטרנט.
// הנתונים עצמם (הגיליון) לא עוברים כאן בכלל, ותמיד נקראים מהענן.
const C = "scheinberg-v1";
self.addEventListener("install", e => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then(r => { if (r.ok) { const c = r.clone(); caches.open(C).then(k => k.put(e.request, c)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match("./"))));
});
