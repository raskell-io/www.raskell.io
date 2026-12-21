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

  var quietKey = "raskell-companion-quiet", quiet = load(quietKey) === "on";
  function canTalk() {
    return !quiet && !root.hasAttribute("data-lookup") && !root.hidden && !document.hidden && menu.hidden && !document.querySelector("dialog[open]");
  }

  // Talking. A line stays as long as it takes to read; the mouth moves for the first part of it.
  var lastSay = -1e9, lastLine = -1, hushAt = 0, chatted = 0, saidEnd = false;
  function say(text, href) {
    if (!text || !canTalk()) { return; }
    bubble.textContent = "";
    if (href) { var a = document.createElement("a"); a.href = href; a.tabIndex = -1; a.textContent = text; bubble.appendChild(a); }
    else { bubble.textContent = text; }
    bubble.classList.add("is-on");
    var now = performance.now(); lastSay = now;
    actor.talk(Math.min(2200, 70 * text.length));
    clearTimeout(hushAt); hushAt = setTimeout(hush, 2600 + 55 * text.length);
  }
  function hush() { clearTimeout(hushAt); bubble.classList.remove("is-on"); }
  bubble.addEventListener("pointerenter", function () { clearTimeout(hushAt); });
  bubble.addEventListener("pointerleave", function () { hushAt = setTimeout(hush, 1500); });
  bubble.addEventListener("click", hush);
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
  function control(className, label, action) {
    var button = document.createElement("button");
    button.type = "button"; button.className = className; button.textContent = label;
    button.addEventListener("click", action);
    return button;
  }
  // Keep the bookmark on this page. In a long paragraph, preserve the fraction
  // above the viewport when rotation changes its line wrapping.
  var prose = document.querySelector(".post__body > .prose"), mark = null;
  var headings = prose ? Array.from(prose.querySelectorAll(":scope > h2[id]")) : [];
  function bookmark() {
    var node = prose;
    for (var child of prose.children) {
      var box = child.getBoundingClientRect();
      if (!box.height) continue;
      if (box.top > 0) break;
      node = child;
    }
    var bounds = node.getBoundingClientRect();
    return { node: node, offset: -bounds.top, height: bounds.height, progress: progress.textContent };
  }
  var jump = control("companion__jump", "", function () {
    var y = 0;
    if (mark) {
      var box = mark.node.getBoundingClientRect();
      var within = mark.offset > 0 && mark.offset < mark.height;
      y = box.top + window.scrollY + (within ? mark.offset * box.height / mark.height : mark.offset);
      mark = null;
    } else {
      mark = bookmark();
    }
    dismiss();
    window.scrollTo({ top: y, behavior: "instant" });
  });
  var jumpLabel = document.createElement("span"), progress = document.createElement("small");
  jump.append(jumpLabel, progress);
  var next = document.createElement("a"), caption = document.createElement("small"), title = document.createElement("span");
  next.className = "companion__next";
  next.append(caption, title);
  next.addEventListener("click", function (event) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    mark = null;
    close();
  });
  function updateJump() {
    if (!prose) return;
    var bounds = prose.getBoundingClientRect();
    var height = window.innerHeight;
    if (window.scrollY > height / 2) mark = null;
    jump.hidden = !mark && window.scrollY <= height / 2;
    jumpLabel.textContent = mark ? root.dataset.return : root.dataset.top;
    jump.classList.toggle("is-return", !!mark);
    // Only measure the article, excluding the hero, recommendations and footer.
    var range = bounds.height - height;
    var percent = range > 0 && bounds.top < 0 ? Math.min(100, Math.round(-100 * bounds.top / range)) + "%" : "";
    progress.textContent = mark ? mark.progress : percent;
    next.hidden = true;
    if (jump.hidden || mark || headings.length < 2 || bounds.bottom <= height) return;
    // A fragment jump leaves room for the fixed header, even in landscape.
    var anchorLine = parseFloat(getComputedStyle(headings[0]).scrollMarginTop) || 0;
    var line = Math.max(height * .3, anchorLine + 1);
    var index = headings.findIndex(function (heading) { return heading.getBoundingClientRect().top > line; });
    if (index < 0) return;
    var heading = headings[index];
    next.href = "#" + encodeURIComponent(heading.id);
    title.textContent = heading.textContent.trim();
    caption.textContent = root.dataset.next + " · " + (index + 1) + "/" + headings.length;
    next.hidden = false;
  }
  // Capture a short selection before tapping the robot collapses it. Never
  // take text from a form, editor, dialog or the companion itself.
  var main = document.getElementById("main-content");
  var searchTrigger = document.querySelector("button[data-search-open]");
  var searchDialog = document.getElementById("search");
  var canLookup = searchTrigger && searchDialog?.showModal && !document.querySelector(".garden--page");
  var selected = "";
  function selectedText() {
    var selection = window.getSelection();
    if (!canLookup || !main || !selection || selection.isCollapsed || !selection.rangeCount) return "";
    var range = selection.getRangeAt(0);
    if (!main.contains(range.commonAncestorContainer)) return "";
    for (var node of [range.startContainer, range.endContainer]) {
      var element = node.nodeType === 1 ? node : node.parentElement;
      if (element.closest("form, input, textarea, [contenteditable], dialog, .garden")) return "";
    }
    var text = selection.toString().trim().replace(/\s+/g, " ");
    return text.length <= 80 ? text : "";
  }
  function reflectSelection() {
    if (root.hidden) return;
    var available = !!selectedText();
    root.toggleAttribute("data-lookup", available);
    if (available) hush();
  }
  document.addEventListener("selectionchange", reflectSelection);
  function openSearch(query) {
    dismiss();
    searchTrigger.click();
    if (!query) return;
    var field = searchDialog.querySelector("input[type=search]");
    field.value = query;
    field.dispatchEvent(new Event("input", { bubbles: true }));
    if (document.activeElement === field) field.select();
  }
  var lookup = control("companion__lookup", "", function () { openSearch(phrase.textContent); });
  var phrase = document.createElement("bdi"), lookupLabel = document.createElement("small");
  lookupLabel.textContent = D.search;
  lookup.append(lookupLabel, phrase);
  btn.addEventListener("pointerdown", function (event) {
    selected = !event.button && menu.hidden ? selectedText() : "";
  });
  btn.addEventListener("pointercancel", function () { selected = ""; });
  function updateLookup(keyboard) {
    var query = keyboard ? selectedText() : selected || selectedText();
    selected = "";
    lookup.hidden = !query;
    phrase.textContent = lookup.hidden ? "" : query;
  }
  var speech = control("companion__speech", root.dataset.speech, function () {
    quiet = !quiet;
    store(quietKey, quiet ? "on" : null);
    speech.setAttribute("aria-checked", String(!quiet));
    hush();
  });
  speech.setAttribute("role", "switch");
  speech.setAttribute("aria-checked", String(!quiet));
  (function build() {
    var head = document.createElement("div");
    head.className = "companion__menu-head"; head.textContent = D.menu;
    var exit = control("companion__close", "×", dismiss);
    exit.setAttribute("aria-label", root.dataset.close);
    head.appendChild(exit);
    menu.append(head, lookup);
    if (prose) menu.append(jump, next);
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
    var badge = s.querySelector("svg").cloneNode(true);
    badge.classList.add("companion__lens");
    btn.appendChild(badge);
    s.insertAdjacentHTML("beforeend", ' <kbd>/</kbd>');
    s.addEventListener("click", function (ev) {
      if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey || !searchTrigger || !searchDialog?.showModal) return;
      ev.preventDefault();
      openSearch();
    });
    menu.appendChild(s);
    menu.appendChild(speech);
  })();
  root.appendChild(menu);
  btn.setAttribute("role", "button");
  btn.setAttribute("aria-label", D.menu);
  btn.title = D.menu;
  btn.setAttribute("aria-controls", menu.id); btn.setAttribute("aria-expanded", "false");
  function open(keyboard) {
    clearTimeout(greetingTimer); hush(); updateLookup(keyboard); updateJump(); menu.hidden = false; menu.scrollTop = 0; btn.setAttribute("aria-expanded", "true");
    if (!actor.wake()) { actor.wave(true); }
    if (keyboard) { menu.querySelector(".companion__lookup:not([hidden]), .companion__jump:not([hidden]), a:not([hidden])").focus({ preventScroll: true }); }
  }
  function close() {
    menu.hidden = true;
    phrase.textContent = "";
    btn.setAttribute("aria-expanded", "false");
  }
  btn.addEventListener("click", function (ev) {
    if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button) { selected = ""; return; }
    ev.preventDefault();
    if (menu.hidden) { open(ev.detail === 0); } else { close(); }
  });
  function dismiss() { close(); btn.focus({ preventScroll: true }); }
  btn.addEventListener("keydown", function (ev) {
    if (ev.altKey || ev.ctrlKey || ev.metaKey || ![" ", "ArrowDown", "ArrowUp"].includes(ev.key)) return;
    ev.preventDefault();
    if (ev.repeat) return;
    if (ev.key === " " && !menu.hidden) return dismiss();
    open(true);
    if (ev.key === "ArrowUp") speech.focus();
  });
  document.addEventListener("click", function (ev) {
    if (!root.contains(ev.target)) {
      if (!menu.hidden) close();
      hush();
    }
  });
  document.addEventListener("focusin", function (ev) {
    if (!menu.hidden && !root.contains(ev.target)) close();
  });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape") {
      if (!menu.hidden) dismiss();
      else hush();
    }
  });
  menu.addEventListener("keydown", function (ev) {
    if (ev.altKey || ev.ctrlKey || ev.metaKey) return;
    var keys = ["ArrowDown", "ArrowUp", "Home", "End"];
    if (!keys.includes(ev.key)) return;
    var links = Array.from(menu.querySelectorAll("a:not([hidden]), button:not([hidden])"));
    var at = links.indexOf(document.activeElement);
    var next = ev.key === "Home" ? 0 : ev.key === "End" ? links.length - 1 :
      (at + (ev.key === "ArrowDown" ? 1 : -1) + links.length) % links.length;
    ev.preventDefault();
    links[next].focus();
  });
  btn.addEventListener("pointerenter", function (ev) {
    if (ev.pointerType === "touch") { return; }
    if (actor.wake()) { say(D.wake); return; }
    actor.wave();
    if (performance.now() - lastSay > 12000 && canTalk()) { chatter(); }
  });

  // Now and then, unasked: at most two lines a page, never while asleep, never over another line.
  setInterval(function () {
    var now = performance.now();
    if (!canTalk() || actor.asleep || chatted >= 2 || now - lastSay < 45000) { return; }
    if (Math.random() < .5) { chatted++; chatter(); }
  }, 20000);
  // The end of a page that took a while to read.
  window.addEventListener("scroll", function () {
    if (saidEnd || (D.mins || 0) < 3 || !canTalk()) { return; }
    if (window.innerHeight + window.scrollY < document.documentElement.scrollHeight - 400) return;
    saidEnd = true;
    actor.wake();
    var near = D.tips || [];
    var suggestion = near.find(function (t) { return t.k === "after"; }) ||
      near.find(function (t) { return t.k === "near" || t.k === "before"; });
    if (suggestion) say(suggestion.t, suggestion.href);
    else say(D.end, D.map);
  }, { passive: true });

  // At the bottom of the page it climbs on top of the footer's last row, so that it never sits on its switches.
  var meta = document.querySelector(".footer__meta");
  function perch() {
    if (!meta || root.hidden) { return; }
    var lift = window.innerHeight - meta.getBoundingClientRect().top + 8;
    root.toggleAttribute("data-perched", lift > 8);
    var bottom = Math.max(0, Math.ceil(lift)) + "px";
    if (root.style.getPropertyValue("--perch") !== bottom) root.style.setProperty("--perch", bottom);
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
    reflectSelection();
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
