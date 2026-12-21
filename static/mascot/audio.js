// The looping sources run on the audio clock, even when background tabs throttle the scene.
window.RaskellClearingAudio = function (dialog) {
  const panel = dialog.querySelector(".clearing__sound");
  const toggle = panel.querySelector("[data-audio-enabled]");
  const volumes = Array.from(panel.querySelectorAll("[data-volume]"));
  const startButton = panel.querySelector("[data-audio-start]");
  const error = panel.querySelector("[data-audio-error]");
  const T = text => window.SEIJAKU_I18N?.[text] || text;
  const key = "raskell-clearing-audio";
  const presets = { balanced: [62, 65, 55], nature: [0, 65, 0], music: [62, 0, 0] };
  const valid = levels => Array.isArray(levels) && levels.length === 3 &&
    levels.every(n => Number.isInteger(n) && n >= 0 && n <= 100);
  let saved;
  try { saved = JSON.parse(localStorage.getItem(key)); } catch {}
  toggle.checked = saved?.enabled === true;
  function showLevel(slider) {
    const text = slider.value + "%";
    slider.nextElementSibling.textContent = text;
    slider.setAttribute("aria-valuetext", text);
  }
  const levels = () => volumes.map(s => s.valueAsNumber);
  const original = valid(saved?.levels) ? saved.levels : presets.balanced;
  let custom = valid(saved?.custom) ? saved.custom : original;
  let selected = saved?.selected === "custom" || Object.hasOwn(presets, saved?.selected) ? saved.selected :
    original.every((n, i) => n === presets.balanced[i]) ? "balanced" : "custom";
  const fieldset = panel.querySelector("fieldset");
  const mixes = document.createElement("div");
  mixes.className = "clearing__mixes";
  mixes.setAttribute("role", "group");
  mixes.setAttribute("aria-label", T("Sound mix"));
  for (const [id, label] of Object.entries({ balanced: "Balanced", nature: "Nature only", music: "Music only", custom: "My mix" })) {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.mix = id;
    button.textContent = T(label);
    mixes.append(button);
  }
  fieldset.prepend(mixes);
  function showMix() {
    for (const button of mixes.children) button.setAttribute("aria-pressed", String(button.dataset.mix === selected));
  }
  function applyLevels(values) {
    volumes.forEach((slider, i) => { slider.value = values[i]; showLevel(slider); });
    showMix();
  }
  applyLevels(original);
  mixes.addEventListener("click", event => {
    const id = event.target.dataset.mix;
    if (!id) return;
    selected = id;
    applyLevels(id === "custom" ? custom : presets[id]);
    updateMix();
    remember();
  });

  const timerLabel = document.createElement("label"), timer = document.createElement("select");
  const timerNote = document.createElement("p");
  timerNote.className = "clearing__page-note";
  timerNote.setAttribute("role", "status");
  timerLabel.className = "clearing__timer";
  timerLabel.append(T("Sleep timer"), timer);
  fieldset.append(timerLabel, timerNote);
  const durations = [0, 15, 30, 60];
  for (const minutes of durations) timer.add(new Option(minutes ? T("{minutes} min").replace("{minutes}", minutes) : T("No timer"), minutes));
  let deadline = toggle.checked && Number.isSafeInteger(saved?.deadline) ? saved.deadline : 0;
  let timeout, master;
  timer.value = deadline && durations.includes(saved?.minutes) ? saved.minutes : 0;
  const quiet = document.createElement("button");
  quiet.type = "button";
  quiet.dataset.quietSound = "";
  quiet.textContent = T("Turn sound off");
  dialog.querySelector("[data-watch-sound]").after(quiet);
  quiet.addEventListener("click", () => {
    toggle.click();
    dialog.querySelector("[data-watch-sound]").focus({ preventScroll: true });
  });
  function remember() {
    const prefs = { enabled: toggle.checked, levels: levels(), selected, custom, minutes: Number(timer.value), deadline };
    try { localStorage.setItem(key, JSON.stringify(prefs)); } catch {}
  }
  function expire() {
    if (!deadline || Date.now() < deadline) return false;
    deadline = 0;
    timer.value = "0";
    timerNote.hidden = true;
    toggle.checked = false;
    stop();
    remember();
    return true;
  }
  // The audio clock handles the fade even if background tabs throttle timers.
  // Keep a wall-clock deadline too, for suspension, reload and device sleep.
  function schedule() {
    clearTimeout(timeout);
    if (expire()) return;
    timerNote.hidden = !deadline;
    const remaining = (deadline - Date.now()) / 1000;
    if (deadline) {
      const time = new Date(deadline).toLocaleTimeString(document.documentElement.lang, { hour: "2-digit", minute: "2-digit" });
      timerNote.textContent = T("Sound fades out at {time}.").replace("{time}", time);
      timeout = setTimeout(schedule, Math.min(remaining * 1000 + 10, 3600000));
    }
    if (!master) return;
    const now = context.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(deadline ? Math.min(1, remaining / 8) : 1, now);
    if (deadline) {
      if (remaining > 8) master.gain.setValueAtTime(1, now + remaining - 8);
      master.gain.linearRampToValueAtTime(0, now + remaining);
    }
  }
  timer.addEventListener("change", () => {
    deadline = timer.value === "0" ? 0 : Date.now() + Number(timer.value) * 60000;
    schedule();
    remember();
  });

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
  let previousSessionType;
  let background, arrivingFriend;
  // Wind, insects, running water, surf, birds and hanging chimes at each soundstage.
  const surroundings = {
    home: [0.78, .86, 0, 0, .45, .28], lake: [.25, .68, .15, 0, .36, 0],
    shore: [.37, .13, 0, .88, 0, .13], town: [.09, .08, 0, 0, .19, .25],
    terraces: [.34, .71, .77, 0, .46, 0], bus: [.14, .42, 0, 0, .14, .12],
    hongkong: [.11, 0, 0, .27, 0, 0], sf: [.53, 0, 0, .12, .08, 0],
    basel: [.10, .05, .67, 0, .20, 0], telaviv: [.30, .09, 0, .61, .09, 0],
    santiago: [.23, .06, .78, 0, .38, 0], corfu: [.17, .59, 0, .42, .23, 0]
  };
  const sampleURLs = new Map(Array.from(panel.querySelectorAll("[data-sample]"), el => [el.dataset.sample, el.dataset.src]));
  const layers = new Map();
  const recordings = new Map(Array.from(panel.querySelectorAll("[data-acoustics]"), el => [el.dataset.acoustics, el.dataset]));
  let local = null, requested = null, nextPaw = false;
  function controls() {
    fieldset.disabled = !toggle.checked;
    quiet.hidden = !toggle.checked;
    const listen = dialog.querySelector("[data-listen]");
    if (listen) listen.hidden = !toggle.checked || !error.hidden || !volumes[2].valueAsNumber;
    startButton.hidden = !toggle.checked || (!!context && context.state === "running" && error.hidden);
  }
  function stop() {
    controller?.abort();
    if (context) context.close().catch(() => {});
    if (previousSessionType !== undefined) {
      try {
        if (navigator.audioSession.type === "playback") navigator.audioSession.type = previousSessionType;
      } catch {}
      previousSessionType = undefined;
    }
    layers.clear();
    master = background = arrivingFriend = null;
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
    const { place = "home", season, period, dark, weather, region } = conditions || {};
    const evening = dark || period === "Dusk" || period === "Evening";
    const rain = weather === "Light rain" || weather === "Sunshower";
    const [wind, insects, river, surf, birds, chimes] = surroundings[place];
    const cold = season === "Winter" && !region?.mild;
    if (tracks) {
      level(tracks.score.gain, place === "home" ? .82 : 0, .35);
      level(tracks.wind.gain, wind * (weather === "Breezy" ? 1.45 : rain ? 1.17 : .88), .5);
      level(tracks.crickets.gain, insects * (cold ? .08 : evening ? 1 : .37) * (rain ? .45 : 1), .5);
      level(tracks.fireflies.gain, region?.fireflies && insects > .4 && season === "Summer" && evening && !rain ? .16 : 0, .6);
    }
    const nature = {
      surf: surf * (weather === "Breezy" ? 1.17 : 1), river: river * (rain ? 1.16 : 1),
      bird: evening || rain || cold ? 0 : birds * (period === "Dawn" || period === "Morning" ? 1.25 : .8),
      chime: weather === "Snow" ? 0 : chimes * (weather === "Breezy" ? 1.45 : .8)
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
    if (!mix) return;
    const place = conditions?.place || "home";
    if (requested === place) return;
    requested = place;
    if (local?.place === place) return;
    retire(local); local = null; updateMix();
    error.hidden = true; controls();
    if (place === "home") return;
    const ctx = context, urls = recordings.get(place);
    if (!urls) return;
    try {
      const [music, ambience] = await Promise.all([urls.music, urls.ambience].map(url => recording(ctx, url, controller.signal)));
      if (ctx !== context || requested !== place || local?.place === place) return;
      local = { place, music: loop(ctx, music, mix[0]), ambience: loop(ctx, ambience, mix[1]) };
      updateMix();
    } catch {
      if (ctx !== context || requested !== place) return;
      error.hidden = false; controls();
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
  function resume() {
    if (context && context.state !== "running") context.resume().then(controls, controls);
  }
  async function start() {
    if (!active || !toggle.checked || expire()) return;
    if (context?.state === "closed") stop();
    if (context) {
      resume();
      if (!error.hidden) { requested = null; selectPlace(); }
      return;
    }
    let ctx;
    try {
      // Route the opted-in soundscape as media on iPhone, including in Silent Mode.
      try {
        const session = navigator.audioSession;
        if (session && session.type !== "playback") {
          previousSessionType = session.type;
          session.type = "playback";
        }
      } catch {}
      ctx = new AudioContext();
      context = ctx;
      controller = new AbortController();
      const signal = controller.signal;
      ctx.onstatechange = () => {
        if (ctx !== context) return;
        if (ctx.state === "running" && deadline) schedule();
        controls();
        playArrival();
      };
      error.hidden = true;
      resume();
      master = ctx.createGain();
      master.connect(ctx.destination);
      schedule();
      background = ctx.createGain();
      background.connect(master);
      mix = volumes.map((_, i) => {
        const gain = ctx.createGain();
        gain.gain.value = 0;
        gain.connect(i === 2 ? master : background);
        return gain;
      });
      updateMix();
      foley = new window.RaskellFoley(ctx, mix[2]);
      playArrival();
      const placeReady = selectPlace();
      for (const [id, url] of sampleURLs) loadSample(ctx, id, url, signal).catch(() => {});
      const [score, wind, crickets, step] = await Promise.all(
        ["score", "wind", "crickets", "paw"].map(id => recording(ctx, panel.dataset[id], signal)));
      if (ctx !== context) return;
      tracks = { score: loop(ctx, score, mix[0]), wind: loop(ctx, wind, mix[1]),
        crickets: loop(ctx, crickets, mix[1]), fireflies: loop(ctx, fireflies(ctx), mix[1]) };
      paw = step;
      updateMix();
      await placeReady;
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
  this.page = () => { if (ready()) { foley.play("page"); playArrival(); } };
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
  function playArrival() {
    if (!arrivingFriend || !audible()) return;
    const id = arrivingFriend;
    arrivingFriend = null;
    if (dialog.querySelector(".clearing__room").dataset.friend !== id || !volumes[2].valueAsNumber) return;
    const signature = greetings[id], at = context.currentTime;
    const [, notes, gap, decay] = signature;
    background.gain.cancelScheduledValues(at);
    background.gain.setTargetAtTime(.56, at, .035);
    background.gain.setTargetAtTime(1, at + gap * (notes.length - 1) + decay, .24);
    chime(signature, .20);
  }
  this.greet = id => {
    if (!toggle.checked || !greetings[id]) return;
    arrivingFriend = id;
    playArrival();
  };
  const materials = { home: "nest", lake: "water", shore: "water", town: "embers", terraces: "water",
    bus: "timetable", hongkong: "ticket", sf: "bell", basel: "paddle", telaviv: "sign", santiago: "kite", corfu: "rubbing" };
  this.landmark = id => {
    this.effect(materials[id]);
    chime(landmarks[id]);
  };
  this.reply = id => { if (greetings[id]) chime([greetings[id][0], greetings[id][1].slice(-1), 0, .14], .045); };
  this.canPreview = id => Boolean(greetings[id] && toggle.checked && volumes[2].valueAsNumber && error.hidden);
  this.preview = id => {
    if (this.canPreview(id)) chime(greetings[id], .16, true);
  };
  function chime(signature, volume = .075, preview = false) {
    if (!(preview ? ready() : audible()) || !signature) return;
    const [type, notes, gap, decay] = signature;
    notes.forEach((note, i) => {
      const at = context.currentTime + .015 + i * gap;
      const osc = context.createOscillator(), env = context.createGain();
      osc.type = type;
      osc.frequency.value = 440 * 2 ** ((note - 69) / 12);
      env.gain.setValueAtTime(0, at);
      env.gain.linearRampToValueAtTime(volume, at + .015);
      env.gain.exponentialRampToValueAtTime(volume * .55, at + decay * .46);
      env.gain.exponentialRampToValueAtTime(.0001, at + decay);
      osc.connect(env).connect(mix[2]);
      osc.onended = () => { osc.disconnect(); env.disconnect(); };
      osc.start(at);
      osc.stop(at + decay);
    });
  }
  window.addEventListener("online", () => { requested = null; selectPlace(); });
  toggle.addEventListener("click", () => {
    if (!toggle.checked) {
      timer.value = "0";
      deadline = 0;
      clearTimeout(timeout);
      timerNote.hidden = true;
    }
    remember();
    if (toggle.checked) start(); else stop();
    controls();
  });
  panel.addEventListener("input", event => {
    if (!event.target.matches("[data-volume]")) return;
    selected = "custom";
    custom = levels();
    showMix();
    showLevel(event.target);
    updateMix();
    remember();
  });
  startButton.addEventListener("click", start);
  function unlock(event) {
    if (event.isTrusted && event.target !== quiet && event.target !== startButton && event.target !== toggle &&
        event.target.closest("label")?.control !== toggle && error.hidden && context?.state !== "running") start();
  }
  dialog.addEventListener("pointerup", unlock);
  dialog.addEventListener("click", unlock);
  dialog.addEventListener("keydown", unlock);
  this.open = gesture => { active = true; controls(); if (gesture || navigator.userActivation?.isActive) start(); };
  this.close = () => { active = false; stop(); };
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && active && toggle.checked) { schedule(); resume(); }
  });
  window.addEventListener("pagehide", this.close);
  window.addEventListener("pageshow", event => { if (event.persisted && dialog.open) this.open(true); });
  controls();
  schedule();
};
