// A globe of places (templates/shortcodes/places_globe.html): an orthographic projection drawn in SVG, without a
// library. Land comes from Natural Earth's 1:110m outlines (static/data/geo/land-110m.json, rings of [lon, lat]);
// the places and lines from the JSON inside the figure. Each land ring is clipped at the horizon in 3D, and the
// part behind the globe is replaced by an arc along its edge, in the direction the hidden part went round, so
// the fill stays right as the globe turns. Drag to turn it; it turns by itself until touched, unless the reader
// asked for reduced motion; a button in the list turns it to that place. Over the land lies a heat map of the
// cultures in the data, and arcs join the places it names.
(function () {
  var figs = document.querySelectorAll("[data-globe]");
  if (!figs.length || !window.fetch) { return; }
  var NS = "http://www.w3.org/2000/svg", RAD = Math.PI / 180, S = 600, R = 284, C = S / 2;
  var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(name, attrs, parent) {
    var e = document.createElementNS(NS, name);
    for (var k in attrs) { e.setAttribute(k, attrs[k]); }
    if (parent) { parent.appendChild(e); }
    return e;
  }

  // Rotated unit-sphere coordinates for a point, with the view centred on (lat0, lon0): x right, y up, z towards
  // the reader. A point is on the visible side when z > 0.
  function rot(lat, lon, v) {
    var p = lat * RAD, l = (lon - v.lon) * RAD, p0 = v.lat * RAD;
    var cp = Math.cos(p), sp = Math.sin(p), cl = Math.cos(l);
    return [cp * Math.sin(l), Math.cos(p0) * sp - Math.sin(p0) * cp * cl, Math.sin(p0) * sp + Math.cos(p0) * cp * cl];
  }
  function sx(x) { return (C + x * R).toFixed(1); }
  function sy(y) { return (C - y * R).toFixed(1); }
  function cut(a, b) {   // where the chord from a (visible) to b (hidden) crosses z = 0, pushed out to the edge
    var t = a[2] / (a[2] - b[2]), x = a[0] + t * (b[0] - a[0]), y = a[1] + t * (b[1] - a[1]);
    return Math.atan2(y, x);
  }
  function wrap(d) { while (d > Math.PI) { d -= 2 * Math.PI; } while (d < -Math.PI) { d += 2 * Math.PI; } return d; }

  // One land ring as an SVG path segment, or "" when it is wholly behind the globe. The ring is cut where it
  // crosses the horizon; each hidden stretch becomes an arc along the rim, the short way or the long way round.
  // Which way is decided by winding: outer rings are clockwise and holes anticlockwise, and the orthographic
  // projection keeps that on the visible side, so of the choices that keep the ring's winding the smallest is
  // the right one; a sliver along the rim, with almost no area, may wind either way. (The angle the hidden stretch sweeps behind the globe is no guide: near the point opposite the
  // view it jumps.)
  function ringPath(ring, v, hole) {
    var pts = ring.map(function (c) { return rot(c[1], c[0], v); }), n = pts.length, s = -1, i;
    for (i = 0; i < n; i++) { if (pts[i][2] > 0) { s = i; break; } }
    if (s < 0) { return ""; }
    var parts = [], run = [], hidden = false, a0 = 0;
    for (var k = 1; k <= n; k++) {
      var p = pts[(s + k) % n], prev = pts[(s + k - 1) % n];
      if (p[2] > 0) {
        if (hidden) { parts.push(run); run = []; parts.push({ a0: a0, a1: cut(p, prev) }); hidden = false; }
        run.push(p);
      } else if (!hidden) { a0 = cut(prev, p); run.push([Math.cos(a0), Math.sin(a0)]); hidden = true; }
    }
    parts.push(run);
    var arcs = parts.filter(function (x) { return !Array.isArray(x); });
    function build(mask) {
      var out = [], ai = 0;
      parts.forEach(function (x) {
        if (Array.isArray(x)) { out.push.apply(out, x); return; }
        var d = wrap(x.a1 - x.a0);
        if (mask & (1 << ai++)) { d -= (d > 0 ? 1 : -1) * 2 * Math.PI; }
        var steps = Math.max(1, Math.ceil(Math.abs(d) / (6 * RAD)));
        for (var m = 1; m <= steps; m++) { var a = x.a0 + d * m / steps; out.push([Math.cos(a), Math.sin(a)]); }
      });
      return out;
    }
    function area(q) { var a = 0; for (var m = 0; m < q.length; m++) { var u = q[m], w = q[(m + 1) % q.length]; a += u[0] * w[1] - w[0] * u[1]; } return a / 2; }
    var best = null, bestA = Infinity, want = hole ? 1 : -1;
    if (arcs.length && arcs.length <= 8) {
      for (var mask = 0; mask < (1 << arcs.length); mask++) {
        var q = build(mask), a = area(q);
        // A sliver along the rim has almost no area, and its sign is noise: it counts as either winding.
        if ((a * want > 0 || Math.abs(a) < 0.03) && Math.abs(a) < bestA) { best = q; bestA = Math.abs(a); }
      }
    }
    var out = best || build(0);
    return "M" + out.map(function (q) { return sx(q[0]) + "," + sy(q[1]); }).join("L") + "Z";
  }

  // A line (graticule, river) as visible runs only.
  function linePath(latlons, v) {
    var d = "", pen = false;
    latlons.forEach(function (c) {
      var p = rot(c[0], c[1], v);
      if (p[2] > 0) { d += (pen ? "L" : "M") + sx(p[0]) + "," + sy(p[1]); pen = true; } else { pen = false; }
    });
    return d;
  }

  var graticule = [];
  (function () {
    var lat, lon, line;
    for (lon = -180; lon < 180; lon += 30) { line = []; for (lat = -90; lat <= 90; lat += 3) { line.push([lat, lon]); } graticule.push(line); }
    for (lat = -60; lat <= 60; lat += 30) { line = []; for (lon = -180; lon <= 180; lon += 3) { line.push([lat, lon]); } graticule.push(line); }
  })();

  // The heat map of the three cultures: a small canvas, one pixel per few screen pixels, where each pixel is turned
  // back into a latitude and longitude and warmed by every heat point near it (a Gaussian over the distance on the
  // sphere). Colours mix by weight; the image is laid over the land only.
  var HN = 150;
  function heatImage(cv, cultures, cols, v) {
    var ctx = cv.getContext("2d"), img = ctx.createImageData(HN, HN), px = img.data;
    var p0 = v.lat * RAD, c0 = Math.cos(p0), s0 = Math.sin(p0), l0 = v.lon * RAD;
    var pts = [];
    cultures.forEach(function (c, ci) {
      c.heat.forEach(function (h) {
        var la = h[0] * RAD, lo = h[1] * RAD, sg = h[3] * RAD;
        pts.push([Math.cos(la) * Math.cos(lo), Math.cos(la) * Math.sin(lo), Math.sin(la), h[2], 1 / (2 * sg * sg), ci]);
      });
    });
    var acc = [0, 0, 0];
    for (var j = 0; j < HN; j++) {
      var y = 1 - 2 * (j + 0.5) / HN;
      for (var i = 0; i < HN; i++) {
        var x = 2 * (i + 0.5) / HN - 1, r2 = x * x + y * y, o = (j * HN + i) * 4;
        if (r2 >= 1) { px[o + 3] = 0; continue; }
        var z = Math.sqrt(1 - r2), sp = y * c0 + z * s0, cl = z * c0 - y * s0;
        var lon = l0 + Math.atan2(x, cl), cp = Math.sqrt(Math.max(0, 1 - sp * sp));
        var wx = cp * Math.cos(lon), wy = cp * Math.sin(lon), wz = sp;
        acc[0] = acc[1] = acc[2] = 0;
        for (var k = 0; k < pts.length; k++) {
          var q = pts[k], d2 = 2 * (1 - (wx * q[0] + wy * q[1] + wz * q[2]));
          acc[q[5]] += q[3] * Math.exp(-d2 * q[4]);
        }
        var sum = acc[0] + acc[1] + acc[2];
        if (sum < 0.02) { px[o + 3] = 0; continue; }
        var rr = 0, gg = 0, bb = 0;
        for (var m = 0; m < 3; m++) { var w = acc[m] / sum; rr += cols[m][0] * w; gg += cols[m][1] * w; bb += cols[m][2] * w; }
        px[o] = rr; px[o + 1] = gg; px[o + 2] = bb; px[o + 3] = 255 * Math.min(1, Math.pow(sum, 0.8));
      }
    }
    ctx.putImageData(img, 0, 0);
    return cv.toDataURL();
  }
  function rgb(str) {
    var m = /#([0-9a-f]{6})/i.exec(str || "");
    if (m) { var n = parseInt(m[1], 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
    m = /rgba?\(([^)]+)\)/.exec(str || "");
    return m ? m[1].split(",").slice(0, 3).map(Number) : [128, 128, 128];
  }
  // A great circle between two places, as [lat, lon] points.
  function arcPoints(a, b) {
    function vec(p) { var la = p.lat * RAD, lo = p.lon * RAD; return [Math.cos(la) * Math.cos(lo), Math.cos(la) * Math.sin(lo), Math.sin(la)]; }
    var u = vec(a), w = vec(b), om = Math.acos(Math.max(-1, Math.min(1, u[0] * w[0] + u[1] * w[1] + u[2] * w[2]))), out = [];
    for (var i = 0; i <= 96; i++) {
      var t = i / 96, k1 = Math.sin((1 - t) * om) / Math.sin(om), k2 = Math.sin(t * om) / Math.sin(om);
      var x = k1 * u[0] + k2 * w[0], y = k1 * u[1] + k2 * w[1], z = k1 * u[2] + k2 * w[2];
      out.push([Math.atan2(z, Math.sqrt(x * x + y * y)) / RAD, Math.atan2(y, x) / RAD]);
    }
    return out;
  }
  var uid = 0;

  function setup(fig, land) {
    var data = JSON.parse(fig.querySelector("[data-globe-data]").textContent);
    var stage = fig.querySelector("[data-stage]"), id = "globe-" + (++uid);
    var svg = el("svg", { viewBox: "0 0 " + S + " " + S, class: "globe__svg" }, stage);
    var defs = el("defs", {}, svg);
    var shade = el("radialGradient", { id: id + "-shade", cx: "38%", cy: "32%", r: "75%" }, defs);
    el("stop", { offset: "0%", class: "globe__sea-hi" }, shade);
    el("stop", { offset: "100%", class: "globe__sea-lo" }, shade);
    var clip = el("clipPath", { id: id + "-land" }, defs);
    var clipPath = el("path", { "clip-rule": "evenodd" }, clip);
    el("circle", { cx: C, cy: C, r: R, class: "globe__sea", fill: "url(#" + id + "-shade)" }, svg);
    var ground = el("path", { class: "globe__land", "fill-rule": "evenodd" }, svg);
    var cultures = data.cultures || [], cv = null, heat = null;
    if (cultures.length) {
      cv = document.createElement("canvas"); cv.width = cv.height = HN;
      heat = el("image", { x: C - R, y: C - R, width: 2 * R, height: 2 * R, class: "globe__heat", "clip-path": "url(#" + id + "-land)", preserveAspectRatio: "none" }, svg);
    }
    var coast = el("path", { class: "globe__coast", "fill-rule": "evenodd" }, svg);
    var grat = el("path", { class: "globe__grat" }, svg);
    el("circle", { cx: C, cy: C, r: R, class: "globe__rim" }, svg);
    var byId = {}; data.places.forEach(function (p) { byId[p.id] = p; });
    var arcs = (data.arcs || []).filter(function (a) { return byId[a.from] && byId[a.to]; }).map(function (a) {
      return { pts: arcPoints(byId[a.from], byId[a.to]), path: el("path", { class: "globe__arc" }, svg) };
    });
    var lines = (data.lines || []).map(function (l) { return { l: l, path: el("path", { class: "globe__line globe--" + l.kind }, svg) }; });
    var icons = {}; (data.kinds || []).forEach(function (k) { icons[k.id] = k.icon; });
    // The small places first, so the badges of the main ones sit on top of them.
    var order = data.places.filter(function (p) { return !p.major; }).concat(data.places.filter(function (p) { return p.major; }));
    var marks = order.map(function (p) {
      var g = el("g", { class: "globe__mark globe--" + p.kind + (p.major ? " is-major" : "") }, svg), label = null;
      if (p.major) {   // a badge with the place's own icon (or its group's), and the name beside it
        el("circle", { r: 10.5, class: "globe__badge" }, g);
        var icon = p.icon || icons[p.kind];
        if (icon) { el("use", { href: "#gicon-" + icon, x: -7, y: -7, width: 14, height: 14, class: "globe__glyph" }, g); }
        label = el("text", { dx: 15, dy: 4 }, g); label.textContent = p.name;
      } else {
        el("circle", { r: 3, class: "globe__dot" }, g);
      }
      return { p: p, g: g, label: label };
    });

    var holes = {}; (land.holes || []).forEach(function (i) { holes[i] = true; });
    var start = byId.basel || data.places[0];
    var view = { lat: 30, lon: start ? start.lon : 0 }, auto = !still, tween = null, selected = null;

    function draw() {
      var d = land.rings.map(function (r, i) { return ringPath(r, view, holes[i]); }).join("");
      ground.setAttribute("d", d); coast.setAttribute("d", d); clipPath.setAttribute("d", d);
      if (heat) {
        var cs = getComputedStyle(fig);
        var cols = cultures.map(function (c) { return rgb(cs.getPropertyValue("--g-" + c.id)); });
        heat.setAttribute("href", heatImage(cv, cultures, cols, view));
      }
      grat.setAttribute("d", graticule.map(function (l) { return linePath(l, view); }).join(""));
      arcs.forEach(function (x) { x.path.setAttribute("d", linePath(x.pts, view)); });
      lines.forEach(function (x) { x.path.setAttribute("d", linePath(x.l.points, view)); });
      marks.forEach(function (m) {
        var q = rot(m.p.lat, m.p.lon, view), on = q[2] > 0.02;
        m.g.style.display = on ? "" : "none";
        if (!on) { return; }
        m.g.setAttribute("transform", "translate(" + sx(q[0]) + "," + sy(q[1]) + ")");
        m.g.classList.toggle("is-selected", selected === m.p.id);
        if (m.label) { var left = m.p.anchor === "end" || q[0] > 0.55; m.label.setAttribute("text-anchor", left ? "end" : "start"); m.label.setAttribute("dx", left ? -15 : 15); }
      });
    }
    if (window.matchMedia) { window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function () { draw(); }); }

    var t0 = 0;
    function frame(t) {
      if (tween) {
        var k = Math.min(1, (t - tween.t) / 1100), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        view.lat = tween.a.lat + (tween.b.lat - tween.a.lat) * e;
        view.lon = tween.a.lon + tween.dl * e;
        if (k >= 1) { tween = null; }
        draw();
      } else if (auto) {
        view.lon -= t0 ? (t - t0) * 0.004 : 0;
        draw();
      }
      t0 = t;
      if (tween || auto) { requestAnimationFrame(frame); } else { t0 = 0; }
    }
    function kick() { requestAnimationFrame(frame); }

    function goTo(p) {
      auto = false; selected = p.id;
      var b = { lat: Math.max(-60, Math.min(60, p.lat)), lon: p.lon };
      if (still) { view.lat = b.lat; view.lon = b.lon; draw(); }
      else { tween = { t: performance.now(), a: { lat: view.lat, lon: view.lon }, b: b, dl: wrap((b.lon - view.lon) * RAD) / RAD }; kick(); }
      fig.querySelectorAll("[data-place]").forEach(function (btn) { btn.setAttribute("aria-pressed", btn.getAttribute("data-place") === p.id ? "true" : "false"); });
    }
    fig.querySelectorAll("[data-place]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", "false");
      btn.addEventListener("click", function () {
        var p = data.places.filter(function (x) { return x.id === btn.getAttribute("data-place"); })[0];
        if (p) { goTo(p); }
      });
    });

    var drag = null;
    stage.addEventListener("pointerdown", function (e) {
      auto = false; tween = null;
      drag = { x: e.clientX, y: e.clientY, lat: view.lat, lon: view.lon, k: 180 / (stage.getBoundingClientRect().width || S) };
      stage.setPointerCapture(e.pointerId);
    });
    stage.addEventListener("pointermove", function (e) {
      if (!drag) { return; }
      view.lon = drag.lon - (e.clientX - drag.x) * drag.k;
      view.lat = Math.max(-80, Math.min(80, drag.lat + (e.clientY - drag.y) * drag.k));
      draw();
    });
    ["pointerup", "pointercancel"].forEach(function (n) { stage.addEventListener(n, function () { drag = null; }); });

    fig.classList.add("is-live");
    draw();
    if (auto) { kick(); }
  }

  fetch(figs[0].getAttribute("data-land")).then(function (r) { return r.json(); }).then(function (land) {
    figs.forEach(function (fig) { setup(fig, land); });
  }).catch(function () {});
})();
