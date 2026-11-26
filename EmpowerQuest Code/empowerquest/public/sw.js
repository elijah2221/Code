const cacheName = "empowerquest-v1";

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    const page = await fetch("/", { cache: "reload" });
    if (!page.ok) throw new Error("Could not cache the homepage");
    const html = await page.clone().text();
    const assets = [...html.matchAll(/(?:src|href)="(\/_next\/static\/[^"]+)"/g)]
      .map((match) => match[1]);
    await cache.addAll([...new Set(assets), "/icon-192.png", "/icon-512.png", "/manifest.webmanifest"]);
    await cache.put("/", page);
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key.startsWith("empowerquest-") && key !== cacheName)
      .map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  if (request.mode === "navigate" && url.pathname === "/") {
    event.respondWith(fetch(request).catch(async () =>
      (await caches.match("/")) ?? Response.error()
    ));
    return;
  }

  if (url.pathname.startsWith("/_next/static/") || /^\/icon-(192|512)\.png$/.test(url.pathname)) {
    event.respondWith((async () => {
      const cached = await caches.match(request);
      if (cached) return cached;
      const response = await fetch(request);
      if (response.ok) {
        const cache = await caches.open(cacheName);
        await cache.put(request, response.clone());
      }
      return response;
    })());
  }
});
