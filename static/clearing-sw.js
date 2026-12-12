importScripts("./mascot/save.js");

const page = new URL(self.registration.scope);
const assets = new URL("./mascot/", self.location);
const cacheName = "raskell-clearing-v1:" + page.pathname;
function gameAsset(url) {
  if (url.origin !== page.origin) return false;
  const path = url.pathname;
  return (
    (path.startsWith(assets.pathname) && /\.(png|js|css|json)$/.test(path)) ||
    /^\/(site\.css|seijaku\.css|seijaku-[\w-]+\.js|js\/(mascot|companion)\.js)$/.test(path) ||
    /^\/(fonts\/[\w./-]+\.woff2?|brand\/raskell-(mark-ink\.svg|mascot\.png))$/.test(path)
  );
}
async function prepare({ resources, manifest }) {
  const cache = await caches.open(cacheName);
  const manifestURL = new URL(manifest);
  if (!gameAsset(manifestURL)) return;
  const response = await fetch(manifestURL);
  if (!response.ok) return;
  const data = await response.clone().json();
  const urls = new Set(resources);
  urls.add(new URL("../fonts/fusion-pixel-clearing.woff2", assets).href);
  for (const name of [
    "berry.png",
    "forage.png",
    "field-items.png",
    "pouch.png",
    "hearts.png",
    "menu-dial.png",
    "bubble-frame.png",
    "bubble-tails.png",
    "visitors.png",
    "ground-shadow.png",
    "clearing.png",
    "tanuki-still.png",
    "robot-still.png",
  ]) {
    urls.add(new URL(name, assets).href);
  }
  for (const sheet of Object.values(data.sheets)) urls.add(new URL(sheet, manifestURL).href);
  await Promise.all(
    [...urls]
      .filter((href) => gameAsset(new URL(href)))
      .map(async (href) => {
        if (!new URL(href).search || !(await cache.match(href))) await cache.add(href);
      }),
  );
  await cache.put(manifestURL, response);
  // Publish the offline page only after its art, scripts and styles are available.
  await cache.add(new Request(page.href, { cache: "reload" }));
  // Keep one previous fingerprint per file for a tab still running the preceding build.
  urls.add(manifestURL.href);
  const older = new Set();
  for (const request of (await cache.keys()).reverse()) {
    const url = new URL(request.url);
    if (!url.search || urls.has(url.href)) continue;
    if (older.has(url.pathname)) await cache.delete(request);
    older.add(url.pathname);
  }
}
self.addEventListener("install", (event) => event.waitUntil(self.skipWaiting()));
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));
self.addEventListener("message", (event) => {
  if (!event.source?.url || !event.source.url.startsWith(page.href)) return;
  if (event.data?.type === "prepare") event.waitUntil(prepare(event.data).catch(() => {}));
  if (event.data?.type === "save" && Number.isFinite(event.data.state?.updated)) {
    event.waitUntil(self.RaskellClearingSave.write(event.data.state).catch(() => {}));
  }
});
self.addEventListener("fetch", (event) => {
  const request = event.request,
    url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== page.origin) return;
  const navigation = request.mode === "navigate" && url.pathname === page.pathname;
  if (!navigation && !gameAsset(url)) return;
  event.respondWith(
    (async () => {
      const cache = await caches.open(cacheName);
      const key = navigation ? page.href : request;
      if (!navigation && url.search) {
        const hit = await cache.match(key);
        if (hit) return hit;
      }
      try {
        const response = await fetch(request);
        if (!navigation && response.ok) await cache.put(key, response.clone());
        return response;
      } catch (error) {
        const hit = await cache.match(key);
        if (hit) return hit;
        throw error;
      }
    })(),
  );
});
