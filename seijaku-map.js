// The site graph: a small force-directed graph of articles, notes, talks, datasets, topics, series, categories, projects and reading on a
// canvas, no libraries. The /map/ page mounts the whole graph from its #map-data JSON; the end-of-page
// maps (partials/local_map.html) fetch that JSON and mount one page's neighbourhood with SeijakuMap.local().
(function () {
  "use strict";
  // Where the theme's static files are served: the folder this script came from (any base URL, any cache-busting query).
  var ASSETS = ((document.currentScript && document.currentScript.src) || "").replace(/[^/]*$/, "");
  // Interface text in the page's language: base.html sets window.SEIJAKU_I18N (English text -> translation) on
  // translated pages; anything missing stays English. {name} placeholders are filled by fill().
  function T(s) { var d = window.SEIJAKU_I18N; return (d && d[s]) || s; }
  function fill(s, v) { return T(s).replace(/\{(\w+)\}/g, function (m, k) { return k in v ? v[k] : m; }); }


function mount(fig, data, opts) {
  opts = opts || {};
  var canvas = fig.querySelector("canvas");
  var ctx = canvas.getContext("2d");
  var card = fig.querySelector(".map__card");
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var font = getComputedStyle(document.body).fontFamily;

  // Every node is the same disc, ringed in its kind's colour and carrying its kind's icon (the sprite of
  // partials/kind_icons.html, the same icons as the labels across the site); the size grows with the links.
  var STYLE = {
    article: { color: "#f4f0df", base: 4.2, grow: 0.9 },
    note: { color: "#f4f0df", base: 3.8, grow: 0.8 },
    talk: { color: "#efd093", base: 4.4, grow: 0.9 },
    dataset: { color: "#efd093", base: 5, grow: 0.9 },
    tag: { color: "#72d7dc", base: 4.2, grow: 1.45 },
    series: { color: "#efd093", base: 6, grow: 1.1 },
    category: { color: "#efd093", base: 5.6, grow: 0.9 },
    project: { color: "#efd093", base: 5.6, grow: 1.1 },
    work: { color: "#a9e8e9", base: 4.6, grow: 0.9 },
    author: { color: "#a9e8e9", base: 4.8, grow: 1.1 },
    radar: { color: "#f4f0df", base: 4, grow: 0.8 },
    photo: { color: "#f4f0df", base: 3.8, grow: 0.8 },
    hub: { color: "#f4f0df", base: 7, grow: 0.5 }
  };
  // The icon for a node: reviews and the kind of each work are told apart; shelves of works and groups of projects.
  function iconOf(n) {
    if (n.kind === "article") { return n.review ? "review" : "article"; }
    if (n.kind === "tag") { return "topic"; }
    if (n.kind === "work") { return (n.meta || "").split(" · ")[0].toLowerCase() || "book"; }
    if (n.kind === "hub") { return n.of === "work" ? "journal" : "group"; }
    if (n.kind === "author") { return "author"; }
    return n.kind;
  }
  // Icons as Path2D, read once from the sprite; each part keeps its opacity (the duotone layer is faint).
  var ICONS = {};
  function icon(k) {
    if (k in ICONS) { return ICONS[k]; }
    var sym = document.getElementById("kicon-" + k), parts = null;
    if (sym && window.Path2D) {
      parts = [].map.call(sym.querySelectorAll("path"), function (p) { return { path: new Path2D(p.getAttribute("d")), d: p.getAttribute("d"), alpha: parseFloat(p.getAttribute("opacity") || "1") }; });
    }
    return (ICONS[k] = parts);
  }
  var REST = { tag: 46, series: 40, category: 52, talk: 60, dataset: 58, project: 58, work: 54, author: 40, photo: 44, radar: 50, article: 64, note: 56, hub: 70, tagtag: 62 };

  // Nodes and links ---------------------------------------------------------
  var allNodes = [], byId = {};
  data.nodes.forEach(function (n) {
    if (!n) { return; }
    n.vx = 0; n.vy = 0;
    byId[n.id] = n; allNodes.push(n);
  });
  // Portraits (author nodes with "image"): loaded once, kept as they are for hover and selection, and as a copy in
  // the theme's tritone (the table of partials/grade_filter.html, applied per pixel, so it works where canvas
  // filters do not). The map redraws as each one arrives.
  var GRADE = [[0.043, 0.24, 0.92, 0.98], [0.078, 0.46, 0.84, 0.96], [0.071, 0.47, 0.64, 0.91]];
  function gradeTable(t, v) { var x = v * (t.length - 1), i = Math.min(t.length - 2, Math.floor(x)), f = x - i; return t[i] + (t[i + 1] - t[i]) * f; }
  allNodes.forEach(function (n) {
    if (!n.image) { return; }
    var im = new Image();
    im.onload = function () {
      try {
        var c = document.createElement("canvas"), sz = 96; c.width = sz; c.height = sz;
        var g = c.getContext("2d"); g.drawImage(im, 0, 0, sz, sz);
        var d = g.getImageData(0, 0, sz, sz), px = d.data;
        for (var i = 0; i < px.length; i += 4) {
          var y = (0.2126 * px[i] + 0.7152 * px[i + 1] + 0.0722 * px[i + 2]) / 255;
          px[i] = 255 * gradeTable(GRADE[0], y); px[i + 1] = 255 * gradeTable(GRADE[1], y); px[i + 2] = 255 * gradeTable(GRADE[2], y);
        }
        g.putImageData(d, 0, 0);
        n.raw = im; n.graded = c;
      } catch (e) { n.raw = im; n.graded = im; }
      if (typeof draw === "function") { draw(); }
    };
    im.src = n.image;
  });
  var seen = {}, allLinks = [];
  var page = function (n) { return n.kind === "article" || n.kind === "note" || n.kind === "talk" || n.kind === "dataset"; };
  data.links.forEach(function (l) {
    if (!l) { return; }
    var a = byId[l[0]], b = byId[l[1]];
    var key = l[0] < l[1] ? l[0] + "|" + l[1] : l[1] + "|" + l[0];
    if (!a || !b || a === b || seen[key]) { return; }
    seen[key] = true;
    var k = a.kind === "hub" || b.kind === "hub" ? "hub" : a.kind === "tag" && b.kind === "tag" ? "tagtag" : page(a) ? b.kind : a.kind;
    allLinks.push({ a: a, b: b, rel: l[2] || null, rest: REST[k] || 50 });
  });
  // The writing leads: by default the map shows only the works some page reviews, discusses, or links to, and only the
  // topics that writing or a project is filed under (with their broader topics, so the hierarchy holds). The whole
  // reading log, and the topics only books reach, come in with the reading-log switch (opts.allWorks; local maps
  // always show everything around their page).
  (function () {
    var nb = {};
    allLinks.forEach(function (l) { (nb[l.a.id] = nb[l.a.id] || []).push(l.b); (nb[l.b.id] = nb[l.b.id] || []).push(l.a); });
    var held = {};
    allNodes.forEach(function (n) {
      var ns = nb[n.id] || [];
      if (n.kind === "work") { n.core = ns.some(page); return; }
      if (n.kind !== "tag") { n.core = true; return; }
      if (ns.some(function (m) { return page(m) || m.kind === "project"; })) { held[n.id] = true; }
    });
    // Broader topics of a held topic are held too (links run narrower to broader: rel "broader", subject first).
    var up = {};
    allLinks.forEach(function (l) { if (l.rel === "broader" || (!l.rel && l.a.kind === "tag" && l.b.kind === "tag")) { (up[l.a.id] = up[l.a.id] || []).push(l.b.id); } });
    var stack = Object.keys(held);
    while (stack.length) { var id = stack.pop(); (up[id] || []).forEach(function (p) { if (!held[p]) { held[p] = true; stack.push(p); } }); }
    allNodes.forEach(function (n) { if (n.kind === "tag") { n.core = !!held[n.id]; } });
    // A person shows with the writing when one of their works does, or when a page names them (extra.people).
    allNodes.forEach(function (n) { if (n.kind === "author") { n.core = !!n.peer || !!n.bookmark || !!n.role || (nb[n.id] || []).some(function (m) { return (m.kind === "work" && m.core) || page(m); }); } });
  })();
  // Domains pull their own: each node has a home among the root topics (a topic: the roots above it; anything else:
  // the roots most of its topics sit under), and every home with a few nodes gets an anchor on a ring. Neighbouring
  // anchors are the roots that share the most nodes, so related fields sit side by side.
  var anchors = {};
  (function () {
    var up = {}, isTag = function (n) { return n.kind === "tag"; };
    allLinks.forEach(function (l) { if (isTag(l.a) && isTag(l.b) && (l.rel === "broader" || !l.rel)) { (up[l.a.id] = up[l.a.id] || []).push(l.b.id); } });
    var rootsMemo = {};
    function roots(id, path) {
      if (rootsMemo[id]) { return rootsMemo[id]; }
      var ps = (up[id] || []).filter(function (p) { return !path[p]; });
      if (!ps.length) { return (rootsMemo[id] = [id]); }
      var out = {}; path[id] = true;
      ps.forEach(function (p) { roots(p, path).forEach(function (r) { out[r] = true; }); });
      delete path[id];
      return (rootsMemo[id] = Object.keys(out));
    }
    var tally = {}, pairs = {};
    allNodes.forEach(function (n) {
      var t = {};
      if (isTag(n)) { roots(n.id, {}).forEach(function (r) { t[r] = (t[r] || 0) + 1; }); }
      else {
        allLinks.forEach(function (l) {
          var o = l.a === n ? l.b : l.b === n ? l.a : null;
          if (o && isTag(o)) { roots(o.id, {}).forEach(function (r) { t[r] = (t[r] || 0) + 1; }); }
        });
      }
      var ks = Object.keys(t).sort(function (a, b) { return t[b] - t[a] || (a < b ? -1 : 1); });
      n.home = ks[0] || null;
      if (n.home) { tally[n.home] = (tally[n.home] || 0) + 1; }
      for (var i = 0; i < ks.length && i < 3; i++) { for (var j = i + 1; j < ks.length && j < 3; j++) { var k = ks[i] < ks[j] ? ks[i] + "|" + ks[j] : ks[j] + "|" + ks[i]; pairs[k] = (pairs[k] || 0) + 1; } }
    });
    var homes = Object.keys(tally).filter(function (h) { return tally[h] >= 4; }).sort(function (a, b) { return tally[b] - tally[a]; });
    if (homes.length < 2) { return; }
    var order = [homes.shift()];
    while (homes.length) {
      var last = order[order.length - 1], best = 0, bi = 0;
      homes.forEach(function (h, i) { var k = last < h ? last + "|" + h : h + "|" + last, v = pairs[k] || 0; if (v > best) { best = v; bi = i; } });
      order.push(homes.splice(bi, 1)[0]);
    }
    var R = 15 * Math.sqrt(allNodes.length);
    order.forEach(function (h, i) { var t = (i / order.length) * Math.PI * 2; anchors[h] = { x: Math.cos(t) * R, y: Math.sin(t) * R * 0.72 }; });
  })();
  var allWorks = opts.allWorks !== false, nodes = [], links = [];
  // The active graph: degrees, neighbours, and sizes count only what is shown. Orphans (an unlinked project, a topic
  // with no articles) would only drift; leave them out.
  function scope() {
    var on = {};
    allNodes.forEach(function (n) { n.deg = 0; n.nb = []; on[n.id] = allWorks || n.core; });
    links = allLinks.filter(function (l) { return on[l.a.id] && on[l.b.id]; });
    links.forEach(function (l) { l.a.deg++; l.b.deg++; l.a.nb.push(l.b); l.b.nb.push(l.a); });
    nodes = allNodes.filter(function (n) { return on[n.id] && n.deg > 0; });
    nodes.forEach(function (n, i) {
      var s = STYLE[n.kind];
      n.r = s.base + Math.sqrt(n.deg) * s.grow;
      // Deterministic start: a sunflower spiral, so the layout comes out the same on every visit. A node that joins
      // later starts next to a neighbour already placed.
      if (n.x == null) {
        var near = n.nb.filter(function (m) { return m.x != null; })[0];
        if (near) { n.x = near.x + (i % 7 - 3) * 6; n.y = near.y + (i % 5 - 2) * 6; }
        else { var t = i * 2.39996, rad = 26 * Math.sqrt(i + 1); n.x = Math.cos(t) * rad; n.y = Math.sin(t) * rad; }
      }
    });
  }
  scope();

  // Simulation --------------------------------------------------------------
  var alpha = 1;
  // Repulsion. Every node pushes every other one within 400 units away; a small graph compares every pair, a large one
  // (the whole map) groups distant nodes in a quadtree (Barnes-Hut), so a step costs about n log n instead of n².
  var THETA2 = 0.81;
  function quadtree() {
    var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    nodes.forEach(function (n) { if (n.x < x0) { x0 = n.x; } if (n.y < y0) { y0 = n.y; } if (n.x > x1) { x1 = n.x; } if (n.y > y1) { y1 = n.y; } });
    var root = { x: x0, y: y0, s: Math.max(x1 - x0, y1 - y0) + 1, k: null, list: [], m: 0, cx: 0, cy: 0 };
    function put(c, n, depth) {
      if (c.k) { var h = c.s / 2, q = (n.x >= c.x + h ? 1 : 0) + (n.y >= c.y + h ? 2 : 0); put(c.k[q] || (c.k[q] = { x: c.x + (q & 1) * h, y: c.y + (q >> 1) * h, s: h, k: null, list: [], m: 0, cx: 0, cy: 0 }), n, depth + 1); }
      else if (!c.list.length || depth > 24) { c.list.push(n); }
      else { var old = c.list; c.list = []; c.k = [null, null, null, null]; old.forEach(function (o) { put(c, o, depth); }); put(c, n, depth); }
      c.m++; c.cx += n.x; c.cy += n.y;
    }
    nodes.forEach(function (n) { put(root, n, 0); });
    (function mean(c) { c.cx /= c.m; c.cy /= c.m; if (c.k) { c.k.forEach(function (k) { if (k) { mean(k); } }); } })(root);
    return root;
  }
  function push(c, a, f0) {
    var dx = c.cx - a.x, dy = c.cy - a.y, d2 = dx * dx + dy * dy, f;
    if (c.k && c.s * c.s >= THETA2 * d2) { for (var q = 0; q < 4; q++) { if (c.k[q]) { push(c.k[q], a, f0); } } return; }
    if (c.k) { if (d2 > 160000) { return; } d2 = Math.max(d2, 64); f = (f0 * c.m) / d2; a.vx -= dx * f; a.vy -= dy * f; return; }
    for (var i = 0; i < c.list.length; i++) {
      var b = c.list[i]; if (b === a) { continue; }
      dx = b.x - a.x; dy = b.y - a.y; d2 = Math.max(dx * dx + dy * dy, 64);
      if (d2 > 160000) { continue; }
      f = f0 / d2; a.vx -= dx * f; a.vy -= dy * f;
    }
  }
  function tick() {
    var i, j, a, b, dx, dy, d2, d, f;
    if (nodes.length > 160) {
      var root = quadtree(), f0 = 420 * alpha;
      for (i = 0; i < nodes.length; i++) { push(root, nodes[i], f0); }
    } else {
      for (i = 0; i < nodes.length; i++) {
        a = nodes[i];
        for (j = i + 1; j < nodes.length; j++) {
          b = nodes[j];
          dx = b.x - a.x; dy = b.y - a.y; d2 = Math.max(dx * dx + dy * dy, 64);
          if (d2 > 160000) { continue; }
          f = (420 * alpha) / d2;
          a.vx -= dx * f; a.vy -= dy * f; b.vx += dx * f; b.vy += dy * f;
        }
      }
    }
    for (i = 0; i < links.length; i++) {
      a = links[i].a; b = links[i].b;
      dx = b.x - a.x; dy = b.y - a.y; d = Math.sqrt(dx * dx + dy * dy) || 0.01;
      f = ((d - links[i].rest) / d) * alpha * 0.3;
      var wa = b.deg / (a.deg + b.deg), wb = 1 - wa;   // the busier end moves less
      a.vx += dx * f * wa; a.vy += dy * f * wa; b.vx -= dx * f * wb; b.vy -= dy * f * wb;
    }
    for (i = 0; i < nodes.length; i++) {
      a = nodes[i];
      a.vx -= a.x * 0.006 * alpha; a.vy -= a.y * 0.006 * alpha;
      var an = a.home && anchors[a.home];
      if (an) { a.vx += (an.x - a.x) * 0.01 * alpha; a.vy += (an.y - a.y) * 0.01 * alpha; }
      if (a.fixed) { a.vx = 0; a.vy = 0; continue; }
      a.vx *= 0.6; a.vy *= 0.6;
      var v = Math.sqrt(a.vx * a.vx + a.vy * a.vy);
      if (v > 24) { a.vx *= 24 / v; a.vy *= 24 / v; }   // no slingshots out of a crowded start
      a.x += a.vx; a.y += a.vy;
    }
    alpha += (0 - alpha) * 0.018;
  }

  // Positions worked out at build time (`opts.layout`, from the page's #map-layout, written by the site's map-layout
  // task): the map opens already settled and does no layout work. Without them, or for a node they do not know, it lays
  // itself out as before.
  function place() {
    var p = opts.layout && opts.layout[allWorks ? "all" : "core"];
    if (!p) { return false; }
    var every = true;
    nodes.forEach(function (n) { var q = p[n.id]; if (q) { n.x = q[0]; n.y = q[1]; n.vx = 0; n.vy = 0; } else { every = false; } });
    return every;
  }
  var settled = place();
  if (settled) { alpha = 0; }
  // For the build: the layout to its end, for the map as it opens and with the whole reading log, as the page would
  // reach it (the second continues from the first, as the reading-log switch does).
  function computeLayout() {
    var out = {};
    [false, true].forEach(function (all) {
      if (all) { allWorks = true; scope(); alpha = Math.max(alpha, 0.5); }
      while (alpha > 0.004) { tick(); }
      var m = {};
      nodes.forEach(function (n) { m[n.id] = [Math.round(n.x), Math.round(n.y)]; });
      out[all ? "all" : "core"] = m;
    });
    return out;
  }

  // View --------------------------------------------------------------------
  var W = 0, H = 0, dpr = 1, scale = 1, tx = 0, ty = 0, touched = false, view = { padTop: opts.padTop == null ? 64 : opts.padTop, bg: null };
  var focus = opts.focus ? byId[opts.focus] : null;
  var hidden = {}, hover = null, sel = null;
  // Group hubs travel with the projects toggle, shelves (of: "work") with the reading toggle.
  function visible(n) { return !hidden[n.kind === "hub" ? n.of || "project" : n.kind === "author" ? "work" : n.kind]; }
  // The fitted view, then `steps` clicks of + on top (opts.zoom: the map page opens a little closer than the whole
  // graph). The fit button shows the whole graph and keeps it so (fitSteps = 0).
  var fitSteps = opts.zoom || 0;
  function fit(animate, steps) {
    var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    nodes.forEach(function (n) {
      if (!visible(n)) { return; }
      x0 = Math.min(x0, n.x - n.r); y0 = Math.min(y0, n.y - n.r); x1 = Math.max(x1, n.x + n.r); y1 = Math.max(y1, n.y + n.r);
    });
    if (x0 === Infinity) { return; }
    var padTop = view.padTop, pad = 28;
    var s = Math.min((W - pad * 2) / (x1 - x0), (H - padTop - pad) / (y1 - y0), 2.4);
    if (steps) { s = Math.min(6, s * Math.pow(1.35, steps)); }
    var nx = W / 2 - ((x0 + x1) / 2) * s, ny = padTop + (H - padTop - pad) / 2 - ((y0 + y1) / 2) * s;
    if (!animate || reduce) { scale = s; tx = nx; ty = ny; return; }
    var s0 = scale, x0v = tx, y0v = ty, t0 = performance.now();
    (function step(now) {
      var k = Math.min(1, (now - t0) / 380), e = 1 - Math.pow(1 - k, 3);
      scale = s0 + (s - s0) * e; tx = x0v + (nx - x0v) * e; ty = y0v + (ny - y0v) * e;
      draw();
      if (k < 1) { requestAnimationFrame(step); }
    })(t0);
  }
  function zoomAt(f, sx, sy) {
    var s = Math.max(0.25, Math.min(6, scale * f));
    tx = sx - (sx - tx) * (s / scale); ty = sy - (sy - ty) * (s / scale); scale = s;
    touched = true; draw();
  }
  function resize() {
    var r = canvas.getBoundingClientRect();
    dpr = window.devicePixelRatio || 1; W = r.width; H = r.height;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    if (!touched) { fit(false, fitSteps); }
    draw();
  }

  // Drawing -----------------------------------------------------------------
  // At rest the lines between topics and between pages carry the picture; the many filing lines (page, project, or
  // book to its topics) stay faint.
  function restStroke(l) {
    if (l.rel === "broader" || (l.a.kind === "tag" && l.b.kind === "tag")) { return "rgba(114, 215, 220, 0.24)"; }
    if (l.rel === "links_to" || l.rel === "reviews" || l.rel === "discusses" || l.rel === "mentions" || l.rel === "names" || l.rel === "defined_in" || l.rel === "first_used_in") { return "rgba(244, 240, 223, 0.17)"; }
    return FAINT;
  }
  var FAINT = "rgba(244, 240, 223, 0.065)", LIT = "rgba(114, 215, 220, 0.75)";
  function lit(n) { return !sel || n === sel || sel.nb.indexOf(n) >= 0; }
  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    if (view.bg) { ctx.fillStyle = view.bg; ctx.fillRect(0, 0, W, H); }
    ctx.setTransform(dpr * scale, 0, 0, dpr * scale, dpr * tx, dpr * ty);
    ctx.lineWidth = 1 / scale;
    // What is on screen, in map units, with a margin; anything outside is not drawn.
    var m = 24 / scale, vx0 = -tx / scale - m, vy0 = -ty / scale - m, vx1 = (W - tx) / scale + m, vy1 = (H - ty) / scale + m;
    // Links are drawn in one path per colour rather than one stroke each. Zoomed far out, the faint filing lines (a
    // page, project, or book to its topics) would only add a haze, so they wait until the map is closer.
    var far = scale < 0.42, batches = {}, order = [];
    links.forEach(function (l) {
      if (!visible(l.a) || !visible(l.b)) { return; }
      var a = l.a, b = l.b;
      if ((a.x < vx0 && b.x < vx0) || (a.x > vx1 && b.x > vx1) || (a.y < vy0 && b.y < vy0) || (a.y > vy1 && b.y > vy1)) { return; }
      var on = sel && (l.a === sel || l.b === sel);
      var st = on ? "rgba(114, 215, 220, 0.75)" : sel ? "rgba(244, 240, 223, 0.04)" : restStroke(l);
      if (far && !sel && st === FAINT) { return; }
      if (!batches[st]) { batches[st] = []; order.push(st); }
      batches[st].push(l);
    });
    order.sort(function (x, y) { return (x === LIT) - (y === LIT); });   // the selected node's links on top
    order.forEach(function (st) {
      ctx.strokeStyle = st; ctx.beginPath();
      batches[st].forEach(function (l) { ctx.moveTo(l.a.x, l.a.y); ctx.lineTo(l.b.x, l.b.y); });
      ctx.stroke();
    });
    nodes.forEach(function (n) {
      if (!visible(n)) { return; }
      if (n.x + n.r < vx0 || n.x - n.r > vx1 || n.y + n.r < vy0 || n.y - n.r > vy1) { return; }
      var st = STYLE[n.kind];
      ctx.globalAlpha = lit(n) ? 1 : 0.18;
      var na = ctx.globalAlpha;
      ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = "#0b1412"; ctx.fill();
      ctx.lineWidth = Math.max(0.9, n.r * 0.16); ctx.strokeStyle = st.color; ctx.stroke(); ctx.lineWidth = 1 / scale;
      // The icon once the disc is big enough on screen to read it; a small dot of the kind's colour before that.
      var parts = icon(iconOf(n));
      if (n.graded && n.r * scale >= 5) {
        var pr = n.r * 0.86, pic = (n === hover || n === sel || n === focus) ? n.raw : n.graded;
        ctx.save(); ctx.beginPath(); ctx.arc(n.x, n.y, pr, 0, Math.PI * 2); ctx.clip();
        ctx.drawImage(pic, n.x - pr, n.y - pr, pr * 2, pr * 2); ctx.restore();
      } else if (parts && n.r * scale >= 5) {
        var s = n.r * 1.18;
        ctx.save(); ctx.translate(n.x - s / 2, n.y - s / 2); ctx.scale(s / 256, s / 256); ctx.fillStyle = st.color;
        parts.forEach(function (pt) { ctx.globalAlpha = na * pt.alpha; ctx.fill(pt.path); });
        ctx.restore(); ctx.globalAlpha = na;
      } else {
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r * 0.38, 0, Math.PI * 2); ctx.fillStyle = st.color; ctx.fill();
      }
      if (n === hover || n === sel || n === focus) {
        ctx.beginPath(); ctx.arc(n.x, n.y, n.r + 3 / scale + 1.5, 0, Math.PI * 2);
        ctx.lineWidth = (n === focus ? 2.2 : 1.5) / scale; ctx.strokeStyle = n === focus ? "#efd093" : "#f4f0df"; ctx.stroke(); ctx.lineWidth = 1 / scale;
      }
    });
    ctx.globalAlpha = 1;
    labels();
  }
  // Labels in screen space at a fixed size; busiest first, and a label that would overlap one already drawn is skipped.
  // Which labels show and where (screen space, fixed size, busiest first; one that would overlap a label already
  // placed is skipped). Laid out once, then drawn on the canvas, or written into an SVG by exportSvg().
  function labelItems() {
    var list = nodes.filter(function (n) {
      if (!visible(n)) { return false; }
      if (n === hover || n === sel || n === focus) { return true; }
      if (sel) { return lit(n); }
      if (opts.allLabels) { return true; }
      if (n.kind === "article" || n.kind === "note" || n.kind === "talk") { return scale > 1.7; }
      return n.deg >= 2 || scale > 1.2;
    }).sort(function (a, b) {
      return (b === hover || b === sel || b === focus) - (a === hover || a === sel || a === focus) || b.deg - a.deg;
    });
    var boxes = [], items = [];
    list.forEach(function (n) {
      var big = n.kind !== "article" && n.kind !== "note" && n.kind !== "talk";
      var f = (big ? "500 " : "400 ") + (big ? 13 : 12) + "px " + font;
      ctx.font = f;
      var text = n.label.length > 42 ? n.label.slice(0, 40) + "…" : n.label;
      if (n._lt !== text || n._lf !== f) { n._lt = text; n._lf = f; n._lw = ctx.measureText(text).width; }
      var w = n._lw, x = Math.max(4, Math.min(W - w - 4, n.x * scale + tx - w / 2)), y = (n.y + n.r) * scale + ty + 6;   // kept inside the canvas
      var box = [x - 3, y - 2, x + w + 3, y + 15];
      var clash = boxes.some(function (o) { return box[0] < o[2] && box[2] > o[0] && box[1] < o[3] && box[3] > o[1]; });
      if (clash && n !== hover && n !== sel) { return; }
      boxes.push(box);
      var color = n === focus ? "#efd093" : n.kind === "tag" ? "#a9e8e9" : n.kind === "article" || n.kind === "note" || n.kind === "talk" ? "rgba(244, 240, 223, 0.86)" : n.kind === "hub" ? "#f4f0df" : n.kind === "work" || n.kind === "author" ? "#a9e8e9" : "#efd093";
      items.push({ text: text, x: x, y: y, box: box, big: big, font: f, color: color });
    });
    return items;
  }
  function labels() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    labelItems().forEach(function (l) {
      ctx.fillStyle = "rgba(11, 20, 18, 0.72)"; ctx.fillRect(l.box[0], l.box[1], l.box[2] - l.box[0], l.box[3] - l.box[1]);
      ctx.font = l.font; ctx.fillStyle = l.color; ctx.textBaseline = "top"; ctx.fillText(l.text, l.x, l.y);
    });
  }

  // Selection card -----------------------------------------------------------
  var KIND_NAME = { article: T("Article"), note: T("Note"), talk: T("Talk"), dataset: T("Dataset"), tag: T("Topic"), series: T("Series"), project: T("Project"), hub: T("Group"), work: T("Reading"), category: T("Category"), author: T("Author"), photo: T("Photo"), radar: T("Radar") };
  // How a neighbour is linked, read from the selected node's side: [label when it is the subject, label when the
  // neighbour is]. Pages, projects, and books filed under a topic are grouped by kind instead.
  var REL_NAME = {
    about: ["Topics", null], broader: ["Broader topics", "Narrower topics"], links_to: ["Links to", "Linked from"],
    part_of: ["Series", "Parts"], in_category: ["Category", "Entries"], mentions: ["Projects it mentions", "Mentioned in"],
    in_group: ["Group", "Projects"], related: ["Related projects", "Related projects"], reviews: ["Reviews", "Reviewed in"],
    discusses: ["Discusses", "Discussed in"], cites: ["Cites", "Cited in"], by: ["By", "Works"],
    names: ["People", "Named in"], defined_in: ["Explained in", "Explains"], first_used_in: ["First used in", "First use of"]
  };
  var KIND_GROUP = { article: "Articles", note: "Notes", talk: "Talks", dataset: "Datasets", project: "Projects", work: "Reading", tag: "Topics", author: "Authors" };
  var REL_ORDER = ["By", "Works", "Broader topics", "Narrower topics", "Topics", "Series", "Parts", "Category", "Group", "Reviews", "Reviewed in", "Discusses", "Discussed in", "Explained in", "Explains", "First used in", "First use of", "Links to", "Linked from", "Articles", "Notes", "Talks", "Datasets", "Projects", "Projects it mentions", "Mentioned in", "Related projects", "Reading", "Cites", "Cited in", "Entries"];
  function neighbourGroups(n) {
    var groups = {};
    links.forEach(function (l) {
      if (l.a !== n && l.b !== n) { return; }
      var out = l.a === n, o = out ? l.b : l.a, rel = l.rel || "related", names = REL_NAME[rel] || ["Linked", "Linked"];
      var g = (out ? names[0] : names[1]) || KIND_GROUP[o.kind] || "Linked";
      if (o.kind === "hub" && o.of === "work") { return; }
      (groups[g] = groups[g] || []).push(o);
    });
    return REL_ORDER.concat(Object.keys(groups).filter(function (g) { return REL_ORDER.indexOf(g) < 0; })).filter(function (g) { return groups[g]; }).map(function (g) {
      return { name: g, items: groups[g].sort(function (a, b) { return b.deg - a.deg || (a.label < b.label ? -1 : 1); }) };
    });
  }
  var nbBox = card ? card.querySelector("[data-neighbours]") : null, startBox = fig.querySelector("[data-start]");
  function nodeButton(o) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "map__nb"; b.setAttribute("data-id", o.id); b.setAttribute("data-k", o.kind);
    b.textContent = o.label;
    return b;
  }
  function fillNeighbours(n) {
    if (!nbBox) { return; }
    nbBox.textContent = "";
    neighbourGroups(n).forEach(function (g) {
      var head = document.createElement("p"); head.className = "map__card-rel";
      head.textContent = T(g.name) + " "; var c = document.createElement("small"); c.textContent = g.items.length; head.appendChild(c);
      var ul = document.createElement("ul"); ul.className = "map__nbs";
      g.items.forEach(function (o, i) {
        var li = document.createElement("li"); li.appendChild(nodeButton(o));
        if (i >= 8) { li.hidden = true; }
        ul.appendChild(li);
      });
      if (g.items.length > 8) {
        var li = document.createElement("li"), more = document.createElement("button");
        more.type = "button"; more.className = "map__nb map__nb--more"; more.textContent = fill("{n} more", { n: g.items.length - 8 });
        more.addEventListener("click", function () { [].forEach.call(ul.children, function (x) { x.hidden = false; }); li.remove(); });
        li.appendChild(more); ul.appendChild(li);
      }
      nbBox.appendChild(head); nbBox.appendChild(ul);
    });
  }
  // The selection lives in the URL (#<node id>) on the map page, so a view can be shared, and back and forward step
  // through what was selected.
  function remember(n) {
    if (!opts.history) { return; }
    var want = n ? "#" + n.id : "";
    if (decodeURIComponent(location.hash) === want) { return; }
    history.pushState(null, "", want || location.pathname + location.search);
  }
  function select(n, how) {
    sel = n;
    if (startBox && startBox.getAttribute("data-ready")) { startBox.hidden = !!n; }
    if (how !== "pop") { remember(n); }
    if (!card) { draw(); return; }
    if (!n) { card.hidden = true; draw(); return; }
    card.querySelector(".map__card-kind").textContent = (n.kind === "hub" && n.of === "work" ? T("Shelf") : n.role ? T(n.role) : n.bookmark ? T("Bookmark") : n.peer ? T("Peer") : KIND_NAME[n.kind]) + (n.meta && n.kind !== "project" && n.kind !== "hub" ? " · " + n.meta : "") + " · " + fill(n.deg === 1 ? "{n} link" : "{n} links", { n: n.deg });
    card.querySelector(".map__card-title").textContent = n.label;
    var desc = card.querySelector(".map__card-desc");
    desc.textContent = n.desc || ""; desc.hidden = !n.desc;
    var open = card.querySelector(".map__card-open");
    open.href = n.url || "#"; open.hidden = !n.url;
    fillNeighbours(n);
    card.hidden = false;
    if (nbBox) { nbBox.scrollTop = 0; }
    card.scrollTop = 0;
    draw();
  }
  if (card) {
    card.addEventListener("click", function (e) {
      var b = e.target.closest("[data-id]");
      if (b) { focusOn(b.getAttribute("data-id")); }
    });
    var closeBtn = card.querySelector(".map__card-close");
    if (closeBtn) { closeBtn.addEventListener("click", function () { select(null); }); }
  }

  // Input ------------------------------------------------------------------
  function at(sx, sy) {
    var wx = (sx - tx) / scale, wy = (sy - ty) / scale, best = null, bd = Infinity;
    nodes.forEach(function (n) {
      if (!visible(n)) { return; }
      var dx = n.x - wx, dy = n.y - wy, d = Math.sqrt(dx * dx + dy * dy), reach = n.r + 8 / scale;
      if (d < reach && d < bd) { best = n; bd = d; }
    });
    return best;
  }
  function local(e) { var r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  var ptrs = {}, drag = null, pinch = null;
  canvas.addEventListener("pointerdown", function (e) {
    var p = local(e);
    ptrs[e.pointerId] = p;
    canvas.setPointerCapture(e.pointerId);
    var ids = Object.keys(ptrs);
    if (ids.length === 2) {
      var a = ptrs[ids[0]], b = ptrs[ids[1]];
      pinch = { d: Math.hypot(a[0] - b[0], a[1] - b[1]), s: scale }; drag = null; return;
    }
    var n = at(p[0], p[1]);
    drag = { node: n, x: p[0], y: p[1], tx: tx, ty: ty, moved: false };
  });
  canvas.addEventListener("pointermove", function (e) {
    var p = local(e);
    if (ptrs[e.pointerId]) { ptrs[e.pointerId] = p; }
    if (pinch) {
      var ids = Object.keys(ptrs); if (ids.length < 2) { return; }
      var a = ptrs[ids[0]], b = ptrs[ids[1]], d = Math.hypot(a[0] - b[0], a[1] - b[1]);
      zoomAt((pinch.s * d / pinch.d) / scale, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); return;
    }
    if (drag) {
      if (Math.abs(p[0] - drag.x) + Math.abs(p[1] - drag.y) > 4) { drag.moved = true; }
      if (!drag.moved) { return; }
      touched = true;
      if (drag.node) {
        drag.node.fixed = true; drag.node.x = (p[0] - tx) / scale; drag.node.y = (p[1] - ty) / scale;
        if (alpha < 0.25) { alpha = 0.25; run(); }
      } else {
        tx = drag.tx + p[0] - drag.x; ty = drag.ty + p[1] - drag.y;
      }
      draw(); return;
    }
    var h = at(p[0], p[1]);
    if (h !== hover) { hover = h; canvas.style.cursor = h ? "pointer" : "grab"; draw(); }
  });
  function end(e) {
    delete ptrs[e.pointerId];
    if (pinch) { if (Object.keys(ptrs).length < 2) { pinch = null; } return; }
    if (!drag) { return; }
    if (drag.node) { drag.node.fixed = false; }
    if (!drag.moved) {
      // A second tap on the selected dot opens it.
      if (drag.node && drag.node === sel && sel.url) { location.href = sel.url; return; }
      select(drag.node);
    }
    drag = null;
  }
  canvas.addEventListener("pointerup", end);
  canvas.addEventListener("pointercancel", end);
  canvas.addEventListener("pointerleave", function () { if (hover) { hover = null; draw(); } });
  canvas.addEventListener("dblclick", function (e) { var p = local(e), n = at(p[0], p[1]); if (n && n.url) { location.href = n.url; } });
  // Plain scrolling keeps scrolling the page; pinch (ctrlKey on trackpads) or Cmd/Ctrl + wheel zooms.
  canvas.addEventListener("wheel", function (e) {
    if (!e.ctrlKey && !e.metaKey) { return; }
    e.preventDefault();
    var p = local(e); zoomAt(Math.exp(-e.deltaY * 0.004), p[0], p[1]);
  }, { passive: false });
  fig.querySelectorAll("[data-zoom]").forEach(function (b) {
    b.addEventListener("click", function () {
      var z = b.getAttribute("data-zoom");
      if (z === "fit") { touched = false; fitSteps = 0; fit(true); } else { zoomAt(z === "in" ? 1.35 : 1 / 1.35, W / 2, H / 2); }
    });
  });
  fig.querySelectorAll("[data-kind]").forEach(function (b) {
    b.addEventListener("click", function () {
      var k = b.getAttribute("data-kind"), on = b.getAttribute("aria-pressed") === "true";
      b.setAttribute("aria-pressed", on ? "false" : "true");
      hidden[k] = on;
      if (sel && !visible(sel)) { select(null); }
      draw();
    });
  });
  // The reading-log switch: the whole log, or only the works the writing draws on. The layout reheats around the change.
  function setScope(all) {
    allWorks = all;
    fig.querySelectorAll("[data-scope]").forEach(function (b) { b.setAttribute("aria-pressed", all ? "true" : "false"); });
    scope();
    if (sel && nodes.indexOf(sel) < 0) { select(null); }
    touched = false;
    if (place()) { alpha = 0; fit(true, fitSteps); draw(); return; }
    alpha = Math.max(alpha, 0.5);
    if (reduce) { while (alpha > 0.004) { tick(); } fit(false, fitSteps); draw(); } else { run(); }
  }
  fig.querySelectorAll("[data-scope]").forEach(function (b) {
    b.setAttribute("aria-pressed", allWorks ? "true" : "false");
    b.addEventListener("click", function () { setScope(!allWorks); });
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && sel) { select(null); } });

  // Full screen: the Fullscreen API where it exists; where it does not (iPhone), the map covers the page.
  var fsBtn = fig.querySelector("[data-fullscreen]");
  if (fsBtn) {
    var fsLabel = fsBtn.querySelector("span");
    var isFull = function () { return document.fullscreenElement === fig || document.webkitFullscreenElement === fig || fig.classList.contains("is-full"); };
    var syncFull = function () {
      var on = isFull();
      fsBtn.setAttribute("aria-pressed", on ? "true" : "false");
      fsLabel.textContent = T(on ? "Exit full screen" : "Full screen");
      fsBtn.setAttribute("aria-label", fsLabel.textContent);   // the text is hidden on a phone
      document.documentElement.classList.toggle("map-is-full", fig.classList.contains("is-full"));
      touched = false;   // re-fit the graph to the new size on the next resize
    };
    var cover = function (on) { fig.classList.toggle("is-full", on); syncFull(); };
    fsBtn.addEventListener("click", function () {
      if (isFull()) {
        if (document.fullscreenElement) { document.exitFullscreen(); }
        else if (document.webkitFullscreenElement) { document.webkitExitFullscreen(); }
        else { cover(false); }
        return;
      }
      if (fig.requestFullscreen) { fig.requestFullscreen().catch(function () { cover(true); }); }
      else if (fig.webkitRequestFullscreen) { fig.webkitRequestFullscreen(); }
      else { cover(true); }
    });
    document.addEventListener("fullscreenchange", syncFull);
    document.addEventListener("webkitfullscreenchange", syncFull);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && fig.classList.contains("is-full")) { cover(false); } });
  }

  // The kinds legend rests as a stack of chips and fans out into labelled pills: on hover with a mouse, on
  // keyboard focus, or on a first tap with touch (that tap opens it rather than switching a kind off).
  var legend = fig.querySelector("[data-legend]");
  if (legend) {
    var hoverable = matchMedia("(hover: hover) and (pointer: fine)"), closeTimer = null;
    var openLegend = function (on) {
      clearTimeout(closeTimer);
      legend.classList.toggle("is-open", on);
      legend.setAttribute("aria-expanded", on ? "true" : "false");
    };
    // Each chip overlaps the one before it, so every chip's marker (at its left edge) stays in view.
    [].forEach.call(legend.querySelectorAll("button"), function (b, i) { b.style.zIndex = i + 1; });
    legend.classList.add("is-stacked");
    openLegend(false);
    legend.addEventListener("mouseenter", function () { if (hoverable.matches) { openLegend(true); } });
    legend.addEventListener("mouseleave", function () {
      if (!hoverable.matches || legend.contains(document.activeElement) && legend.querySelector(":focus-visible")) { return; }
      closeTimer = setTimeout(function () { openLegend(false); }, 250);
    });
    legend.addEventListener("focusin", function (e) { if (e.target.matches(":focus-visible")) { openLegend(true); } });
    legend.addEventListener("focusout", function (e) { if (!legend.contains(e.relatedTarget) && !legend.matches(":hover")) { openLegend(false); } });
    legend.addEventListener("click", function (e) {
      if (!legend.classList.contains("is-open")) { e.stopPropagation(); e.preventDefault(); openLegend(true); }
    }, true);
    document.addEventListener("pointerdown", function (e) { if (!legend.contains(e.target) && !hoverable.matches) { openLegend(false); } });
    // On a phone the open legend covers the find field: reaching it (by Tab) folds the legend.
    var findBox = fig.querySelector("[data-find]");
    if (findBox) { findBox.addEventListener("focusin", function () { openLegend(false); }); }
  }
  // Focus a node from outside (e.g. /map/#a:/articles/x/): select it and centre on it.
  function focusOn(id, how) {
    var n = byId[id]; if (!n) { return; }
    if (nodes.indexOf(n) < 0 && !allWorks) { setScope(true); if (!reduce) { setTimeout(function () { focusOn(id, how); }, 1400); return; } }
    if (nodes.indexOf(n) < 0) { return; }
    touched = true;
    // Centre the node in the part of the map the card does not cover (the card sits bottom left, or along the bottom on a phone).
    var s1 = Math.max(scale, 1.6), cx = W > 704 ? W / 2 + Math.min(200, W * 0.14) : W / 2, cy = W > 704 ? H / 2 : H * 0.32;
    var nx = cx - n.x * s1, ny = cy - n.y * s1;
    select(n, how);
    if (reduce) { scale = s1; tx = nx; ty = ny; draw(); return; }
    var s0 = scale, x0 = tx, y0 = ty, t0 = performance.now();
    (function step(now) {
      var k = Math.min(1, (now - t0) / 420), e = 1 - Math.pow(1 - k, 3);
      scale = s0 + (s1 - s0) * e; tx = x0 + (nx - x0) * e; ty = y0 + (ny - y0) * e;
      draw();
      if (k < 1) { requestAnimationFrame(step); }
    })(t0);
  }
  if (opts.history) {
    addEventListener("popstate", function () {
      var id = decodeURIComponent(location.hash.slice(1));
      if (id && byId[id]) { focusOn(id, "pop"); } else { select(null, "pop"); }
    });
  }

  // Find: a field over the map with a list of matching nodes, best first (a word starting with the query, then
  // anywhere in the name; busier nodes first). Arrow keys move through the list, Enter picks.
  var find = fig.querySelector("[data-find]");
  if (find) {
    var input = find.querySelector("input"), list = find.querySelector("[role=listbox]"), hits = [], cur = -1;
    var norm = function (t) { return String(t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); };
    var show = function () {
      list.textContent = "";
      hits.forEach(function (n, i) {
        var li = document.createElement("li");
        li.id = "map-find-" + i; li.setAttribute("role", "option"); li.setAttribute("aria-selected", i === cur ? "true" : "false");
        li.setAttribute("data-k", n.kind);
        var t = document.createElement("span"); t.textContent = n.label;
        var k = document.createElement("small"); k.textContent = (n.role ? T(n.role) : n.bookmark ? T("Bookmark") : n.peer ? T("Peer") : KIND_NAME[n.kind]) || "";
        li.appendChild(t); li.appendChild(k);
        li.addEventListener("mousedown", function (e) { e.preventDefault(); pick(i); });
        list.appendChild(li);
      });
      list.hidden = !hits.length;
      input.setAttribute("aria-expanded", hits.length ? "true" : "false");
      if (cur >= 0) { input.setAttribute("aria-activedescendant", "map-find-" + cur); } else { input.removeAttribute("aria-activedescendant"); }
    };
    var pick = function (i) {
      var n = hits[i]; if (!n) { return; }
      hits = []; cur = -1; show(); input.value = n.label;
      focusOn(n.id);
    };
    input.addEventListener("input", function () {
      var q = norm(input.value.trim()); cur = -1;
      if (!q) { hits = []; show(); return; }
      var word = new RegExp("(^|[\\s\\-(:\"'·,./])" + q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
      // A node matches by its label, or by one of its aliases (a name it also goes by), which ranks just below.
      var names = function (n) { return [n.label].concat(n.aliases || []).map(norm); };
      hits = allNodes.filter(function (n) { return n.kind !== "hub" && names(n).some(function (l) { return l.indexOf(q) >= 0; }); })
        .map(function (n) { var best = 0; names(n).forEach(function (l, i) { var s = l.indexOf(q) === 0 ? 3 : word.test(l) ? 2 : l.indexOf(q) >= 0 ? 1 : 0; if (i > 0 && s) { s -= 0.5; } if (s > best) { best = s; } }); return { n: n, s: best * 1000 + Math.min(n.deg || 0, 999) }; })
        .sort(function (a, b) { return b.s - a.s; }).slice(0, 8).map(function (x) { return x.n; });
      show();
    });
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { if (!hits.length) { return; } e.preventDefault(); cur = (cur + (e.key === "ArrowDown" ? 1 : hits.length - 1)) % hits.length; show(); }
      else if (e.key === "Enter") { e.preventDefault(); pick(cur < 0 ? 0 : cur); }
      else if (e.key === "Escape") { e.stopPropagation(); hits = []; cur = -1; show(); if (!input.value) { input.blur(); } }
    });
    input.addEventListener("blur", function () { setTimeout(function () { hits = []; cur = -1; show(); }, 120); });
  }

  // Where to start: the most connected ideas on the map (concepts, not fields), as chips over the bottom left.
  if (startBox) {
    nodes.filter(function (n) { return n.kind === "tag" && n.topic_kind === "concept"; })
      .sort(function (a, b) { return b.deg - a.deg; }).slice(0, opts.starts || 6)
      .forEach(function (n) { startBox.appendChild(nodeButton(n)); });
    startBox.addEventListener("click", function (e) { var b = e.target.closest("[data-id]"); if (b) { focusOn(b.getAttribute("data-id")); } });
    startBox.setAttribute("data-ready", "1");
    startBox.hidden = !!sel;
  }

  // Export -----------------------------------------------------------------
  function save(blob, name) {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }
  var base = (location.hostname || "site").replace(/^www\./, "").replace(/\W+/g, "-") + "-map";
  // The whole graph, fitted, on the map's own ground at 1600 x 1000 (rendered at 2x); filters and selection apply as
  // shown. `paint` runs with the export view in place and the live view restored afterwards.
  function withExportView(paint) {
    var keep = { ctx: ctx, W: W, H: H, dpr: dpr, scale: scale, tx: tx, ty: ty, view: view };
    W = 1600; H = 1000; view = { padTop: 36, bg: "#0b1412" };
    fit(false);
    try { return paint(); } finally {
      ctx = keep.ctx; W = keep.W; H = keep.H; dpr = keep.dpr; scale = keep.scale; tx = keep.tx; ty = keep.ty; view = keep.view;
      draw();
    }
  }
  var stamp = function () { return location.host + location.pathname + " · " + new Date().toISOString().slice(0, 10); };
  function renderCanvas() {
    return withExportView(function () {
      var off = document.createElement("canvas");
      off.width = 3200; off.height = 2000;
      ctx = off.getContext("2d"); dpr = 2;
      draw();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = "500 13px " + font; ctx.fillStyle = "rgba(244, 240, 223, 0.55)"; ctx.textBaseline = "alphabetic";
      ctx.fillText(stamp(), 24, H - 20);
      return off;
    });
  }
  function exportPng() {
    renderCanvas().toBlob(function (b) { if (b) { save(b, base + ".png"); } }, "image/png");
  }
  // AVIF: the browser's own encoder when it has one; otherwise libavif compiled to WebAssembly (the single-threaded
  // codec of @jsquash/avif 2.1.1, Apache-2.0), served from the theme's static/vendor/avif/ and loaded only when
  // someone asks for an AVIF, so the export never calls a third party.
  var AVIF_CODEC = ASSETS + "vendor/avif/";
  var AVIF_OPTIONS = { quality: 62, qualityAlpha: -1, denoiseLevel: 0, tileColsLog2: 0, tileRowsLog2: 0, speed: 7, subsample: 1, chromaDeltaQ: false, sharpness: 0, tune: 0, enableSharpYUV: false, bitDepth: 8, lossless: false };
  var avifModule = null;
  function avifEncode(data) {
    if (!avifModule) {
      avifModule = import(AVIF_CODEC + "avif_enc.js").then(function (m) {
        return m.default({ noInitialRun: true, locateFile: function (f) { return AVIF_CODEC + f; } });
      });
    }
    return avifModule.then(function (mod) {
      var out = mod.encode(new Uint8Array(data.data.buffer), data.width, data.height, AVIF_OPTIONS);
      if (!out) { throw new Error("AVIF encoding failed"); }
      return out.buffer;
    });
  }
  function exportAvif(btn) {
    var off = renderCanvas();
    off.toBlob(function (b) {
      var menu = btn && btn.closest("details");
      if (b && b.type === "image/avif") { save(b, base + ".avif"); if (menu) { menu.open = false; } return; }
      var label = btn ? btn.innerHTML : "";
      if (btn) { btn.disabled = true; btn.innerHTML = T("Encoding…") + " <small>AVIF</small>"; }
      var data = off.getContext("2d").getImageData(0, 0, off.width, off.height);
      avifEncode(data).then(function (buf) {
        save(new Blob([buf], { type: "image/avif" }), base + ".avif");
      }).catch(function () {
        if (btn) { btn.innerHTML = T("AVIF failed, saving PNG") + " <small>PNG</small>"; }
        off.toBlob(function (p) { if (p) { save(p, base + ".png"); } }, "image/png");
      }).then(function () {
        if (btn) { setTimeout(function () { btn.disabled = false; btn.innerHTML = label; if (menu) { menu.open = false; } }, 1200); }
      });
    }, "image/avif");
  }
  // SVG: the same picture as vectors; links as lines, each node its disc and icon (the sprite's path data), and the
  // same labels as the image, set in the site's own font, embedded (the two weights the labels use), so the file
  // looks the same wherever it is opened.
  var SVG_FONTS = [["geist-regular.woff2", 400], ["geist-medium.woff2", 500]], fontCss = null;
  function embeddedFonts() {
    if (!fontCss) {
      fontCss = Promise.all(SVG_FONTS.map(function (f) {
        return fetch(ASSETS + "fonts/" + f[0]).then(function (r) { if (!r.ok) { throw new Error(f[0]); } return r.blob(); }).then(function (b) {
          return new Promise(function (ok) { var fr = new FileReader(); fr.onload = function () { ok(fr.result.split(",")[1]); }; fr.readAsDataURL(b); });
        }).then(function (b64) {
          return '@font-face { font-family: "Seijaku Sans"; font-weight: ' + f[1] + '; src: url(data:font/woff2;base64,' + b64 + ') format("woff2"); }';
        });
      })).then(function (rules) { return rules.join("\n"); }).catch(function () { fontCss = null; return ""; });
    }
    return fontCss;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function r2(v) { return Math.round(v * 100) / 100; }
  function exportSvg() {
    var svg = withExportView(function () {
      var off = document.createElement("canvas"); ctx = off.getContext("2d"); dpr = 1;   // a context only to measure labels
      var X = function (v) { return r2(v * scale + tx); }, Y = function (v) { return r2(v * scale + ty); };
      var o = ['<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + " " + H + '" font-family="' + esc('"Seijaku Sans", ' + font) + '">',
        "<!--FONTS-->", '<rect width="100%" height="100%" fill="#0b1412"/>', '<g stroke-width="1">'];
      links.forEach(function (l) {
        if (!visible(l.a) || !visible(l.b)) { return; }
        var on = sel && (l.a === sel || l.b === sel);
        o.push('<line x1="' + X(l.a.x) + '" y1="' + Y(l.a.y) + '" x2="' + X(l.b.x) + '" y2="' + Y(l.b.y) + '" stroke="' + (on ? "rgba(114, 215, 220, 0.75)" : sel ? "rgba(244, 240, 223, 0.04)" : restStroke(l)) + '"/>');
      });
      o.push("</g>");
      nodes.forEach(function (n) {
        if (!visible(n)) { return; }
        var st = STYLE[n.kind], r = n.r * scale, cx = X(n.x), cy = Y(n.y), parts = icon(iconOf(n));
        o.push('<g' + (lit(n) ? "" : ' opacity="0.18"') + ">");
        o.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + r2(r) + '" fill="#0b1412" stroke="' + st.color + '" stroke-width="' + r2(Math.max(0.9, n.r * 0.16) * scale) + '"/>');
        if (parts && r >= 5) {
          var s = r * 1.18;
          o.push('<g transform="translate(' + r2(cx - s / 2) + " " + r2(cy - s / 2) + ") scale(" + r2(s / 256 * 1000) / 1000 + ')" fill="' + st.color + '">');
          parts.forEach(function (pt) { o.push('<path d="' + pt.d + '"' + (pt.alpha < 1 ? ' opacity="' + pt.alpha + '"' : "") + "/>"); });
          o.push("</g>");
        } else {
          o.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + r2(r * 0.38) + '" fill="' + st.color + '"/>');
        }
        o.push("</g>");
      });
      labelItems().forEach(function (l) {
        o.push('<rect x="' + r2(l.box[0]) + '" y="' + r2(l.box[1]) + '" width="' + r2(l.box[2] - l.box[0]) + '" height="' + r2(l.box[3] - l.box[1]) + '" fill="rgba(11, 20, 18, 0.72)"/>');
        o.push('<text x="' + r2(l.x) + '" y="' + r2(l.y) + '" dominant-baseline="hanging" font-size="' + (l.big ? 13 : 12) + '" font-weight="' + (l.big ? 500 : 400) + '" fill="' + l.color + '">' + esc(l.text) + "</text>");
      });
      o.push('<text x="24" y="' + (H - 20) + '" font-size="13" font-weight="500" fill="rgba(244, 240, 223, 0.55)">' + esc(stamp()) + "</text>");
      o.push("</svg>");
      return o.join("\n");
    });
    embeddedFonts().then(function (css) {
      var out = svg.replace("<!--FONTS-->", css ? "<defs><style>\n" + css + "\n</style></defs>" : "");
      save(new Blob([out + "\n"], { type: "image/svg+xml" }), base + ".svg");
    });
  }
  // Everything on the map (not just what is shown): nodes with their degree, and links as source/target pairs; the
  // same shape as /map.json.
  function graphJson() {
    var out = {
      source: location.origin + location.pathname,
      generated: new Date().toISOString(),
      nodes: nodes.map(function (n) { return { id: n.id, kind: n.kind, label: n.label, url: n.url, meta: n.meta, description: n.desc || undefined, degree: n.deg }; }),
      links: links.map(function (l) { return l.rel ? { source: l.a.id, target: l.b.id, rel: l.rel } : { source: l.a.id, target: l.b.id }; })
    };
    return JSON.stringify(out, null, 1) + "\n";
  }
  function exportJson() { save(new Blob([graphJson()], { type: "application/json" }), base + ".json"); }
  // The export menu sits in the figure or, on the map page, under it ([data-map-tools="<figure id>"]).
  var tools = fig.id ? document.querySelector('[data-map-tools="' + fig.id + '"]') : null;
  [].concat([].slice.call(fig.querySelectorAll("[data-export]")), tools ? [].slice.call(tools.querySelectorAll("[data-export]")) : []).forEach(function (b) {
    b.addEventListener("click", function () {
      var f = b.getAttribute("data-export");
      if (f === "png") { exportPng(); } else if (f === "avif") { exportAvif(b); } else if (f === "svg") { exportSvg(); } else { exportJson(); }
      var d = b.closest("details"); if (d && f !== "avif") { d.open = false; }
    });
  });

  // Run --------------------------------------------------------------------
  var running = false;
  function run() {
    if (running) { return; }
    running = true;
    (function frame() {
      tick(); tick();
      if (!touched) { fit(false, fitSteps); }
      draw();
      if (alpha > 0.004) { requestAnimationFrame(frame); } else { running = false; }
    })();
  }
  if (reduce && !opts.computeOnly) { while (alpha > 0.004) { tick(); } }
  if (window.ResizeObserver) { new ResizeObserver(resize).observe(canvas); } else { addEventListener("resize", resize); }
  resize();
  if (!reduce && !settled && !opts.computeOnly) { run(); }
  fig.classList.add("is-ready");
  if (opts.select) { setTimeout(function () { if (reduce || !running) { focusOn(opts.select, "pop"); } else { var w = setInterval(function () { if (!running) { clearInterval(w); focusOn(opts.select, "pop"); } }, 120); } }, 60); }
  return { focusOn: focusOn, json: graphJson, layout: computeLayout };
}

