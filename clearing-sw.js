importScripts("./mascot/save.js");

const page = new URL(self.registration.scope);
const assets = new URL("./mascot/", self.location);
// The art, scripts and styles are the same for /mascot/, /zh/mascot/ and /ko/mascot/, so the three registrations
// share one cache for them. Each page keeps its own offline copy in the pages cache, keyed by its address.
const prefix = "raskell-clearing-";
const assetCache = prefix + "assets-v2";
const pageCache = prefix + "pages-v2";
// The last page that came from the network, held until its files are cached, so it is not downloaded twice.
const stagedCache = prefix + "staged-v2";
function gameAsset(url) {
  if (url.origin !== page.origin) return false;
  const path = url.pathname;
  return (
    (path.startsWith(assets.pathname) && /\.(png|js|css|json)$/.test(path)) ||
    /^\/(site\.css|seijaku\.css|seijaku-[\w-]+\.js|js\/(mascot|companion)\.js)$/.test(path) ||
    /^\/(fonts\/[\w./-]+\.woff2?|brand\/raskell-(mark-ink\.svg|mascot\.png))$/.test(path)
  );
}
// A fingerprinted file (?h=...) never changes, so one copy is enough; a file without one is fetched again.
async function store(cache, href) {
  if (new URL(href).search && (await cache.match(href))) return;
  await cache.add(href);
}
async function prepare({ resources = [], required = [], manifest }) {
  const cache = await caches.open(assetCache);
  const manifestURL = new URL(manifest);
  if (!gameAsset(manifestURL)) return;
  const response = await fetch(manifestURL);
  if (!response.ok) return;
  const data = await response.clone().json();
  // Without these the clearing cannot run offline. Anything else the page happened to load is a bonus.
  const needed = new Set(required);
  needed.add(new URL("../fonts/fusion-pixel-clearing.woff2", assets).href);
  for (const name of [
    "berry.png",
    "forage.png",
    "field-items.png",
    "trail-food.png",
    "scenery.png",
    "trail-sprites.png",
    "paths.png",
    "foldout-paper.png",
    "foldout-ink.png",
    "foldout-shade.png",
    "foldout-paw.png",
    "satoyama.png",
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
    needed.add(new URL(name, assets).href);
  }
  for (const sheet of Object.values(data.sheets)) needed.add(new URL(sheet, manifestURL).href);
  const extra = new Set(resources.filter((href) => !needed.has(href)));
  const keep = (set) => [...set].filter((href) => gameAsset(new URL(href)));
  // One failed file must not stop the others from being cached.
  const [wanted] = await Promise.all(
    [keep(needed), keep(extra)].map((list) => Promise.allSettled(list.map((href) => store(cache, href)))),
  );
  await cache.put(manifestURL, response);
  // Publish the offline page only after its art, scripts and styles are all available. If one is missing, the
  // previous offline copy stays, and so do the files it needs (one older fingerprint per file is kept below).
  if (wanted.every((result) => result.status === "fulfilled")) {
    const staged = await caches.open(stagedCache);
    const fresh = (await staged.match(page.href)) || (await fetch(new Request(page.href, { cache: "reload" })));
    if (fresh.ok) await (await caches.open(pageCache)).put(page.href, fresh);
    await staged.delete(page.href);
  }
  // Keep one previous fingerprint per file for a tab still running the preceding build.
  const current = new Set([...needed, ...extra, manifestURL.href]);
  const older = new Set();
  for (const request of (await cache.keys()).reverse()) {
    const url = new URL(request.url);
    if (!url.search || current.has(url.href)) continue;
    if (older.has(url.pathname)) await cache.delete(request);
    older.add(url.pathname);
  }
}
self.addEventListener("install", (event) => event.waitUntil(self.skipWaiting()));
self.addEventListener("activate", (event) =>
  event.waitUntil(
    (async () => {
      // Start the page request while the worker boots, instead of after.
      await self.registration.navigationPreload?.enable().catch(() => {});
      // Caches from an earlier layout (raskell-clearing-v1:/mascot/ and the like) are no longer read.
      const ours = new Set([assetCache, pageCache, stagedCache]);
      for (const name of await caches.keys()) {
        if (name.startsWith(prefix) && !ours.has(name)) await caches.delete(name);
      }
      await self.clients.claim();
    })(),
  ),
);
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
  if (navigation) {
    event.respondWith(
      (async () => {
        try {
          const response = (await event.preloadResponse) || (await fetch(request));
          // Hold the fresh page until prepare() has cached the files it needs.
          if (response.ok && !response.redirected) {
            const copy = response.clone();
            event.waitUntil(caches.open(stagedCache).then((staged) => staged.put(page.href, copy)).catch(() => {}));
          }
          return response;
        } catch (error) {
          const hit = await (await caches.open(pageCache)).match(page.href);
          if (hit) return hit;
          throw error;
        }
      })(),
    );
    return;
  }
  event.respondWith(
    (async () => {
      const cache = await caches.open(assetCache);
      if (url.search) {
        const hit = await cache.match(request);
        if (hit) return hit;
      }
      try {
        const response = await fetch(request);
        if (response.ok) await cache.put(request, response.clone());
        return response;
      } catch (error) {
        const hit = await cache.match(request);
        if (hit) return hit;
        throw error;
      }
    })(),
  );
});
