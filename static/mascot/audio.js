// The looping sources run on the audio clock, even when background tabs throttle the scene.
window.RaskellClearingAudio = function (dialog) {
  const panel = dialog.querySelector(".clearing__sound");
  const toggle = panel.querySelector("[data-audio-enabled]");
  const volumes = Array.from(panel.querySelectorAll("[data-volume]"));
  const startButton = panel.querySelector("[data-audio-start]");
  const error = panel.querySelector("[data-audio-error]");
  const key = "raskell-clearing-audio";
  let saved;
  try { saved = JSON.parse(localStorage.getItem(key)); } catch {}
  toggle.checked = saved?.enabled === true;
  volumes.forEach((slider, i) => {
    const value = saved?.levels?.[i];
    slider.value = Number.isInteger(value) && value >= 0 && value <= 100 ? value : [62, 65, 55][i];
  });
  function remember() {
    try { localStorage.setItem(key, JSON.stringify({ enabled: toggle.checked, levels: volumes.map(s => s.valueAsNumber) })); } catch {}
  }

  // Pitch, rhythm and timbre form a small signature for each visitor.
  const greetings = {
    shisa:  ["triangle", [55, 62], .19, .34],
    crabs:  ["triangle", [74, 74, 81, 81], .085, .09],
    moth:   ["sine", [88, 83, 90], .17, .48],
    gopher: ["triangle", [62, 69, 74], .105, .17],
    crow:   ["triangle", [67, 60, 60], .14, .16],
    frog:   ["sine", [50, 57, 50], .12, .15],
    mouse:  ["sine", [86, 88, 81], .09, .11],
    python: ["sine", [62, 64, 67, 69], .095, .22],
    puffy:  ["sine", [71, 78, 83], .145, .24],
    tux:    ["triangle", [57, 57, 64, 62], .16, .19]
  };
  let context, controller, mix, tracks, paw, conditions, active = false;
  let nextPaw = false;
  function controls() {
    panel.querySelector("fieldset").disabled = !toggle.checked;
    startButton.hidden = !toggle.checked || (!!context && context.state === "running" && error.hidden);
  }
  function stop() {
    controller?.abort();
    if (context) context.close().catch(() => {});
    context = controller = mix = tracks = paw = null;
    error.hidden = true;
    controls();
  }
  function level(node, value, smoothing = .08) {
    node.gain.setTargetAtTime(value, context.currentTime, smoothing);
  }
  function updateMix() {
    if (!mix) return;
    volumes.forEach((slider, i) => level(mix[i], slider.valueAsNumber / 100));
    if (!tracks) return;
    const { season, period, dark, weather } = conditions || {};
    const evening = dark || period === "Dusk" || period === "Evening";
    level(tracks.wind, weather === "Light rain" ? .94 : .68, .6);
    const insects = season === "Winter" ? .08 : evening ? 1 : .37;
    level(tracks.crickets, insects * (weather === "Light rain" ? .45 : .86), .6);
    level(tracks.fireflies, season === "Summer" && evening && weather !== "Light rain" ? .16 : 0, .6);
  }
  this.conditions = value => { conditions = value; updateMix(); };

  // Audio is optional offline content. Cache only after opt-in, including a first visit
  // before the clearing's service worker takes control.
  async function recording(ctx, url, signal) {
    let cache, response;
    try {
      cache = await caches.open("tanuki-audio-v1");
      response = await cache.match(url);
    } catch {}
    if (!response) {
      response = await fetch(url, { signal });
      if (!response.ok) throw new Error("Missing clearing audio");
      if (cache) {
        const copy = response.clone();
        cache.put(url, copy).then(async () => {
          for (const request of await cache.keys()) {
            if (request.url !== url && new URL(request.url).pathname === new URL(url).pathname) await cache.delete(request);
          }
        }).catch(() => {});
      }
    }
    return ctx.decodeAudioData(await response.arrayBuffer());
  }
  // A quiet, pitched glint accompanies the summer fireflies.
  function fireflies(ctx) {
    const rate = 12000, buffer = ctx.createBuffer(1, rate * 37, rate);
    const samples = buffer.getChannelData(0);
    for (const [start, hz] of [[4, 1320], [15.4, 1760], [16.2, 1320], [32, 1584]]) {
      for (let i = 0; i < rate; i++) {
        const t = i / rate;
        samples[Math.round(start * rate) + i] = .13 * Math.min(1, t * 42) * Math.exp(-7 * t) * Math.sin(2 * Math.PI * hz * t);
      }
    }
    return buffer;
  }
  async function start() {
    if (!active || !toggle.checked) return;
    if (context) {
      if (context.state !== "running") context.resume().then(controls).catch(controls);
      return;
    }
    let ctx;
    try {
      ctx = new AudioContext();
      context = ctx;
      controller = new AbortController();
      const signal = controller.signal;
      ctx.onstatechange = controls;
      error.hidden = true;
      const resumed = ctx.resume();
      mix = volumes.map(() => {
        const gain = ctx.createGain();
        gain.gain.value = 0;
        gain.connect(ctx.destination);
        return gain;
      });
      const [, score, wind, crickets, step] = await Promise.all([resumed,
        ...["score", "wind", "crickets", "paw"].map(id => recording(ctx, panel.dataset[id], signal))]);
      if (ctx !== context) return;
      const loop = (buffer, bus) => {
        const source = ctx.createBufferSource(), gain = ctx.createGain();
        source.buffer = buffer;
        source.loop = true;
        source.connect(gain).connect(bus);
        gain.gain.value = 0;
        source.start();
        return gain;
      };
      tracks = { score: loop(score, mix[0]), wind: loop(wind, mix[1]), crickets: loop(crickets, mix[1]), fireflies: loop(fireflies(ctx), mix[1]) };
      paw = step;
      level(tracks.score, .82, .45);
      updateMix();
      controls();
    } catch {
      if (ctx !== context && ctx) return;
      stop();
      error.hidden = false;
      controls();
    }
  }
  const audible = () => active && context?.state === "running" && tracks && !document.hidden && !dialog.querySelector("[data-menu]");
  this.step = () => {
    if (!audible()) return;
    const source = context.createBufferSource();
    source.buffer = paw;
    nextPaw = !nextPaw;
    source.playbackRate.value = nextPaw ? 1.08 : .93;
    source.connect(mix[2]);
    source.start();
  };
  this.greet = id => {
    if (!audible() || !Object.hasOwn(greetings, id)) return;
    const [type, notes, gap, decay] = greetings[id];
    notes.forEach((note, i) => {
      const at = context.currentTime + .015 + i * gap;
      const osc = context.createOscillator(), env = context.createGain();
      osc.type = type;
      osc.frequency.value = 440 * 2 ** ((note - 69) / 12);
      env.gain.setValueAtTime(0, at);
      env.gain.linearRampToValueAtTime(.085, at + .015);
      env.gain.exponentialRampToValueAtTime(.0001, at + decay);
      osc.connect(env).connect(mix[2]);
      osc.start(at);
      osc.stop(at + decay);
    });
  };
  toggle.addEventListener("change", () => {
    remember();
    if (toggle.checked) start(); else stop();
    controls();
  });
  panel.addEventListener("input", event => {
    if (event.target.matches("[data-volume]")) { updateMix(); remember(); }
  });
  startButton.addEventListener("click", start);
  function unlock(event) {
    if (event.isTrusted && !event.target.closest(".clearing__sound") && error.hidden && context?.state !== "running") start();
  }
  dialog.addEventListener("click", unlock);
  dialog.addEventListener("keydown", unlock);
  this.open = gesture => { active = true; controls(); if (gesture || navigator.userActivation?.isActive) start(); };
  this.close = () => { active = false; stop(); };
  window.addEventListener("pagehide", this.close);
  window.addEventListener("pageshow", event => { if (event.persisted && dialog.open) this.open(false); });
  controls();
};