// One node's neighbourhood: the node, everything linked to it, and the links among those.
function neighbourhood(data, id) {
  var keep = {}; keep[id] = true;
  data.links.forEach(function (l) { if (!l) { return; } if (l[0] === id) { keep[l[1]] = true; } if (l[1] === id) { keep[l[0]] = true; } });
  return {
    nodes: data.nodes.filter(function (n) { return n && keep[n.id]; }),
    links: data.links.filter(function (l) { return l && keep[l[0]] && keep[l[1]]; })
  };
}

// The whole graph lives on the map page; fetch it once and reuse it for every local map.
var graphPromise = null;
function graph(src) {
  if (!graphPromise) {
    // graph.json beside the map page when the build wrote it (a small file, cached once for every page), else the
    // graph inline in the map page.
    var file = new URL("graph.json", new URL(src, location.href)).href;
    graphPromise = fetch(file, { credentials: "same-origin" }).then(function (r) { if (!r.ok) { throw new Error(r.status); } return r.json(); }).catch(function () {
      return fetch(src, { credentials: "same-origin" }).then(function (r) { return r.text(); }).then(function (html) {
        var m = html.match(/<script[^>]*id="?map-data"?[^>]*>([\s\S]*?)<\/script>/);
        if (!m || !m[1].trim()) { throw new Error("no map data"); }
        return JSON.parse(m[1]);
      });
    });
  }
  return graphPromise;
}

