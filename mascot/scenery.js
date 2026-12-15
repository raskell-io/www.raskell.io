// Small details attached to the 200 × 112 paintings. Coordinates are the centre of
// each detail, followed by its painted width and height in landscape pixels.
window.RaskellScenery = function (atlas, spots, grade) {
  const details = {
    home:     [[122, 48, 11, 7, "cords"], [144, 49, 7, 7, "fruit"]],
    lake:     [[103, 69, 13, 6, "pads"], [130, 65, 10, 8, "basket"]],
    shore:    [[130, 38, 6, 8, "shells"], [149, 42, 6, 5, "bag"]],
    town:     [[110, 67, 12, 11, "coals"], [145, 64, 11, 7, "pan"]],
    terraces: [[114, 61, 15, 7, "rice"], [147, 45, 8, 8, "wheel"]],
    bus:      [[112, 46, 16, 5, "fringe"], [142, 57, 9, 7, "steamer"]],
    hongkong: [[127, 55, 33, 8, "wake"], [91, 66, 8, 9, "pierSign"]],
    sf:       [[145, 47, 9, 10, "mist"], [165, 48, 9, 10, "pane"]],
    basel:    [[127, 61, 15, 5, "rope"], [106, 69, 8, 11, "cards"]],
    telaviv:  [[86, 48, 15, 5, "awning"], [100, 55, 9, 5, "bowls"]],
    santiago: [[89, 66, 10, 8, "lookout"], [113, 62, 11, 12, "cart"]],
    corfu:    [[71, 59, 15, 6, "skips"], [47, 42, 7, 7, "shutter"]]
  };
  const cutouts = {
    pads: [4, 14, 25, 11], basket: [4, 4, 24, 25], shells: [11, 7, 16, 20],
    coals: [3, 3, 28, 26], pan: [3, 4, 28, 22], rice: [2, 8, 29, 18],
    wheel: [15, 14, 15, 15], cards: [4, 3, 22, 27],
    lookout: [1, 7, 28, 22], cart: [3, 4, 27, 26]
  };
  const sheet = document.createElement("canvas");
  sheet.width = 4 * 40;
  sheet.height = 2 * 32;
  const brush = sheet.getContext("2d", { willReadFrequently: true });
  const started = [-Infinity, -Infinity];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const ink = "#514a40", wood = "#92704d", straw = "#d7b478", cream = "#eddbac";
  function pixel(x, y, w, h, colour) {
    brush.fillStyle = colour; brush.fillRect(x, y, w, h);
  }
  function paint(kind, frame, row, w, h) {
    const crop = cutouts[kind];
    if (crop) {
      if (atlas.naturalWidth) brush.drawImage(atlas, frame * 32 + crop[0], row * 32 + crop[1], crop[2], crop[3], 0, 0, w, h);
      return;
    }
    switch (kind) {
      case "cords":
      case "fruit": {
        const count = kind === "fruit" ? 1 : 3;
        for (let i = 0; i < count; i++) {
          const x = count === 1 ? 3 : i * 4 + 1, y = i % 2 + 3;
          const swing = count === 1 ? 0 : Math.round(Math.sin(i + frame * .65) * frame / 2);
          pixel(x, 0, 1, y - 1, wood); pixel(x + swing, y - 1, 1, 2, straw);
          pixel(x + swing - 1, y, 3, 2, "#bd7549"); pixel(x + swing, y + 2, 1, 1, "#995d39");
          pixel(x + swing - 1, y, 1, 1, "#dfa55b");
        }
        break;
      }
      case "bag":
        pixel(0, 4, 6, 1, wood); pixel(1, 1, 4, 3, straw); pixel(4, 1, 1, 3, "#b48c59");
        pixel(1, 1, 4, 1, frame ? ink : cream); if (frame) pixel(2, 0, 2, 2, "#b87642");
        break;
      case "fringe":
      case "awning": {
        const depth = kind === "awning" ? 1 + frame : 2;
        pixel(0, 0, w, depth, kind === "awning" ? "#698e86" : "#ab8956");
        for (let x = 0; x < w; x += 4) pixel(x, 0, 2, depth + (x % 3 === 0 ? 1 : 0), kind === "awning" ? "#d9c6a3" : "#b99e69");
        if (kind === "fringe" && frame) for (const x of [2, 9, 14]) pixel(x, 2 + ((frame + x) % 3), 1, 1, "#b8cfbf");
        break;
      }
      case "steamer":
      case "bowls": {
        const y = h - 3;
        for (const x of kind === "bowls" ? [0, 5] : [2]) {
          pixel(x, y, 4, 1, cream); pixel(x + 1, y + 1, 3, 1, kind === "bowls" ? "#a98176" : straw);
          pixel(x + 1, y + 2, 2, 1, wood);
        }
        if (frame) pixel(4 + frame % 2, y - frame, 1, 2, "#dbd6ae");
        break;
      }
      case "wake":
      case "skips": {
        // Leave the painted Star Ferry and the Corfu shoreline visible through the water.
        const n = kind === "wake" ? 3 : frame + 1;
        for (let i = 0; i < n; i++) {
          const x = kind === "wake" ? i * 9 + frame : i * 3;
          pixel(x, 2 + (i % 2), 2 + frame, 1, frame ? "#d6dfc5" : "#9dbbb1");
        }
        if (kind === "skips" && frame) pixel(frame * 3 + 2, 0, 2, 1, wood);
        break;
      }
      case "pierSign":
        pixel(1, 0, 1, 3, wood); pixel(6, 0, 1, 3, wood);
        pixel(frame % 2, 2, 8 - frame, 5, "#93594b"); pixel(1 + frame % 2, 2, 6 - frame, 1, "#c9996c");
        pixel(2, 4, 3, 1, cream); pixel(4, 5, 1, 1, straw);
        break;
      case "mist":
      case "pane":
        // A reflection and the pie sit behind the existing bakery window frames.
        pixel(1, 2, 1, 3, "#bdc9bc"); pixel(2, 1, 1, 2, "#adc1bb");
        if (kind === "pane") { pixel(2, 7, 5, 1, "#b78464"); pixel(3, 6, 3, 1, straw); }
        if (frame) {
          pixel(3, 3, 2 + frame, 1, "#c5cfc1"); pixel(2, 4, kind === "pane" ? 1 : 3 + frame, 2, "#b9c7bf");
          pixel(4, 6, 2, 1, "#c5cfc1");
        }
        break;
      case "rope":
        for (let x = 0; x < w; x++) pixel(x, Math.round(Math.sin(x / (w - 1) * Math.PI) * (2 - frame / 2)), 1, 1, wood);
        pixel(0, 0, 2, 2, ink); pixel(w - 2, 0, 2, 2, straw);
        break;
      case "shutter":
        pixel(0, 0, w, h, "#525d59"); pixel(0, 0, 3 - (frame >> 1), h, "#5a8594");
        pixel(4 + (frame >> 1), 0, 3 - (frame >> 1), h, "#477288");
        for (const y of [1, 4]) pixel(0, y, 2, 1, "#88a5a7");
        if (frame > 1) pixel(3, 5, 2, 1, cream);
        break;
    }
  }
  this.layout = place => details[place];
  this.prepare = (place, tones, weather) => {
    brush.clearRect(0, 0, sheet.width, sheet.height);
    brush.imageSmoothingEnabled = false;
    const row = window.RaskellTrails.discoveries[place].row * 2;
    details[place].forEach(([, , w, h, kind], i) => {
      for (let frame = 0; frame < 4; frame++) {
        brush.save(); brush.translate(frame * 40, i * 32);
        paint(kind, frame, row + i, w, h); brush.restore();
      }
    });
    grade(brush, tones, weather);
  };
  this.react = slot => { started[slot === "scenery" ? 0 : 1] = performance.now(); };
  this.reset = () => started.fill(-Infinity);
  this.draw = (ctx, place, top) => {
    const now = performance.now();
    let moving = false;
    details[place].forEach(([x, y, w, h], i) => {
      const elapsed = now - started[i];
      const playing = elapsed < (reduced.matches ? 500 : 1250);
      const frame = playing ? reduced.matches ? 3 : [0, 1, 2, 3, 2, 1, 0][Math.floor(elapsed * 7 / 1250)] : 0;
      moving ||= playing;
      ctx.drawImage(sheet, frame * 40, i * 32, w, h, x - Math.floor(w / 2), top + y - Math.floor(h / 2), w, h);
      if (i === 1 && spots.counter.hasAttribute("data-ready-to-pick")) {
        // A glint at the object marks a ripe specialty at the scale of the painting.
        ctx.fillStyle = "#e6c779"; ctx.fillRect(x + Math.floor(w / 2), top + y - 2, 3, 1);
        ctx.fillStyle = "#f3e8b1"; ctx.fillRect(x + Math.floor(w / 2) + 1, top + y - 3, 1, 3);
      }
    });
    return moving;
  };
};
