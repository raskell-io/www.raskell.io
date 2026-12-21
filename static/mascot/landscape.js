// The atlas holds four 200 × 112 backdrops followed by four 200 × 44 foregrounds.
window.RaskellLandscape = function (room) {
  const canvas = room.querySelector(".clearing__landscape canvas");
  const ctx = canvas.getContext("2d");
  const stage = room.querySelector(".clearing__scene");
  const animal = stage.querySelector(".clearing__animal");
  // The ridge and its weather share a camera. The near path uses the tanuki's pixel grid.
  const near = room.querySelector(".clearing__near");
  const front = near.getContext("2d");
  const pickups = room.querySelector(".clearing__pickups canvas");
  const pickupInk = pickups.getContext("2d");
  const skyWeather = room.querySelector(".clearing__weather");
  const air = skyWeather.getContext("2d");
  const objects = new Image();
  const paths = new Image(), trailSprites = new Image();
  const detailAtlas = new Image();
  const { places } = window.RaskellTrails;
  let place = "home", crossing = null, inspectedAt = 0;
  let shookUntil = 0, wasRustling = false, picnicStart = -Infinity;
  const sprites = document.createElement("canvas");
  sprites.height = 32;
  const ink = sprites.getContext("2d", { willReadFrequently: true });
  const spots = Object.fromEntries(Array.from(stage.querySelectorAll("[data-spot]"), el => [el.dataset.spot, el]));
  const scenery = new window.RaskellScenery(detailAtlas, spots, grade);
  const itemTiles = { berry: 4, plum: 5, persimmon: 6, yuzu: 7, leaf: 8, broad: 9,
    apple: 45, pear: 46, chestnut: 47, bamboo: 48, mushroom: 49,
    loquat: 62, lotus: 63, lime: 64, pineapple: 65, cracker: 66, potato: 67, roast: 68, crumb: 69,
    onigiri: 131, edamame: 132, sandwich: 133, pudding: 134, eggtart: 135, pinebun: 136, sourdough: 137, fortune: 138,
    laeckerli: 139, weggli: 140, jaffa: 141, boureka: 142, marraqueta: 143, mote: 144, kumquat: 145, pasteli: 146,
    dango: 149, hoshigaki: 150, pickle: 151, lotusjelly: 152, seagrapes: 153, satandagi: 154,
    taiyaki: 155, roastnuts: 156, yakionigiri: 157, mochi: 158, melonpan: 159, nikuman: 160,
    eggwaffle: 161, sesamesoup: 162, burrito: 163, berrypie: 164, pretzel: 165, cherrytart: 166,
    sabich: 167, malabi: 168, sopaipilla: 169, chirimoya: 170, olivebread: 171, nougat: 172 };
  const { visitorArt } = window.RaskellTrails;
  const friendSheet = new Image(), friendStrips = new Map();
  room.style.setProperty("--friend-art", 'url("' + canvas.dataset.friends + '")');
  // Tint only the rows in use, with the same exposure as Tanuki.
  function friendStrip(id) {
    if (!friendSheet.naturalWidth) return null;
    if (!friendStrips.has(id)) {
      const strip = document.createElement("canvas");
      strip.width = friendSheet.naturalWidth;
      strip.height = 32;
      const brush = strip.getContext("2d");
      brush.drawImage(friendSheet, 0, visitorArt[id].row * 32, strip.width, 32, 0, 0, strip.width, 32);
      brush.globalCompositeOperation = "source-atop";
      brush.fillStyle = "rgba(0,0,0," + (1 - Math.min(1, .69 + .34 * scene.tones[7])) + ")";
      brush.fillRect(0, 0, strip.width, 32);
      friendStrips.set(id, strip);
    }
    return friendStrips.get(id);
  }
  const groundHeight = 44;
  const pathRow = 23;
  const terrain = document.createElement("canvas");
  terrain.width = canvas.width;
  terrain.height = canvas.height + groundHeight;
  const land = terrain.getContext("2d", { willReadFrequently: true });
  const atlas = new Image();
  const panel = room.querySelector(".clearing__almanac");
  const controls = panel.querySelectorAll("select");
  const look = panel.querySelector("[data-look]");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const { regions, seasons, localPhase, weatherWeights, pickWeather, weatherLabel } = window.RaskellClimate;
  let savedAlmanac;
  const T = (s) => window.SEIJAKU_I18N?.[s] || s;
  // Sky at the zenith and horizon; RGB multipliers and lift for the terrain.
  const light = {
    Dawn: ["#827fa4", "#f1b79f", [0.76, 0.65, 0.76], [19, 13, 23]],
    Morning: ["#b2d8dc", "#f7e6bc", [0.96, 0.91, 0.82], [8, 8, 7]],
    Noon: ["#aad6df", "#e7edda", [0.96, 0.98, 0.95], [2, 3, 3]],
    Afternoon: ["#a7cccc", "#f0e3bc", [0.99, 0.93, 0.8], [7, 6, 6]],
    "Late afternoon": ["#b4bbb9", "#f8ca8b", [1.02, 0.83, 0.61], [12, 8, 9]],
    Evening: ["#99889d", "#f2ad85", [0.9, 0.66, 0.6], [18, 12, 17]],
    Dusk: ["#545e80", "#bc92a0", [0.6, 0.52, 0.65], [13, 17, 27]],
    Night: ["#14243e", "#42536b", [0.26, 0.32, 0.42], [6, 12, 22]],
    "Moonlit night": ["#253955", "#64778b", [0.38, 0.44, 0.54], [10, 16, 25]],
  };
  const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const mix = (a, b, t) => a.map((n, i) => n + (b[i] - n) * t);
  const color = (values) => "rgb(" + values.slice(0, 3).map(Math.round).join(",") + ")";
  const ramp = (name) => [
    ...rgb(light[name][0]),
    ...rgb(light[name][1]),
    ...light[name][2],
    ...light[name][3],
  ];
  function noise(n) {
    let x = Math.imul(n ^ (n >>> 16), 0x45d9f3b);
    x = Math.imul(x ^ (x >>> 16), 0x45d9f3b);
    return ((x ^ (x >>> 16)) >>> 0) / 4294967296;
  }

  const stars = Array.from({ length: 32 }, (_, i) => ({
    x: Math.floor(((i + noise(i + 1)) / 32) * 200),
    y: Math.floor(2 + noise(i + 120) * 22),
    phase: noise(i + 140) * Math.PI * 2,
    speed: 0.46 + noise(i + 210) * 0.54,
    bright: i % 5 === 0,
  }));
  const lamps = { Evening: 0.36, Dusk: 0.84, Night: 1, "Moonlit night": 0.94, Dawn: 0.42 };
  const starlight = { Dusk: 0.30, Night: 1, "Moonlit night": 0.76, Dawn: 0.18 };
  // Each group shares a paper screen. The gaps between the panes are timber.
  const windows = [
    { y: 48, panes: [120, 123, 125] },
    { y: 49, panes: [131, 132, 134] },
    { y: 48, panes: [141, 143, 145] },
  ];
  // One-pixel strips of grass tips in the atlas, with their roots on the row below.
  const grass = [
    [57, 81, 9], [68, 82, 8], [136, 85, 14], [112, 86, 24], [49, 88, 13],
    [133, 93, 29], [13, 94, 6], [29, 95, 9], [72, 95, 10], [62, 96, 9],
    [140, 101, 18], [38, 103, 12], [104, 103, 13], [64, 105, 16], [97, 109, 16],
  ];
  const vergeGrass = [[10, 8, 5], [44, 8, 5], [51, 10, 4], [106, 11, 9], [115, 13, 8], [166, 9, 4]];

  let active = false,
    timer = 0,
    stamp = "",
    ground,
    scene;
  let verge = [];
  let ripples = [];
  let camera, viewpoint = null, drag = null, blockClick = false;

  const panButton = room.querySelector("[data-pan]");
  let sweep = null;
  function stopSweep(restore = true) {
    if (!sweep) return;
    if (restore) {
      viewpoint = sweep.start;
      showView(viewpoint ?? camera.home);
    }
    sweep = null;
    panButton.setAttribute("aria-pressed", "false");
  }
  function updatePanButton() {
    panButton.hidden = motion.matches || !camera?.travel;
    if (panButton.hidden) stopSweep();
  }
  motion.addEventListener("change", updatePanButton);
  panButton.addEventListener("click", () => {
    if (sweep) return stopSweep(false);
    if (!camera?.travel || motion.matches) return;
    const phase = Math.acos(1 - 2 * (viewpoint ?? camera.home));
    sweep = { start: viewpoint, phase, last: performance.now() };
    panButton.setAttribute("aria-pressed", "true");
  });
  this.pausePan = () => {
    const paused = sweep;
    stopSweep(false);
    return paused;
  };
  this.resumePan = paused => {
    if (!paused || motion.matches || !camera?.travel) return;
    sweep = { ...paused, last: performance.now() };
    panButton.setAttribute("aria-pressed", "true");
  };
  this.finishWatching = () => {
    endDrag();
    stopSweep();
  };
  document.addEventListener("keydown", event => {
    if (!room.hasAttribute("data-watching") || !camera?.travel || event.altKey || event.metaKey || event.ctrlKey) return;
    const position = viewpoint ?? camera.home;
    const next = { ArrowLeft: position - .1, ArrowRight: position + .1, Home: 0, End: 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    stopSweep(false);
    turnTo(next);
  });

  // Point back to a cropped interaction without activating it or moving the tanuki.
  const edges = ["left", "right"].map(side => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "clearing__edge";
    button.dataset.edge = side;
    const icon = document.createElement("i");
    icon.className = "field-icon";
    icon.setAttribute("aria-hidden", "true");
    button.append(icon);
    button.hidden = true;
    button.setAttribute("aria-label", T("Look around"));
    button.addEventListener("click", () => {
      const target = spots[button.dataset.target];
      this.revealSpot(target);
      target.focus({ preventScroll: true });
    });
    stage.append(button);
    return button;
  });
  function showView(fraction) {
    // The ridge may occupy only part of the canvas. Stop at its painted edges.
    const crop = camera.left + fraction * camera.travel;
    canvas.parentElement.style.setProperty("--camera-x", (camera.overflow ? 100 * crop / camera.overflow : 50) + "%");
    look.value = Math.round(100 * fraction);
    // The touch targets follow the same crop and perspective as the painted detail.
    const cropped = [null, null];
    scenery.layout(place).forEach(([x, y, w, h], i) => {
      const el = i === 0 ? spots.scenery : spots.counter;
      const cx = camera.originX + x * camera.pixel - crop;
      if (cx < 22) cropped[0] = el;
      if (cx > camera.width - 22) cropped[1] = el;
      Object.assign(el.style, { left: cx + "px", top: camera.originY + y * camera.pixel + "px",
        width: Math.max(44, w * camera.pixel) + "px", height: Math.max(44, h * camera.pixel) + "px" });
    });
    spots.counter.toggleAttribute("data-cropped", !!camera.travel && cropped.includes(spots.counter));
    edges.forEach((button, i) => {
      const target = cropped[i];
      button.hidden = !target || !camera.travel;
      const ready = target === spots.counter && target.hasAttribute("data-ready-to-pick");
      button.toggleAttribute("data-food", ready);
      if (ready) {
        const food = target.querySelector(".clearing__specialty").dataset.icon;
        if (button.firstElementChild.dataset.icon !== food) button.firstElementChild.dataset.icon = food;
      }
      if (target) {
        button.dataset.target = target.dataset.spot;
        button.setAttribute("aria-label", T("Look around") + " · " + target.dataset.label);
      }
    });
  }
  this.revealSpot = el => {
    const i = [spots.scenery, spots.counter].indexOf(el);
    if (i < 0 || !camera?.travel) return;
    const x = camera.originX + scenery.layout(place)[i][0] * camera.pixel - camera.left;
    const onScreen = x - (viewpoint ?? camera.home) * camera.travel;
    if (onScreen < 22 || onScreen > camera.width - 22) turnTo((x - camera.width / 2) / camera.travel);
  };
  stage.addEventListener("focusin", event => {
    if (event.target.matches(":focus-visible")) this.revealSpot(event.target);
  });
  function turnTo(fraction) {
    viewpoint = Math.max(0, Math.min(1, fraction));
    showView(viewpoint);
  }
  function endDrag() {
    if (drag && stage.hasPointerCapture(drag.id)) stage.releasePointerCapture(drag.id);
    drag = null;
    stage.removeAttribute("data-dragging");
  }
  stage.addEventListener("pointerdown", event => {
    if (!event.isPrimary) { endDrag(); return; }
    blockClick = false;
    if (!active || !camera?.travel || event.button !== 0 || animal.hasPointerCapture(event.pointerId) ||
        event.target.closest(".clearing__speech")) return;
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, moving: false };
  });
  stage.addEventListener("pointermove", event => {
    if (drag?.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    if (!drag.moving) {
      const dy = event.clientY - drag.y;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 8) return;
      if (Math.abs(dx) <= Math.abs(dy)) { endDrag(); return; }
      stopSweep(false);
      drag.moving = blockClick = true;
      stage.setPointerCapture(event.pointerId);
      stage.setAttribute("data-dragging", "");
    }
    turnTo((viewpoint ?? camera.home) - dx / camera.travel);
    drag.x = event.clientX;
  });
  function finishPointer(event) {
    if (drag?.id === event.pointerId) endDrag();
  }
  stage.addEventListener("pointerup", finishPointer);
  stage.addEventListener("pointercancel", finishPointer);
  stage.addEventListener("lostpointercapture", event => {
    if (event.target === stage) finishPointer(event);
  });
  stage.addEventListener("pointerleave", event => {
    if (!drag?.moving) finishPointer(event);
  });
  stage.addEventListener("click", event => {
    if (!blockClick || event.detail === 0) return;
    blockClick = false;
    event.preventDefault();
    event.stopImmediatePropagation();
  }, true);
  look.addEventListener("input", () => turnTo(look.valueAsNumber / 100));

  const placeGround = () => {
    const view = canvas.getBoundingClientRect();
    if (!view.width || !view.height || !animal.offsetWidth) return;
    const stageBox = stage.getBoundingClientRect();
    const scale = Math.max(view.width / canvas.width, view.height / canvas.height);
    const home = parseFloat(getComputedStyle(canvas).getPropertyValue("--viewpoint") || "50%") / 100;
    const center = stageBox.left - view.left + animal.offsetLeft + animal.offsetWidth / 2;
    const feet = stageBox.top - view.top + animal.offsetTop + animal.offsetHeight * 44 / 48;
    const unit = animal.offsetWidth / 48;
    room.style.setProperty("--field-pixel", unit + "px");
    const originX = (center % unit) - unit;
    const originY = (feet % unit) - unit;
    const columns = Math.ceil((view.width - originX) / unit);
    const rows = Math.ceil((view.height - originY) / unit);
    for (const layer of [near, pickups]) {
      if (layer.width !== columns) layer.width = columns;
      if (layer.height !== rows) layer.height = rows;
      Object.assign(layer.style, { left: originX + "px", top: originY + "px", width: columns * unit + "px", height: rows * unit + "px" });
    }
    const x = Math.round((center - originX) / unit);
    const y = Math.round((feet - originY) / unit);
    const den = Math.max(15, Math.min(46, Math.round(stageBox.width * .32 / unit), Math.floor(columns / 2) - 13));
    const chat = Math.min(22, Math.round(columns * .20));
    const distance = Math.min(1, Math.max(view.width / (canvas.width * scale),
      (feet - pathRow * unit) / (67 * scale)));
    const ridgeX = (1 - distance) * canvas.width * home;
    const overflow = Math.max(0, canvas.width * scale - view.width);
    const perspective = place === "home" ? distance : 1;
    const left = place === "home" ? ridgeX * scale : 0;
    const travel = Math.max(0, canvas.width * scale * perspective - view.width);
    const backdropTop = Math.round((feet - (pathRow - 7) * unit + .54 * (canvas.height * scale - view.height)) / scale) - 84;
    const pixel = perspective * scale;
    const originXInStage = view.left - stageBox.left + left;
    const detailOriginY = view.top - stageBox.top - .54 * (canvas.height * scale - view.height) +
      (place === "home" ? 0 : backdropTop * scale);
    // Keep both interactions in the opening view on narrow screens, whenever they fit.
    const targets = scenery.layout(place).map(([cx]) => cx * pixel);
    const travelHome = travel > 1 ? Math.max(0, Math.min(1, (Math.min(...targets) + Math.max(...targets) - view.width) / (2 * travel))) : home;
    camera = { home: travelHome, left, overflow, travel: travel > 1 ? travel : 0, width: stageBox.width,
      pixel, originX: originXInStage, originY: detailOriginY };
    updatePanButton();
    look.parentElement.hidden = !camera.travel;
    stage.toggleAttribute("data-can-pan", Boolean(camera.travel));
    if (!camera.travel) endDrag();
    showView(viewpoint ?? camera.home);
    ground = {
      x, y, den, chat, unit, distance, ridgeX,
      backdropTop,
      stageX: (stageBox.left - view.left - originX) / unit,
      stageBottom: (stageBox.bottom - view.top - originY) / unit
    };
    positionSpots();
    this.onLayout?.();
  };

  function anchors() {
    const { x, y, den } = ground;
    const drift = el => [0, 2, -2][Number(el.dataset.place)] || 0;
    return {
      bush: [x - den, y - 5, 23, 14], bed: [x + den, y + 1, 25, 10],
      sign: [x - den + 2, y - 21, 23, 13], landmark: [x + den, y - 13, 26, 10],
      fruit: [x - Math.round(den * .70) + drift(spots.fruit), y + 10, 8, 8],
      leaf: [x + Math.round(den * .61) + drift(spots.leaf), y + 11, 10, 9]
    };
  }
  function positionSpots() {
    if (!ground) return;
    const { unit, stageX, stageBottom } = ground;
    for (const [id, [x, y, w, h]] of Object.entries(anchors())) {
      Object.assign(spots[id].style, {
        left: (x - stageX) * unit + "px", bottom: (stageBottom - y) * unit + Math.min(0, (h * unit - 44) / 2) + "px",
        width: w * unit + "px", height: h * unit + "px"
      });
    }
  }

  function setChoices(select, values, selected, label = value => value) {
    const names = ["Automatic", ...values];
    if (select.length !== names.length || names.some((name, i) =>
      select.options[i].value !== name || select.options[i].text !== T(label(name)))) {
      select.replaceChildren(...names.map(name => new Option(T(label(name)), name)));
    }
    const next = names.includes(selected) ? selected : "Automatic";
    if (select.value !== next) select.value = next;
  }

  const almanacValues = () => Array.from(controls, select => select.value);
  function climateAt(place, now, [wantedSeason, wantedLight, wantedWeather]) {
    const day = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000;
    const hour = now.getHours() + now.getMinutes() / 60;
    const yearDay = day - Date.UTC(now.getFullYear(), 0, 1) / 86400000;
    const region = regions[place];
    const month = now.getMonth() + 1;
    const local = localPhase(region, month, wantedSeason);
    // Old saves used the four season names. Match a local equivalent when one exists.
    const manual = wantedSeason === local.label || wantedSeason === local.season;
    const lightChoice = Object.hasOwn(light, wantedLight) ? wantedLight : "Automatic";
    const season = local.season, index = seasons.indexOf(season);
    // A manual setting uses the daylight of a month inside that local phase.
    const seasonalDay = (manual ? (local.month - .5) * 30.44 : yearDay) + (region.southern ? 182 : 0);
    const halfDay = 6 + region.daylightSwing * Math.sin(((seasonalDay - 80) * Math.PI * 2) / 365.25);
    const dawn = 12 - halfDay,
      sunset = 12 + halfDay;
    const phase = ((((day - 10962) % 29.53059) + 29.53059) % 29.53059) / 29.53059;
    const moonlight = 0.5 - 0.5 * Math.cos(phase * Math.PI * 2);
    const night = moonlight > 0.64 ? "Moonlit night" : "Night";
    const stops = [
      [0, night],
      [dawn - 1.2, night],
      [dawn, "Dawn"],
      [dawn + 1.65, "Morning"],
      [12, "Noon"],
      [14, "Afternoon"],
      [sunset - 1.35, "Late afternoon"],
      [sunset - 0.22, "Evening"],
      [sunset + 0.48, "Dusk"],
      [sunset + 1.55, night],
      [24, night],
    ];
    const i = stops.findIndex(([h]) => h > hour);
    const [from, a] = stops[i - 1],
      [to, b] = stops[i];
    const blend = (hour - from) / (to - from);
    const actual = lightChoice === "Automatic";
    const period = actual ? (blend < 0.5 ? a : b) : lightChoice;
    const tones = actual ? mix(ramp(a), ramp(b), blend) : ramp(period);
    const intensity = (levels) =>
      actual ? (levels[a] || 0) * (1 - blend) + (levels[b] || 0) * blend : levels[period] || 0;
    const seed = day * 11 + Math.floor(hour / 4) * 71 + index * 227 + (place === "home" ? 0 : 307 * (places[place].row + 1));
    const weights = weatherWeights(region, local, period);
    const available = ["Clear", "Overcast", "Mist", "Breezy", "Light rain", "Sunshower", "Snow"].filter(name => weights[name]);
    const weatherChoice = available.includes(wantedWeather) ? wantedWeather : "Automatic";
    const weather = weatherChoice === "Automatic" ? pickWeather(weights, noise(seed)) : weatherChoice;
    const dark = period === "Night" || period === "Moonlit night";
    return {
      place, season, region, seasonLabel: local.label, available,
      almanac: [manual ? local.label : "Automatic", lightChoice, weatherChoice],
      index,
      period,
      weather,
      dark,
      seed,
      tones,
      lamps: intensity(lamps),
      stars: intensity(starlight) * (weather === "Clear" ? 1 : weather === "Mist" ? 0.28 : 0),
      birds: (season !== "Winter" || region.mild) && weather === "Clear" && ["Morning", "Noon", "Afternoon", "Late afternoon"].includes(period),
      phase: actual ? phase : period === "Moonlit night" ? 0.5 : 0.08,
      // The displayed period switches halfway between two lighting stops.
      nextPeriodMinute: Math.ceil((from + to) * 30),
      hour: actual ? hour : (stops.find((s) => s[1] === period)?.[0] ?? 12),
      dawn,
      sunset,
    };
  }
  const weatherLine = sky => [sky.seasonLabel, sky.period, weatherLabel(sky.region, sky.weather)].map(T).join(" · ");
  this.forecast = id => weatherLine(climateAt(id, new Date(), almanacValues()));
  // Sample the same sky as play without changing the scene or the player's settings.
  // Check each hour (weather rolls every four) and any period change inside it.
  this.automaticSkies = function* (id, start) {
    const end = start.getTime() + 24 * 3600000;
    for (let time = start.getTime(); time < end;) {
      const at = new Date(time);
      const sky = climateAt(id, at, []);
      yield { at, sky };
      const minute = at.getHours() * 60 + at.getMinutes();
      const hour = 60 - at.getMinutes();
      const change = sky.nextPeriodMinute - minute;
      const step = change > 0 ? Math.min(hour, change) : hour;
      time = Math.floor(time / 60000) * 60000 + step * 60000;
    }
  };
  const prepare = now => {
    scene = climateAt(place, now, savedAlmanac || almanacValues());
    savedAlmanac = null;
    const { region, index, tones, weather, almanac } = scene;
    setChoices(controls[0], region.calendar.map(p => p.label), almanac[0]);
    controls[1].value = almanac[1];
    setChoices(controls[2], scene.available, almanac[2], name => weatherLabel(region, name));
    room.querySelector(".clearing__conditions").textContent = T(places[place].name) + " · " + weatherLine(scene);
    this.onConditions?.(scene);
    room.style.setProperty("--daylight", Math.min(1, 0.69 + 0.34 * tones[7]).toFixed(2));
    if (!atlas.naturalWidth || !land) return;
    land.clearRect(0, 0, terrain.width, terrain.height);
    if (place !== "home" && paths.naturalWidth) {
      land.drawImage(paths, 0, places[place].row * terrain.height, 200, terrain.height, 0, 0, 200, terrain.height);
    } else {
      land.drawImage(atlas, 0, index * 112, 200, 112, 0, 0, 200, 112);
      land.drawImage(atlas, 0, seasons.length * 112 + index * groundHeight, 200, groundHeight, 0, 112, 200, groundHeight);
    }
    ripples = [];
    if (["lake", "shore", "terraces", "hongkong", "basel", "telaviv", "santiago", "corfu"].includes(place)) {
      const colours = land.getImageData(0, 0, 200, 84).data;
      for (let y = 38; y < 82; y += 4) {
        for (let x = 3 + Math.floor(noise(y) * 13); x < 195; x += 13) {
          const i = 4 * (y * 200 + x);
          if (colours[i + 3] && colours[i + 1] > colours[i] * 1.18 && colours[i + 2] > colours[i] * 1.12)
            ripples.push([x, y, noise(i) * 6.28]);
        }
      }
    }
    // Keep the walk over the ridge tied to the painted silhouette for this season.
    const pixels = land.getImageData(0, 112, terrain.width, groundHeight).data;
    verge = Array.from({ length: terrain.width }, (_, col) => {
      let row = 0;
      while (row < groundHeight && pixels[(row * terrain.width + col) * 4 + 3] === 0) row++;
      return row;
    });
    if (objects.naturalWidth) {
      const width = objects.naturalWidth + trailSprites.naturalWidth;
      if (sprites.width !== width) sprites.width = width;
      ink.clearRect(0, 0, sprites.width, sprites.height);
      const plants = !region.seasonalTrees || (index === 3 && place !== "home" && weather !== "Snow") ? 1 : index;
      ink.drawImage(objects, 0, plants * 32, objects.naturalWidth, 32, 0, 0, objects.naturalWidth, 32);
      if (trailSprites.naturalWidth) ink.drawImage(trailSprites, objects.naturalWidth, 0);
    }
    friendStrips.clear();
    grade(land, tones, weather);
    scenery.prepare(place, tones, weather);
    if (objects.naturalWidth) grade(ink, tones, weather);
  };
  function grade(context, tones, weather) {
    const frame = context.getImageData(0, 0, context.canvas.width, context.canvas.height);
    const shade = weather === "Light rain" ? 0.86 : ["Mist", "Overcast"].includes(weather) ? 0.92 : 1;
    const foliage = context === land && place !== "home" && scene.region.seasonalTrees && ["Autumn", "Winter"].includes(scene.season);
    const dryGrass = context === land && scene.region.dryGrass && scene.season === "Summer";
    for (let p = 0; p < frame.data.length; p += 4) {
      if (!frame.data[p + 3]) continue;
      if ((foliage || dryGrass) && frame.data[p + 1] > 1.08 * frame.data[p] && frame.data[p + 1] > 1.18 * frame.data[p + 2]) {
        if (dryGrass) { frame.data[p] += 16; frame.data[p + 2] -= 7; }
        else if (scene.season === "Autumn") { frame.data[p] += 28; frame.data[p + 1] -= 5; }
        else { frame.data[p] += 18; frame.data[p + 1] += 12; frame.data[p + 2] += 22; }
      }
      // The konbini windows and vending machine shine through the evening colour grade.
      if (context === land && place === "bus" && scene.lamps > 0) {
        const x = (p / 4) % 200, y = Math.floor(p / 800);
        const pane = (x >= 106 && x <= 153 && y >= 47 && y <= 62) || (x >= 161 && x <= 177 && y >= 51 && y <= 62);
        if (pane && frame.data[p] > 181 && frame.data[p + 1] > 125 && frame.data[p] > frame.data[p + 2] * 1.35) {
          for (let c = 0; c < 3; c++) {
            const lit = frame.data[p + c] * (c === 2 ? .79 : 1);
            const dark = frame.data[p + c] * tones[6 + c] * shade + tones[9 + c];
            frame.data[p + c] = dark + (lit - dark) * scene.lamps;
          }
          continue;
        }
      }
      // Faces share the tanuki's gentler lighting, so eyes stay legible after dusk.
      const tile = context === ink ? Math.floor(((p / 4) % sprites.width) / 32) : -1;
      if ((tile >= 10 && tile <= 13) || (tile >= 15 && tile < itemTiles.apple) || (tile >= 50 && tile < 62) || (tile >= 83 && tile < 131)) {
        const exposure = Math.min(1, 0.69 + 0.34 * tones[7]);
        for (let c = 0; c < 3; c++) frame.data[p + c] *= exposure;
        continue;
      }
      for (let c = 0; c < 3; c++) frame.data[p + c] = frame.data[p + c] * tones[6 + c] * shade + tones[9 + c];
    }
    context.putImageData(frame, 0, 0);
  }

  function cloud(x, y, width, brush = ctx) {
    x = Math.floor(x);
    y = Math.floor(y);
    brush.fillRect(x, y, width, 1);
    brush.fillRect(x + 3, y - 1, width - 6, 1);
    brush.fillRect(x + Math.floor(width * 0.35), y - 2, Math.floor(width * 0.36), 1);
  }
  function sky(t) {
    const { tones, dark, weather } = scene;
    const top = tones.slice(0, 3),
      bottom = tones.slice(3, 6);
    for (let y = 0; y < (place === "home" ? 40 : canvas.height); y += 2) {
      let skyColor = mix(top, bottom, Math.min(1, y / 40));
      if (weather !== "Clear" && weather !== "Sunshower") skyColor = mix(skyColor, [99, 119, 131], dark ? 0.12 : 0.27);
      ctx.fillStyle = color(skyColor);
      ctx.fillRect(0, y, 200, 2);
    }
    if (scene.stars > 0) {
      ctx.fillStyle = "#eee9d7";
      for (const { x, y, phase, speed, bright } of stars) {
        if (dark && (x - 68) ** 2 + (y - 12) ** 2 <= 25) continue;
        const shimmer = (1 + Math.sin(t * speed + phase)) / 2;
        ctx.globalAlpha = scene.stars * (bright ? 0.42 + 0.50 * shimmer : 0.18 + 0.42 * shimmer);
        ctx.fillRect(x, y, 1, 1);
        if (bright && shimmer > 0.82) {
          ctx.globalAlpha = scene.stars * (shimmer - 0.82) * 1.8;
          ctx.fillRect(x - 1, y, 1, 1);
          ctx.fillRect(x + 1, y, 1, 1);
          ctx.fillRect(x, y - 1, 1, 1);
          ctx.fillRect(x, y + 1, 1, 1);
        }
      }
    }
    ctx.globalAlpha = weather === "Clear" ? 0.92 : weather === "Overcast" ? 0.13 : 0.53;
    if (dark) {
      // Illuminate a pixel disc from one side over a roughly monthly cycle.
      const angle = 2 * Math.PI * scene.phase;
      ctx.fillStyle = "#e5e6ce";
      for (let y = -4; y <= 4; y++)
        for (let x = -4; x <= 4; x++) {
          const z = 16 - x * x - y * y;
          if (z >= 0 && x * Math.sin(angle) - Math.sqrt(z) * Math.cos(angle) > 0.05)
            ctx.fillRect(68 + x, 12 + y, 1, 1);
        }
    } else {
      const arc = Math.max(0, Math.min(1, (scene.hour - scene.dawn) / (scene.sunset - scene.dawn)));
      const x = Math.round(40 + 114 * arc),
        y = Math.round(23 - Math.sin(arc * Math.PI) * 16);
      ctx.fillStyle = scene.period === "Dusk" ? "#e8b79e" : "#fbebbc";
      ctx.fillRect(x - 2, y - 3, 4, 6);
      ctx.fillRect(x - 3, y - 2, 6, 4);
    }
    if (weather === "Overcast") {
      ctx.fillStyle = color(mix(top, [115, 127, 135], dark ? .16 : .57));
      ctx.globalAlpha = .67;
      for (let i = 0; i < 8; i++) cloud(((i * 47 + t * .18) % 300) - 94, 4 + (i * 5) % 23, 91);
    }
    ctx.globalAlpha = weather === "Clear" ? 0.43 : 0.62;
    ctx.fillStyle = color(mix(top, bottom, 0.77));
    for (let c = 0; c < 5; c++)
      cloud(((c * 51 + t * 0.23) % 245) - 24, 6 + ((c * 7) % 14), 13 + ((c * 5) % 15));
    ctx.globalAlpha = 1;
  }

  function birds(t) {
    if (motion.matches || !scene.birds) return;
    // A small flock crosses once in a while, passing behind the wooded ridge.
    const flight = (t + noise(scene.seed) * 64) % 64;
    if (flight > 18) return;
    ctx.fillStyle = "#40555d";
    ctx.globalAlpha = 0.68;
    for (let i = 0; i < 3; i++) {
      const x = Math.floor(flight * 13 - 9 * i);
      const y = Math.round(16 + Math.sin(flight * 0.38 + i) * 2 + (i % 2) * 2);
      const wing = Math.sin(t * 3.6 + i * 2) > 0 ? -1 : 0;
      ctx.fillRect(x, y, 1, 1);
      ctx.fillRect(x - 1, y + wing, 1, 1);
      ctx.fillRect(x + 1, y + wing, 1, 1);
    }
    ctx.globalAlpha = 1;
  }

  function farmhouse(t) {
    if (scene.season === "Winter" || scene.period === "Dawn" || (scene.season === "Autumn" && scene.lamps > 0)) {
      ctx.fillStyle = scene.dark ? "#a5b0be" : "#e0d9c8";
      for (let i = 0; i < 4; i++) {
        const rise = (t * 0.13 + i / 4) % 1;
        const x = Math.round(127 + rise * (5 + Math.sin(t * 0.6 + rise * 4) * 2));
        const y = 36 - Math.floor(rise * 11);
        ctx.globalAlpha = (scene.dark ? 0.20 : 0.38) * Math.sin(rise * Math.PI);
        ctx.fillRect(x, y, 1 + Math.floor(rise * 3), 1);
      }
    }
    if (scene.lamps > 0) {
      for (const { y, panes } of windows) {
        const x = panes[0];
        const glow = scene.lamps * (0.82 + 0.11 * Math.sin(t * 0.83 + x) + 0.07 * Math.sin(t * 1.67 + x));
        ctx.fillStyle = "#eeb165";
        ctx.globalAlpha = glow * 0.15;
        ctx.fillRect(x - 1, y - 1, panes[2] - x + 3, 5);
        ctx.globalAlpha = glow * 0.29;
        ctx.fillRect(x, 51, panes[2] - x + 1, 1);
        ctx.fillStyle = "#ffe4a1";
        ctx.globalAlpha = glow;
        for (const pane of panes) ctx.fillRect(pane, y, 1, 2);
      }
    }
    ctx.globalAlpha = 1;
  }

  function swayGrass(t, tips, sourceY, brush = ctx) {
    if (motion.matches) return;
    const speed = scene.weather === "Breezy" ? 2.6 : scene.weather === "Light rain" ? 1.4 : 0.85;
    for (const [x, y, width] of tips) {
      const gust = Math.sin(t * speed - x * 0.055) + 0.35 * Math.sin(t * 0.42 + y);
      if (gust > 0.46) brush.drawImage(terrain, x - 1, sourceY + y, width, 1, x, y, width, 1);
    }
  }
  function tile(i, cx, foot, tip = 0, brush = front) {
    const l = cx - 16, h = 23;
    if (tip) {
      brush.drawImage(sprites, i * 32, 0, 32, h, l + tip, foot - 32, 32, h);
      brush.drawImage(sprites, i * 32, h, 32, 32 - h, l, foot - 32 + h, 32, 32 - h);
    } else brush.drawImage(sprites, i * 32, 0, 32, 32, l, foot - 32, 32, 32);
  }
  function shadow(cx, foot, width, brush = front) {
    brush.fillStyle = "rgba(42,47,35,.21)";
    brush.fillRect(cx - Math.floor(width / 2), foot - 1, width, 1);
    brush.fillRect(cx - Math.floor(width / 2) + 2, foot, width - 4, 1);
  }

  const between = (a, b, fraction) => Math.round(a + (b - a) * fraction);
  const portion = value => Math.min(1, Math.max(0, value));

  function visitorPosition(meetX, meetY, bush, progress, leaving, height, lane) {
    const [bx, by] = bush;
    if (!leaving) {
      // Feet start inside the hollow. The head breaks through first, then the paws clear the leaves.
      const stride = portion((progress - .24) / .76);
      const depth = between(by - 6, meetY, stride);
      const buried = between(height, 0, portion(progress / .55));
      return { x: between(bx + lane, meetX, stride), depth, foot: depth + buried, emerging: buried > 0 };
    }

    // Pass the bush, step onto the lip, then follow the far slope down and out of sight.
    const shoulder = bx + 3 + lane;
    // On a narrow screen the bush borders the frame. Take the open bend on its right.
    const right = bx < 48;
    const crest = bx + (right ? 19 : -28) + lane;
    const edge = ground.y - pathRow + verge[crest - (ground.x - 100)];
    if (progress < .36) {
      const leg = progress / .36;
      const depth = between(meetY, Math.min(meetY, by - 3), leg);
      return { x: between(meetX, shoulder, leg), depth, foot: depth };
    }
    if (progress < .62) {
      const leg = (progress - .36) / .26;
      const depth = between(Math.min(meetY, by - 3), edge, leg);
      return { x: between(shoulder, crest, leg), depth, foot: depth, right };
    }
    const descent = (progress - .62) / .38;
    return {
      x: between(crest, crest + (right ? 9 : -9), descent), depth: edge,
      foot: between(edge, edge + height + 8, descent * descent * (2 - descent)), behindVerge: true, right
    };
  }

  function visitors(t, friend, arrival, leaving, bush, sharing) {
    if (!friend || !arrival) return [];
    const strip = friendStrip(friend);
    if (!strip) return [];
    const { x, y, chat } = ground, sprite = visitorArt[friend];
    const moving = arrival < 1, elapsed = leaving ? 1 - arrival : arrival;
    const hovering = friend === "dragonfly" || friend === "moth" || friend === "puffy";
    function pose(dx, dy, scale = 1, lane = 0, delay = 0) {
      const progress = portion((elapsed - delay) / (1 - delay));
      const point = visitorPosition(x - chat + 1 + dx, y + dy, bush, progress, leaving, sprite.height * scale, lane);
      const inLeaves = leaving ? portion(progress / .3) : portion((1 - progress) / .42);
      const leaves = Math.round(inLeaves * Math.min(16, 2 * (bush[1] + 2 - point.depth)));
      let frame = 0, lift = hovering ? 5 : 0;
      if (!motion.matches) {
        if (moving) {
          const stride = progress * sprite.strides * (leaving ? 2 : 1);
          frame = 5 + Math.floor((stride % 1) * 6);
          if (friend === "frog" || friend === "sparrow") lift += Math.round(3 * Math.sin((stride % 1) * Math.PI));
        } else {
          const beat = Math.floor(t * (hovering ? 7 : 4) + sprite.row + delay * 12) % 10;
          frame = [0, 0, 1, 2, 3, 4, 3, 2, 1, 0][beat];
          if (hovering) lift += Math.round(Math.sin(t * 2));
          // Lean toward the leaf as the food arrives, then settle back on the path.
          point.x += Math.round(3 * sharing * scale);
          lift -= Math.round(2 * sharing * scale);
        }
      }
      return { ...point, strip, frame, scale, lift, width: Math.round(sprite.shadow * scale), leaves, flip: !leaving || point.right };
    }
    if (friend === "crabs") return [pose(-10, -7, .55, -2, .08), pose(3, 0), pose(-9, 3, .55, 2, .17)];
    return [pose(0, 0)];
  }

  function drawVisitor(guest) {
    front.save();
    if (guest.emerging) {
      front.beginPath();
      front.rect(0, 0, near.width, guest.depth);
      front.clip();
    } else if (!guest.behindVerge) {
      shadow(guest.x, guest.depth, guest.width);
    }
    if (guest.flip) {
      front.translate(2 * guest.x, 0);
      front.scale(-1, 1);
    }
    const size = Math.round(32 * guest.scale);
    front.drawImage(guest.strip, guest.frame * 32, 0, 32, 32, guest.x - Math.floor(size / 2), guest.foot - guest.lift - size, size, size);
    if (room.dataset.friend === "mouse" && room.dataset.button) {
      const y = guest.foot - guest.lift;
      front.fillStyle = "#426861"; front.fillRect(guest.x - 6, y - 10, 11, 4);
      if (room.dataset.button === "returned") {
        front.fillStyle = "#e4bd62"; front.fillRect(guest.x - 4, y - 9, 2, 2);
      } else {
        front.fillStyle = "#99a665"; front.fillRect(guest.x - 6, y - 8, 9, 1);
      }
    }
    front.restore();
  }
  const contactAt = { tumble: .76, drop: .61, roll: .85, sprout: .36, drift: .95 };
  const lastContact = new WeakMap();
  const drawPickup = (el, [x, y], bush, t, now) => {
    const { icon, arrival, landsAt, duration } = el.dataset;
    if (!Object.hasOwn(itemTiles, icon)) return false;
    const sprite = itemTiles[icon];
    const p = motion.matches ? 1 : portion(1 - (Number(landsAt) - now) / Number(duration));
    if (p < 1 && p >= contactAt[arrival] && lastContact.get(el) !== landsAt) {
      lastContact.set(el, landsAt);
      this.onContact?.(arrival);
    }
    if (p === 1) {
      shadow(x, y, 6, pickupInk);
      tile(sprite, x, y, 0, pickupInk);
      if (!motion.matches && (t + x) % 6 > 5.6) {
        pickupInk.fillStyle = "#eedda5";
        pickupInk.fillRect(x + 3, y - 8, 1, 1);
      }
      return false;
    }
    pickupInk.save();
    if (arrival === "sprout") {
      // The soil holds still while the tip breaks through and the stem follows.
      const growth = p * p * (3 - 2 * p);
      pickupInk.beginPath();
      pickupInk.rect(x - 9, y - 16, 18, 16);
      pickupInk.clip();
      tile(sprite, x, y + Math.round(11 * (1 - growth)), 0, pickupInk);
      if (p > .1 && p < .88) {
        pickupInk.fillStyle = "#756143";
        const spread = Math.round(1 + growth * 5);
        pickupInk.fillRect(x - spread, y - 1, 2, 1);
        pickupInk.fillRect(x + spread, y - 1, 1, 1);
      }
    } else {
      let cx = x, foot = y, angle = 0;
      if (arrival === "roll") {
        const left = -7, remaining = (1 - p) ** 2;
        cx = x - (x - left) * remaining;
        angle = (cx - x) / 4;
        foot -= Math.abs(Math.sin(angle)) * remaining * 2;
      } else if (arrival === "drift") {
        const sway = Math.sin(p * Math.PI * 3);
        cx += (1 - p) * 18 + sway * 9;
        foot = between(-3, y, p) - sway * 2;
        angle = Math.sin(p * Math.PI * 4) * .65;
      } else if (arrival === "tumble") {
        const flight = portion(p / .76), bounce = portion((p - .76) / .24);
        cx = between(bush[0] + 2, x, p);
        foot = between(bush[1] - 1, y, flight) - 17 * Math.sin(flight * Math.PI) - 2 * Math.sin(bounce * Math.PI);
        angle = (p - 1) * 2;
        if (p < .32) {
          pickupInk.beginPath();
          pickupInk.rect(0, 0, near.width, bush[1] - 9);
          pickupInk.clip();
        }
      } else {
        const fall = portion(p / .61), bounce = portion((p - .61) / .39);
        cx -= 11 * (1 - p) ** 1.5;
        foot = between(-3, y, fall * fall) - Math.abs(Math.sin(bounce * Math.PI * 2)) * 7 * (1 - bounce) ** 2;
        angle = -.6 * (1 - p) + Math.sin(bounce * Math.PI) * .4;
      }
      if (foot > y - 12) {
        pickupInk.globalAlpha = portion(1 - (y - foot) / 12);
        shadow(Math.round(cx), y, 6, pickupInk);
        pickupInk.globalAlpha = 1;
      }
      pickupInk.translate(Math.round(cx), Math.round(foot) - 4);
      pickupInk.rotate(angle);
      tile(sprite, 0, 4, 0, pickupInk);
    }
    pickupInk.restore();
    return true;
  };
  function drawLandmark(lx, ly, now, t) {
    tile(places[place].feature?.tile ?? ({ lake: 72, shore: 73, town: 74, home: 75 })[place], lx, ly);
    front.save();
    front.translate(lx, ly);
    if (place === "lake") {
      const p = crossing ? portion((now - crossing.start) / 2300) : 1;
      const away = crossing ? (crossing.back ? 1 - p : p) : Number(room.dataset.ferry === "across" || room.dataset.ferry === "waiting");
      const boat = -8 + Math.round(16 * away);
      const frog = friendStrip("frog");
      if (room.dataset.friend !== "frog" && frog) front.drawImage(frog, 0, 0, 32, 32, -16, -16, 12, 12);
      front.fillStyle = "#667c43"; front.fillRect(boat - 3, -5, 7, 2);
      front.fillStyle = "#a7b566"; front.fillRect(boat - 2, -5, 4, 1);
      front.fillStyle = "#493b31"; front.fillRect(boat - 1, -7, 1, 1); front.fillRect(boat, -6, 2, 1);
      if (crossing && p < .18) { front.fillStyle = "#c1e3d6"; front.fillRect(-8, -14 + Math.round(p * 45), 1, 2); }
      if (p === 1) crossing = null;
    } else if (place === "shore") {
      const found = room.hasAttribute("data-sea-glass");
      const crab = found ? 7 + Math.round(Math.sin(t) * 2) : 0;
      front.fillStyle = "#a66b44"; front.fillRect(crab - 2, -7, 5, 2);
      front.fillStyle = "#e1b787"; front.fillRect(crab - 1, -9, 3, 2);
      front.fillStyle = "#9e754f"; front.fillRect(crab, -9, 1, 1);
      if (found) { front.fillStyle = "#a4dfcd"; front.fillRect(-2, -6, 3, 2); }
      if (scene.weather === "Sunshower") {
        ["#df9c85", "#e3ca89", "#a6c6af"].forEach((c, i) => {
          front.fillStyle = c;
          for (let x = -8; x <= 8; x++) front.fillRect(x, -10 - Math.round(4 * Math.sqrt(1 - (x / 8) ** 2)) + i, 1, 1);
        });
      }
    } else if (place === "town") {
      front.fillStyle = "rgba(236,224,198,.65)";
      for (let i = 0; i < 3; i++) {
        const rise = (t * 3 + i * 3) % 10;
        front.fillRect(Math.round(Math.sin(rise + i) * 1.4 + 3 * i - 4), -10 - Math.floor(rise), 2, 1);
      }
    } else if (place === "terraces" && room.hasAttribute("data-local-memory")) {
      front.fillStyle = "#b9e0c9";
      for (let i = 0; i < 3; i++) front.fillRect(-5 + 4 * i, -6 + Math.floor((t * 6 + i) % 5), 2, 1);
    } else if (place === "bus" && room.hasAttribute("data-local-memory")) {
      front.fillStyle = "#edc780"; front.fillRect(-2, -12, 4, 2);
    } else if (inspectedAt && now - inspectedAt < 2400 && !motion.matches) {
      const progress = (now - inspectedAt) / 2400;
      if (place === "santiago") {
        const x = 5 + Math.round(progress * 7), y = -19 - Math.round(10 * Math.sin(progress * Math.PI));
        front.fillStyle = "#e5c68b"; front.fillRect(x, y, 3, 2);
        front.fillStyle = "#be7453"; front.fillRect(x + 1, y - 1, 1, 4);
      } else if (place === "corfu") {
        front.fillStyle = "#657c58"; front.fillRect(-4, -5, 2 + Math.round(progress * 7), 1);
      } else if (place === "telaviv") {
        front.fillStyle = "#e39e67"; front.fillRect(Math.round(progress * 21), -10 - Math.round(14 * Math.sin(progress * Math.PI)), 2, 2);
      } else if (place === "sf") {
        front.fillStyle = "#dac18d";
        for (const side of [-1, 1]) front.fillRect(side * (6 + Math.floor((progress * 15) % 5)), -12, 1, 2);
      } else if (place === "basel") {
        front.fillStyle = "#c1d7bc"; front.fillRect(4 + Math.round(progress * 13), -3, 3, 1);
      } else if (place === "hongkong") {
        front.fillStyle = "#efce91"; front.fillRect(5 + Math.round(progress * 3), -12 + Math.round(progress * 8), 2, 2);
      }
    } else if (place === "home" && room.hasAttribute("data-crow-straw")) {
      front.fillStyle = "#43515b"; front.fillRect(5, 1, 4, 2); front.fillRect(8, 0, 2, 1);
      front.fillStyle = "#d2b780"; front.fillRect(4, 3, 4, 1);
    }
    front.restore();
  }
  const foreground = (t, now) => {
    if (!ground) return;
    const { x, y, den } = ground;
    const left = x - 100, top = y - pathRow;
    front.clearRect(0, 0, near.width, near.height);
    pickupInk.clearRect(0, 0, pickups.width, pickups.height);
    pickupInk.imageSmoothingEnabled = false;
    front.imageSmoothingEnabled = false;
    const { bush, bed, fruit, leaf, sign, landmark } = anchors();
    const elapsed = performance.now() - picnicStart;
    const passing = !motion.matches && elapsed < 1400 && room.dataset.activity === "visit";
    const sharing = passing ? Math.sin(Math.PI * elapsed / 1400) ** 2 : 0;
    const guests = visitors(t, room.dataset.friend, this.guestProgress, this.guestLeaving, bush, sharing);
    for (const guest of guests) if (guest.behindVerge) drawVisitor(guest);
    // Repeat and reflect the grass beyond the original art on wider screens.
    const strip = 14;
    for (let side = Math.floor(-left / 200); left + side * 200 < near.width; side++) {
      front.save();
      const mirror = side % 2 !== 0;
      front.translate(left + (side + Number(mirror)) * 200, top);
      if (mirror) front.scale(-1, 1);
      front.drawImage(terrain, 0, 112, 200, groundHeight, 0, 0, 200, groundHeight);
      if (place === "home") swayGrass(t, vergeGrass, 112, front);
      for (let row = groundHeight, flip = true; top + row < near.height; row += strip, flip = !flip) {
        front.save();
        front.translate(0, flip ? row + strip : row);
        front.scale(1, flip ? -1 : 1);
        front.drawImage(terrain, 0, 112 + groundHeight - strip, 200, strip, 0, 0, 200, strip);
        front.restore();
      }
      front.restore();
    }
    if (!objects.naturalWidth) return;
    // Low groups follow the back verge; taller stems frame the hollow at the right.
    tile(71, sign[0], sign[1] + 10);
    if (!spots.landmark.hidden) drawLandmark(landmark[0], landmark[1], now, t);
    if (place === "home") tile(14, x - den - 13, y - 9);
    tile(1, x - den - 19, y - 8);
    tile(14, x + den + 22, y - 14);
    tile(1, x + den + 16, y - 11);
    tile(1, bush[0] - 9, bush[1] - 1);
    tile(2, bed[0] + 12, bed[1] - 4);
    shadow(bush[0], bush[1], 19);
    const inBush = this.guestProgress < 1 && guests.some(guest =>
      !guest.behindVerge && Math.abs(guest.x - bush[0]) < 12 && guest.depth < bush[1] + 2);
    const touched = now < shookUntil;
    const rustle = !motion.matches && (touched || inBush || (spots.bush.dataset.ready === "true" && t % 4.4 > 3.6));
    if (rustle && !wasRustling && !touched) this.onRustle?.();
    wasRustling = rustle;
    const tip = rustle ? Math.round(Math.sin(t * 21)) : 0;
    tile(0, bush[0], bush[1], tip);
    for (const guest of guests) {
      if (guest.behindVerge) continue;
      drawVisitor(guest);
      // The front leaves still cover paws in the hollow, even once the head is in view.
      if (guest.leaves > 0) {
        front.save();
        front.beginPath();
        front.rect(bush[0] - 17, bush[1] - guest.leaves, 34, guest.leaves);
        front.clip();
        tile(0, bush[0], bush[1], tip);
        front.restore();
      }
    }
    if (room.dataset.picnic) {
      const blanketX = x - Math.round(ground.chat / 3);
      tile(76, blanketX, y + 2);
      if (room.dataset.picnic !== "leaf" && Object.hasOwn(itemTiles, room.dataset.picnic)) {
        tile(itemTiles[room.dataset.picnic], blanketX - Math.round(4 * sharing), y - Math.round(3 * sharing));
      }
    }
    shadow(bed[0], bed[1] - 1, 22);
    tile(3, bed[0], bed[1]);
    if (scene.weather === "Light rain") {
      // A bead on the upper leaves and a little water caught in the straw.
      front.fillStyle = "rgba(191,209,209,.48)";
      front.fillRect(bush[0] - 2, bush[1] - 11, 2, 1);
      front.fillRect(bed[0] - 3, bed[1] - 5, 4, 1);
    }
    if (room.dataset.activity === "care") {
      const foodMoving = drawPickup(spots.fruit, fruit, bush, t, now);
      const leafMoving = drawPickup(spots.leaf, leaf, bush, t, now);
      return foodMoving || leafMoving || !!crossing || (!motion.matches && now - inspectedAt < 2400);
    }
    return passing;
  };
  function ridgePerspective(brush = ctx) {
    if (ground) {
      brush.translate(ground.ridgeX, 0);
      brush.scale(ground.distance, ground.distance);
    }
  }
  function atmosphere(t) {
    air.clearRect(0, 0, skyWeather.width, skyWeather.height);
    const { weather, period, season, dark, region } = scene;
    if (weather === "Mist" || (period === "Dawn" && weather === "Clear")) {
      air.save();
      ridgePerspective(air);
      const marine = region.marineFog && weather === "Mist";
      air.fillStyle = dark ? "#9aadc1" : marine ? "#c6d7db" : "#e4e0c9";
      for (let i = 0; i < 12; i++) {
        air.globalAlpha = weather === "Mist" ? 0.17 : 0.085;
        const bank = ((i * 41 + t * (i % 2 ? 0.49 : 0.29)) % 285) - 77;
        cloud(bank, (marine ? 33 : 44) + ((i * 7) % 21), (marine ? 66 : 35) + ((i * 21) % 46), air);
      }
      air.restore();
    }
    const flies = region.fireflies && season === "Summer" && (dark || period === "Dusk" || period === "Evening");
    const rain = weather === "Light rain" || weather === "Sunshower", breezy = weather === "Breezy";
    const drifting = region.seasonalTrees && (season === "Spring" || season === "Autumn");
    const count = weather === "Snow" ? 45 : rain ? (weather === "Sunshower" ? 18 : 44) : breezy ? 18 : flies ? 9 : drifting ? 7 : 0;
    air.save();
    if (flies && !rain && !breezy) ridgePerspective(air);
    for (let i = 0; i < count; i++) {
      const a = noise(i + scene.seed),
        b = noise(i * 7 + scene.seed + 73);
      if (rain || weather === "Snow") {
        const speed = rain ? 43 : 4;
        const y = ((b * 118 + t * speed * (0.72 + 0.42 * a)) % 118) - 3;
        const x =
          ((((a * 204 + t * (rain ? -9 : 1.1) + (rain ? 0 : Math.sin(t * 0.7 + i) * 2)) % 204) + 204) % 204) -
          2;
        air.globalAlpha = rain ? 0.35 : 0.48 + 0.25 * b;
        air.fillStyle = weather === "Sunshower" ? "#ffe5a7" : rain ? "#bfced1" : "#e7e9de";
        air.fillRect(Math.floor(x), Math.floor(y), 1, rain ? 3 : 1);
      } else if (flies && !breezy) {
        air.globalAlpha = 0.14 + 0.68 * ((1 + Math.sin(t * 0.72 + i)) / 2);
        air.fillStyle = "#e3d583";
        air.fillRect(
          Math.floor(a * 200 + Math.sin(t * 0.4 + i) * 3),
          Math.floor(59 + b * 31 + Math.sin(t * 0.7 + i) * 2),
          1,
          1,
        );
      } else {
        air.globalAlpha = 0.58;
        air.fillStyle = region.seasonalTrees && season === "Spring" ? "#ecd0ce" : region.coastal ? "#b7c7ad" : "#c18a51";
        const y = (b * 110 + t * (2 + a)) % 110;
        air.fillRect(
          Math.floor((a * 208 + t * (breezy ? 18 : 1.6) + Math.sin(t + i) * 2) % 208) - 3,
          Math.floor(y),
          1 + (i % 3 === 0 ? 1 : 0),
          1,
        );
      }
    }
    air.restore();
  }

  function refresh() {
    clearTimeout(timer);
    if (!active || document.hidden) return;
    const now = new Date(),
      key = Math.floor(now.getTime() / 60000) + "|" + Array.from(controls, (c) => c.value).join("|");
    if (key !== stamp) {
      prepare(now);
      stamp = key;
    }
    let moving = false;
    if (sweep) {
      // Ease through each end of the panorama and skip time spent in a background tab.
      const clock = performance.now();
      sweep.phase += Math.min(250, clock - sweep.last) * Math.PI / 60000;
      sweep.last = clock;
      turnTo((1 - Math.cos(sweep.phase)) / 2);
    }
    if (ctx && atlas.naturalWidth && land) {
      const t = motion.matches ? 17 : performance.now() / 1000;
      ctx.imageSmoothingEnabled = false;
      ctx.fillStyle = color(scene.tones);
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      if (place === "home") ridgePerspective();
      sky(t);
      birds(t);
      const top = place === "home" ? 0 : ground?.backdropTop || 0;
      ctx.drawImage(terrain, 0, 0, 200, 112, 0, top, 200, 112);
      ctx.fillStyle = scene.dark ? "#91a4aa" : "#e6edce";
      for (const [x, y, phase] of ripples) {
        const crest = Math.sin(t * (scene.weather === "Breezy" ? 1.7 : .8) + phase);
        if (crest < .3) continue;
        ctx.globalAlpha = .23 * crest;
        ctx.fillRect(x + Math.round(crest), top + y, 1 + Math.round(3 * crest), 1);
      }
      ctx.globalAlpha = 1;
      if (place === "home") {
        farmhouse(t);
        swayGrass(t, grass, 0);
      }
      moving = scenery.draw(ctx, place, top);
      ctx.restore();
      moving = foreground(t, Date.now()) || moving;
      if (ground) atmosphere(t);
    }
    timer = setTimeout(refresh, motion.matches ? moving ? 500 : 60000 - (now.getTime() % 60000) : moving ? 40 : 140);
  }
  function invalidate() {
    stamp = "";
    refresh();
  }
  const fieldChanges = new MutationObserver(changes => {
    if (!active) return;
    if (camera && changes.some(change => change.attributeName === "data-ready-to-pick")) {
      showView(viewpoint ?? camera.home);
    }
    positionSpots();
    refresh();
  });
  objects.addEventListener("load", invalidate);
  paths.addEventListener("load", invalidate);
  trailSprites.addEventListener("load", invalidate);
  friendSheet.addEventListener("load", invalidate);
  detailAtlas.addEventListener("load", invalidate);
  atlas.addEventListener("load", invalidate);
  panel.addEventListener("change", invalidate);
  panel.querySelector("[data-now]").addEventListener("click", () => {
    for (const select of controls) select.value = "Automatic";
    invalidate();
  });
  document.addEventListener("visibilitychange", refresh);
  motion.addEventListener("change", refresh);
  const layout = new ResizeObserver(() => {
    if (!active) return;
    placeGround();
    refresh();
  });
  this.conditions = () => scene;
  this.setPlace = (id, almanac) => {
    savedAlmanac = Array.isArray(almanac) ? almanac : null;
    place = id;
    scenery.reset();
    room.dataset.place = id;
    crossing = null;
    inspectedAt = 0;
    shookUntil = 0;
    wasRustling = false;
    viewpoint = null;
    placeGround();
    invalidate();
  };
  this.shareSnack = () => { picnicStart = performance.now(); refresh(); };
  this.shakeBush = () => { shookUntil = Date.now() + 550; refresh(); };
  this.inspect = () => { inspectedAt = Date.now(); refresh(); };
  this.touchScenery = slot => { scenery.react(slot); refresh(); };
  this.sail = back => { crossing = motion.matches ? null : { start: Date.now(), back }; refresh(); };
  this.sailing = () => crossing && Date.now() - crossing.start < 2300;
  this.trailAt = spot => {
    if (spot === "fruit" || spot === "leaf") return anchors()[spot][0] - ground.x;
    if (spot === "bed" || spot === "landmark") return ground.den;
    return spot === "sign" ? -ground.den : ground.chat;
  };
  this.start = () => {
    active = true;
    for (const element of [canvas, stage, animal]) layout.observe(element);
    fieldChanges.observe(stage.querySelector(".clearing__habitat"), { subtree: true, attributes: true, attributeFilter: ["hidden", "data-icon", "data-place", "data-ready", "data-ready-to-pick"] });
    fieldChanges.observe(room, { attributes: true, attributeFilter: ["data-activity", "data-friend", "data-chat", "data-sea-glass", "data-crow-straw", "data-picnic", "data-ferry", "data-button"] });
    placeGround();
    if (!objects.src) objects.src = canvas.dataset.objects;
    if (!detailAtlas.src) detailAtlas.src = canvas.dataset.scenery;
    if (!paths.src) paths.src = canvas.dataset.paths;
    if (!trailSprites.src) trailSprites.src = canvas.dataset.trailSprites;
    if (!friendSheet.src) friendSheet.src = canvas.dataset.friends;
    if (!atlas.src) atlas.src = canvas.dataset.terrain;
    invalidate();
  };
  this.stop = () => {
    active = false;
    endDrag();
    blockClick = false;
    layout.disconnect();
    fieldChanges.disconnect();
    clearTimeout(timer);
  };
};
