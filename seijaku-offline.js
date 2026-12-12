// Registers seijaku-sw.js (offline = true under [extra.seijaku]) and tells it what it cannot learn by itself:
// the labels for its offline page in this page's language, and this page, which loaded before the worker could keep
// it. Then, once the page is idle, it asks for the search index, so the dialog opens at once on the next page.
(function () {
  var me = document.currentScript;
  if (!me || !("serviceWorker" in navigator) || !window.caches) { return; }
  var worker = me.getAttribute("data-worker"), scope = me.getAttribute("data-scope");
  var L = window.SEIJAKU_I18N || {};
  var texts = [
    "You are offline",
    "These pages are saved on this device and can be read without a connection.",
    "Nothing is saved yet. Pages you read while online are kept here for when the connection drops.",
    "Try again"
  ];
  var labels = {};
  texts.forEach(function (t) { if (L[t]) { labels[t] = L[t]; } });

  function tell(sw) {
    if (!sw) { return; }
    sw.postMessage({ type: "seijaku-labels", prefix: me.getAttribute("data-prefix").replace(/\/?$/, "/"), lang: document.documentElement.lang, site: me.getAttribute("data-site"), labels: labels });
    sw.postMessage({
      type: "seijaku-keep",
      page: location.href,
      assets: Array.prototype.map.call(document.querySelectorAll('link[rel="stylesheet"][href], script[src]'), function (el) { return el.href || el.src; })
    });
  }
  // A slow or metered connection is left alone: the index comes when the reader opens search.
  function warm() {
    var c = navigator.connection;
    if (c && (c.saveData || /2g/.test(c.effectiveType || ""))) { return; }
    var garden = document.querySelector("dialog.search [data-garden][data-src]");
    if (garden) { fetch(garden.getAttribute("data-src"), { credentials: "same-origin" }).catch(function () {}); }
  }

  addEventListener("load", function () {
    navigator.serviceWorker.register(worker, { scope: scope, updateViaCache: "none" }).then(function () {
      return navigator.serviceWorker.ready;
    }).then(function (registration) {
      tell(registration.active);
      (window.requestIdleCallback || function (f) { setTimeout(f, 2000); })(warm, { timeout: 8000 });
    }).catch(function () {});
  });
})();
