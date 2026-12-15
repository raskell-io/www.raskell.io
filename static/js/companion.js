// The corner companion appears on the third page view. The footer switch and visit count
// are remembered locally. Its menu and speech use the current page's translated tips.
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
  var actor = new window.RaskellMascot(btn.querySelector("canvas"), "robot");

  // Talking. A line stays as long as it takes to read; the mouth moves for the first part of it.
  var lastSay = -1e9, lastLine = -1, hushAt = 0, chatted = 0, saidEnd = false;
  function say(text, href) {
    if (!text || root.hidden) { return; }
    bubble.textContent = "";
    if (href) { var a = document.createElement("a"); a.href = href; a.tabIndex = -1; a.textContent = text; bubble.appendChild(a); }
    else { bubble.textContent = text; }
    bubble.classList.add("is-on");
    var now = performance.now(); lastSay = now;
    actor.talk(Math.min(2200, 70 * text.length));
    clearTimeout(hushAt); hushAt = setTimeout(hush, 2600 + 55 * text.length);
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
    var play = item("play", root.dataset.playLabel, root.dataset.playUrl);
    play.insertAdjacentHTML("afterbegin", '<svg class="kicon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
      '<path d="M7 6h10c2 0 3.3 1.4 3.7 3.6l1.2 6.2c.5 2.8-2 4-4 2l-2.4-2.4h-7l-2.4 2.4c-2 2-4.5.8-4-2l1.2-6.2C3.7 7.4 5 6 7 6Z" fill="none" stroke="currentColor" stroke-width="1.8"/>' +
      '<path d="M7.5 9v4m-2-2h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><g fill="currentColor"><circle cx="15.5" cy="12" r="1.1"/><circle cx="18" cy="9.5" r="1.1"/></g></svg>');
    play.addEventListener("click", close);
    menu.appendChild(play);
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
    if (!actor.wake()) { actor.wave(true); }
    if (keyboard) { var f = menu.querySelector("a"); if (f) { f.focus(); } }
  }
  function close() { menu.hidden = true; btn.setAttribute("aria-expanded", "false"); }
  btn.addEventListener("click", function (ev) {
    if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button) { return; }
    ev.preventDefault();
    if (menu.hidden) { open(ev.detail === 0); } else { close(); }
  });
  document.addEventListener("click", function (ev) { if (!menu.hidden && !root.contains(ev.target)) { close(); } });
  document.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && !menu.hidden) { close(); btn.focus(); } });
  menu.addEventListener("keydown", function (ev) {
    if (ev.key !== "ArrowDown" && ev.key !== "ArrowUp") { return; }
    var links = [].slice.call(menu.querySelectorAll("a")), at = links.indexOf(document.activeElement);
    ev.preventDefault(); (links[(at + (ev.key === "ArrowDown" ? 1 : links.length - 1)) % links.length] || links[0]).focus();
  });
  btn.addEventListener("pointerenter", function (ev) {
    if (ev.pointerType === "touch") { return; }
    if (actor.wake()) { say(D.wake); return; }
    actor.wave();
    if (performance.now() - lastSay > 12000 && menu.hidden) { chatter(); }
  });

  // Now and then, unasked: at most two lines a page, never while asleep, never over another line.
  setInterval(function () {
    var now = performance.now();
    if (root.hidden || document.hidden || actor.asleep || chatted >= 2 || now - lastSay < 45000) { return; }
    if (Math.random() < .5) { chatted++; chatter(); }
  }, 20000);
  // The end of a page that took a while to read.
  window.addEventListener("scroll", function () {
    if (saidEnd || root.hidden || (D.mins || 0) < 3) { return; }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 400) { saidEnd = true; actor.wake(); var near = D.tips || [], next = near.filter(function (t) { return t.k === "after"; })[0] || near.filter(function (t) { return t.k === "near" || t.k === "before"; })[0]; if (next) { say(next.t, next.href); } else { say(D.end, D.map); } }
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
  var greetingTimer;
  function show(greet) {
    root.hidden = false;
    actor.start(true);
    perch();
    if (greet) { greetingTimer = setTimeout(function () { say(D.greet); }, 900); }
    else if ((D.mins || 0) >= 8) { greetingTimer = setTimeout(function () { say(D.read); }, 5000); }
  }
  function hide() {
    clearTimeout(greetingTimer);
    clearTimeout(hushAt);
    close(); hush(); actor.stop(); root.hidden = true;
  }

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
