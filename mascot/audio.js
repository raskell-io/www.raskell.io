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
    dragonfly: ["sine", [88, 95, 91], .07, .12],
    sparrow: ["triangle", [84, 88, 86], .085, .12],
    shiba: ["triangle", [60, 67, 64], .14, .18],
    kite: ["sine", [74, 81, 86], .18, .26],
    sealion: ["triangle", [53, 53, 60], .16, .19],
    swan: ["sine", [65, 69, 72], .24, .35],
    hoopoe: ["sine", [65, 65, 65], .17, .13],
    jackal: ["triangle", [57, 64, 69], .21, .27],
    degu: ["triangle", [78, 85, 80], .085, .13],
    thrush: ["sine", [74, 79, 83, 79], .12, .22],
    owl: ["sine", [62, 57], .28, .33],
    lizard: ["triangle", [87, 82], .09, .13],
    heron: ["sine", [62, 69, 76], .23, .32],
    gecko: ["triangle", [83, 76, 83], .075, .10],
    cat:   ["triangle", [64, 67, 62], .19, .32],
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
  let context, controller, mix, tracks, paw, foley, conditions, active = false;
  const sampleURLs = new Map(Array.from(panel.querySelectorAll("[data-sample]"), el => [el.dataset.sample, el.dataset.src]));
  const layers = new Map();
  const recordings = new Map(Array.from(panel.querySelectorAll("[data-acoustics]"), el => [el.dataset.acoustics, el.dataset]));
  let local = null, requested = null, nextPaw = false;
  function controls() {
    panel.querySelector("fieldset").disabled = !toggle.checked;
    startButton.hidden = !toggle.checked || (!!context && context.state === "running" && error.hidden);
  }
  function stop() {
    controller?.abort();
    if (context) context.close().catch(() => {});
    layers.clear();
    context = controller = mix = tracks = paw = foley = local = requested = null;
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
    const { place = "home", season, period, dark, weather } = conditions || {};
    const evening = dark || period === "Dusk" || period === "Evening";
    const rain = weather === "Light rain" || weather === "Sunshower";
    const forest = !local, countryside = ["lake", "terraces", "bus"].includes(place);
    level(tracks.score.gain, forest ? .82 : 0, .45);
    level(tracks.wind.gain, (weather === "Breezy" ? 1.12 : rain ? .94 : .68) * (forest ? 1 : countryside ? .31 : .16), .6);
    const insects = (season === "Winter" ? .08 : evening ? 1 : .37) * (rain ? .45 : .86);
    level(tracks.crickets.gain, insects * (forest ? 1 : countryside ? .57 : place === "shore" ? .18 : .04), .6);
    level(tracks.fireflies.gain, (forest || countryside) && season === "Summer" && evening && !rain ? .16 : 0, .6);
    const coast = { shore: .50, telaviv: .40, corfu: .32, hongkong: .14, sf: .21 };
    const stream = { terraces: .49, basel: .42, santiago: .33, lake: .16 };
    const garden = place === "home" || countryside || place === "town";
    const birds = !evening && !rain && season !== "Winter" && garden;
    const chimes = ["home", "bus", "town", "shore"].includes(place) && weather !== "Snow";
    const nature = {
      surf: (coast[place] || 0) * (weather === "Breezy" ? 1.17 : 1),
      river: (stream[place] || 0) * (rain ? 1.16 : 1),
      bird: birds ? (period === "Dawn" || period === "Morning" ? .46 : .26) : 0,
      chime: chimes ? (weather === "Breezy" ? .43 : .14) : 0
    };
    for (const [id, gain] of layers) level(gain, nature[id], .55);
    if (local) {
      level(local.music.gain, evening ? .77 : .86, .48);
      level(local.ambience.gain, weather === "Breezy" ? 1.02 : weather === "Snow" ? .72 : .92, .65);
    }
  }
  this.conditions = value => { conditions = value; selectPlace(); updateMix(); };

  function loop(ctx, buffer, bus) {
    const source = ctx.createBufferSource(), gain = ctx.createGain();
    source.buffer = buffer;
    source.loop = true;
    source.connect(gain).connect(bus);
    gain.gain.value = 0;
    source.start();
    return { source, gain };
  }
  function retire(stems) {
    if (!stems) return;
    for (const stem of [stems.music, stems.ambience]) {
      level(stem.gain, 0, .38);
      stem.source.onended = () => { stem.source.disconnect(); stem.gain.disconnect(); };
      stem.source.stop(context.currentTime + 2.4);
    }
  }
  async function selectPlace() {
    if (!tracks) return;
    const place = conditions?.place || "home";
    if (requested === place) return;
    requested = place;
    if (place === "home") {
      retire(local); local = null; updateMix();
      return;
    }
    if (local?.place === place) return;
    const ctx = context, urls = recordings.get(place);
    if (!urls) return;
    try {
      const [music, ambience] = await Promise.all([urls.music, urls.ambience].map(url => recording(ctx, url, controller.signal)));
      if (ctx !== context || requested !== place || local?.place === place) return;
      retire(local);
      local = { place, music: loop(ctx, music, mix[0]), ambience: loop(ctx, ambience, mix[1]) };
      updateMix();
    } catch {
      if (ctx !== context || requested !== place) return;
      retire(local); local = null; updateMix();
    }
  }

  // Schedule the next call on the audio clock with a long rest between phrases.
  // Continuous water stays on native loops even if the page's timers are throttled.
  function spaced(ctx, buffer, id) {
    const gain = ctx.createGain();
    gain.gain.value = 0;
    gain.connect(mix[1]);
    function next(first) {
      if (ctx !== context) return;
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.playbackRate.value = .92 + Math.random() * .14;
      source.connect(gain);
      source.onended = () => { source.disconnect(); next(false); };
      const gap = id === "bird" ? 13 : 21;
      source.start(ctx.currentTime + (first ? 2 + Math.random() * 4 : gap * (1 + Math.random())));
    }
    next(true);
    return gain;
  }
  async function loadSample(ctx, id, url, signal) {
    const buffer = await recording(ctx, url, signal);
    if (ctx !== context) return;
    if (id === "leaves" || id === "paper") foley.recording(id, buffer);
    else {
      const gain = id === "bird" || id === "chime" ? spaced(ctx, buffer, id) : loop(ctx, buffer, mix[1]).gain;
      layers.set(id, gain);
      updateMix();
    }
  }

  // Only enabling sound prepares the recordings for offline play.
  async function file(url, signal) {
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
        await cache.put(url, copy).catch(() => {});
      }
    }
    return response;
  }
  async function recording(ctx, url, signal) {
    return ctx.decodeAudioData(await (await file(url, signal)).arrayBuffer());
  }
  async function prepareTrips(signal) {
    if (!window.caches) return;
    const cache = await caches.open("tanuki-audio-v1");
    for (const { music, ambience } of recordings.values()) {
      for (const url of [music, ambience]) {
        if (signal.aborted) return;
        if (!(await cache.match(url))) await file(url, signal);
      }
    }
    const current = new Set([...recordings.values()].flatMap(item => [item.music, item.ambience])
      .concat([...sampleURLs.values()], ["score","wind","crickets","paw"].map(id => panel.dataset[id])));
    for (const item of await cache.keys()) if (!current.has(item.url) && !signal.aborted) await cache.delete(item);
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
      foley = new window.RaskellFoley(ctx, mix[2]);
      for (const [id, url] of sampleURLs) loadSample(ctx, id, url, signal).catch(() => {});
      const [, score, wind, crickets, step] = await Promise.all([resumed,
        ...["score", "wind", "crickets", "paw"].map(id => recording(ctx, panel.dataset[id], signal))]);
      if (ctx !== context) return;
      tracks = { score: loop(ctx, score, mix[0]), wind: loop(ctx, wind, mix[1]),
        crickets: loop(ctx, crickets, mix[1]), fireflies: loop(ctx, fireflies(ctx), mix[1]) };
      paw = step;
      updateMix();
      await selectPlace();
      if (ctx !== context) return;
      prepareTrips(signal).catch(() => {});
      controls();
    } catch {
      if (ctx !== context && ctx) return;
      stop();
      error.hidden = false;
      controls();
    }
  }
  const ready = () => active && dialog.open && context?.state === "running" && foley && !document.hidden;
  const audible = () => ready() && !dialog.querySelector("[data-menu]");
  this.effect = id => { if (audible()) foley.play(id); };
  this.page = () => { if (ready()) foley.play("page"); };
  this.step = (landing = false) => {
    if (!audible() || !paw) return;
    const source = context.createBufferSource();
    source.buffer = paw;
    nextPaw = !nextPaw;
    const place = conditions?.place || "home";
    const stone = ["town", "bus", "hongkong", "sf", "basel", "corfu"].includes(place);
    const sand = ["shore", "telaviv"].includes(place);
    const snow = conditions?.weather === "Snow";
    const damp = ["Light rain", "Sunshower"].includes(conditions?.weather) || place === "terraces";
    source.playbackRate.value = (nextPaw ? 1.04 : .96) * (.96 + Math.random() * .08) *
      (landing ? .84 : 1) * (stone ? 1.16 : sand ? .90 : 1);
    const surface = context.createBiquadFilter();
    surface.type = "lowpass";
    surface.frequency.value = snow ? 1380 : sand ? 1750 : damp ? 2600 : stone ? 5900 : 4100;
    surface.Q.value = .65;
    const pan = context.createStereoPanner(), gain = context.createGain();
    pan.pan.value = nextPaw ? .12 : -.12;
    gain.gain.value = (landing ? 1.04 : .80) * (.90 + Math.random() * .1);
    source.connect(surface).connect(pan).connect(gain).connect(mix[2]);
    source.onended = () => { source.disconnect(); surface.disconnect(); pan.disconnect(); gain.disconnect(); };
    source.start();
    foley.scuff(snow ? "snow" : damp ? "damp" : sand ? "sand" : stone ? "stone" : "earth", landing);
    if (landing) foley.play("land");
  };
  const landmarks = {
    santiago: ["sine", [74, 81, 86], .13, .27], corfu: ["triangle", [71, 76], .18, .24],
    hongkong: ["triangle", [71], .1, .09], basel: ["sine", [59, 66], .24, .38],
    terraces: ["sine", [81, 76, 69], .11, .16], telaviv: ["triangle", [68, 71], .26, .09]
  };
  this.greet = id => chime(greetings[id]);
  const materials = { home: "nest", lake: "water", shore: "water", town: "embers", terraces: "water",
    bus: "timetable", hongkong: "ticket", sf: "bell", basel: "paddle", telaviv: "sign", santiago: "kite", corfu: "rubbing" };
  this.landmark = id => {
    this.effect(materials[id]);
    chime(landmarks[id]);
  };
  this.reply = id => { if (greetings[id]) chime([greetings[id][0], greetings[id][1].slice(-1), 0, .14], .045); };
  function chime(signature, volume = .075) {
    if (!audible() || !signature) return;
    const [type, notes, gap, decay] = signature;
    notes.forEach((note, i) => {
      const at = context.currentTime + .015 + i * gap;
      const osc = context.createOscillator(), env = context.createGain();
      osc.type = type;
      osc.frequency.value = 440 * 2 ** ((note - 69) / 12);
      env.gain.setValueAtTime(0, at);
      env.gain.linearRampToValueAtTime(volume, at + .015);
      env.gain.exponentialRampToValueAtTime(.0001, at + decay);
      osc.connect(env).connect(mix[2]);
      osc.onended = () => { osc.disconnect(); env.disconnect(); };
      osc.start(at);
      osc.stop(at + decay);
    });
  }
  window.addEventListener("online", () => { requested = null; selectPlace(); });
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
