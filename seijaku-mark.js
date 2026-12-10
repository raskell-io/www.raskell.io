// The playful mark (config extra.seijaku.mark_play): the face in the header lives a little.
// - Idle: it blinks now and then, and glances left or right.
// - It follows the pointer with its eyes (a mouse or pen, not touch).
// - A click pokes it: quick pokes build up (wink, squint, dizzy, happy, ...), and the eighth in a row sends the event
//   "seijaku:mark-egg" on document, for the site to answer (raskell.io shows the mascot). Away from the homepage, a
//   plain click pokes and then follows the link home a moment later; a click with a modifier key opens it at once.
// - It reacts to the page: it looks towards the search when that opens, squints when the page turns dark, smiles at
//   the end of a long page, and grows sleepy after a minute without anything happening.
// Without motion (prefers-reduced-motion) it does not glance, follow, or squash, and a click goes home at once.
(function () {
  var marks = [].slice.call(document.querySelectorAll(".mark--play"));
  if (!marks.length) { return; }
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var POKES = ["wink", "squint", "dizzy", "happy", "wink", "squint", "dizzy"], EGG = 8;

  marks.forEach(function (el) {
    var svg = el.querySelector("svg");
    if (!svg) { return; }
    var held = 0, timer = 0, pokes = 0, lastPoke = 0, sleepy = false, idleAt = Date.now();
    // A face shown for a while (ms) holds off the eyes and the glances until it ends.
    function face(f, ms) {
      svg.setAttribute("data-face", f); clearTimeout(timer);
      held = ms ? Date.now() + ms : 0;
      if (ms) { timer = setTimeout(function () { held = 0; svg.setAttribute("data-face", sleepy ? "sleepy" : "oo"); }, ms); }
    }
    function free() { return Date.now() > held; }
    function squash() {
      if (reduce) { return; }
      el.classList.remove("is-poked"); void el.offsetWidth; el.classList.add("is-poked");
    }
    function wake() { idleAt = Date.now(); if (sleepy) { sleepy = false; if (free()) { face("oo"); } } }

    // Idle life.
    if (!reduce) {
      (function idle() {
        setTimeout(function () {
          if (free() && !sleepy) { var r = Math.random(); if (r < 0.6) { face("blink", 150); } else { face(r < 0.8 ? "left" : "right", 1100); } }
          idle();
        }, 2600 + Math.random() * 4400);
      })();
    }

    // The eyes follow the pointer.
    var raf = 0, px = 0;
    if (!reduce) {
      document.addEventListener("pointermove", function (e) {
        if (e.pointerType === "touch") { return; }
        wake(); px = e.clientX;
        if (raf) { return; }
        raf = requestAnimationFrame(function () {
          raf = 0;
          if (!free() || sleepy) { return; }
          var r = svg.getBoundingClientRect(), dx = px - (r.left + r.width / 2);
          var want = dx > r.width * 0.9 ? "right" : dx < -r.width * 0.9 ? "left" : "oo";
          if (svg.getAttribute("data-face") !== want) { svg.setAttribute("data-face", want); }
        });
      }, { passive: true });
    }

    // Pokes.
    var link = el.closest("a");
    el.addEventListener("click", function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) { return; }
      var now = Date.now(), home = !link || new URL(link.href, location.href).pathname === location.pathname;
      if (!home && reduce) { return; }
      e.preventDefault(); wake();
      pokes = now - lastPoke < 1200 ? pokes + 1 : 1; lastPoke = now;
      if (pokes >= EGG) {
        pokes = 0; face("happy", 2400); squash();
        document.dispatchEvent(new CustomEvent("seijaku:mark-egg", { detail: { mark: el } }));
        return;
      }
      face(POKES[(pokes - 1) % POKES.length], 1300); squash();
      if (!home) { setTimeout(function () { location.href = link.href; }, 260); }
    });

    // Reactions to the page.
    var dialog = document.getElementById("search");
    if (dialog) {
      new MutationObserver(function () { if (dialog.open) { wake(); face("right", 1600); } }).observe(dialog, { attributes: true, attributeFilter: ["open"] });
    }
    var dark = matchMedia("(prefers-color-scheme: dark)");
    function isDark() { var t = document.documentElement.getAttribute("data-theme"); return t ? t === "dark" : dark.matches; }
    var wasDark = isDark();
    function onScheme() { var d = isDark(); if (d && !wasDark) { wake(); face("squint", 1400); squash(); } wasDark = d; }
    new MutationObserver(onScheme).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    if (dark.addEventListener) { dark.addEventListener("change", onScheme); }
    var prose = document.querySelector(".prose"), smiled = false;
    if (prose) {
      addEventListener("scroll", function () {
        if (smiled || prose.offsetHeight < innerHeight * 2) { return; }
        if (prose.getBoundingClientRect().bottom < innerHeight) { smiled = true; wake(); face("happy", 1800); }
      }, { passive: true });
    }
    ["scroll", "keydown", "pointerdown"].forEach(function (t) { addEventListener(t, wake, { passive: true }); });
    setInterval(function () { if (!sleepy && Date.now() - idleAt > 60000 && free()) { sleepy = true; face("sleepy"); } }, 5000);
  });
})();
