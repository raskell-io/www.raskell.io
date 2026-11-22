// Cover charts (templates/shortcodes/cover_chart.html): a click on a cover opens an overlay with the larger
// artwork and the facts of that entry, read from the data attributes on its link. Left and right step through
// the chart, Escape or a click outside closes, and the address keeps the open entry (#<chart>-<title>), so an
// entry can be linked. Without this script each cover links to its row in the table under the chart.
(function () {
  var charts = document.querySelectorAll("[data-cover-chart]");
  if (!charts.length || typeof HTMLDialogElement !== "function") { return; }
  var L = window.SEIJAKU_I18N || {};
  var t = function (s) { return L[s] || s; };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var dlg = null, items = [], at = -1, keys = [], labels = [], base = "", opener = null;

  function build() {
    dlg = document.createElement("dialog");
    dlg.className = "cc-dialog";
    dlg.innerHTML =
      '<button type="button" class="cc-dialog__close" data-act="close" aria-label="' + esc(t("Close")) + '"><svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 4l8 8M12 4l-8 8"/></svg></button>' +
      '<div class="cc-dialog__art"></div>' +
      '<div class="cc-dialog__body"><p class="cc-dialog__count"></p><h3 class="cc-dialog__title"></h3><dl class="cc-dialog__facts"></dl><p class="cc-dialog__note"></p><p class="cc-dialog__more"></p>' +
      '<p class="cc-dialog__nav"><button type="button" data-act="prev">\u2190 ' + esc(t("Previous")) + '</button><button type="button" data-act="next">' + esc(t("Next")) + " \u2192</button></p></div>";
    document.body.appendChild(dlg);
    dlg.addEventListener("click", function (e) {
      var b = e.target.closest("[data-act]");
      if (b) { var a = b.getAttribute("data-act"); if (a === "close") { dlg.close(); } else { show(at + (a === "next" ? 1 : -1)); } return; }
      if (e.target === dlg) { dlg.close(); }
    });
    dlg.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); show(at + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); show(at - 1); }
    });
    dlg.addEventListener("close", function () {
      document.documentElement.classList.remove("has-lightbox");
      if (location.hash) { history.replaceState(null, "", location.pathname + location.search); }
      if (opener) { opener.focus({ preventScroll: true }); }
    });
  }

  function show(i) {
    if (!items.length) { return; }
    at = (i + items.length) % items.length;
    var a = items[at], d = a.dataset, img = a.querySelector("img");
    var art = d.art ? base + d.art : img.currentSrc || img.src;
    dlg.querySelector(".cc-dialog__art").innerHTML = '<img src="' + esc(art) + '" alt="' + esc(d.title) + '"' +
      (d.art ? ' width="' + esc(d.artW) + '" height="' + esc(d.artH) + '"' : ' class="is-small"') + ' decoding="async">';
    dlg.querySelector(".cc-dialog__count").textContent = (at + 1) + " / " + items.length;
    dlg.querySelector(".cc-dialog__title").textContent = d.title;
    dlg.querySelector(".cc-dialog__facts").innerHTML = keys.map(function (k, n) {
      var v = a.getAttribute("data-m-" + k);
      return v ? "<div><dt>" + esc(labels[n]) + "</dt><dd>" + esc(v) + "</dd></div>" : "";
    }).join("");
    var note = dlg.querySelector(".cc-dialog__note");
    note.textContent = d.note || ""; note.hidden = !d.note;
    var more = dlg.querySelector(".cc-dialog__more");
    more.innerHTML = d.url ? '<a href="' + esc(d.url) + '" rel="noopener" target="_blank">' + (/wikipedia\.org/.test(d.url) ? "Wikipedia" : esc(t("More"))) + " \u2197</a>" : "";
    history.replaceState(null, "", "#" + d.cc);
  }

  function open(a) {
    var fig = a.closest("[data-cover-chart]");
    if (!dlg) { build(); }
    items = [].slice.call(fig.querySelectorAll(".cc-item"));
    keys = (fig.dataset.keys || "").split("|").filter(Boolean);
    labels = (fig.dataset.labels || "").split("|");
    base = fig.dataset.base || "/";
    if (base.slice(-1) !== "/") { base += "/"; }
    opener = a;
    show(items.indexOf(a));
    if (!dlg.open) { document.documentElement.classList.add("has-lightbox"); dlg.showModal(); }
  }

  charts.forEach(function (fig) {
    fig.addEventListener("click", function (e) {
      var a = e.target.closest(".cc-item");
      if (a && !e.metaKey && !e.ctrlKey && !e.shiftKey) { e.preventDefault(); open(a); }
    });
  });
  // A link to an entry opens it.
  var id = decodeURIComponent(location.hash.slice(1));
  if (id) { var first = document.querySelector('.cc-item[data-cc="' + id.replace(/"/g, "") + '"]'); if (first) { open(first); } }
})();
