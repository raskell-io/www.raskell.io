// The atlas holds four 200 × 112 backdrops followed by four 200 × 44 foregrounds.
window.RaskellLandscape = function (room) {
  const canvas = room.querySelector(".clearing__landscape canvas");
  const ctx = canvas.getContext("2d");
  const stage = room.querySelector(".clearing__scene");
  const animal = stage.querySelector(".clearing__animal");
  const groundHeight = 44;
  const pathRow = 23;
  const terrain = document.createElement("canvas");
  terrain.width = canvas.width;
  terrain.height = canvas.height + groundHeight;
  const land = terrain.getContext("2d", { willReadFrequently: true });
  const atlas = new Image();
  const panel = room.querySelector(".clearing__almanac");
  const controls = panel.querySelectorAll("select");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const seasons = ["Spring", "Summer", "Autumn", "Winter"];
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
  function placeGround() {
    const view = canvas.getBoundingClientRect();
    if (!view.width || !view.height || !animal.offsetWidth) return;
    const stageBox = stage.getBoundingClientRect();
    // Invert the backdrop's CSS cover crop so the near ground follows the standing
    // paws even when the phone rotates or the controls wrap onto another line.
    const scale = Math.max(view.width / canvas.width, view.height / canvas.height);
    const [px, py] = getComputedStyle(canvas).objectPosition.split(" ").map(parseFloat);
    const cropX = (canvas.width * scale - view.width) * px / 100;
    const cropY = (canvas.height * scale - view.height) * py / 100;
    const center = stageBox.left - view.left + animal.offsetLeft + animal.offsetWidth / 2;
    const feet = stageBox.top - view.top + animal.offsetTop + animal.offsetHeight * 44 / 48;
    const width = Math.max(2 * Math.max(center, view.width - center), animal.offsetWidth * 3.2);
    const pixel = Math.min(width / terrain.width, animal.offsetHeight / 48);
    const pawY = Math.round((cropY + feet) / scale);
    const groundPixel = pixel / scale;
    // Leave the torii and the first terrace above the near grass in portrait.
    const distance = Math.min(1, Math.max(view.width / (canvas.width * scale),
      (feet - pathRow * pixel) / (67 * scale)));
    ground = {
      left: Math.floor((cropX + center - width / 2) / scale),
      width: Math.ceil(width / scale) + 1,
      top: Math.round(pawY - pathRow * groundPixel),
      pixel: groundPixel,
      distance,
      ridgeX: (1 - distance) * canvas.width * px / 100,
    };
  }
  function prepare(now) {
    const day = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000;
    const hour = now.getHours() + now.getMinutes() / 60;
    const yearDay = day - Date.UTC(now.getFullYear(), 0, 1) / 86400000;
    const month = now.getMonth();
    const season =
      controls[0].value === "Automatic" ? seasons[Math.floor(((month + 10) % 12) / 3)] : controls[0].value;
    const index = seasons.indexOf(season);
    // The fictional foothills have longer summer days. A hand-set season uses its middle month.
    const seasonalDay = controls[0].value === "Automatic" ? yearDay : [105, 196, 288, 15][index];
    const halfDay = 6 + 1.18 * Math.sin(((seasonalDay - 80) * Math.PI * 2) / 365.25);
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
    const actual = controls[1].value === "Automatic";
    const period = actual ? (blend < 0.5 ? a : b) : controls[1].value;
    const tones = actual ? mix(ramp(a), ramp(b), blend) : ramp(period);
    const intensity = (levels) =>
      actual ? (levels[a] || 0) * (1 - blend) + (levels[b] || 0) * blend : levels[period] || 0;
    const seed = day * 11 + Math.floor(hour / 4) * 71 + index * 227;
    const draw = noise(seed);
    const wet = [0.19, 0.25, 0.17, 0.25][index],
      fog = period === "Dawn" || period === "Morning" ? 0.28 : 0.11;
    const autoWeather =
      draw < wet ? (index === 3 ? "Snow" : "Light rain") : draw < wet + fog ? "Mist" : "Clear";
    const snow = controls[2].querySelector('[value="Snow"]');
    snow.disabled = index !== 3;
    if (snow.disabled && controls[2].value === "Snow") controls[2].value = "Automatic";
    const weather = controls[2].value === "Automatic" ? autoWeather : controls[2].value;
    const dark = period === "Night" || period === "Moonlit night";
    scene = {
      season,
      index,
      period,
      weather,
      dark,
      seed,
      tones,
      lamps: intensity(lamps),
      stars: intensity(starlight) * (weather === "Clear" ? 1 : weather === "Mist" ? 0.28 : 0),
      birds: season !== "Winter" && weather === "Clear" && ["Morning", "Noon", "Afternoon", "Late afternoon"].includes(period),
      phase: actual ? phase : period === "Moonlit night" ? 0.5 : 0.08,
      hour: actual ? hour : (stops.find((s) => s[1] === period)?.[0] ?? 12),
      dawn,
      sunset,
    };
    panel.querySelector(".clearing__conditions").textContent = [season, period, weather].map(T).join(" · ");
    room.style.setProperty("--daylight", Math.min(1, 0.69 + 0.34 * tones[7]).toFixed(2));
    if (!atlas.naturalWidth || !land) return;
    land.clearRect(0, 0, terrain.width, terrain.height);
    land.drawImage(atlas, 0, index * 112, 200, 112, 0, 0, 200, 112);
    land.drawImage(atlas, 0, seasons.length * 112 + index * groundHeight, 200, groundHeight, 0, 112, 200, groundHeight);
    const frame = land.getImageData(0, 0, terrain.width, terrain.height);
    const shade = weather === "Light rain" ? 0.86 : weather === "Mist" ? 0.92 : 1;
    for (let p = 0; p < frame.data.length; p += 4) {
      for (let c = 0; c < 3; c++) frame.data[p + c] = frame.data[p + c] * tones[6 + c] * shade + tones[9 + c];
    }
    land.putImageData(frame, 0, 0);
  }

  function cloud(x, y, width) {
    x = Math.floor(x);
    y = Math.floor(y);
    ctx.fillRect(x, y, width, 1);
    ctx.fillRect(x + 3, y - 1, width - 6, 1);
    ctx.fillRect(x + Math.floor(width * 0.35), y - 2, Math.floor(width * 0.36), 1);
  }
  function sky(t) {
    const { tones, dark, weather } = scene;
    const top = tones.slice(0, 3),
      bottom = tones.slice(3, 6);
    for (let y = 0; y < 40; y += 2) {
      let skyColor = mix(top, bottom, y / 40);
      if (weather !== "Clear") skyColor = mix(skyColor, [99, 119, 131], dark ? 0.12 : 0.27);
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
    ctx.globalAlpha = weather === "Clear" ? 0.92 : 0.53;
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

  function swayGrass(t, tips, sourceY) {
    if (motion.matches) return;
    const speed = scene.weather === "Light rain" ? 1.4 : 0.85;
    for (const [x, y, width] of tips) {
      const gust = Math.sin(t * speed - x * 0.055) + 0.35 * Math.sin(t * 0.42 + y);
      if (gust > 0.46) ctx.drawImage(terrain, x - 1, sourceY + y, width, 1, x, y, width, 1);
    }
  }
  function foreground(t) {
    if (!ground) return;
    const { left, width, top, pixel } = ground;
    ctx.save();
    ctx.translate(left, top);
    ctx.scale(width / terrain.width, pixel);
    ctx.drawImage(terrain, 0, 112, 200, groundHeight, 0, 0, 200, groundHeight);
    swayGrass(t, vergeGrass, 112);
    // Continue the near grass under the controls. Reflect each strip at its
    // shared edge so stones and blades keep their size on tall screens.
    const strip = 14;
    const bottom = (canvas.height - top) / pixel;
    for (let y = groundHeight, flip = true; y < bottom; y += strip, flip = !flip) {
      ctx.save();
      ctx.translate(0, flip ? y + strip : y);
      ctx.scale(1, flip ? -1 : 1);
      ctx.drawImage(terrain, 0, 112 + groundHeight - strip, 200, strip, 0, 0, 200, strip);
      ctx.restore();
    }
    ctx.restore();
  }
  function ridgePerspective() {
    if (ground) {
      ctx.translate(ground.ridgeX, 0);
      ctx.scale(ground.distance, ground.distance);
    }
  }
  function atmosphere(t) {
    const { weather, period, season, dark } = scene;
    if (weather === "Mist" || (period === "Dawn" && weather === "Clear")) {
      ctx.save();
      ridgePerspective();
      ctx.fillStyle = dark ? "#9aadc1" : "#e4e0c9";
      for (let i = 0; i < 12; i++) {
        ctx.globalAlpha = weather === "Mist" ? 0.17 : 0.085;
        cloud(((i * 41 + t * (i % 2 ? 0.49 : 0.29)) % 285) - 77, 44 + ((i * 7) % 21), 35 + ((i * 21) % 46));
      }
      ctx.restore();
    }
    const flies = season === "Summer" && (dark || period === "Dusk" || period === "Evening");
    const drifting = season === "Spring" || season === "Autumn";
    const count = weather === "Snow" ? 45 : weather === "Light rain" ? 44 : flies ? 9 : drifting ? 7 : 0;
    ctx.save();
    if (flies && weather !== "Light rain") ridgePerspective();
    for (let i = 0; i < count; i++) {
      const a = noise(i + scene.seed),
        b = noise(i * 7 + scene.seed + 73);
      if (weather === "Light rain" || weather === "Snow") {
        const rain = weather === "Light rain",
          speed = rain ? 43 : 4;
        const y = ((b * 118 + t * speed * (0.72 + 0.42 * a)) % 118) - 3;
        const x =
          ((((a * 204 + t * (rain ? -9 : 1.1) + (rain ? 0 : Math.sin(t * 0.7 + i) * 2)) % 204) + 204) % 204) -
          2;
        ctx.globalAlpha = rain ? 0.35 : 0.48 + 0.25 * b;
        ctx.fillStyle = rain ? "#bfced1" : "#e7e9de";
        ctx.fillRect(Math.floor(x), Math.floor(y), 1, rain ? 3 : 1);
      } else if (flies) {
        ctx.globalAlpha = 0.14 + 0.68 * ((1 + Math.sin(t * 0.72 + i)) / 2);
        ctx.fillStyle = "#e3d583";
        ctx.fillRect(
          Math.floor(a * 200 + Math.sin(t * 0.4 + i) * 3),
          Math.floor(59 + b * 31 + Math.sin(t * 0.7 + i) * 2),
          1,
          1,
        );
      } else {
        ctx.globalAlpha = 0.58;
        ctx.fillStyle = season === "Spring" ? "#ecd0ce" : "#c18a51";
        const y = (b * 110 + t * (2 + a)) % 110;
        ctx.fillRect(
          Math.floor((a * 208 + t * 1.6 + Math.sin(t + i) * 2) % 208) - 3,
          Math.floor(y),
          1 + (i % 3 === 0 ? 1 : 0),
          1,
        );
      }
    }
    ctx.restore();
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
    if (ctx && atlas.naturalWidth && land) {
      const t = motion.matches ? 17 : performance.now() / 1000;
      ctx.imageSmoothingEnabled = false;
      ctx.fillStyle = color(scene.tones);
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.save();
      ridgePerspective();
      sky(t);
      birds(t);
      ctx.drawImage(terrain, 0, 0, 200, 112, 0, 0, 200, 112);
      farmhouse(t);
      swayGrass(t, grass, 0);
      ctx.restore();
      foreground(t);
      atmosphere(t);
    }
    timer = setTimeout(refresh, motion.matches ? 60000 - (now.getTime() % 60000) : 140);
  }
  function invalidate() {
    stamp = "";
    refresh();
  }
  atlas.addEventListener("load", invalidate);
  panel.addEventListener("change", invalidate);
  panel.querySelector("[data-now]").addEventListener("click", () => {
    for (const select of controls) select.value = "Automatic";
    invalidate();
    panel.open = false;
    panel.querySelector("summary").focus();
  });
  document.addEventListener("visibilitychange", refresh);
  motion.addEventListener("change", refresh);
  const layout = new ResizeObserver(() => {
    if (!active) return;
    placeGround();
    refresh();
  });
  this.start = () => {
    active = true;
    for (const element of [canvas, stage, animal]) layout.observe(element);
    placeGround();
    if (!atlas.src) atlas.src = canvas.dataset.terrain;
    invalidate();
  };
  this.stop = () => {
    active = false;
    layout.disconnect();
    panel.open = false;
    clearTimeout(timer);
  };
};
