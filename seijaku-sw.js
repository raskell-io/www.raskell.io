// seijaku's service worker, switched on with offline = true under [extra.seijaku] and registered by
// seijaku-offline.js. It does three things, and nothing that leaves your own site:
//
// 1. Search data: the search page the dialog reads its index from, the full-text index, and the search library
//    are answered from the cache at once and refreshed in the background, so the dialog opens instantly and
//    still searches offline.
// 2. Offline reading: pages load from the network as usual; the last ones read are kept on the device, and
//    without a connection a kept page is shown, or a short page listing what is kept.
// 3. The map: the map page that local maps load their graph from is treated like the search data.
//
// A worker with a narrower scope (such as a game under /mascot/) keeps control of its own pages.

const VERSION = "v1";
const PREFIX = "seijaku-";
const CACHES = {
  pages: PREFIX + "pages-" + VERSION, // pages read, newest last
  data: PREFIX + "data-" + VERSION, // pages and files fetched by scripts: the search index, the map's graph
  assets: PREFIX + "assets-" + VERSION, // styles, scripts, fonts
  images: PREFIX + "images-" + VERSION, // pictures in pages, so a kept page is not full of holes
  meta: PREFIX + "meta-" + VERSION, // interface labels for the offline page, one entry per language
};
const LIMITS = { pages: 50, data: 24, assets: 200, images: 250 };
// Script-fetched data younger than this is not checked again, so every page view does not refetch the index.
const FRESH_MS = 10 * 60 * 1000;
// When a kept copy exists, a page that takes longer than this to arrive is shown from the device instead.
const PATIENCE_MS = 6000;

const scope = new URL(self.registration.scope);
const STAMP = "x-seijaku-stored";

self.addEventListener("install", (event) => event.waitUntil(self.skipWaiting()));
self.addEventListener("activate", (event) =>
  event.waitUntil(
    (async () => {
      await self.registration.navigationPreload?.enable().catch(() => {});
      // Remove this worker's caches from an earlier version; leave everyone else's alone.
      const ours = new Set(Object.values(CACHES));
      for (const name of await caches.keys()) {
        if (name.startsWith(PREFIX) && !ours.has(name)) await caches.delete(name);
      }
      await self.clients.claim();
    })(),
  ),
);

// Messages from the page: the labels for the offline page in its language, and the page that was loaded before the
// worker took over, with its styles and scripts, so even the first page read can be read again offline.
const ours = (href) => {
  try {
    const url = new URL(href, scope);
    return url.origin === scope.origin && url.pathname.startsWith(scope.pathname) ? url : null;
  } catch {
    return null;
  }
};
self.addEventListener("message", (event) => {
  const data = event.data;
  if (data?.type === "seijaku-labels" && typeof data.prefix === "string" && ours(data.prefix)) {
    const body = JSON.stringify({ prefix: data.prefix, lang: data.lang, site: data.site, labels: data.labels });
    event.waitUntil(
      caches.open(CACHES.meta).then((cache) =>
        cache.put(ours(data.prefix).href, new Response(body, { headers: { "content-type": "application/json" } })),
      ),
    );
  }
  if (data?.type === "seijaku-keep") {
    event.waitUntil(
      (async () => {
        const url = ours(data.page);
        if (url && !(await (await caches.open(CACHES.pages)).match(pageKey(url)))) {
          const response = await fetch(url.href);
          if (keepable(response)) await put(CACHES.pages, pageKey(url), response, LIMITS.pages);
        }
        for (const href of Array.isArray(data.assets) ? data.assets.slice(0, 40) : []) {
          const asset = ours(href);
          if (!asset || !asset.searchParams.has("h")) continue;
          const cache = await caches.open(CACHES.assets);
          if (await cache.match(asset.href)) continue;
          const response = await fetch(asset.href);
          if (response.ok) await put(CACHES.assets, asset.href, response, LIMITS.assets);
        }
      })().catch(() => {}),
    );
  }
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  if (request.mode === "navigate") return event.respondWith(page(event, url));
  if (request.headers.has("range")) return;
  const fingerprinted = url.searchParams.has("h");
  const dest = request.destination;
  // fetch() from a script: the search page, the map page, JSON files.
  if (dest === "") return event.respondWith(data(event, request));
  if (dest === "style" || dest === "script" || dest === "font") {
    return event.respondWith(fingerprinted ? cacheFirst(event, request, CACHES.assets) : refreshed(event, request, CACHES.assets, 0, LIMITS.assets));
  }
  if (dest === "image") return event.respondWith(refreshed(event, request, CACHES.images, FRESH_MS, LIMITS.images));
});

// Pages: from the network, kept on the way through; from the device when the network fails or dawdles.
async function page(event, url) {
  const key = pageKey(url);
  const kept = await (await caches.open(CACHES.pages)).match(key);
  const network = (async () => {
    const response = (await event.preloadResponse) || (await fetch(event.request));
    if (keepable(response)) {
      const copy = response.clone();
      event.waitUntil(put(CACHES.pages, key, copy, LIMITS.pages).catch(() => {}));
    }
    return response;
  })();
  if (!kept) {
    try {
      return await network;
    } catch (error) {
      return offlinePage(url);
    }
  }
  // With a kept copy: wait for the network a while, then show the copy and let the network finish the update.
  event.waitUntil(network.catch(() => {}));
  const late = new Promise((resolve) => setTimeout(() => resolve(null), PATIENCE_MS));
  try {
    const response = await Promise.race([network, late]);
    // A server error is no better than the copy on the device.
    return response && response.status < 500 ? response : kept;
  } catch (error) {
    return kept;
  }
}
function pageKey(url) {
  // One copy per page: /search/?q=x and /search/ are the same page.
  return url.origin + url.pathname;
}
function keepable(response) {
  return (
    response.ok &&
    !response.redirected &&
    (response.headers.get("content-type") || "").includes("text/html") &&
    !/no-store/.test(response.headers.get("cache-control") || "")
  );
}

