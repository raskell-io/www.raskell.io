// Only the mascot page loads the clearing. The inline mascot and the corner menu keep their usual controls.
document.addEventListener("DOMContentLoaded", () => {
  const dialog = document.querySelector("#tanuki-clearing");
  const launch = document.querySelector(".clearing-launch");
  if (!dialog || !launch || !dialog.showModal || !window.RaskellMascot) return;
  document.body.append(dialog);
  const T = text => window.SEIJAKU_I18N?.[text] || text;
  const forms = {
    kettle: ["Kettle", "It has a handle and a spout."],
    lantern: ["Lantern", "A little light glows inside."],
    flask: ["Sake flask", "A round belly and a narrow neck hold a drink."],
    stone: ["Stone", "It could sit on a path for a hundred years."],
    hat: ["Straw hat", "You could wear it on a sunny day."],
    book: ["Book", "There are stories between its covers."],
    daruma: ["Daruma doll", "This round wishing doll always sits back up."],
    fox: ["Fox", "They say this trickster knows seven disguises."],
    robot: ["Robot", "The antenna looks convincing. The striped tail gives it away."]
  };
  const room = dialog.querySelector(".clearing__room");
  const world = new window.RaskellLandscape(room);
  const sound = new window.RaskellClearingAudio(dialog);
  const { places } = window.RaskellTrails;
  const almanac = room.querySelector(".clearing__almanac");
  const guide = room.querySelector(".footpath-guide");
  const animal = dialog.querySelector(".clearing__animal");
  const scene = animal.parentElement;
  const actor = new window.RaskellMascot(animal.querySelector("canvas"), "tanuki");
  const choices = dialog.querySelector(".clearing__choices");
  const patches = dialog.querySelector(".clearing__patches");
  const roundMeter = room.querySelector(".clearing__round");
  const tools = dialog.querySelector(".clearing__tools");
  const control = name => dialog.querySelector(`[data-care="${name}"]`);
  const hint = control("hint"), back = control("back");
  const menu = room.querySelector(".clearing__menu");
  const arrival = room.querySelector(".clearing__arrival");
  const watchTools = room.querySelector(".clearing__watch-tools");
  const watchSound = watchTools.querySelector("[data-watch-sound]");
  const showControls = room.querySelector(".clearing__show-controls");
  const watchScenery = menu.querySelector("[data-watch]");
  let arrivalTimeout;
  const menuButton = room.querySelector(".clearing__menu-button");
  const map = room.querySelector("#clearing-map");
  let menuOpener = menuButton, mapOpener;
  const news = menuButton.querySelector(".clearing__news");
  const shelfTabs = Array.from(menu.querySelectorAll("[data-shelf]"));
  const shelf = menu.querySelector(".clearing__shelf");
  const shelfNote = menu.querySelector(".clearing__shelf-note");
  const albumFilter = menu.querySelector(".clearing__album-filter");
  const cardPicker = menu.querySelector(".clearing__card-picker select");
  let albumView = "all";
  const menuPages = menu.querySelector(".clearing__menu-pages");
  const pageScroll = new Map();
  const albumTrail = [];
  const albumBack = menu.querySelector("[data-album-back]");
  let currentPage = "album";
  const findGroup = menu.querySelector("[data-find-group]");
  const entry = menu.querySelector(".clearing__entry");
  const headerPanels = Array.from(room.querySelectorAll(".clearing__header details"));
  const nearby = room.querySelector(".clearing__nearby");
  // Everything behind the paused menu. The menu itself sits outside these.
  const behind = room.querySelectorAll(".clearing__header, .clearing__scene, .clearing__controls, .clearing__menu-button");
  const hearts = room.querySelector(".clearing__energy");
  const restActions = hearts.querySelector("[data-rest-actions]");
  const nest = hearts.querySelector("[data-nest]");
  const snacks = hearts.querySelector("[data-snacks]");
  const napProgress = hearts.querySelector("progress");
  const messages = dialog.querySelector(".clearing__messages");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const found = new Set();
  const storageKey = "raskell-mascot-disguise-";
  const suppliesKey = "raskell-clearing-supplies";
  const capacity = 3;
  let energy = 3, berries = 1;
  let canStoreSupplies = true;
  let target = null, lastForm = null, roundLeaf = null, growth = null;
  let sleeping = false;
  let napCreditAt = null;
  const validEnergy = n => typeof n === "number" && Number.isInteger(n * 2) && n >= 0 && n <= capacity;
  let trail = 0, walkGoal = 0, walked = 0, walkDone, nextStroll = 0;
  const stepLength = 4.5, walkingSpeed = 15;
  let landmark = null, homeTrail = 0, travelling = false;
  let markedRoute = null;
  let turn = 0, visit = 0;
  let ownsFullscreen = false, restoring = false, saveQueued = false;
  let currentShelf = "disguises", watch = 0;
  // The album: what was found, heard and seen. It only grows, and it is kept in the visit save.
  const codex = { items: new Set(), friends: new Set(), thoughts: new Set(), moods: new Set(), postcards: new Set(), conversations: new Set(), picnics: new Set(), outings: new Set(), stickers: {} };
  const outingMemories = {
    ferry: ["Leaf ferry", "leaf"], picnic: ["A picnic for two", "broad"], button: ["The missing button", "button"],
    tracks: ["Three-toed tracks", "snow"], glass: ["Sea glass", "drop"], rainbow: ["A rainbow in the pool", "spark"],
    roast: ["A warm parcel", "roast"],
    ...Object.fromEntries(Object.entries(places).filter(([, place]) => place.feature)
      .map(([id, place]) => [id, [place.feature.memory, place.feature.icon]]))
  };
  const outingClues = {
    ferry: ["lake", "Bring a leaf and come back for the return crossing."],
    picnic: ["", "Share food with a friend at a picnic."],
    button: ["home", "Ask the crow, then visit the field mouse."],
    tracks: ["home", "Look for tracks in fresh snow."],
    glass: ["shore", "Explore the tide pool between showers."],
    rainbow: ["shore", "Check the tide pool during a sunshower."],
    roast: ["town", "Bring a sweet potato to the coals."]
  };
  const moods = {
    heart: "Fond", spark: "Inspired", wonder: "Curious", sleep: "Sleepy", steam: "Simmering", glow: "Brave",
    drop: "Sociable", still: "Patient", breeze: "Restless", page: "Bookish", wink: "Sly", gear: "Methodical"
  };
  // A sticker comes only with the real conditions: every almanac setting on Automatic.
  const stickers = [
    { id: "windfall", name: "Windfall", icon: "leaf", hint: "Comes when the wind picks up.", weather: "Breezy" },
    { id: "sunshower", name: "Rain in the sunshine", icon: "drop", hint: "Comes when sunlight catches the rain.", weather: "Sunshower" },
    { id: "spring", name: "Plum blossom", icon: "plum", hint: "Comes in spring.", season: "Spring" },
    { id: "summer", name: "Summer berries", icon: "berry", hint: "Comes in summer.", season: "Summer" },
    { id: "autumn", name: "Ripe persimmon", icon: "persimmon", hint: "Comes in autumn.", season: "Autumn" },
    { id: "winter", name: "Winter yuzu", icon: "yuzu", hint: "Comes in winter.", season: "Winter" },
    { id: "clear", name: "Blue sky", icon: "glow", hint: "Comes on a clear day.", weather: "Clear" },
    { id: "mist", name: "Mist on the ridge", icon: "breeze", hint: "Comes with the mist.", weather: "Mist" },
    { id: "rain", name: "Rain on the leaves", icon: "drop", hint: "Comes with the rain.", weather: "Light rain" },
    { id: "snow", name: "First snow", icon: "snow", hint: "Comes with the snow.", weather: "Snow" },
    { id: "dawn", name: "Early riser", icon: "spark", hint: "Comes at dawn.", period: ["Dawn"] },
    { id: "noon", name: "Midday nap", icon: "sleep", hint: "Comes at noon.", period: ["Noon"] },
    { id: "dusk", name: "Evening story", icon: "page", hint: "Comes in the evening.", period: ["Evening", "Dusk"] },
    { id: "night", name: "Night noises", icon: "wonder", hint: "Comes on a dark night.", period: ["Night"] },
    { id: "moon", name: "Moon viewing", icon: "moon", hint: "Comes under a bright moon.", period: ["Moonlit night"] },
    { id: "spring-rain", name: "Spring rain", icon: "drop", hint: "Comes with rain in spring.", season: "Spring", weather: "Light rain" },
    { id: "autumn-mist", name: "Autumn mist", icon: "broad", hint: "Comes with mist in autumn.", season: "Autumn", weather: "Mist" },
    { id: "summer-stars", name: "Summer stars", icon: "spark", hint: "Comes on a clear summer night.", season: "Summer", weather: "Clear", period: ["Night", "Moonlit night"] },
    { id: "snow-moon", name: "Snow by moonlight", icon: "moon", hint: "Comes with snow under a bright moon.", weather: "Snow", period: ["Moonlit night"] }
  ];

  const field = new window.RaskellField(room, {
    T, remember, message: showMessage,
    effect: id => sound.effect(id), replySound: id => sound.reply(id),
    gather, round: beginRound, forage: beginForage, pocketItem, rest, feed, conditions: world.conditions,
    currentForm: () => actor.wornForm,
    whenAwake, meet, farewell, friendPortrait,
    heardStory: (friend, index) => codex.conversations.has(friend + "/" + index),
    sharedBefore: (friend, food) => codex.picnics.has(friend + "/" + food),
    busy: () => travelling || !map.hidden,
    berries: () => berries, addBerries(n) { berries += n; saveSupplies(); },
    heard, collect, wander, creditNap,
    setPlace: world.setPlace, sail: world.sail, sailing: world.sailing,
    openPaths: approachMap,
    localProgress: id => foldout.progress(id),
    localGuide: opener => openMenu("paths", opener, room.dataset.place),
    shoreForecast,
    openWeather(opener) {
      openMenu("almanac", opener);
      almanac.querySelector(world.conditions().available.includes("Sunshower") ? "[name=weather]" : "[name=light]").focus();
    },
    shareSnack: world.shareSnack, shakeBush: world.shakeBush, touchScenery: world.touchScenery, revealSpot: world.revealSpot,
    inspectPlace(id) { world.inspect(); sound.landmark(id); },
    bookmarkedStop: () => markedRoute && { name: T(places[markedRoute].name), ...routeAccess(markedRoute) },
    hasOuting: id => codex.outings.has(id),
    hasPostcard: friend => codex.postcards.has(friend),
    metFriend: friend => codex.friends.has(friend),
    readPostcard(friend, opener) {
      currentShelf = "postcards";
      openMenu("album", opener);
      shelf.querySelector(`[data-key="${friend}"]`).focus();
    }
  });
  world.onContact = arrival => {
    if (map.hidden && !restoring) sound.effect(arrival === "drift" || arrival === "sprout" ? "settle" : "windfall");
  };
  world.onRustle = () => { if (map.hidden && !restoring) sound.effect("rustle"); };
  const { names: itemNames, friends: guests, thoughts: musings, voices } = field.catalogue;
  const said = voice => [...voice.clues, ...voice.lines.map(([line]) => line)];
  const sayings = new Set([...musings.map(m => m[1]), ...Object.values(voices).flatMap(said)]);

  function showMessage(text) {
    remember();
    const animate = !restoring && !reducedMotion.matches && typeof messages.animate === "function";
    // Start an interrupted slide from the position and opacity the reader can actually see.
    const previous = animate ? Array.from(messages.children, line => {
      const bounds = line.getBoundingClientRect();
      const style = getComputedStyle(line);
      const size = parseFloat(style.fontSize) * bounds.width / line.offsetWidth;
      return { line, top: bounds.top, opacity: style.opacity, size };
    }) : [];
    for (const animation of messages.getAnimations?.({ subtree: true }) || []) animation.cancel();
    messages.lastElementChild?.classList.remove("clearing__message");
    const current = document.createElement("p");
    current.className = "clearing__message";
    current.textContent = text;
    messages.append(current);
    if (messages.children.length > 3) messages.firstElementChild.remove();
    if (!animate) return;

    const timing = { duration: 340, easing: "cubic-bezier(.22,.68,.21,1)" };
    for (const { line, top, opacity, size } of previous) {
      if (line.parentNode !== messages) continue;
      const distance = top - line.getBoundingClientRect().top;
      const style = getComputedStyle(line);
      const scale = size / parseFloat(style.fontSize);
      line.animate([
        { transform: `translateY(${distance}px) scale(${scale})`, opacity },
        { transform: "none", opacity: style.opacity }
      ], timing);
    }
    current.animate([{ opacity: 0, transform: "translateY(.45em)" }, { opacity: 1, transform: "none" }], timing);
  }

  function refreshAlbum() {
    for (const id of Object.keys(forms)) {
      try { if (localStorage.getItem(storageKey + id) === "1") found.add(id); } catch {}
    }
    if (!menu.hidden) drawShelf();
  }

  function today() {
    const d = new Date(), pad = n => String(n).padStart(2, "0");
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }
  function longDate(day) {
    try { return new Intl.DateTimeFormat(document.documentElement.lang || undefined, { dateStyle: "medium" }).format(new Date(day + "T12:00")); }
    catch { return day; }
  }
  function markNew() {
    news.hidden = !menu.hidden && currentPage === "album";
    menuButton.title = news.hidden ? "" : T("Something new in the album");
  }
  function heard(icon, line) {
    let changed = false;
    if (Object.hasOwn(moods, icon) && !codex.moods.has(icon)) { codex.moods.add(icon); changed = true; }
    if (line && sayings.has(line) && !codex.thoughts.has(line)) { codex.thoughts.add(line); changed = true; }
    if (changed) { markNew(); remember(); if (currentShelf === "thoughts" && !menu.hidden) drawShelf(); }
  }
  function collect(kind, id) {
    if (codex[kind].has(id)) return;
    codex[kind].add(id);
    markNew();
    remember();
  }
  const automatic = () => Array.from(almanac.querySelectorAll("select")).every(select => select.value === "Automatic");
  const matchesSky = (sticker, sky) => (!sticker.season || sticker.season === sky.season) &&
    (!sticker.weather || sticker.weather === sky.weather) && (!sticker.period || sticker.period.includes(sky.period));

  function forecastTime(at, now) {
    if (at.getTime() === now.getTime()) return T("Now");
    return (at.getDate() !== now.getDate() ? T("Tomorrow") + " " : "") +
      at.toLocaleTimeString(document.documentElement.lang, { hour: "2-digit", minute: "2-digit" });
  }
  function shoreForecast(wantShower) {
    if (!automatic()) {
      const daylight = wantShower && !world.conditions().available.includes("Sunshower");
      return (daylight ? T("Noon") : T("Weather")) + " · " + T(wantShower ? "Sunshower" : "Clear");
    }
    const now = new Date();
    for (const { at, sky } of world.automaticSkies("shore", now)) {
      if ((sky.weather === "Sunshower") !== wantShower) continue;
      return T(wantShower ? "Next sunshower · {time}" : "Sunshower ends · {time}").replace("{time}", forecastTime(at, now));
    }
    return wantShower ? T("No sunshowers in the next 24 hours.") : "";
  }

  // One suggestion per missing sticker. Prefer staying here on ties.
  let forecastKey, suggestions;
  function stickerForecast() {
    const now = new Date();
    const paths = Object.keys(places).filter(id => id !== room.dataset.place && routeAccess(id).open);
    const missing = stickers.filter(s => !codex.stickers[s.id]);
    const key = [Math.floor(now.getTime() / 60000), room.dataset.place, ...paths, ...missing.map(s => s.id)].join("/");
    if (key === forecastKey) return suggestions;
    const first = new Map();
    const noon = new Date(now);
    noon.setHours(12, 0, 0, 0);
    if (noon < now) noon.setDate(noon.getDate() + 1);
    for (const id of [room.dataset.place, ...paths]) {
      for (const { at, sky } of world.automaticSkies(id, now)) {
        for (const sticker of missing) {
          if (first.get(sticker.id)?.at <= at || !matchesSky(sticker, sky)) continue;
          // The lighting blend can start "Noon" well before 12. Suggest lunch at
          // twelve unless this sticker is already within reach right now.
          if (sticker.id === "noon" && at > now && at < noon && noon - now < 86400000) continue;
          const time = forecastTime(at, now);
          first.set(sticker.id, { sticker, at, time, id });
        }
      }
    }
    forecastKey = key;
    suggestions = [...first.values()].sort((a, b) => a.at - b.at);
    return suggestions;
  }

  function drawForecast() {
    const live = automatic();
    const status = almanac.querySelector(".clearing__sky-status");
    status.dataset.live = String(live);
    const text = T(live ? "Automatic · Collecting stickers" : "Preview · Stickers paused");
    if (status.textContent !== text) status.textContent = text;
    almanac.querySelector("[data-now]").hidden = live;
    const panel = almanac.querySelector(".clearing__forecast");
    panel.hidden = !live;
    if (!live) return;
    const list = panel.querySelector("[data-sticker-list]");
    const rows = stickerForecast();
    if (list.dataset.key === forecastKey) return;
    list.dataset.key = forecastKey;
    const focus = list.contains(document.activeElement) && document.activeElement.dataset.sticker;
    list.replaceChildren();
    if (!rows.length) {
      list.textContent = T(stickers.every(s => codex.stickers[s.id]) ?
        "Your sticker collection is complete!" : "No new stickers in the forecast.");
    }
    for (const { sticker, time, id } of rows) {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.guideDestination = id;
      button.dataset.sticker = sticker.id;
      const place = document.createElement("span"), clue = document.createElement("small");
      place.textContent = time + " · " + T(places[id].name);
      clue.textContent = T(sticker.hint);
      button.append(icon(sticker.icon), place, clue);
      list.append(button);
      if (focus === sticker.id) button.focus({ preventScroll: true });
    }
  }

  function notice(announce = true) {
    const scene = world.conditions();
    if (!scene || restoring || !dialog.open || !automatic()) return;
    const fresh = stickers.filter(s => !codex.stickers[s.id] && matchesSky(s, scene));
    if (!fresh.length) return;
    for (const s of fresh) codex.stickers[s.id] = today();
    if (announce) showMessage(T("New sticker: {name}").replace("{name}", fresh.map(s => T(s.name)).join(", ")));
    markNew();
    remember();
    if (!menu.hidden && currentPage === "almanac") drawForecast();
    if (!menu.hidden && currentPage === "album" && currentShelf === "stickers") drawShelf();
  }

  // One slot of a shelf: a picture and a name when found, a question mark before.
  function matchesView(known) {
    return albumView === "all" || known === (albumView === "found");
  }
  function slot(known, label, detail, picture, extra = {}) {
    if (!matchesView(known)) return null;
    if (currentShelf === "finds" && findGroup.value === "here" && extra.origin !== room.dataset.place) return null;
    const li = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.detail = detail;
    Object.assign(button.dataset, extra);
    if (known) {
      if (picture) button.append(picture);
      const name = document.createElement("span");
      name.textContent = label;
      button.append(name);
    } else {
      li.className = "clearing__unknown";
      if (picture && (currentShelf === "finds" || currentShelf === "stickers")) {
        picture.classList.add("clearing__silhouette");
        button.append(picture);
      } else button.textContent = "?";
      const location = extra.origin && T(places[extra.origin].name);
      if (location && findGroup.value !== "here") {
        const place = document.createElement("small");
        place.textContent = location;
        button.append(place);
      }
      button.setAttribute("aria-label", [T("Not found yet"), location, detail].filter(Boolean).join(". "));
    }
    li.append(button);
    return li;
  }
  function icon(id, kind = "field-icon") {
    const i = document.createElement("i");
    i.className = kind;
    i.dataset.icon = id;
    i.setAttribute("aria-hidden", "true");
    return i;
  }
  function pocketItem(id, source) {
    if (reducedMotion.matches || !source.animate) return;
    const from = source.getBoundingClientRect(), to = room.querySelector(".clearing__bag-icon").getBoundingClientRect();
    const x = from.left + from.width / 2, y = from.top + from.height / 2;
    if (!from.width || !to.width || x < 0 || x > innerWidth || y < 0 || y > innerHeight) return;
    const item = icon(id);
    item.classList.add("clearing__pocketing");
    const bounds = room.getBoundingClientRect();
    item.style.left = x - bounds.left + "px";
    item.style.top = y - bounds.top + "px";
    room.append(item);
    const dx = to.left + to.width / 2 - x, dy = to.top + to.height / 2 - y;
    const flight = item.animate([
      { transform: "translate(-50%, -50%) scale(.8)", opacity: 1 },
      { transform: `translate(calc(-50% + ${dx * .3}px), calc(-50% + ${dy * .5}px)) scale(1)`, offset: .45 },
      { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.55)`, opacity: .45 }
    ], { duration: 460, easing: "ease-in-out" });
    flight.oncancel = flight.onfinish = () => item.remove();
  }
  function friendPortrait(id) {
    const portrait = document.createElement("i");
    portrait.className = "clearing__friend";
    portrait.dataset.friend = id;
    portrait.style.backgroundPositionY = window.RaskellTrails.visitorArt[id].row * 100 / (Object.keys(guests).length - 1) + "%";
    portrait.setAttribute("aria-hidden", "true");
    return portrait;
  }
  function list(items, className = "") {
    const ol = document.createElement("ol");
    ol.className = "clearing__grid " + className;
    ol.append(...items.filter(Boolean));
    return ol;
  }
  function heading(text) {
    const h = document.createElement("h5");
    h.textContent = text;
    return h;
  }

  function appendVisitNotes(card, friend) {
    const topics = guests[friend].topics;
    const shared = Object.keys(itemNames).filter(id => codex.picnics.has(friend + "/" + id));
    const stories = topics.map((_, index) => index).filter(index => codex.conversations.has(friend + "/" + index));
    if (!shared.length && !stories.length) return;
    const notes = document.createElement("details"), summary = document.createElement("summary");
    notes.className = "clearing__visit-notes";
    summary.textContent = T("Notes from our visits");
    notes.append(summary);
    summary.addEventListener("click", () => requestAnimationFrame(() => {
      if (!notes.open || !notes.isConnected) return;
      const below = menuPages.getBoundingClientRect().bottom - summary.getBoundingClientRect().bottom;
      if (below < Math.min(160, menuPages.clientHeight / 2)) summary.scrollIntoView({ block: "start" });
    }));
    if (shared.length) {
      const snacks = document.createElement("ul");
      for (const id of shared) {
        const item = document.createElement("li");
        item.dataset.food = id;
        item.append(icon(id), T(itemNames[id]));
        snacks.append(item);
      }
      notes.append(heading(T("Shared on the picnic leaf")), snacks);
    }
    for (const index of stories) {
      const [topic, line, note] = topics[index];
      const story = document.createElement("section");
      story.dataset.topic = index;
      const quote = document.createElement("p");
      quote.textContent = T(line);
      story.append(heading(T(topic)), quote);
      if (note) {
        const link = document.createElement("a");
        field.linkTo(link, note);
        story.append(link);
      }
      notes.append(story);
    }
    card.append(notes);
  }

  const totals = {
    postcards: () => [codex.postcards.size, Object.keys(guests).length],
    disguises: () => [found.size, Object.keys(forms).length],
    stickers: () => [Object.keys(codex.stickers).filter(id => stickers.some(s => s.id === id)).length, stickers.length],
    finds: () => [codex.items.size + codex.friends.size + codex.outings.size, Object.keys(itemNames).length + Object.keys(guests).length + Object.keys(outingMemories).length],
    thoughts: () => [codex.thoughts.size + codex.moods.size, sayings.size + Object.keys(moods).length]
  };

  function drawShelf(name = currentShelf) {
    if (name !== currentShelf) menuPages.scrollTop = 0;
    currentShelf = name;
    albumFilter.hidden = name === "postcards";
    for (const button of albumFilter.children) {
      button.setAttribute("aria-pressed", String(button.dataset.view === albumView));
    }
    cardPicker.parentElement.hidden = name !== "postcards" || codex.postcards.size < 2;
    findGroup.parentElement.hidden = name !== "finds";
    const focused = shelf.contains(document.activeElement) ? document.activeElement.dataset.key : null;
    for (const tab of shelfTabs) {
      const [have, all] = totals[tab.dataset.shelf]();
      tab.setAttribute("aria-selected", String(tab.dataset.shelf === name));
      tab.tabIndex = tab.dataset.shelf === name ? 0 : -1;
      tab.querySelector("small").textContent = have + "/" + all;
    }
    shelf.dataset.shelf = name;
    shelf.setAttribute("aria-labelledby", "clearing-tab-" + name);
    shelf.replaceChildren();
    entry.textContent = "";
    const busy = travelling || ["guess", "forage", "visit"].includes(room.dataset.activity);
    if (name === "disguises") {
      shelfNote.textContent = T(!found.size ? "Guess a disguise to add it here." :
        busy ? "Disguises you have found." : "Choose a disguise to try it on again.");
      shelf.append(list(Object.entries(forms).map(([id, [label, clue]]) => {
        let picture = null;
        if (found.has(id) && actor.data) {
          const clip = actor.data.clips["costume-" + id];
          picture = document.createElement("canvas");
          picture.width = picture.height = actor.data.size;
          picture.setAttribute("aria-hidden", "true");
          actor.paint(picture.getContext("2d"), clip.sheet, clip.frames[0]);
        }
        const li = slot(found.has(id), T(label), found.has(id) ? T(clue) : T("Undiscovered disguise"), picture, { key: id });
        if (found.has(id) && !busy) {
          const button = li.firstElementChild;
          button.dataset.replay = id;
          const wearing = actor.wornForm === id;
          if (wearing) {
            const tag = document.createElement("small");
            tag.textContent = T("Wearing · Take off");
            button.append(tag);
          }
          button.setAttribute("aria-label", T(wearing ? "Take off {name}" : "Try on {name}").replace("{name}", T(label)));
        }
        return li;
      }), "clearing__grid--disguises"));
    } else if (name === "stickers") {
      const manual = !automatic();
      shelfNote.textContent = T(manual ? "Stickers only come while the almanac is on Automatic." :
        "Stickers appear as local conditions change. Visit again at another time.");
      shelf.append(list(stickers.map(s => {
        const day = codex.stickers[s.id];
        let picture = null;
        if (day) {
          picture = document.createElement("span");
          picture.className = "clearing__sticker";
          picture.dataset.tint = s.id;
          picture.append(icon(s.icon));
        }
        if (!day) picture = icon(s.icon);
        return slot(!!day, T(s.name), day ? T("Found on {date}").replace("{date}", longDate(day)) : T(s.hint), picture, { key: s.id, sticker: day ? "" : s.id });
      }), "clearing__grid--stickers"));
    } else if (name === "postcards") {
      shelfNote.textContent = T(codex.postcards.size ? "For Tanuki, at the straw nest" : "After a chat or a picnic, look in the bush for a postcard from your friend.");
      cardPicker.replaceChildren(new Option(T("Choose a postcard"), ""));
      for (const id of [...codex.postcards].reverse()) {
        cardPicker.add(new Option(T(guests[id].name), id));
        const { name, postcard } = guests[id];
        const card = document.createElement("article");
        card.className = "clearing__postcard";
        card.tabIndex = -1;
        card.dataset.key = id;
        const stamp = friendPortrait(id);
        const title = heading(T(postcard.place)), body = document.createElement("p");
        title.id = "postcard-" + id;
        card.setAttribute("aria-labelledby", title.id);
        body.textContent = T(postcard.text);
        const signature = document.createElement("p"), link = document.createElement("a");
        signature.className = "clearing__signature";
        signature.textContent = T(name);
        field.linkTo(link, postcard.note);
        card.append(stamp, title, body, signature, link);
        const destination = Object.keys(places).find(key => places[key].locals.includes(id));
        if (destination) {
          const local = window.RaskellTrails.discoveries[destination];
          if (local.friend === id) {
            const clue = document.createElement("p");
            clue.textContent = T(local.clue);
            signature.before(clue);
          }
          const guide = document.createElement("button");
          guide.type = "button";
          guide.dataset.guideDestination = destination;
          guide.textContent = T("View {place} in Footpaths").replace("{place}", T(places[destination].name));
          card.append(guide);
        }
        appendVisitNotes(card, id);
        shelf.append(card);
      }
    } else if (name === "finds") {
      shelfNote.textContent = T("Picnics, ferry crossings and other things you did together.");
      const group = findGroup.value;
      const include = section => group === "all" || group === "here" || group === section;
      const sections = { items: "Pouch finds", friends: "Friends", here: places[room.dataset.place].name };
      if (sections[group]) shelfNote.textContent = T(sections[group]);
      if (include("outings")) {
        const memories = Object.entries(outingMemories).map(([id, [name, image]]) => {
          const [origin, clue] = outingClues[id] || [id, places[id].feature.action];
          const known = codex.outings.has(id);
          return slot(known, T(name), T(known ? name : clue), icon(image), { key: "outing-" + id, origin });
        });
        shelf.append(heading(T("Outing memories")), list(memories));
      }
      if (include("items")) {
        const items = Object.entries(itemNames).map(([id, label]) => {
          const known = codex.items.has(id);
          const detail = known ? label : "Something to pick up in the clearing.";
          return slot(known, T(label), T(detail), icon(id), { key: id, origin: field.catalogue.origins[id] || "" });
        });
        shelf.append(heading(T("Pouch finds")), list(items));
      }
      if (include("friends")) {
        const friends = Object.entries(guests).map(([id, guest]) => {
          const known = codex.friends.has(id);
          const detail = known ? guest.hello : "Someone who lives beyond the rustling bush.";
          const origin = Object.keys(places).find(place => places[place].locals.includes(id));
          return slot(known, T(guest.name), T(detail), friendPortrait(id), {
            key: id, origin: origin || "", greeting: known ? id : "", postcard: known && codex.postcards.has(id) ? id : ""
          });
        });
        shelf.append(heading(T("Friends")), list(friends));
      }
    } else {
      shelfNote.textContent = T("How the tanuki felt, and what it said.");
      shelf.append(heading(T("Moods")), list(Object.entries(moods).map(([id, label]) =>
        slot(codex.moods.has(id), T(label), codex.moods.has(id) ? T(label) : T("A mood you have not seen yet."), icon(id), { key: id })), "clearing__grid--moods"));
      const lines = document.createElement("ol");
      lines.className = "clearing__sayings";
      const group = (title, entries) => {
        entries = entries.filter(([, line]) => matchesView(codex.thoughts.has(line)));
        if (!entries.length) return;
        lines.append(Object.assign(document.createElement("li"), { className: "clearing__saying-group", textContent: title }));
        for (const [mood, line] of entries) {
          const li = document.createElement("li");
          if (codex.thoughts.has(line)) { li.append(icon(mood), document.createTextNode(T(line))); }
          else { li.className = "clearing__unknown"; li.textContent = "…"; li.setAttribute("aria-label", T("A thought you have not heard yet.")); }
          lines.append(li);
        }
      };
      group(T("Musings"), musings.map(([mood, line]) => [mood, line]));
      for (const [id, voice] of Object.entries(voices))
        group(found.has(id) ? T(forms[id][0]) : T("Undiscovered disguise"), said(voice).map(line => [voice.mood, line]));
      shelf.append(heading(T("Thoughts")), lines);
    }
    if (!albumFilter.hidden) {
      for (const empty of shelf.querySelectorAll("ol:empty")) {
        if (empty.previousElementSibling?.matches("h5")) empty.previousElementSibling.remove();
        empty.remove();
      }
      if (!shelf.children.length) shelf.textContent = T(albumView === "missing" ? "Nothing left to find here." : "No discoveries on this shelf yet.");
    }
    if (focused) shelf.querySelector(`[data-key="${focused}"]`)?.focus();
  }

  function readSupplies() {
    if (!canStoreSupplies) return;
    try {
      const saved = JSON.parse(localStorage.getItem(suppliesKey));
      if (!saved) return;
      const valid = value => Number.isInteger(value) && value >= 0 && value <= capacity;
      energy = validEnergy(saved?.energy) ? saved.energy : capacity;
      berries = valid(saved?.berries) ? saved.berries : 1;
      if (Object.hasOwn(saved, "napCreditAt")) napCreditAt = validNapTime(saved.napCreditAt);
    } catch { canStoreSupplies = false; }
  }

  function drawRest() {
    const full = energy >= capacity;
    const napping = sleeping && napCreditAt && !full;
    const note = full ? "Tanuki is fully rested." : napping ? "Next half heart" :
      "A snack restores one heart. A minute asleep restores half a heart.";
    hearts.querySelector("[data-rest-note]").textContent = T(note);
    napProgress.hidden = !napping;
    if (napping) napProgress.value = Math.max(0, (Date.now() - napCreditAt) / 1000);
    restActions.hidden = travelling || room.dataset.activity !== "care";
    nest.textContent = T(sleeping ? "Wake up" : "Rest in the straw nest");
    snacks.hidden = !field.hasSnacks();
  }
  function drawSupplies() {
    const label = T("Energy") + " · " + energy + " / " + capacity;
    hearts.style.setProperty("--energy", energy);
    hearts.querySelector("[data-energy-label]").textContent = label;
    hearts.querySelector("summary").title = label;
    hearts.querySelector("strong").textContent = label;
    field.draw();
    if (hearts.open) drawRest();
  }
  hearts.addEventListener("toggle", () => {
    if (!hearts.open) return;
    creditNap();
    drawRest();
  });
  nest.addEventListener("click", () => {
    hearts.open = false;
    hearts.querySelector("summary").focus({ preventScroll: true });
    room.querySelector('[data-spot="bed"]').click();
  });
  snacks.addEventListener("click", () => {
    hearts.open = false;
    field.chooseSnack();
  });

  function saveSupplies() {
    if (canStoreSupplies) {
      try { localStorage.setItem(suppliesKey, JSON.stringify({ energy, berries, napCreditAt })); }
      catch { canStoreSupplies = false; }
    }
    drawSupplies();
  }

  function validNapTime(time) {
    return Number.isSafeInteger(time) && time > 0 ? Math.min(time, Date.now()) : null;
  }

  function creditNap() {
    if (!sleeping || !napCreditAt) return;
    readSupplies();
    if (!napCreditAt) return;
    const minutes = Math.floor((Date.now() - napCreditAt) / 60000);
    if (minutes < 1) {
      if (hearts.open && !napProgress.hidden) napProgress.value = (Date.now() - napCreditAt) / 1000;
      return;
    }
    energy = Math.min(capacity, energy + minutes / 2);
    napCreditAt += minutes * 60000;
    saveSupplies();
    remember();
  }

  // Distances are sprite pixels. The paw touching the path determines when the body advances.
  function placeOnTrail(position) {
    landmark = typeof position === "string" ? position : null;
    trail = landmark ? world.trailAt(landmark) : position;
    scene.style.setProperty("--trail", trail);
    scene.toggleAttribute("data-trail-left", trail < 0);
  }
  world.onLayout = () => {
    const edge = world.trailAt("bed");
    const clampTrail = x => Math.max(-edge, Math.min(edge, x));
    if (typeof walkGoal === "number") walkGoal = clampTrail(walkGoal);
    homeTrail = clampTrail(homeTrail);
    placeOnTrail(landmark || clampTrail(trail));
  };
  function face(right) {
    actor.facingRight = right;
    animal.toggleAttribute("data-facing-right", right);
  }

  function playThrough(mode, progress) {
    if (reducedMotion.matches || !actor.data) { progress?.(1); return; }
    return new Promise(done => actor.play(mode, done, progress));
  }

  actor.advanceWalk = (elapsedMs, immediate) => {
    const goal = typeof walkGoal === "string" ? world.trailAt(walkGoal) : walkGoal;
    const remaining = goal - trail;
    const fetching = walkGoal === "fruit" || walkGoal === "leaf";
    const advance = Math.min(Math.abs(remaining), walkingSpeed * (fetching ? 1.6 : 1) * elapsedMs / 1000);
    if (remaining) face(remaining > 0);
    const lastStep = Math.floor(walked / stepLength);
    walked += advance;
    if (!immediate && Math.floor(walked / stepLength) > lastStep) sound.step();
    if (immediate || advance >= Math.abs(remaining)) {
      placeOnTrail(walkGoal);
      walkDone?.();
      walkDone = null;
      return null;
    }
    placeOnTrail(trail + Math.sign(remaining) * advance);
    return (walked % (stepLength * 2)) / (stepLength * 2);
  };

  function walkTo(destination, wait = true) {
    if (!actor.data || reducedMotion.matches) {
      const goal = typeof destination === "string" ? world.trailAt(destination) : destination;
      if (goal !== trail) face(goal > trail);
      placeOnTrail(destination);
      return;
    }
    walkGoal = destination;
    const arrival = wait ? new Promise(done => { walkDone = done; }) : undefined;
    if (actor.mode !== "walk") {
      walked = stepLength / 2;
      actor.play("walk");
    }
    return arrival;
  }

  // Complete the current trip through the usual arrival callbacks, including multi-leg walks.
  const skip = document.createElement("button");
  skip.type = "button";
  skip.hidden = true;
  skip.className = "clearing__skip";
  skip.textContent = T("Skip animation");
  skip.setAttribute("aria-keyshortcuts", "F");
  nearby.after(skip);
  skip.addEventListener("click", () => {
    if (!travelling || !menu.hidden || skip.hidden) return;
    actor.finishMotion = true;
    actor.render();
  });
  let skipTimer;
  function resetJourney() {
    clearTimeout(skipTimer);
    actor.finishMotion = false;
    travelling = false;
    nearby.inert = false;
    nearby.hidden = room.dataset.activity !== "care";
    skip.hidden = true;
    scene.removeAttribute("aria-busy");
  }

  async function journey(action) {
    if (travelling) return;
    const currentVisit = visit;
    travelling = true;
    nearby.open = false;
    nearby.inert = true;
    skipTimer = setTimeout(() => {
      if (reducedMotion.matches || (!walkDone && !actor.onEnd)) return;
      nearby.hidden = true;
      skip.hidden = false;
    }, 400);
    scene.setAttribute("aria-busy", "true");
    actor.lastActive = performance.now();
    try {
      await action();
    } finally {
      if (visit === currentVisit) {
        const refocus = document.activeElement === skip;
        resetJourney();
        if (refocus) animal.focus({ preventScroll: true });
        watchScenery.hidden = room.dataset.activity !== "care";
        if (hearts.open) drawRest();
        nextStroll = performance.now() + 4400;
        if (!menu.hidden) drawShelf();
      }
    }
  }

  function gather(slots, pick, finish) {
    const currentVisit = visit;
    return journey(async () => {
      slots.sort((a, b) =>
        Math.abs(world.trailAt(a) - trail) - Math.abs(world.trailAt(b) - trail));
      for (const slot of slots) {
        await walkTo(slot);
        if (currentVisit !== visit || !dialog.open) return;
        placeOnTrail(trail);
        if (!pick(slot)) return;
      }
      finish();
      if (menu.hidden) animal.focus({ preventScroll: true });
    });
  }

  const paw = document.createElement("i");
  paw.className = "clearing__trail-mark";
  paw.setAttribute("aria-hidden", "true");
  scene.append(paw);
  let hidePaw;
  function markStep(goal) {
    paw.style.setProperty("--goal", goal);
    paw.hidden = false;
    clearTimeout(hidePaw);
    hidePaw = setTimeout(() => { paw.hidden = true; }, 850);
  }
  paw.hidden = true;

  function stroll(right, invited, destination) {
    if (!dialog.open || restoring || travelling || !menu.hidden || room.dataset.activity !== "care" ||
        document.hidden || headerPanels.some(panel => panel.open)) return;
    if (sleeping) {
      if (invited) whenAwake(() => stroll(right, true, destination));
      return;
    }
    if (!actor.data) return;
    if (!actor.attentive && !(invited && actor.mode === "walk")) return;
    if (invited) actor.lastActive = performance.now();
    const limit = Math.abs(world.trailAt("bed"));
    const edge = invited ? limit : Math.min(18, limit);
    const step = destination ?? (trail + (right ? 9 : -9));
    const goal = invited ? Math.max(-edge, Math.min(edge, step)) : (right ? edge : -edge);
    if (invited) markStep(goal);
    nextStroll = performance.now() + 9000 + Math.random() * 4500;
    walkTo(goal, false);
  }
  function wander() {
    if (performance.now() < nextStroll || reducedMotion.matches || scene.hasAttribute("data-dragging") ||
        animal.matches(":hover, :focus-visible")) return;
    stroll(trail >= 9 ? false : trail <= -9 || Math.random() < .5, false);
  }
  function updateMeter() {
    const picking = room.dataset.activity === "forage";
    const progress = picking ? berries + "/" + capacity : found.size + "/" + Object.keys(forms).length;
    const label = T(picking ? "Berries in pouch" : "Disguises");
    const name = document.createElement("span");
    name.className = "clearing__sr";
    name.textContent = label + " ";
    roundMeter.title = label;
    roundMeter.replaceChildren(icon(picking ? "berry" : "broad"), name, progress);
  }

  function setActivity(activity) {
    ++turn;
    nextStroll = performance.now() + 4400;
    room.dataset.activity = activity;
    actor.inConversation = activity === "visit";
    if (actor.mode === "walk") actor.play("idle");
    target = null;
    roundLeaf = growth = null;
    roundMeter.hidden = !["forage", "guess"].includes(activity);
    if (!roundMeter.hidden) updateMeter();
    actor.holdDisguise = false;
    animal.disabled = !["care", "guess", "replay"].includes(activity);
    field.activity(activity);
    choices.hidden = activity !== "guess";
    choices.replaceChildren();
    patches.hidden = activity !== "forage";
    patches.replaceChildren();
    tools.hidden = activity === "care";
    room.querySelector(".clearing__commands").hidden = activity === "care" || activity === "visit";
    hint.hidden = true;
    if (!menu.hidden && currentShelf === "disguises") drawShelf();
    return turn;
  }

  function setSleeping(value) {
    sleeping = value;
    room.toggleAttribute("data-resting", value);
    field.resting(value);
    field.draw();
  }

  function shuffled(items) {
    const result = items.slice();
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  function leaveActivity(text, focus, keepForm = false) {
    const discard = room.dataset.activity === "guess" && actor.wornForm && !keepForm;
    if (discard) actor.wornForm = null;
    setActivity("care");
    actor.lastActive = performance.now();
    if (!keepForm || actor.mode !== "into") actor.play(discard && !reducedMotion.matches ? "outof" : "idle");
    showMessage(text);
    focus.focus();
  }

  function putOn(id) {
    setSleeping(false);
    actor.lastActive = performance.now();
    actor.formIndex = actor.data.forms.indexOf(id);
    actor.wornForm = id;
    actor.play(restoring || reducedMotion.matches ? "idle" : "into");
    if (!restoring) sound.effect("disguise");
    field.draw();
    if (room.dataset.activity === "guess") field.costume(id, "guess", true);
  }

  function answer(event) {
    const button = event.target.closest("button[data-form]");
    if (!button || !target) return;
    if (button.dataset.form !== target) {
      sound.effect("tap");
      showMessage(T("Look again.") + " " + T(forms[target][1]));
      button.disabled = true;
      hint.hidden = true;
      choices.querySelector("button:enabled").focus();
      return;
    }
    // Older saved rounds already spent their leaf when they started.
    if (roundLeaf && !field.spend(roundLeaf)) {
      leaveActivity(T("The leaf has already been used."), animal);
      return;
    }
    const id = target, isNew = !found.has(id);
    sound.effect("found");
    found.add(id);
    try { localStorage.setItem(storageKey + id, "1"); } catch {}
    if (isNew) markNew();
    refreshAlbum();
    readSupplies();
    energy = Math.max(0, energy - 1);
    saveSupplies();
    const description = isNew && found.size === Object.keys(forms).length ? T("You found all nine disguises!") :
      T(isNew ? "{name} joined your album." : "{name}! You guessed it.").replace("{name}", T(forms[id][0]));
    leaveActivity(description, animal, true);
  }

  async function loadDisguises(round) {
    showMessage(T("Loading…"));
    back.focus();
    await actor.load();
    if (!dialog.open || turn !== round) return false;
    if (!actor.data) {
      leaveActivity(T("The disguises could not load. Try again."), animal);
      return false;
    }
    return true;
  }

  async function beginRound(leaf) {
    readSupplies();
    drawSupplies();
    if (energy < 1) {
      showMessage(T("A berry or a nap will give the tanuki energy to play."));
      hearts.open = true;
      drawRest();
      (snacks.hidden ? nest : snacks).focus({ preventScroll: true });
      return;
    }
    const round = setActivity("guess");
    if (!actor.data && !await loadDisguises(round)) return;
    const ids = actor.data.forms;
    const missing = ids.filter(id => !found.has(id));
    roundLeaf = leaf;
    const familiar = ids.filter(id => found.has(id));
    const pool = leaf === "broad" ? (missing.length ? missing : ids) : (familiar.length ? familiar : ["stone"]);
    target = shuffled(pool.length > 1 ? pool.filter(id => id !== lastForm) : pool)[0];
    lastForm = target;
    const others = shuffled(ids.filter(id => id !== target)).slice(0, 2);
    putOn(target);
    showMessage(T("Which disguise is it?"));
    drawChoices(shuffled([target, ...others]));
    hint.hidden = false;
    choices.firstElementChild.focus();
  }

  function drawChoices(ids, missed = []) {
    for (const id of ids) {
      const button = document.createElement("button");
      button.type = "button";
      button.setAttribute("aria-keyshortcuts", String(choices.children.length + 1));
      button.dataset.form = id;
      button.textContent = T(forms[id][0]);
      button.disabled = missed.includes(id);
      choices.append(button);
    }
  }

  const forageLabels = {
    leaves: "A patch of folded leaves", flowers: "A patch with white flowers", ripe: "A patch with red berries"
  };

  function beginForage() {
    readSupplies();
    if (berries >= capacity) {
      showMessage(T("You have three berries. Share one to make room."));
      field.chooseSnack("berry");
      return;
    }
    setActivity("forage");
    drawPatches(shuffled(Object.keys(forageLabels)));
    sound.effect("leaf");
    showMessage(T("Find the ripe berries among the leaves."));
    patches.firstElementChild.focus({ preventScroll: true });
  }

  function drawPatches(plants, missed = []) {
    for (const plant of plants) {
      const button = document.createElement("button");
      button.type = "button";
      button.setAttribute("aria-keyshortcuts", String(patches.children.length + 1));
      button.dataset.plant = plant;
      button.disabled = missed.includes(plant);
      button.setAttribute("aria-label", T(forageLabels[plant]));
      patches.append(button);
    }
  }

  // The first pick is a single find. Subsequent picks follow the growing cycle.
  const stages = ["leaves", "flowers", "ripe"];
  function growthPrompt() {
    if (growth === "leaves") return T("One tucked away! For another, start with leaves.");
    if (growth === "flowers") return T("Now find the white flowers.");
    return T("Finish with the red berries.");
  }

  function harvest(event) {
    const button = event.target.closest("button[data-plant]");
    if (!button || button.disabled || room.dataset.activity !== "forage") return;
    const plant = button.dataset.plant;
    if (plant !== (growth || "ripe")) {
      sound.effect("leaf");
      if (growth) {
        // A later stage is still needed. Let the player try it again.
        showMessage(growthPrompt());
        if (!reducedMotion.matches) button.animate([
          { transform: "rotate(-5deg)" }, { transform: "rotate(5deg)" }, { transform: "none" }
        ], 240);
        return;
      }
      showMessage(T(plant === "flowers" ? "Flowers first. Berries come later." : "Just leaves on this one. Keep looking."));
      button.disabled = true;
    } else if (plant !== "ripe") {
      sound.effect("leaf");
      button.disabled = true;
      button.dataset.tended = "";
      growth = stages[stages.indexOf(plant) + 1];
      showMessage(growthPrompt());
    } else {
      readSupplies();
      if (berries >= capacity) {
        drawSupplies();
        return leaveActivity(T("You have three berries. Share one to make room."), animal);
      }
      sound.effect("pick");
      pocketItem("berry", button);
      berries++;
      collect("items", "berry");
      saveSupplies();
      if (berries === capacity) return leaveActivity(T("Three berries tucked away!"), animal);
      updateMeter();
      growth = "leaves";
      patches.replaceChildren();
      drawPatches(shuffled(stages));
      showMessage(growthPrompt());
    }
    patches.querySelector("button:enabled").focus({ preventScroll: true });
  }

  function feed(id) {
    setSleeping(false);
    actor.lastActive = performance.now();
    sound.effect(["mote", "pudding", "kumquat", "lotusjelly", "sesamesoup", "malabi", "chirimoya"].includes(id) ? "sip" : "bite");
    actor.play(id === "berry" ? "feed" : "feed-" + id);
    if (!actor.data) actor.load();
    energy = Math.min(capacity, energy + 1);
    saveSupplies();
    showMessage(T(id === "berry" ? "The tanuki takes the berry in both paws." : "The tanuki holds the snack in both paws and takes a bite."));
  }

  async function rise() {
    readSupplies();
    creditNap();
    napCreditAt = null;
    setSleeping(false);
    saveSupplies();
    remember();
    sound.effect("nest");
    await playThrough("wake");
  }

  function whenAwake(action) {
    if (travelling) return;
    if (!sleeping) return action();
    return journey(async () => {
      await rise();
      await walkTo(homeTrail);
      actor.lastActive = performance.now();
      actor.play("idle");
    }).then(() => { if (dialog.open) action(); });
  }

  function rest() {
    if (sleeping) return whenAwake(() => {
      showMessage(T("Wide awake and ready to play."));
      field.react("heart");
    });
    return journey(async () => {
      homeTrail = trail;
      sleeping = true;
      if (actor.wornForm) {
        actor.wornForm = null;
        remember();
        await playThrough("outof");
      }
      remember();
      await walkTo("bed");
      setSleeping(true);
      showMessage(T("The tanuki curls up under its tail."));
      field.react("sleep");
      sound.effect("nest");
      await playThrough("doze");
      actor.play("sleep");
      readSupplies();
      napCreditAt = Date.now();
      saveSupplies();
      remember();
    });
  }
  actor.onBedtime = () => {
    if (!dialog.open || restoring || travelling || sleeping || room.dataset.activity !== "care" ||
        !menu.hidden || headerPanels.some(panel => panel.open)) return false;
    rest();
    return true;
  };

  // Changing the dialogue height reframes the whole foreground, including the painted ground.
  function showChat(show) {
    const footer = room.querySelector(".clearing__footer");
    const chat = room.querySelector(".clearing__chat");
    const height = footer.getBoundingClientRect().height, width = animal.offsetWidth;
    for (const el of [footer, animal, chat]) for (const animation of el.getAnimations()) animation.cancel();
    room.toggleAttribute("data-chat", show);
    chat.hidden = !show;
    if (restoring || reducedMotion.matches) return;
    const timing = { duration: 480, easing: "ease-in-out" };
    // Opening replies are immediately tappable. Let the footer settle gradually only when the friend leaves.
    if (!show) footer.animate([{ height: height + "px" }, { height: footer.offsetHeight + "px" }], timing);
    if (animal.offsetWidth !== width)
      animal.animate([{ width: width + "px" }, { width: animal.offsetWidth + "px" }], timing);
    if (show) chat.animate([{ opacity: 0 }, { opacity: 1 }], timing);
  }

  function meet(friend, greet) {
    setActivity("visit");
    world.guestLeaving = false;
    world.guestProgress = 0;
    room.dataset.friend = friend;
    if (restoring) {
      placeOnTrail("meeting");
      face(false);
      world.guestProgress = 1;
      sound.greet(friend);
      greet();
      showChat(true);
      return;
    }
    journey(async () => {
      if (sleeping) await rise();
      else homeTrail = trail;
      await walkTo("meeting");
      face(false);
      showMessage(T("Tanuki waves to {friend}.").replace("{friend}", T(guests[friend].name)));
      await playThrough("wave", progress => {
        if (progress > 0 && !world.guestProgress) sound.greet(friend);
        world.guestProgress = progress;
      });
      actor.play("idle");
      greet();
      showChat(true);
      room.querySelector("[data-reply]").focus({ preventScroll: true });
    });
  }

  function farewell(focus, postcard) {
    journey(async () => {
      showChat(false);
      setActivity("care");
      world.guestLeaving = true;
      showMessage(T("The tanuki waves until the path bends out of sight."));
      // Keep waving as the friend crosses the clearing and takes the path over the ridge.
      if (!reducedMotion.matches && actor.data) {
        await playThrough("wave", progress => { world.guestProgress = 1 - progress / 2; });
        await playThrough("wave", progress => { world.guestProgress = (1 - progress) / 2; });
      }
      world.guestProgress = 0;
      delete room.dataset.friend;
      await walkTo(homeTrail);
      actor.lastActive = performance.now();
      actor.play("idle");
      if (postcard) showMessage(T("A postcard from {friend} is waiting in the bush.").replace("{friend}", T(guests[postcard].name)));
      focus.focus({ preventScroll: true });
    });
  }

  function remember() {
    if (restoring || saveQueued || !dialog.open) return;
    saveQueued = true;
    // Finish the action first: a hint, disabled choice and its message are one save.
    queueMicrotask(() => {
      saveQueued = false;
      const activity = room.dataset.activity;
      if (restoring || (activity === "guess" && !target)) return;
      const items = Array.from(activity === "forage" ? patches.children : choices.children);
      const id = button => button.dataset.plant || button.dataset.form;
      window.RaskellClearingSave.save({
        field: field.snapshot(), markedRoute, energy, berries, found: [...found], activity, sleeping, homeTrail, lastForm,
        form: target || actor.wornForm || null, napCreditAt, growth, roundLeaf,
        items: items.map(id), missed: items.filter(b => b.disabled).map(id), hinted: hint.hidden,
        lang: document.documentElement.lang, messages: Array.from(messages.children, p => p.textContent),
        almanac: Array.from(almanac.querySelectorAll("select"), select => select.value),
        codex: { items: [...codex.items], friends: [...codex.friends], thoughts: [...codex.thoughts], moods: [...codex.moods], postcards: [...codex.postcards], conversations: [...codex.conversations], picnics: [...codex.picnics], outings: [...codex.outings], stickers: { ...codex.stickers } }
      });
    });
  }

  function resume(saved) {
    const edge = world.trailAt("bed");
    homeTrail = Number.isFinite(saved?.homeTrail) ? Math.max(-edge, Math.min(edge, saved.homeTrail)) : 0;
    const activity = saved?.activity;
    const items = Array.isArray(saved?.items) ? saved.items : [];
    const missed = Array.isArray(saved?.missed) ? saved.missed : [];
    const trio = new Set(items).size === 3 && items.length === 3;
    let caption = T(room.hasAttribute("data-show-spots") ? "Tap a gold diamond to explore." : "Tap Nearby to see what you can explore.");
    if (activity === "guess" && actor.data && trio && items.every(id => Object.hasOwn(forms,id)) && items.includes(saved.form)) {
      setActivity("guess");
      target = saved.form;
      if (["leaf", "broad"].includes(saved.roundLeaf)) roundLeaf = saved.roundLeaf;
      putOn(target);
      drawChoices(items, missed.filter(id => id !== target));
      hint.hidden = !!saved.hinted;
      caption = hint.hidden ? T(forms[target][1]) : T("Which disguise is it?");
    } else if (activity === "forage" && trio && items.every(id => Object.hasOwn(forageLabels,id))) {
      setActivity("forage");
      if (stages.includes(saved.growth)) {
        growth = saved.growth;
        drawPatches(items, stages.slice(0, stages.indexOf(growth)));
        for (const patch of patches.querySelectorAll(":disabled")) patch.dataset.tended = "";
        caption = growthPrompt();
      } else {
        drawPatches(items, missed.filter(id => id !== "ripe"));
        caption = T("Find the ripe berries among the leaves.");
      }
    } else if (saved?.sleeping && activity === "care") {
      placeOnTrail("bed");
      face(true);
      setSleeping(true);
      actor.play("sleep");
      if (!napCreditAt) {
        napCreditAt = Date.now();
        saveSupplies();
      }
      creditNap();
      caption = T("The tanuki curls up under its tail.");
    } else {
      if (actor.data && found.has(saved?.form) && Object.hasOwn(forms, saved.form)) putOn(saved.form);
      if (["visit", "debate"].includes(activity) && field.resumeVisit()) caption = T("The tanuki waves an old friend over.");
      else if (actor.wornForm) caption = T(forms[actor.wornForm][1]);
    }
    messages.replaceChildren();
    const history = saved?.lang === document.documentElement.lang && Array.isArray(saved.messages) && room.dataset.activity === activity
      ? saved.messages.filter(line => typeof line === "string").slice(-3) : [];
    for (const line of history.length ? history : [caption]) {
      showMessage(line === T("Tap a gold diamond to explore.") ? caption : line);
    }
  }

  // A modal covers the viewport on phones. A direct press also requests native full screen, as on the Map.
  function leaveNative() {
    if (document.fullscreenElement === document.documentElement) document.exitFullscreen().catch(() => {});
  }
  async function openRoom(native) {
    if (dialog.open) return;
    const currentVisit = ++visit;
    restoring = true;
    room.querySelector(".clearing__supplies").inert = true;
    dialog.querySelector(".clearing__controls").inert = true;
    dialog.querySelector(".clearing__scene").inert = true;
    setSleeping(false);
    actor.wornForm = null;
    napCreditAt = null;
    for (const panel of headerPanels) panel.open = false;
    closeMenu(false);
    resetJourney();
    delete room.dataset.friend;
    world.guestProgress = 0;
    showChat(false);
    placeOnTrail(0);
    face(false);
    setActivity("care");
    dialog.showModal();
    sound.open(native);
    document.documentElement.classList.add("clearing-open");
    if (native && !document.fullscreenElement && document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().then(() => {
        if (currentVisit === visit && dialog.open) ownsFullscreen = true;
        else if (!dialog.open) leaveNative();
      }).catch(() => {}); // Permission denied or unavailable: the viewport dialog is already open.
    }
    messages.replaceChildren();
    actor.start();
    world.start();
    const saved = await window.RaskellClearingSave.load();
    if (!dialog.open || currentVisit !== visit) return;
    if (saved) {
      const valid = n => Number.isInteger(n) && n >= 0 && n <= capacity;
      if (validEnergy(saved.energy)) energy = saved.energy;
      if (saved.sleeping) napCreditAt = validNapTime(Object.hasOwn(saved, "napCreditAt") ? saved.napCreditAt : saved.updated);
      if (valid(saved.berries)) berries = saved.berries;
      for (const id of saved.found || []) if (Object.hasOwn(forms,id)) found.add(id);
      lastForm = saved.lastForm;
      const shelves = saved.codex || {};
      for (const id of Array.isArray(shelves.outings) ? shelves.outings : [])
        if (Object.hasOwn(outingMemories, id)) codex.outings.add(id);
      for (const id of Array.isArray(shelves.postcards) ? shelves.postcards : [])
        if (Object.hasOwn(guests, id)) codex.postcards.add(id);
      for (const kind of ["items", "friends", "thoughts", "moods", "conversations", "picnics"])
        for (const id of Array.isArray(shelves[kind]) ? shelves[kind] : []) if (typeof id === "string") codex[kind].add(id);
      for (const [id, day] of Object.entries(shelves.stickers || {}))
        if (stickers.some(s => s.id === id) && /^\d{4}-\d\d-\d\d$/.test(day) && !codex.stickers[id]) codex.stickers[id] = day;
    }
    readSupplies();
    drawSupplies();
    if (!actor.data) await actor.load();
    if (!dialog.open || currentVisit !== visit) return;
    field.open(saved?.field, saved?.almanac);
    markedRoute = typeof saved?.markedRoute === "string" && Object.hasOwn(places, saved.markedRoute) &&
      saved.markedRoute !== room.dataset.place ? saved.markedRoute : null;
    refreshAlbum();
    resume(saved);
    restoring = false;
    watchScenery.hidden = travelling || room.dataset.activity !== "care";
    if (menu.hidden && room.dataset.activity === "care") showArrival();
    room.querySelector(".clearing__supplies").inert = false;
    remember();
    dialog.querySelector(".clearing__controls").inert = !menu.hidden;
    dialog.querySelector(".clearing__scene").inert = !menu.hidden;
    notice(Boolean(saved));
    clearInterval(watch);
    watch = setInterval(notice, 20000);
    actor.load()?.then(() => { if (dialog.open && visit === currentVisit) refreshAlbum(); });
  }

  // The paused menu: resume, the album, the almanac, the manual, and the only way out of the game.
  let hopAnimation;
  function showArrival() {
    const id = room.dataset.place;
    arrival.querySelector("strong").textContent = T(places[id].name);
    arrival.querySelector("small").textContent = world.forecast(id);
    clearTimeout(arrivalTimeout);
    arrival.hidden = false;
    arrivalTimeout = setTimeout(() => { arrival.hidden = true; }, 4200);
  }
  let hideToolsTimer;
  function revealWatchTools() {
    if (watchTools.hidden) return;
    room.removeAttribute("data-quiet");
    clearTimeout(hideToolsTimer);
    hideToolsTimer = setTimeout(() => {
      if (watchTools.querySelector(":focus-visible")) return;
      if (matchMedia("(hover: hover)").matches && watchTools.matches(":hover")) return;
      room.setAttribute("data-quiet", "");
    }, 4200);
  }
  function leaveScenery(focus = true) {
    if (watchTools.hidden) return;
    clearTimeout(hideToolsTimer);
    world.finishWatching();
    watchTools.hidden = true;
    arrival.hidden = true;
    room.removeAttribute("data-quiet");
    room.removeAttribute("data-watching");
    for (const el of behind) el.inert = false;
    for (const el of scene.children) el.inert = false;
    if (focus) menuButton.focus({ preventScroll: true });
  }
  function enterScenery() {
    if (restoring || travelling || room.dataset.activity !== "care") return;
    closeMenu(false);
    // Keep the landscape draggable while the objects on the trail are out of play.
    for (const el of behind) el.inert = el !== scene;
    for (const el of scene.children) el.inert = true;
    room.setAttribute("data-watching", "");
    watchTools.hidden = false;
    showControls.focus({ preventScroll: true });
    showArrival();
    revealWatchTools();
  }
  watchScenery.addEventListener("click", enterScenery);
  showControls.addEventListener("click", () => leaveScenery());
  let pausedPan;
  watchSound.addEventListener("click", () => {
    pausedPan = world.pausePan();
    openMenu("sound", watchSound);
  });
  room.addEventListener("pointermove", event => {
    if (event.pointerType === "mouse") revealWatchTools();
  });
  room.addEventListener("pointerdown", revealWatchTools);
  document.addEventListener("keydown", revealWatchTools);
  watchTools.addEventListener("focusin", revealWatchTools);
  watchTools.addEventListener("pointerleave", revealWatchTools);
  function openMenu(page = currentPage, opener = menuButton, destination) {
    if (!menu.hidden || !map.hidden || !dialog.open) return;
    sound.page();
    hopAnimation?.pause();
    actor.pause();
    leaveScenery(false);
    arrival.hidden = true;
    watchScenery.hidden = restoring || travelling || room.dataset.activity !== "care";
    menuOpener = opener;
    for (const panel of headerPanels) panel.open = false;
    menu.hidden = false;
    room.toggleAttribute("data-menu", true);
    menuButton.setAttribute("aria-expanded", "true");
    for (const el of behind) el.inert = true;
    showPage(page, destination);
    if (!destination) menu.querySelector("[data-resume]").focus();
  }
  function closeMenu(focus = true) {
    if (menu.hidden) return;
    clearAlbumTrail();
    menu.hidden = true;
    room.removeAttribute("data-menu");
    menuButton.setAttribute("aria-expanded", "false");
    for (const el of behind) el.inert = restoring && el.matches(".clearing__scene, .clearing__controls");
    actor.resume();
    hopAnimation?.play();
    if (focus) {
      sound.page();
      if (menuOpener === watchSound) {
        enterScenery();
        world.resumePan(pausedPan);
        pausedPan = null;
      }
      else menuOpener.focus();
    }
  }
  // The album is the source of progress, including for players with older saves.
  const steps = document.createElement("details");
  steps.className = "clearing__steps";
  const stepTitle = document.createElement("summary");
  const stepNote = document.createElement("p");
  const stepList = document.createElement("div");
  steps.append(stepTitle, stepNote, stepList);
  menu.querySelector(".clearing__manual h4").after(steps);
  const help = document.createElement("button");
  help.type = "button";
  help.dataset.firstSteps = "";
  help.setAttribute("aria-keyshortcuts", "?");
  const shortcuts = document.createElement("div");
  shortcuts.className = "clearing__shortcuts";
  const highlights = nearby.querySelector("[data-highlights]");
  highlights.before(shortcuts);
  shortcuts.append(highlights, help);

  function firstSteps() {
    const state = field.snapshot();
    const mail = state.postcard;
    const away = !mail && state.bushAt > Date.now();
    const leaf = ["leaf", "broad"].includes(state.held);
    const packed = state.bag.leaf || state.bag.broad;
    const bush = away ? "Your friends are out. The bush will rustle again soon." :
      mail ? "Read the postcard in the bush" : null;
    let disguise = ["Pick up a leaf, then offer it to the tanuki.", "leaf"];
    if (energy < 1) disguise = ["A berry or a nap will give the tanuki energy to play.", "energy"];
    else if (leaf) disguise = [T("Touch the tanuki to offer {item}.").replace("{item}", T(itemNames[state.held])), "animal"];
    else if (packed) disguise = ["Choose a leaf from your pouch.", "pouch"];
    else if (!state.leaf || state.leafLandsAt > Date.now()) disguise = ["Wait for a leaf to settle on the path.", "wait"];
    const snack = field.hasSnacks();
    return [
      ["wonder", "Hear a story", codex.conversations.size, bush || "Visit the rustling bush and choose a topic.", "bush"],
      ["leaf", "Guess a disguise", found.size, ...disguise],
      ["berry", "Share a picnic", codex.picnics.size || codex.outings.has("picnic"),
        snack ? bush || "Spread a picnic leaf during a visit and share a snack." : "Find the ripe berries among the leaves.",
        snack ? "bush" : state.fruit ? "fruit" : state.place === "home" ? "forage" : "wait"],
      ["page", "Read a postcard", codex.postcards.size, bush || "Say goodbye after a story or a picnic. Check the bush for mail.", "bush"],
      ["spark", "Get a day pass", codex.outings.has("bus"), "Visit the Konbini Bus Stop and check the timetable.",
        state.place === "bus" ? "landmark" : "bus"]
    ];
  }
  function drawSteps() {
    const tasks = firstSteps();
    const count = tasks.filter(task => task[2]).length;
    const title = T("First steps") + " " + count + "/" + tasks.length;
    help.textContent = stepTitle.textContent = title;
    help.hidden = count === tasks.length;
    stepNote.textContent = T(help.hidden ? "All five memories are in your album." : "Start anywhere. Pick a hint to see where to go.");
    stepList.replaceChildren();
    tasks.forEach(([image, name, done, clue], index) => {
      const button = document.createElement("button"), text = document.createElement("span");
      button.type = "button";
      button.dataset.step = index;
      button.disabled = !!done || travelling || restoring || room.dataset.activity !== "care";
      button.toggleAttribute("data-complete", !!done);
      text.textContent = T(name);
      const detail = document.createElement("small");
      detail.textContent = T(done ? "Completed" : clue);
      text.append(detail);
      button.append(icon(image), text);
      stepList.append(button);
    });
  }
  nearby.addEventListener("toggle", () => { if (nearby.open) drawSteps(); });
  function openSteps() {
    openMenu("manual", nearby.querySelector("summary"));
    steps.open = true;
    menuPages.scrollTop = 0;
    stepTitle.focus({ preventScroll: true });
  }
  help.addEventListener("click", openSteps);
  let pointed;
  function clearPointer() {
    pointed?.removeAttribute("data-guided");
    pointed = null;
  }
  dialog.addEventListener("pointerdown", clearPointer, true);
  dialog.addEventListener("keydown", clearPointer, true);
  stepList.addEventListener("click", event => {
    const row = event.target.closest("button");
    if (!row || row.disabled || travelling || room.dataset.activity !== "care") return;
    const [, , done, clue, target] = firstSteps()[row.dataset.step];
    if (done) return drawSteps();
    if (target === "bus") {
      sound.page();
      showPage("paths", "bus");
      return;
    }
    closeMenu(false);
    sound.page();
    let control;
    if (target === "energy") {
      hearts.open = true;
      drawRest();
      control = snacks.hidden ? nest : snacks;
    } else if (target === "pouch") control = field.chooseLeaf();
    else if (target === "animal" || target === "wait") {
      showMessage(T(clue));
      control = target === "animal" ? animal : nearby.querySelector("summary");
    } else {
      nearby.open = true;
      control = nearby.querySelector(target === "forage" ? "[data-forage]" : '[data-nearby="' + target + '"]');
    }
    if (!control || control.hidden) control = nearby.querySelector("summary");
    pointed = control;
    control.setAttribute("data-guided", "");
    control.focus({ preventScroll: true });
    control.scrollIntoView({ block: "nearest" });
  });

  function showPage(page, destination, from) {
    pageScroll.set(currentPage, menuPages.scrollTop);
    currentPage = page;
    for (const section of menu.querySelectorAll(".clearing__page")) section.hidden = section.dataset.page !== page;
    for (const button of menu.querySelectorAll(".clearing__menu-nav [data-page]"))
      button.setAttribute("aria-current", String(button.dataset.page === page));
    if (page === "album") {
      news.hidden = true;
      menuButton.title = "";
      drawShelf();
    }
    if (page === "manual") drawSteps();
    if (page === "almanac") drawForecast();
    if (page === "paths") {
      const place = room.dataset.place;
      const samePlace = guide.dataset.place === place;
      const selected = samePlace ? guide.querySelector("details[open]")?.dataset.route ?? null : place;
      if (!samePlace) pageScroll.delete("paths");
      guide.dataset.place = place;
      const returnTo = destination || !samePlace ? from : guide.querySelector('details[open] .footpath-back')?.dataset.guideDestination;
      foldout.guide(guide, place, destination ?? selected, markedRoute, returnTo);
    }
    menuPages.scrollTop = pageScroll.get(page) || 0;
    if (destination) menu.querySelector(".footpath-guide details[open] summary").focus();
  }
  function routeAccess(id) {
    const connection = places[id].connection;
    if (!connection) return { open: true, needs: [] };
    const needs = [{ memory: "bus", place: "bus", label: "Pick up a day pass at the Konbini Bus Stop." }, connection]
      .map(task => ({ ...task, done: codex.outings.has(task.memory) }));
    return { open: needs.every(task => task.done), needs };
  }
  function toggleBookmark(id) {
    markedRoute = markedRoute === id ? null : id;
    remember();
  }
  const foldout = new window.RaskellFootpaths(map, { T, places, guests, itemNames, codex, travel, fold: closeMap,
    routeAccess, toggleBookmark, bookmark: () => markedRoute, pendingPostcard: field.pendingPostcard,
    forecast: world.forecast, turnPage: () => sound.page() });
  world.onConditions = conditions => {
    sound.conditions(conditions);
    field.conditionsChanged();
    if (!menu.hidden && currentPage === "almanac") drawForecast();
    foldout.refreshForecast(!menu.hidden && currentPage === "paths" ? guide : null);
  };

  async function approachMap(opener, returnFocus = opener, destination = markedRoute) {
    if (travelling || restoring || !menu.hidden || !map.hidden || room.dataset.activity !== "care") return;
    for (const panel of headerPanels) panel.open = false;
    sound.effect(room.dataset.place === "bus" ? "timetable" : "sign");
    const currentVisit = visit;
    await journey(async () => {
      if (sleeping) await rise();
      const spot = opener.dataset.spot === "landmark" ? "landmark" : "sign";
      if (landmark !== spot) await walkTo(spot);
    });
    if (currentVisit !== visit || !dialog.open) return;
    mapOpener = returnFocus;
    actor.pause();
    map.hidden = false;
    room.toggleAttribute("data-map-open", true);
    for (const el of behind) el.inert = true;
    foldout.open(room.dataset.place, destination);
    sound.effect("unfold");
  }
  function closeMap(focus = true) {
    if (map.hidden) return;
    sound.effect("fold");
    map.hidden = true;
    room.removeAttribute("data-map-open");
    for (const el of behind) el.inert = false;
    actor.resume();
    if (focus && mapOpener.dataset.viewRoute) {
      const destination = mapOpener.dataset.viewRoute;
      openMenu("paths", menuOpener, destination);
      guide.querySelector("details[open] [data-view-route]")?.focus();
    } else if (focus) mapOpener.focus({ preventScroll: true });
  }
  function travel(id) {
    if (map.hidden || !menu.hidden || !Object.hasOwn(places, id) || !routeAccess(id).open ||
        id === room.dataset.place || travelling || restoring || room.dataset.activity !== "care") return;
    closeMap(false);
    journey(async () => {
      if (markedRoute === id) markedRoute = null;
      field.moveTo(id);
      showArrival();
      homeTrail = 0;
      showMessage(T("The path opens onto {place}.").replace("{place}", T(places[id].name)));
      await walkTo(homeTrail);
      actor.play("idle");
      notice();
      animal.focus({ preventScroll: true });
    });
  }

  almanac.addEventListener("change", () => { sound.page(); remember(); notice(); });
  almanac.querySelector("[data-now]").addEventListener("click", () => { sound.page(); remember(); notice(); });
  room.querySelector(".clearing__pouch summary").addEventListener("click", () => sound.effect("pouch"));
  menuButton.addEventListener("click", () => openMenu());
  function updateAlbumBack() {
    const last = albumTrail.at(-1);
    albumBack.hidden = !last;
    albumBack.textContent = last ? T("Back to {place}").replace("{place}", last.label) : "";
  }
  function clearAlbumTrail() {
    albumTrail.length = 0;
    updateAlbumBack();
  }
  function rememberAlbumLink(button) {
    const card = button.closest(".clearing__postcard");
    const tile = card || shelf.querySelector('[aria-current="true"]');
    if (!tile) return;
    albumTrail.push({
      shelf: currentShelf, group: findGroup.value, view: albumView,
      key: tile.dataset.key, label: card ? T("Postcards") : tile.closest(".clearing__unknown") ? T(currentShelf === "stickers" ? "Stickers" : "Finds") : tile.textContent.trim(),
      action: button.hasAttribute("data-read-card") ? "[data-read-card]" : "[data-guide-destination]",
      notesOpen: !!card?.querySelector(".clearing__visit-notes")?.open,
      scroll: menuPages.scrollTop
    });
    updateAlbumBack();
  }
  function returnToAlbumLink() {
    const last = albumTrail.pop();
    updateAlbumBack();
    currentShelf = last.shelf;
    findGroup.value = last.group;
    albumView = last.view;
    showPage("album");
    const tile = shelf.querySelector(`[data-key="${last.key}"]`);
    if (tile) {
      const card = tile.matches(".clearing__postcard");
      if (last.notesOpen && card) tile.querySelector(".clearing__visit-notes").open = true;
      if (!card) showAlbumDetail(tile);
      ((card ? tile : entry).querySelector(last.action) || tile).focus({ preventScroll: true });
    }
    menuPages.scrollTop = last.scroll;
  }
  function showAlbumDetail(button) {
    shelf.querySelector('[aria-current="true"]')?.removeAttribute("aria-current");
    button.setAttribute("aria-current", "true");
    entry.textContent = button.dataset.detail;
    entry.scrollTop = 0;
    // The sticky clue can grow over the very tile that opened it.
    requestAnimationFrame(() => {
      if (!button.isConnected || !button.hasAttribute("aria-current") || currentPage !== "album" || menu.hidden) return;
      const below = button.getBoundingClientRect().bottom - entry.getBoundingClientRect().top;
      if (below > 0) menuPages.scrollTop += below + 4;
    });
    let { origin, postcard, sticker } = button.dataset;
    if (sticker) {
      if (!automatic()) {
        const now = document.createElement("button");
        now.type = "button";
        now.dataset.resetSky = "";
        now.textContent = T("Return to now");
        entry.append(document.createElement("div"));
        entry.lastChild.append(now);
        return;
      }
      const match = stickerForecast().find(row => row.sticker.id === sticker);
      if (!match) {
        entry.append(" " + T("No match on open paths in the next 24 hours."));
        return;
      }
      origin = match.id;
      entry.append(" " + match.time);
    }
    const greeting = button.dataset.greeting;
    if (!origin && !postcard && !greeting) return;
    const actions = document.createElement("div");
    if (origin) {
      const guide = document.createElement("button");
      guide.type = "button";
      guide.dataset.guideDestination = origin;
      guide.textContent = T("View {place} in Footpaths").replace("{place}", T(places[origin].name));
      actions.append(guide);
    }
    if (greeting && sound.canPreview(greeting)) {
      const listen = document.createElement("button");
      listen.type = "button";
      listen.dataset.listen = greeting;
      listen.textContent = T("Play greeting");
      actions.append(listen);
    }
    if (postcard) {
      const card = document.createElement("button");
      card.type = "button";
      card.dataset.readCard = postcard;
      card.textContent = T("Read postcard");
      actions.append(card);
    }
    entry.append(actions);
  }
  findGroup.addEventListener("change", () => { sound.page(); drawShelf(); });
  albumFilter.addEventListener("click", event => {
    const view = event.target.closest("[data-view]")?.dataset.view;
    if (!view || view === albumView) return;
    albumView = view;
    sound.page();
    drawShelf();
  });
  cardPicker.addEventListener("change", () => {
    if (!cardPicker.value) return;
    const card = shelf.querySelector('[data-key="' + cardPicker.value + '"]');
    cardPicker.value = "";
    sound.page();
    card.focus({ preventScroll: true });
    card.scrollIntoView({ block: "start" });
  });
  menu.addEventListener("click", event => {
    if (event.target.closest(".footpath-guide summary, [data-route-step], [data-mark-route], [data-detail], [data-shelf], .clearing__menu-nav button, [data-guide-destination]")) sound.page();
    if (event.target === menu) return closeMenu();
    const button = event.target.closest("button");
    if (!button || !menu.contains(button)) return;
    if (button.hasAttribute("data-resume")) closeMenu();
    else if (button.hasAttribute("data-quit")) dialog.close();
    else if (button.hasAttribute("data-reset-sky")) {
      almanac.querySelector("[data-now]").click();
      drawShelf();
      shelfTabs.find(tab => tab.dataset.shelf === "stickers").focus();
    }
    else if (button.dataset.listen) sound.preview(button.dataset.listen);
    else if (button.dataset.routeStep) showPage("paths", button.dataset.routeStep, button.closest("details").dataset.route);
    else if (button.dataset.guideDestination) {
      if (currentPage === "album") rememberAlbumLink(button);
      const previous = button.closest("details")?.dataset.route;
      showPage("paths", button.dataset.guideDestination);
      if (previous) guide.querySelector('details[open] [data-route-step="' + previous + '"]')?.focus();
    }
    else if (button.dataset.viewRoute) {
      if (travelling || restoring || room.dataset.activity !== "care") return;
      closeMenu(false);
      approachMap(room.querySelector('[data-spot="sign"]'), button, button.dataset.viewRoute);
    }
    else if (button.dataset.markRoute) {
      toggleBookmark(button.dataset.markRoute);
      foldout.mark(button.closest(".footpath-guide"), markedRoute);
    }
    else if (button === albumBack) returnToAlbumLink();
    else if (button.dataset.page && button.closest(".clearing__menu-nav")) { clearAlbumTrail(); showPage(button.dataset.page); }
    else if (button.dataset.shelf) { clearAlbumTrail(); drawShelf(button.dataset.shelf); button.focus(); }
    else if (button.dataset.replay && !button.disabled) {
      const id = button.dataset.replay;
      closeMenu(false);
      whenAwake(async () => {
        if (actor.wornForm === id) {
          actor.wornForm = null;
          actor.lastActive = performance.now();
          actor.play(reducedMotion.matches ? "idle" : "outof");
          sound.effect("disguise");
          field.activity("care");
          showMessage(T("The tanuki peeks out of the grass."));
          animal.focus({ preventScroll: true });
          return;
        }
        const round = setActivity("replay");
        target = id;
        if (!actor.data && !await loadDisguises(round)) return;
        setActivity("care");
        putOn(id);
        showMessage(T(forms[id][1]));
        animal.focus();
      });
    } else if (button.dataset.readCard) {
      sound.page();
      rememberAlbumLink(button);
      drawShelf("postcards");
      shelf.querySelector('[data-key="' + button.dataset.readCard + '"]').focus();
    } else if (button.dataset.detail) {
      showAlbumDetail(button);
      if (!event.detail) entry.querySelector("button")?.focus();
    }
  });
  menu.addEventListener("focusin", event => {
    const button = event.target.closest?.("[data-detail]");
    if (button) showAlbumDetail(button);
  });
  // Arrow keys move between the album's shelves, as in any tab list.
  menu.querySelector(".clearing__shelves").addEventListener("keydown", event => {
    const step = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (!step && !["Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const i = shelfTabs.findIndex(tab => tab.dataset.shelf === currentShelf);
    const index = event.key === "Home" ? 0 : event.key === "End" ? shelfTabs.length - 1 : (i + step + shelfTabs.length) % shelfTabs.length;
    const next = shelfTabs[index];
    clearAlbumTrail();
    sound.page();
    drawShelf(next.dataset.shelf);
    next.focus();
  });
  choices.addEventListener("click", answer);
  patches.addEventListener("click", harvest);
  hint.setAttribute("aria-keyshortcuts", "H");
  hint.addEventListener("click", () => {
    if (!target) return;
    sound.effect("leaf");
    showMessage(T(forms[target][1]));
    hint.hidden = true;
    choices.querySelector("button:enabled").focus();
  });
  back.addEventListener("click", () => {
    const activity = room.dataset.activity;
    if (activity === "visit") return field.leaveVisit();
    sound.effect("leaf");
    const line = roundLeaf ? T("The leaf is still in your pouch.") :
      growth ? T("You tucked a ripe berry into your pouch.") : T("The tanuki peeks out of the grass.");
    leaveActivity(line, activity === "replay" ? menuButton : animal);
  });
  scene.addEventListener("click", event => {
    if (!watchTools.hidden || event.target !== scene || !event.detail) return;
    const body = animal.getBoundingClientRect();
    if (event.clientY < body.top + body.height * .56) return;
    const offset = event.clientX - body.left - body.width / 2;
    stroll(offset > 0, true, Math.round(trail + offset * 48 / body.width));
  });
  function hop() {
    if (room.dataset.activity !== "care" || travelling || restoring || sleeping || !map.hidden || !menu.hidden) return;
    journey(async () => {
      actor.lastActive = performance.now();
      actor.play("idle");
      const currentVisit = visit;
      sound.effect("lift");
      if (!reducedMotion.matches) {
        const jump = animal.querySelector("canvas").animate([
          { translate: "0 0", easing: "ease-out" },
          { translate: "0 -15%", offset: .44, easing: "ease-in" },
          { translate: "0 0" }
        ], { duration: 430 });
        hopAnimation = jump;
        try { await jump.finished; } catch { return; }
        finally { if (hopAnimation === jump) hopAnimation = null; }
      }
      if (currentVisit === visit && dialog.open) sound.step(true);
    });
  }
  animal.addEventListener("keydown", event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "Home" && room.dataset.activity === "care") {
      event.preventDefault();
      if (!event.repeat) stroll(trail < 0, true, 0);
      return;
    }
    if (event.key === "ArrowUp" && room.dataset.activity === "care") {
      event.preventDefault();
      if (!event.repeat) hop();
      return;
    }
    if (room.dataset.activity !== "care" || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    stroll(event.key === "ArrowRight", true);
  });
  const petHeart = animal.querySelector(".clearing__pet-heart");
  function onHead(event) {
    if (actor.wornForm) return true;
    const rect = animal.getBoundingClientRect();
    const x = actor.facingRight ? rect.right - event.clientX : event.clientX - rect.left;
    const y = event.clientY - rect.top;
    return x >= rect.width * .2 && x <= rect.width * .76 && y >= rect.height * .12 && y <= rect.height * .56;
  }
  function pet() {
    if (travelling || sleeping || animal.disabled) return;
    actor.lastActive = performance.now();
    sound.effect("pet");
    if (actor.mode !== "pet" && !actor.changing && !actor.mode.startsWith("feed")) actor.play("pet");
    const frames = reducedMotion.matches ? [{ opacity: 1 }, { opacity: 1 }] :
      [{ opacity: 1 }, { opacity: 0, transform: "translateY(-45%)" }];
    for (const animation of petHeart.getAnimations()) animation.cancel();
    petHeart.animate(frames, { duration: 900, easing: "ease-in" });
  }
  let stroke = null, stroked = false;
  animal.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0) return;
    stroked = false;
    if (travelling || sleeping || field.hasOffer() ||
        actor.wornForm === "robot" || !onHead(event)) return;
    actor.lastActive = performance.now();
    stroke = { id: event.pointerId, x: event.clientX, y: event.clientY };
    animal.setPointerCapture(event.pointerId);
  });
  animal.addEventListener("pointermove", event => {
    if (stroke?.id !== event.pointerId || stroked || !onHead(event)) return;
    if (Math.hypot(event.clientX - stroke.x, event.clientY - stroke.y) < animal.offsetWidth / 24) return;
    stroked = true;
    pet();
  });
  animal.addEventListener("lostpointercapture", event => { if (stroke?.id === event.pointerId) stroke = null; });
  animal.addEventListener("click", event => {
    if (travelling) return;
    const mode = room.dataset.activity;
    if (mode === "care" && field.offer()) return;
    if (sleeping) return rest();
    if (actor.wornForm && !stroked) {
      actor.lastActive = performance.now();
      sound.effect("tap");
      field.costume(actor.wornForm, mode);
    } else if (!event.detail || (!stroked && onHead(event))) pet();
    else if (!stroked && mode === "care") hop();
  });
  launch.hidden = false;
  launch.addEventListener("click", () => openRoom(true));
  dialog.addEventListener("click", event => {
    for (const panel of headerPanels) {
      if (panel.open && !panel.contains(event.target)) panel.open = false;
    }
  }, true);
  // Escape never ends the game: it closes what is open, steps back, or pauses. Quit is in the menu.
  function dismissActivity(event) {
    if (!event.cancelable) return;
    event.preventDefault();
    const panel = headerPanels.find(item => item.open);
    if (!watchTools.hidden) leaveScenery();
    else if (panel) {
      panel.open = false;
      panel.querySelector("summary").focus();
    } else if (!map.hidden) closeMap();
    else if (!menu.hidden) closeMenu();
    else if (room.dataset.activity === "visit" && field.closeStories()) return;
    else if (room.dataset.picnic === "leaf" && !travelling) room.querySelector('[data-reply="fold"]')?.click();
    else if (room.dataset.activity !== "care" && !travelling) back.click();
    else openMenu();
  }
  dialog.addEventListener("cancel", dismissActivity);
  document.addEventListener("fullscreenchange", () => {
    if (ownsFullscreen && !document.fullscreenElement) {
      ownsFullscreen = false;
      if (dialog.open) openMenu();
    }
  });
  const pouch = room.querySelector(".clearing__pouch");
  nearby.querySelector("summary").setAttribute("aria-keyshortcuts", "N");
  pouch.querySelector("summary").setAttribute("aria-keyshortcuts", "P");
  const sign = room.querySelector('[data-spot="sign"]');
  sign.setAttribute("aria-keyshortcuts", "M");
  // Direct links and touch input can leave focus on the body while the modal is open.
  document.addEventListener("keydown", event => {
    if (!dialog.open || (event.target !== document.body && !dialog.contains(event.target))) return;
    if (event.key === "/") event.stopPropagation();
    if (event.key === "Escape") return dismissActivity(event);
    if (event.defaultPrevented || event.repeat || event.isComposing || event.ctrlKey || event.altKey || event.metaKey ||
        event.target.closest("input, select, textarea, [contenteditable]") || restoring ||
        !watchTools.hidden || !map.hidden || !menu.hidden) return;
    const key = event.key.toLowerCase();
    if (travelling) {
      if (key === "f" && !skip.hidden && !headerPanels.some(panel => panel.open)) {
        event.preventDefault();
        event.stopPropagation();
        skip.click();
      }
      return;
    }
    const activity = room.dataset.activity;
    if (activity !== "care") {
      if (!["guess", "forage"].includes(activity) || headerPanels.some(panel => panel.open)) return;
      const group = activity === "guess" ? choices : patches;
      if (/^[123]$/.test(key)) group.children[Number(key) - 1]?.click();
      else if (key === "h" && !hint.hidden) hint.click();
      else return;
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    if (key === "n" || key === "p") {
      const summary = (key === "n" ? nearby : pouch).querySelector("summary");
      summary.focus({ preventScroll: true });
      summary.click();
    } else if (key === "g" && !pouch.open && !hearts.open) field.gather();
    else if (key === "m") approachMap(sign, animal);
    else if (key === "a") openMenu("album");
    else if (key === "?") openSteps();
    else return;
    event.preventDefault();
    event.stopPropagation();
  }, true);

  dialog.addEventListener("close", () => {
    leaveScenery(false);
    clearTimeout(arrivalTimeout);
    arrival.hidden = true;
    ++visit;
    resetJourney();
    ++turn;
    clearInterval(watch);
    walkDone = null;
    hopAnimation?.cancel();
    hopAnimation = null;
    closeMap(false);
    actor.stop();
    closeMenu(false);
    world.stop();
    sound.close();
    field.close();
    document.documentElement.classList.remove("clearing-open");
    if (ownsFullscreen) leaveNative();
    ownsFullscreen = false;
    if (location.hash === "#play") history.replaceState(history.state, "", location.pathname + location.search);
    launch.focus({ preventScroll: true });
    launch.scrollIntoView({ block: "nearest", behavior: "instant" });
  });
  function followLink() {
    if (location.hash === "#play") openRoom(false);
    else if (dialog.open) dialog.close();
  }
  window.addEventListener("hashchange", followLink);
  window.addEventListener("storage", event => {
    if (event.key === null || event.key === suppliesKey) {
      readSupplies();
      drawSupplies();
    }
    if (event.key === null || event.key.startsWith(storageKey)) {
      found.clear();
      if (dialog.open) refreshAlbum();
    }
  });
  followLink();
});