function local(fig) {
  var id = fig.getAttribute("data-focus");
  return graph(fig.getAttribute("data-src")).then(function (data) {
    var sub = neighbourhood(data, id);
    if (sub.nodes.length < 2) { fig.classList.add("is-empty"); return null; }
    return mount(fig, sub, { focus: id, padTop: 18, allLabels: sub.nodes.length <= 28 });
  }).catch(function () { fig.classList.add("is-empty"); });
}

window.SeijakuMap = { mount: mount, local: local, neighbourhood: neighbourhood };

// The full map page.
// The graph is inline in the page, or, after the site's build moved it out (raskell.io: mise run page-data), in the
// file the empty #map-data names in data-src, with the stored layout beside it.
var fig = document.querySelector("[data-map]");
var src = document.getElementById("map-data");
if (fig && src) {
  var inlineGraph = src.textContent.trim();
  (inlineGraph ? Promise.resolve(JSON.parse(inlineGraph)) :
    fetch(src.getAttribute("data-src"), { credentials: "same-origin" }).then(function (r) { return r.json(); })).then(function (data) {
  var hash = decodeURIComponent(location.hash.slice(1));
  var laid = document.getElementById("map-layout"), building = /[?&]map-layout\b/.test(location.search);
  var stored = data.layout || (laid ? JSON.parse(laid.textContent) : null);
  var api = mount(fig, data, { select: hash || null, zoom: 2, allWorks: false, history: true,
    layout: building ? null : stored, computeOnly: building });
  // `?map-layout`: the site's build opens the page this way in headless Chrome and reads the positions back.
  if (building) { var outEl = document.createElement("pre"); outEl.id = "map-layout-out"; outEl.textContent = JSON.stringify(api.layout()); document.body.appendChild(outEl); }
  document.querySelectorAll("[data-copy]").forEach(function (b) {
    var span = b.querySelector("span") || b, label = span.textContent;
    b.addEventListener("click", function () {
      var text = b.getAttribute("data-copy") === "url" ? b.getAttribute("data-url") : api.json();
      if (!navigator.clipboard) { return; }
      navigator.clipboard.writeText(text).then(function () {
        span.textContent = b.getAttribute("data-done") || "Copied"; b.classList.add("is-done");
        setTimeout(function () { span.textContent = label; b.classList.remove("is-done"); }, 1600);
      });
    });
  });
  });
}
// End-of-page maps load when their <details> opens (they may also be open from the start).
document.querySelectorAll("[data-localmap]").forEach(function (d) {
  var fig2 = d.querySelector("[data-focus]"), done = false;
  function go() { if (d.open && !done) { done = true; local(fig2); } }
  d.addEventListener("toggle", go); go();
});
})();