// Script-fetched data: answered from the device at once, refreshed in the background when it is older than
// FRESH_MS. The first request goes to the network.
function data(event, request) {
  return refreshed(event, request, CACHES.data, FRESH_MS, LIMITS.data);
}
async function refreshed(event, request, name, freshFor, limit) {
  const cache = await caches.open(name);
  const hit = await cache.match(request);
  const update = fetch(request).then(async (response) => {
    if (response.ok && response.type === "basic") await put(name, request, response.clone(), limit);
    return response;
  });
  if (hit) {
    const age = Date.now() - Number(hit.headers.get(STAMP) || 0);
    if (age >= freshFor) event.waitUntil(update.catch(() => {}));
    return hit;
  }
  return update;
}

// Fingerprinted files (?h=...) never change: one download each. Older fingerprints of the same file are dropped.
async function cacheFirst(event, request, name) {
  const cache = await caches.open(name);
  const hit = await cache.match(request);
  if (hit) return hit;
  const response = await fetch(request);
  if (response.ok && response.type === "basic") {
    const copy = response.clone();
    event.waitUntil(
      (async () => {
        const url = new URL(request.url);
        for (const old of await cache.keys()) {
          const o = new URL(old.url);
          if (o.pathname === url.pathname && o.searchParams.has("h") && o.href !== url.href) await cache.delete(old);
        }
        await put(name, request, copy, LIMITS.assets);
      })().catch(() => {}),
    );
  }
  return response;
}

// Store a response with the time it was stored, newest last, and keep the cache under its limit.
async function put(name, key, response, limit) {
  const cache = await caches.open(name);
  const headers = new Headers(response.headers);
  headers.set(STAMP, String(Date.now()));
  const body = await response.blob();
  await cache.delete(key);
  await cache.put(key, new Response(body, { status: response.status, statusText: response.statusText, headers }));
  if (!limit) return;
  const keys = await cache.keys();
  for (const old of keys.slice(0, Math.max(0, keys.length - limit))) await cache.delete(old);
}

// Without a connection and without a kept copy: a short page in the reader's language listing the kept pages.
async function offlinePage(url) {
  const meta = await caches.open(CACHES.meta);
  // The labels of the language whose prefix matches the address best (/zh/ before /).
  let labels = {};
  let prefix = scope.pathname;
  for (const request of await meta.keys()) {
    const p = new URL(request.url).pathname;
    if (url.pathname.startsWith(p) && p.length >= prefix.length) {
      const stored = await (await meta.match(request)).json().catch(() => null);
      if (stored) {
        labels = stored;
        prefix = p;
      }
    }
  }
  const t = (text) => labels.labels?.[text] || text;
  const pages = await caches.open(CACHES.pages);
  const items = [];
  for (const request of (await pages.keys()).reverse()) {
    const path = new URL(request.url).pathname;
    // Pages in this language first; English pages are kept in a translated garden too, so list them as well.
    const html = await (await pages.match(request)).text();
    // The title as the page wrote it (entities included), with any stray markup made harmless.
    let title = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || "").trim().replace(/</g, "&lt;");
    // The site's name is on every title; the address under each entry tells the pages apart.
    if (labels.site) {
      const site = esc(labels.site);
      title = title === site ? "" : title.replace(new RegExp("\\s*[|\\u00b7\\u2013-]\\s*" + site.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "$"), "");
    }
    items.push({ path, title, here: path.startsWith(prefix) });
  }
  items.sort((a, b) => Number(b.here) - Number(a.here));
  const list = items.length
    ? `<p>${esc(t("These pages are saved on this device and can be read without a connection."))}</p><ul>${items
        .map((i) => `<li><a href="${esc(i.path)}">${i.title || esc(labels.site || i.path)}</a><small>${esc(decodeURI(i.path))}</small></li>`)
        .join("")}</ul>`
    : `<p>${esc(t("Nothing is saved yet. Pages you read while online are kept here for when the connection drops."))}</p>`;
  const body = `<!doctype html><html lang="${esc(labels.lang || "en")}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<title>${esc(t("You are offline"))}${labels.site ? " · " + esc(labels.site) : ""}</title>
<style>
:root { color-scheme: light dark; --bg: #f6f4ef; --fg: #1c1d1b; --muted: #5d615b; --link: #2f5d50; }
@media (prefers-color-scheme: dark) { :root { --bg: #111312; --fg: #e8e6e1; --muted: #a4a8a1; --link: #8fc2ad; } }
body { margin: 0; background: var(--bg); color: var(--fg); font: 1.05rem/1.6 system-ui, sans-serif; }
main { max-width: 38rem; margin: 0 auto; padding: 3rem 1.25rem; }
h1 { font-size: 1.6rem; margin: 0 0 .5rem; } p { color: var(--muted); }
ul { padding: 0; list-style: none; } li { margin: .6rem 0; } a { color: var(--link); }
small { display: block; color: var(--muted); font-size: .8rem; }
button { font: inherit; padding: .45rem 1rem; border-radius: 999px; border: 1px solid currentColor; background: none; color: var(--fg); cursor: pointer; }
</style></head><body><main>
<h1>${esc(t("You are offline"))}</h1>
${list}
<p><button type="button" onclick="location.reload()">${esc(t("Try again"))}</button></p>
</main></body></html>`;
  return new Response(body, { status: 503, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
}
function esc(s) {
  return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
}
