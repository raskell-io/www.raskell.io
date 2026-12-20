// Split-flap headline: the homepage's "machine room." rolls over to other places, Solari-board style.
// Each character sits on its own flap; on a change the flaps spin through a few glyphs left to right
// and settle on the new word. The h1 keeps its first wording for screen readers and search; visitors
// with reduced motion see it static. No dependencies.
(function () {
  "use strict";
  var el = document.querySelector("[data-flap]");
  if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) { return; }
  var words = [el.textContent.trim()].concat(el.getAttribute("data-flap").split("|").map(function (s) { return s.trim(); }).filter(Boolean));
  // The flaps spin through glyphs of the page's own script: Latin, or for Chinese and Korean the characters of
  // the board's phrases plus common ones, so a Chinese or Korean board never flashes Latin letters.
  var LATIN = "abcdefghijklmnopqrstuvwxyz0123456789#%&*+=<>/";
  var SCRIPT = {
    zh: "的一是不了人我在有这中大来上国到说们为子和你地出道时年得就那要下以生会自着去之过家学对可里后小心多天能好都然没日于起还发成事只作当想看文无开手用主行方又如前所本见经头面公同三已老从动两长知民样现分将外但身高意进把法此实回理美点月明机房数据平面控制夜班",
    ko: "가나다라마바사아자차카타파하거너더러머버서어저처커터퍼허고노도로모보소오조초코토포호구누두루무부수우주추쿠투푸후기니디리미비시이지치키티피히한국말글빛길숲별달"
  };
  var lang = (document.documentElement.lang || "en").slice(0, 2);
  var GLYPHS = LATIN;
  if (SCRIPT[lang]) {
    var own = words.join("").replace(/[\s.,。、，]/g, "");
    var set = {};
    GLYPHS = (own + SCRIPT[lang]).split("").filter(function (c) { return set[c] ? false : (set[c] = true); }).join("");
  }
  var HOLD = 5200, STEP = 55, STAGGER = 42;

  // Accessible text stays the original; the board itself is decoration.
  var label = document.createElement("span");
  label.className = "visually-hidden";
  label.textContent = words[0];
  var board = document.createElement("span");
  board.className = "flap-board";
  board.setAttribute("aria-hidden", "true");
  el.textContent = "";
  el.appendChild(label);
  el.appendChild(board);
  el.classList.add("is-flap");

  function cell(ch) {
    var c = document.createElement("span");
    c.className = "flap" + (ch === " " ? " flap--space" : "");
    c.textContent = ch === " " ? " " : ch;
    return c;
  }
  function setCell(c, ch) {
    c.classList.toggle("flap--space", ch === " ");
    c.textContent = ch === " " ? " " : ch;
    c.classList.remove("is-flip"); void c.offsetWidth; c.classList.add("is-flip");
  }
  // The stylesheet sizes the board on phones from --flaps, the width of the phrase in cells (a Chinese or Korean space
  // is a narrow cell), and gives --flap-min: a shorter phrase gets blank flaps up to it, so the board keeps its width.
  var SPACE = SCRIPT[lang] ? 0.41 : 1, BLANK = SCRIPT[lang] ? "\u3000" : " ";
  function units(chars) { return chars.reduce(function (n, ch) { return n + (ch === " " ? SPACE : 1); }, 0); }
  function padded(word) {
    var chars = word.split(""), min = parseFloat(getComputedStyle(el).getPropertyValue("--flap-min")) || 0;
    while (units(chars) + 1 <= min + 0.01) { chars.push(BLANK); }
    return chars;
  }
  function size(n, grow) { el.classList.toggle("is-growing", !!grow); el.style.setProperty("--flaps", n.toFixed(2)); }
  var shown = padded(words[0]);
  size(units(shown));
  shown.forEach(function (ch) { board.appendChild(cell(ch)); });

  var index = 0, busy = false;
  function roll(next) {
    busy = true;
    var target = padded(next), from = units(shown), to = units(target), peak = 0;
    // While it turns, each cell may be as wide as the wider of its two characters: make room for that first.
    for (var k = 0; k < Math.max(shown.length, target.length); k++) { peak += Math.max(shown[k] ? units([shown[k]]) : 0, target[k] ? units([target[k]]) : 0); }
    if (peak > from) { size(peak); }
    shown = target;
    while (board.children.length < target.length) { board.appendChild(cell(" ")); }
    var cells = Array.prototype.slice.call(board.children), done = 0;
    cells.forEach(function (c, i) {
      var ch = target[i] || " ", spins = 3 + Math.floor(Math.random() * 4);
      if (c.textContent === (ch === " " ? " " : ch)) { spins = 0; }
      if (SCRIPT[lang] && ch === " ") { spins = 0; }   // a narrow cell; spinning wide characters in it would overrun
      setTimeout(function tick() {
        if (spins-- > 0) { setCell(c, GLYPHS.charAt(Math.floor(Math.random() * GLYPHS.length))); setTimeout(tick, STEP); return; }
        if (c.textContent !== (ch === " " ? " " : ch)) { setCell(c, ch); }
        if (++done === cells.length) {
          while (board.children.length > target.length) { board.removeChild(board.lastChild); }
          if (to < Math.max(from, peak)) { size(to, true); }
          busy = false;
        }
      }, i * STAGGER);
    });
  }
  function loop() {
    setTimeout(function () {
      if (document.hidden || busy) { return loop(); }
      index = (index + 1) % words.length;
      roll(words[index]);
      loop();
    }, HOLD);
  }
  loop();
})();
