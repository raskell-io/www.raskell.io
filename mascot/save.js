// Shared by the page and the service worker. An IndexedDB transaction survives the worker going idle.
(() => {
  const key = "raskell-clearing-visit";
  let opening,
    clock = 0;
  function database() {
    if (!opening)
      opening = new Promise((resolve, reject) => {
        const request = indexedDB.open("raskell-clearing", 1);
        request.onupgradeneeded = () => request.result.createObjectStore("game");
        request.onsuccess = () => {
          const db = request.result;
          db.onversionchange = () => {
            db.close();
            opening = null;
          };
          resolve(db);
        };
        request.onerror = () => reject(request.error);
        request.onblocked = () => reject(new Error("Clearing save is busy"));
      }).catch((error) => {
        opening = null;
        throw error;
      });
    return opening;
  }
  function combine(a, b) {
    if (!Number.isFinite(a?.updated) || !Array.isArray(a.found)) a = null;
    if (!Number.isFinite(b?.updated) || !Array.isArray(b.found)) b = null;
    if (!a) return b;
    if (!b) return a;
    const latest = a.updated > b.updated ? a : b;
    return { ...latest, found: [...new Set([...(a.found || []), ...(b.found || [])])], codex: album(a.codex, b.codex) };
  }
  // The album only grows: shelves are unions, and a sticker keeps the first day it was found.
  function album(a, b) {
    const result = {};
    for (const shelf of ["items", "friends", "thoughts", "moods", "postcards", "outings", "conversations", "picnics"]) {
      const list = [a?.[shelf], b?.[shelf]].flatMap((v) => (Array.isArray(v) ? v.filter((x) => typeof x === "string") : []));
      result[shelf] = [...new Set(list)];
    }
    result.stickers = {};
    for (const source of [a?.stickers, b?.stickers]) {
      if (!source || typeof source !== "object") continue;
      for (const [id, day] of Object.entries(source)) {
        if (typeof day !== "string") continue;
        if (!result.stickers[id] || day < result.stickers[id]) result.stickers[id] = day;
      }
    }
    return result;
  }
  function local() {
    try {
      return JSON.parse(localStorage.getItem(key));
    } catch {
      return null;
    }
  }
  async function load() {
    let stored;
    try {
      const db = await database();
      stored = await new Promise((resolve, reject) => {
        const request = db.transaction("game").objectStore("game").get("visit");
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      });
    } catch {}
    const state = combine(stored, local());
    clock = Math.max(clock, state?.updated || 0);
    return state;
  }
  async function write(state) {
    const db = await database();
    return new Promise((resolve, reject) => {
      const tx = db.transaction("game", "readwrite");
      const store = tx.objectStore("game"),
        request = store.get("visit");
      request.onsuccess = () => store.put(combine(request.result, state), "visit");
      tx.oncomplete = resolve;
      tx.onabort = () => reject(tx.error);
    });
  }
  function save(snapshot) {
    const prior = local();
    clock = Math.max(Date.now(), clock + 1, (prior?.updated || 0) + 1);
    const state = combine(prior, { ...snapshot, version: 1, updated: clock });
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {}
    const worker = navigator.serviceWorker?.controller;
    if (worker && new URL(worker.scriptURL).pathname.endsWith("/clearing-sw.js")) {
      try {
        worker.postMessage({ type: "save", state });
        return;
      } catch {}
    }
    write(state).catch(() => {});
  }
  self.RaskellClearingSave = { load, save, write };

  if (typeof document === "undefined") return;
  const dialog = document.getElementById("tanuki-clearing");
  if (!dialog) return;
  // Only the clearing itself is kept offline: hide the links to other pages while there is no connection.
  const connection = () => dialog.toggleAttribute("data-offline", !navigator.onLine);
  addEventListener("online", connection);
  addEventListener("offline", connection);
  connection();
  if (!("serviceWorker" in navigator)) return;
  // Use a separate narrow registration for /mascot/, /zh/mascot/ and /ko/mascot/.
  navigator.serviceWorker
    .register(dialog.dataset.worker, { scope: new URL("./", location.href).href, updateViaCache: "none" })
    .then(() => navigator.serviceWorker.ready)
    .then(async (registration) => {
      await document.fonts?.ready;
      // The worker publishes the offline page only once everything in `required` is cached.
      const required = [
        ...Array.from(
          document.querySelectorAll('script[src], link[rel="stylesheet"]'),
          (el) => el.src || el.href,
        ),
        dialog.querySelector("[data-terrain]").dataset.terrain,
        dialog.querySelector("[data-objects]").dataset.objects,
        dialog.querySelector("[data-paths]").dataset.paths,
        dialog.querySelector("[data-trail-sprites]").dataset.trailSprites,
        dialog.querySelector("[data-scenery]").dataset.scenery,
        dialog.querySelector("[data-friends]").dataset.friends,
      ];
      const resources = performance.getEntriesByType("resource").map((entry) => entry.name);
      const manifest = document.querySelector("script[data-sprites]").dataset.sprites;
      registration.active?.postMessage({ type: "prepare", required, resources, manifest });
    })
    .catch(() => {});
})();
