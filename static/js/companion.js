// The companion: the tanuki in its robot disguise, in the corner of every page. It is drawn in code on the same
// 48x48 grid as the mascot (templates/shortcodes/mascot_egg.html), and the disguise is as sloppy as the others:
// the ears poke through the helmet, the fur shows at the neck, and the striped tail and the feet give it away.
// It breathes, blinks, swishes its tail, looks towards the pointer, waves when the pointer comes near, and falls
// asleep when left alone. It talks now and then in a speech bubble: a greeting the first time, the reading time on
// a long page, a line when the reader reaches the end, and a few small jokes. A click opens the search dialog (the
// tips for the page as a small menu, with search last (pressing / still opens search). Without motion (prefers-reduced-motion) it
// stands still and still talks.
//
// It does not come out on the first page a visitor sees: it appears on the third, with a greeting, and from then
// on on every page. A button in the footer switches it off and on. Both are remembered in local storage
// (raskell-companion: "off"; raskell-companion-pages: pages seen, up to 3), which the privacy page mentions.
(function () {
  var root = document.querySelector(".companion");
  if (!root) { return; }
  var btn = root.querySelector(".companion__bot"), bubble = root.querySelector(".companion__say");
  var D = { lines: [] };
  try { D = JSON.parse(document.getElementById("companion-data").textContent); } catch (e) {}
  // The labels pass through the templates' HTML escaping (a "/" arrives as "&#x2F;"): decode them as plain text.
  function plain(v) { var t = document.createElement("textarea"); t.innerHTML = v; return t.value; }
  (function decode(o) {
    for (var k in o) {
      if (typeof o[k] === "string") { o[k] = plain(o[k]); } else if (o[k] && typeof o[k] === "object") { decode(o[k]); }
    }
  })(D);
  var cv = btn.querySelector("canvas"), ctx = cv.getContext("2d"), W = 48, H = 48;
  var img = ctx.createImageData(W, H), g = new Uint8Array(W * H);
  var rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // The mascot's palette: index 0 is transparent; 9, the ground shadow, takes the text colour at low alpha.
  var HEX = [null, "#2b2230", "#eea65a", "#f9d9a0", "#9b4b3a", "#3f7f7c", "#2c5c5a", "#5b4652", "#fff8ec", null,
    "#f08a7a", "#8b8f99", "#c3c7cf", "#d8473a", "#f6c453", "#5f9e4a", "#e57a2e", "#efe3c6"];
  var P = HEX.map(function (h) { return h ? [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16), 255] : null; });
  function shade() { var m = getComputedStyle(btn).color.match(/\d+/g) || [0, 0, 0]; P[9] = [+m[0], +m[1], +m[2], 45]; }

  // Raster helpers, as in the mascot: shapes are tests on pixel centres; part() fills one and outlines it.
  function ell(cx, cy, rx, ry, a) {
    var c = Math.cos(a || 0), s = Math.sin(a || 0);
    return function (x, y) { var dx = x - cx, dy = y - cy, u = dx * c + dy * s, v = -dx * s + dy * c; return u * u / (rx * rx) + v * v / (ry * ry) <= 1; };
  }
  function tri(ax, ay, bx, by, cx, cy) {
    return function (x, y) {
      var d1 = (x - bx) * (ay - by) - (ax - bx) * (y - by), d2 = (x - cx) * (by - cy) - (bx - cx) * (y - cy), d3 = (x - ax) * (cy - ay) - (cx - ax) * (y - ay);
      return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0));
    };
  }
  function box(x0, y0, x1, y1) { return function (x, y) { return x >= x0 && x < x1 && y >= y0 && y < y1; }; }
  function cap(x0, y0, x1, y1, r) {
    return function (x, y) {
      var dx = x1 - x0, dy = y1 - y0, t = Math.max(0, Math.min(1, ((x - x0) * dx + (y - y0) * dy) / (dx * dx + dy * dy)));
      var ex = x - x0 - t * dx, ey = y - y0 - t * dy; return ex * ex + ey * ey <= r * r;
    };
  }
  function mask(f) { var m = new Uint8Array(W * H); for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) if (f(x + .5, y + .5)) m[y * W + x] = 1; return m; }
  function part(f, col, noLine) {
    var m = mask(f), i, x, y;
    for (i = 0; i < m.length; i++) if (m[i]) g[i] = col;
    if (!noLine) for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
      i = y * W + x;
      if (!m[i] && ((x > 0 && m[i - 1]) || (x < W - 1 && m[i + 1]) || (y > 0 && m[i - W]) || (y < H - 1 && m[i + W]))) g[i] = 1;
    }
    return m;
  }
  function fill(f, col, clip) { for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) { var i = y * W + x; if ((!clip || clip[i]) && f(x + .5, y + .5)) g[i] = col; } }
  function px(x, y, col) { if (x >= 0 && y >= 0 && x < W && y < H) g[y * W + x] = col; }
  function pix(rows, x0, y0, col) { rows.forEach(function (r, j) { for (var i = 0; i < r.length; i++) if (r[i] === "x") px(x0 + i, y0 + j, col); }); }

  function tail(bx, by, a) {
    var cx = bx + Math.sin(a) * 6, cy = by - Math.cos(a) * 6, c = Math.cos(a), s = Math.sin(a);
    var m = part(ell(cx, cy, 4.2, 7.2, a), 2);
    fill(function (x, y) { var v = -(x - cx) * s + (y - cy) * c; return v < -4.6 || (v > -2.6 && v < -1) || (v > 1 && v < 2.6); }, 7, m);
  }

  // The robot. o: bob, hb (helmet bob), sw (tail swish), eyes (open, happy, shut, wide), lx (look), arm (0, 1, 2).
  function robot(o) {
    var b = o.bob, h = o.hb, lx = o.lx || 0;
    part(ell(24, 45.6, 11, 1.7), 9, true);                                   // shadow
    tail(32, 41 + b, 1.05 + o.sw);                                           // the tanuki's tail
    part(ell(19.5, 44, 3, 2.2), 2); part(ell(28.5, 44, 3, 2.2), 2);          // and its feet
    var e1 = part(tri(12, 15 + h, 14, 4 + h, 21, 11 + h), 2);                 // its ears, through the helmet
    fill(tri(14.3, 13 + h, 15, 7.5 + h, 18.8, 11.5 + h), 4, e1);
    var e2 = part(tri(36, 15 + h, 34, 4 + h, 27, 11 + h), 2);
    fill(tri(33.7, 13 + h, 33, 7.5 + h, 29.2, 11.5 + h), 4, e2);
    var bd = part(ell(24, 36 + b, 8.5, 7.5), 17);                             // the suit
    fill(ell(20.5, 33 + b, 2.6, 1.6, -.4), 8, bd);
    part(ell(24, 37 + b, 2, 2), 16);                                         // chest light
    part(box(20, 28 + b, 28, 30 + b), 2, true);                              // fur at the neck
    part(ell(15.4, 36 + b, 2.2, 3.2, .25), 17);                               // left arm
    if (o.arm === 1) part(cap(31.8, 33 + b, 37, 24 + b, 2.1), 17);
    else if (o.arm === 2) part(cap(31.8, 33 + b, 39.5, 27 + b, 2.1), 17);
    else part(ell(32.6, 36 + b, 2.2, 3.2, -.25), 17);
    part(cap(24, 12 + h, 26.5, 7 + h, .5), 1, true);                          // antenna, a little crooked
    part(ell(27, 6 + h, 1.7, 1.7), 16);
    var hd = part(ell(24, 20 + h, 11, 9), 17);                                // helmet
    fill(ell(18.5, 15.5 + h, 3.6, 1.6, -.35), 8, hd);
    part(ell(24, 21 + h, 7.5, 5), 1, true);                                   // visor
    part(ell(12.8, 21 + h, 1.8, 3), 16); part(ell(35.2, 21 + h, 1.8, 3), 16); // ear cups
    [20, 26].forEach(function (x0) {
      var x = x0 + lx;
      if (o.eyes === "shut") pix(["xx"], x0, 22 + h, 8);
      else if (o.eyes === "happy") pix([".xx.", "x..x"], x0 - 1, 20 + h, 8);
      else if (o.eyes === "wide") pix(["xx", "xx", "xx"], x0, 19 + h, 8);
      else pix(["xx", "xx"], x, 20 + h, 8);
    });
    if (o.talk) pix([".x.", "x.x", ".x."], 23, 24 + h, 4);                   // the tanuki's mouth, under the visor
    else pix(["x.x", ".x."], 23, 24 + h, 4);
  }
  function zzz(now) {
    for (var k = 0; k < 2; k++) {
      var p = ((now / 1600) + k / 2) % 1, y = Math.round(9 - p * 8), x = 36 + k * 3 + Math.round(p * 3);
      if (p < .9) pix(["xxxx", "..x.", ".x..", "xxxx"], x, y, 1);
    }
  }

  // Talking. A line stays as long as it takes to read; the mouth moves for the first part of it.
  var talkUntil = 0, lastSay = -1e9, lastLine = -1, hushAt = 0, chatted = 0, saidEnd = false;
  function say(text, href) {
    if (!text || root.hidden) { return; }
    bubble.textContent = "";
    if (href) { var a = document.createElement("a"); a.href = href; a.tabIndex = -1; a.textContent = text; bubble.appendChild(a); }
    else { bubble.textContent = text; }
    bubble.classList.add("is-on");
    var now = performance.now(); lastSay = now;
    talkUntil = now + Math.min(2200, 70 * text.length);
    clearTimeout(hushAt); hushAt = setTimeout(hush, 2600 + 55 * text.length);
    tick();
  }
  function hush() { bubble.classList.remove("is-on"); }
  // What to say: mostly a tip for this page (worked out at build time: its topic, the pages next to it, the book it
  // draws on, its place on the map), each at most once a page, and in between one of the small jokes.
  var tips = (D.tips || []).slice(), told = 0;
  function chatter() {
    if (tips.length && (told % 3 !== 2 || !D.lines || !D.lines.length)) {
      var k = Math.floor(Math.random() * tips.length), tip = tips.splice(k, 1)[0];
      told++; say(tip.t, tip.href); return;
    }
    if (!D.lines || !D.lines.length) { return; }
    var i = Math.floor(Math.random() * D.lines.length);
    if (i === lastLine) { i = (i + 1) % D.lines.length; }
    lastLine = i; told++;
    say(D.lines[i], i === 1 ? D.map : null);
  }

  var mode = "idle", t0 = performance.now(), lastAct = t0, blinkAt = t0 + 2500, waveAt = -1e9, look = 0, lookAt = 0;
  function go(m) { mode = m; t0 = performance.now(); }
  function draw(now) {
    var e = now - t0, sw = rm ? 0 : Math.sin(now / 650) * .16;
    if (mode === "wave" && e > 1500) go("idle");
    else if (mode === "wake" && e > 700) go("idle");
    else if (mode === "idle" && now - lastAct > 30000 && now > talkUntil + 4000) { go("sleep"); hush(); }
    e = now - t0;
    if (now - lookAt > 3000) look = 0;
    var bob = rm ? 0 : Math.floor(now / 600) % 2, hb = rm ? 0 : Math.floor((now - 150) / 600) % 2;
    var o = { bob: bob, hb: hb, sw: sw, eyes: "open", lx: look, arm: 0, talk: !rm && now < talkUntil && Math.floor(now / 140) % 2 === 0 };
    if (!rm && now > blinkAt) { o.eyes = "shut"; if (now > blinkAt + 130) blinkAt = now + 2200 + Math.random() * 3500; }
    g.fill(0);
    if (mode === "sleep") { o.bob = o.hb = rm ? 0 : Math.floor(now / 1500) % 2; o.eyes = "shut"; o.lx = 0; o.talk = false; robot(o); if (!rm) zzz(now); }
    else if (mode === "wake") { o.eyes = "wide"; o.bob = o.hb = e < 250 ? -1 : 0; robot(o); }
    else if (mode === "wave") { o.eyes = "happy"; o.arm = Math.floor(e / 220) % 2 + 1; robot(o); }
    else robot(o);
    var d = img.data;
    for (var i = 0; i < g.length; i++) {
      var c = P[g[i]], j = i * 4;
      if (!c) { d[j + 3] = 0; continue; }
      d[j] = c[0]; d[j + 1] = c[1]; d[j + 2] = c[2]; d[j + 3] = c[3];
    }
    ctx.putImageData(img, 0, 0);
  }

  var raf = 0, lastDraw = 0;
  function frame(now) { raf = 0; if (now - lastDraw >= 90) { lastDraw = now; draw(now); } tick(); }
  function tick() { if (!raf && !document.hidden && !root.hidden && !rm) raf = requestAnimationFrame(frame); }
  document.addEventListener("visibilitychange", tick);
  new MutationObserver(function () { shade(); draw(performance.now()); }).observe(document.documentElement, { attributes: true });
  shade();

  function wake() { go("wake"); say(D.wake); }
  // A click (or a tap) opens a small menu: the tips for this page, worked out at build time, and search last. It is
  // the same on a phone, where there is no pointer to wave at: the menu is the greeting. "/" still opens search
  // directly. Without JavaScript the robot is a link to the search page.
  var ICON = { topic: "topic", book: "book", before: "article", after: "article", near: "article", map: "link", newest: "article", start: "series" };
  var menu = document.createElement("div");
  menu.className = "companion__menu"; menu.id = "companion-menu"; menu.hidden = true;
  function item(k, text, href) {
    var a = document.createElement("a"); a.href = href;
    if (ICON[k] && document.getElementById("kicon-" + ICON[k])) { a.innerHTML = '<svg class="kicon" aria-hidden="true" focusable="false"><use href="#kicon-' + ICON[k] + '"/></svg>'; }
    a.appendChild(document.createTextNode(text));
    return a;
  }
  (function build() {
    if (D.menu) { var h = document.createElement("p"); h.className = "companion__menu-head"; h.textContent = D.menu; menu.appendChild(h); }
    (D.tips || []).forEach(function (t) { menu.appendChild(item(t.k, t.t, t.href)); });
    var s = item("search", D.search || "Search", btn.getAttribute("href"));
    s.className = "companion__menu-search";
    s.insertAdjacentHTML("afterbegin", '<svg class="kicon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15.5 15.5 20 20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>');
    s.insertAdjacentHTML("beforeend", ' <kbd>/</kbd>');
    s.addEventListener("click", function (ev) {
      var dialog = document.getElementById("search");
      if (dialog && typeof dialog.showModal === "function") { ev.preventDefault(); close(); document.dispatchEvent(new KeyboardEvent("keydown", { key: "/", bubbles: true })); }
    });
    menu.appendChild(s);
  })();
  root.insertBefore(menu, btn);
  btn.setAttribute("aria-controls", menu.id); btn.setAttribute("aria-expanded", "false");
  function open(keyboard) {
    hush(); menu.hidden = false; btn.setAttribute("aria-expanded", "true");
    lastAct = performance.now(); if (!rm) { waveAt = lastAct; go("wave"); }
    if (keyboard) { var f = menu.querySelector("a"); if (f) { f.focus(); } }
  }
  function close() { menu.hidden = true; btn.setAttribute("aria-expanded", "false"); }
  btn.addEventListener("click", function (ev) {
    if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button) { return; }
    ev.preventDefault();
    if (mode === "sleep") { go("wake"); }
    if (menu.hidden) { open(ev.detail === 0); } else { close(); }
  });
  document.addEventListener("click", function (ev) { if (!menu.hidden && !root.contains(ev.target)) { close(); } });
  document.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && !menu.hidden) { close(); btn.focus(); } });
  menu.addEventListener("keydown", function (ev) {
    if (ev.key !== "ArrowDown" && ev.key !== "ArrowUp") { return; }
    var links = [].slice.call(menu.querySelectorAll("a")), at = links.indexOf(document.activeElement);
    ev.preventDefault(); (links[(at + (ev.key === "ArrowDown" ? 1 : links.length - 1)) % links.length] || links[0]).focus();
  });
  btn.addEventListener("pointerenter", function () {
    var now = performance.now(); lastAct = now;
    if (mode === "sleep") { wake(); return; }
    if (mode === "idle" && !rm && now - waveAt > 8000) { waveAt = now; go("wave"); }
    if (now - lastSay > 12000 && menu.hidden) { chatter(); }
  });
  document.addEventListener("pointermove", function (ev) {
    var r = cv.getBoundingClientRect(), dx = ev.clientX - (r.left + r.width / 2);
    look = dx > r.width * .6 ? 1 : dx < -r.width * .6 ? -1 : 0;
    lookAt = performance.now();
    if (Math.abs(dx) < r.width * 3 && Math.abs(ev.clientY - (r.top + r.height / 2)) < r.height * 3) lastAct = lookAt;
  }, { passive: true });

  // Now and then, unasked: at most two lines a page, never while asleep, never over another line.
  setInterval(function () {
    var now = performance.now();
    if (root.hidden || document.hidden || mode === "sleep" || chatted >= 2 || now - lastSay < 45000) { return; }
    if (Math.random() < .5) { chatted++; chatter(); }
  }, 20000);
  // The end of a page that took a while to read.
  window.addEventListener("scroll", function () {
    if (saidEnd || root.hidden || (D.mins || 0) < 3) { return; }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 400) { saidEnd = true; lastAct = performance.now(); if (mode === "sleep") { go("idle"); } var near = D.tips || [], next = near.filter(function (t) { return t.k === "after"; })[0] || near.filter(function (t) { return t.k === "near" || t.k === "before"; })[0]; if (next) { say(next.t, next.href); } else { say(D.end, D.map); } }
  }, { passive: true });

  // At the bottom of the page it climbs on top of the footer's last row, so that it never sits on its switches.
  var meta = document.querySelector(".footer__meta");
  function perch() {
    if (!meta || root.hidden) { return; }
    var lift = window.innerHeight - meta.getBoundingClientRect().top + 8;
    root.style.bottom = lift > 16 ? lift + "px" : "";
  }
  window.addEventListener("scroll", perch, { passive: true });
  window.addEventListener("resize", perch);

  // Coming out, and the switch in the footer.
  function store(k, v) { try { if (v == null) { localStorage.removeItem(k); } else { localStorage.setItem(k, v); } } catch (e) {} }
  function load(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  var K_OFF = "raskell-companion", K_PAGES = "raskell-companion-pages", COME_OUT = 3;
  function show(greet) {
    root.hidden = false; lastAct = performance.now(); go("idle");
    if (!rm) { root.classList.add("is-arriving"); setTimeout(function () { root.classList.remove("is-arriving"); }, 700); }
    draw(performance.now()); tick(); perch();
    if (greet) { setTimeout(function () { waveAt = performance.now(); go("wave"); say(D.greet); }, 900); }
    else if ((D.mins || 0) >= 8) { setTimeout(function () { say(D.read); }, 5000); }
  }
  function hide() { hush(); root.hidden = true; }

  var pages = parseInt(load(K_PAGES) || "0", 10) || 0, debut = pages === COME_OUT - 1;
  if (pages < COME_OUT) { pages++; store(K_PAGES, String(pages)); }
  var off = load(K_OFF) === "off";
  if (!off && pages >= COME_OUT) { show(debut); }

  var anchor = document.querySelector(".footer .scheme") || document.querySelector(".footer__meta-end");
  if (anchor && D.switch) {
    var grp = document.createElement("div");
    grp.className = "scheme companion-switch";
    var sw = document.createElement("button");
    sw.type = "button"; sw.textContent = D.switch; sw.title = D.switchTitle || D.switch;
    sw.setAttribute("aria-pressed", String(!off));
    sw.addEventListener("click", function () {
      off = !off;
      sw.setAttribute("aria-pressed", String(!off));
      if (off) { store(K_OFF, "off"); hide(); }
      else { store(K_OFF, null); store(K_PAGES, String(COME_OUT)); show(false); }
    });
    grp.appendChild(sw);
    anchor.insertAdjacentElement("afterend", grp);
  }
})();
