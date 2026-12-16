// A fold-out field map. Browsing a panel never takes the tanuki away from its signpost.
window.RaskellFootpaths = function (map, { T, places, guests, itemNames, codex, travel, fold, routeAccess, turnPage }) {
  const track = map.querySelector(".foldout__track"), stops = map.querySelector(".foldout__stops");
  const go = map.querySelector("[data-map-go]"), prev = map.querySelector("[data-map-prev]"), next = map.querySelector("[data-map-next]");
  const ids = Object.keys(places), atlasHeight = (ids.length - 1) * 156;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const join = new Intl.ListFormat(document.documentElement.lang || "en", { style: "short", type: "conjunction" });
  let index = 0, origin, aiming = false, drag = null;

  function panorama(place) {
    const art = document.createElement("i");
    art.setAttribute("aria-hidden", "true");
    if (place.row == null) art.className = "foldout__home";
    else {
      art.style.backgroundSize = "100% " + atlasHeight / 84 * 100 + "%";
      art.style.backgroundPositionY = place.row * 156 / (atlasHeight - 84) * 100 + "%";
    }
    return art;
  }
  function checklist(list, tasks) {
    list.replaceChildren();
    list.hidden = !tasks.length;
    for (const {label, done} of tasks) {
      const item = document.createElement("li"), status = document.createElement("span");
      item.dataset.done = String(done);
      status.className = "clearing__sr";
      status.textContent = T(done ? "Completed" : "Still needed") + ". ";
      item.append(status, T(label));
      list.append(item);
    }
  }
  const localFriends = place => join.format(place.locals.map(friend => T(guests[friend].name)));
  function discoveryRow(info, label, entries, known, name, seenLabel, missingLabel) {
    const title = document.createElement("dt"), value = document.createElement("dd"), list = document.createElement("ul");
    title.textContent = T(label);
    list.className = "footpath-finds";
    list.setAttribute("role", "list");
    for (const id of entries) {
      const item = document.createElement("li");
      const seen = known.has(id);
      const status = document.createElement("span");
      status.className = "clearing__sr";
      status.textContent = " (" + T(seen ? seenLabel : missingLabel) + ")";
      item.dataset.known = String(seen);
      item.append(T(name(id)), status);
      list.append(item);
    }
    value.append(list);
    info.append(title, value);
  }
  for (const [i, id] of ids.entries()) {
    const place = places[id], slide = document.createElement("div");
    slide.className = "foldout__slide"; slide.setAttribute("aria-hidden", "true");
    slide.append(panorama(place)); track.append(slide);
    const pin = document.createElement("button");
    pin.type = "button"; pin.setAttribute("aria-label", T(place.name)); pin.title = T(place.name);
    pin.addEventListener("click", () => turnTo(i));
    stops.append(pin);
  }
  function describe() {
    const id = ids[index], place = places[id], here = id === origin;
    map.querySelector("[data-map-name]").textContent = T(place.name);
    map.querySelector("[data-map-description]").textContent = T(place.description);
    map.querySelector("[data-map-friends]").textContent = localFriends(place);
    map.querySelector("[data-map-food]").textContent = join.format(place.harvest.slice(0, 2).map(item => T(itemNames[item])));
    go.dataset.destination = id;
    const access = routeAccess(id);
    checklist(map.querySelector("[data-map-needs]"), access.open ? [] : access.needs);
    go.disabled = here || !access.open;
    go.textContent = T(here ? "You are here" : access.open ? "Travel here" : "Route locked");
    prev.disabled = index === 0; next.disabled = index === ids.length - 1;
    for (const [i, pin] of Array.from(stops.children).entries()) {
      pin.setAttribute("aria-pressed", String(i === index));
      pin.tabIndex = i === index ? 0 : -1;
    }
  }
  function turnTo(i, animate = true) {
    const nextIndex = Math.max(0, Math.min(ids.length - 1, i));
    if (animate && nextIndex !== index) turnPage();
    index = nextIndex;
    describe();
    aiming = true;
    track.scrollTo({ left: index * track.clientWidth, behavior: animate && !reduced.matches ? "smooth" : "instant" });
  }
  track.addEventListener("scroll", () => {
    if (map.hidden || !track.clientWidth) return;
    const page = track.scrollLeft / track.clientWidth;
    if (aiming && Math.abs(page - index) < .015) aiming = false;
    const nearest = Math.max(0, Math.min(ids.length - 1, Math.round(page)));
    if (!aiming && nearest !== index) { index = nearest; turnPage(); describe(); }
  }, { passive: true });
  track.addEventListener("wheel", () => { aiming = false; }, { passive: true });
  track.addEventListener("pointerdown", event => {
    aiming = false;
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    drag = { x: event.clientX, left: track.scrollLeft };
    track.dataset.dragging = "";
    track.setPointerCapture(event.pointerId);
  });
  track.addEventListener("pointermove", event => {
    if (drag) track.scrollLeft = drag.left + drag.x - event.clientX;
  });
  track.addEventListener("lostpointercapture", () => {
    if (!drag) return;
    drag = null; delete track.dataset.dragging;
    turnTo(Math.round(track.scrollLeft / track.clientWidth));
  });
  map.addEventListener("keydown", event => {
    const to = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: ids.length - 1 }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    turnTo(to);
    if (stops.contains(event.target)) stops.children[index].focus({ preventScroll: true });
    else if (event.target.disabled) track.focus({ preventScroll: true });
  });
  prev.addEventListener("click", () => turnTo(index - 1));
  next.addEventListener("click", () => turnTo(index + 1));
  go.addEventListener("click", () => { if (!go.disabled) travel(ids[index]); });
  map.querySelector("[data-fold]").addEventListener("click", () => fold());
  map.addEventListener("click", event => { if (event.target === map) fold(); });
  new ResizeObserver(() => {
    if (!map.hidden && track.clientWidth) track.scrollLeft = index * track.clientWidth;
  }).observe(track);
  this.mark = (container, marked) => {
    for (const button of container.querySelectorAll("[data-mark-route]")) {
      const active = button.dataset.markRoute === marked;
      button.setAttribute("aria-pressed", String(active));
      const row = button.closest("details");
      row.toggleAttribute("data-marked", active);
      row.querySelector(".footpath-bookmark-label").hidden = !active;
    }
  };
  this.guide = (container, current, selected, marked) => {
    container.replaceChildren();
    for (const id of ids) {
      const place = places[id], access = routeAccess(id);
      const row = document.createElement("details"), summary = document.createElement("summary");
      const name = document.createElement("strong"), status = document.createElement("small");
      row.name = "footpath-place";
      row.open = id === selected;
      row.dataset.route = id;
      name.textContent = T(place.name);
      status.textContent = T(id === current ? "You are here" : access.open ? "Route open" : "Route locked");
      summary.append(panorama(place), name, status);
      const body = document.createElement("div"), about = document.createElement("p"), list = document.createElement("ul");
      about.textContent = T(place.description);
      body.append(about);
      const info = document.createElement("dl");
      const specialty = window.RaskellTrails.discoveries[id];
      discoveryRow(info, "Friends", place.locals, codex.friends, key => guests[key].name, "Met in person", "Still to meet");
      discoveryRow(info, "Local tastes", place.harvest, codex.items, key => itemNames[key], "Found", "Still to find");
      discoveryRow(info, "Regional specialty", [specialty.food], codex.items, key => itemNames[key], "Found", "Still to find");
      body.append(info);
      if (codex.postcards.has(specialty.friend)) {
        const note = document.createElement("figure"), quote = document.createElement("blockquote"), credit = document.createElement("figcaption");
        note.className = "footpath-postcard";
        quote.textContent = T(specialty.clue);
        credit.textContent = T("Postcard from {friend}").replace("{friend}", T(guests[specialty.friend].name));
        note.append(quote, credit);
        body.append(note);
      }
      list.className = "route-needs";
      checklist(list, access.needs);
      body.append(list);
      if (id !== current) {
        const button = document.createElement("button"), marker = document.createElement("span");
        button.type = "button";
        button.dataset.markRoute = id;
        button.textContent = T("Bookmark route");
        marker.className = "footpath-bookmark-label clearing__sr";
        marker.textContent = " · " + T("Bookmarked");
        status.append(marker);
        body.append(button);
      }
      row.append(summary, body); container.append(row);
    }
    this.mark(container, marked);
  };
  this.open = (id, marked) => {
    origin = id;
    turnTo(ids.indexOf(marked || id), false);
    track.focus({ preventScroll: true });
  };
};
