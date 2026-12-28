const CACHE_NAME = "ek-party-pwa-v23";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon.png",
  "./cards/alter_future.png", "./cards/attack.png", "./cards/cat_beard.png", "./cards/cat_feral.png", "./cards/cat_potato.png", "./cards/cat_rainbow.png", "./cards/cat_taco.png", "./cards/cat_watermelon.png", "./cards/defuse.png", "./cards/draw_bottom.png", "./cards/exploding_kitten.png", "./cards/favor.png", "./cards/nope.png", "./cards/see_future.png", "./cards/shuffle.png", "./cards/skip.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = event.request.url;
  if (url.includes("firebaseio.com")) return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        const clone = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone)).catch(() => {});
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
