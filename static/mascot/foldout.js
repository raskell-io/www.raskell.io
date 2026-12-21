// A fold-out field map. Browsing a panel never takes the tanuki away from its signpost.
window.RaskellFootpaths = function (map, { T, places, guests, itemNames, codex, travel, fold, routeAccess, toggleBookmark, bookmark, pendingPostcard, forecast, turnPage }) {
  const track = map.querySelector(".foldout__track"), stops = map.querySelector(".foldout__stops");
  const go = map.querySelector("[data-map-go]"), prev = map.querySelector("[data-map-prev]"), next = map.querySelector("[data-map-next]");
  const ids = Object.keys(places), atlasHeight = (ids.length - 1) * 156;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const back = map.querySelector("[data-map-back]"), sky = map.querySelector("[data-map-forecast]");
  let index = 0, origin, returnTo, aiming = false, drag = null;

  const actions = document.createElement("div");
  actions.className = "foldout__actions";
  const mark = document.createElement("button");
  mark.type = "button";
  mark.className = "foldout__bookmark";
  const markText = document.createElement("span");
  mark.append(markText);
  go.before(actions);
  actions.append(go, mark);
  function showBookmark() {
    const marked = bookmark();
    const selected = ids[index];
    mark.hidden = selected === origin;
    mark.setAttribute("aria-pressed", String(marked === selected));
    markText.textContent = T(marked === selected ? "Remove bookmark" : "Bookmark route");
    mark.title = markText.textContent + " · " + T(places[selected].name);
    mark.setAttribute("aria-label", mark.title);
    for (const [i, pin] of Array.from(stops.children).entries()) {
      const active = ids[i] === marked;
      pin.toggleAttribute("data-marked", active);
      pin.setAttribute("aria-label", pin.dataset.label + (active ? " · " + T("Bookmarked") : ""));
    }
  }
  mark.addEventListener("click", () => {
    toggleBookmark(ids[index]);
    turnPage();
    showBookmark();
  });

  // Mail belongs to a stop. Previewing it never collects it or changes the bookmark.
  const mailJump = document.createElement("button");
  mailJump.type = "button";
  mailJump.className = "foldout__mail";
  mailJump.hidden = true;
  const mailTitle = document.createElement("span");
  mailTitle.textContent = T("Postcards");
  const mailCount = document.createTextNode("");
  mailJump.append(mailTitle, mailCount);
  back.before(mailJump);
  const mailNote = document.createElement("p");
  mailNote.className = "footpath-mail";
  map.querySelector("[data-map-description]").before(mailNote);
  function mailLabel(id, full = false) {
    const sender = pendingPostcard(id);
    return sender ? T(full ? "A postcard from {friend} is waiting in the bush." : "Postcard from {friend}")
      .replace("{friend}", T(guests[sender].name)) : "";
  }
  function showMail(id) {
    const waiting = ids.filter(pendingPostcard);
    mailNote.textContent = mailLabel(id, true);
    mailNote.hidden = !mailNote.textContent;
    mailJump.hidden = !waiting.length || !!returnTo;
    if (mailJump.hidden) return;
    const nextStop = waiting.find(stop => ids.indexOf(stop) > index) || waiting[0];
    mailJump.dataset.mailStop = nextStop;
    mailCount.data = String(waiting.length);
    mailJump.title = T(places[nextStop].name) + " · " + mailLabel(nextStop);
    mailJump.setAttribute("aria-label", T("Postcards") + " " + waiting.length + " · " + mailJump.title);
  }
  mailJump.addEventListener("click", () => {
    turnTo(ids.indexOf(mailJump.dataset.mailStop));
    if (ids.filter(pendingPostcard).length === 1) map.querySelector(".foldout__notes").focus({ preventScroll: true });
  });

  function updateForecast(el, id) {
    const text = forecast(id);
    if (el.textContent !== text) el.textContent = text;
  }
  this.refreshForecast = guide => {
    if (!map.hidden) updateForecast(sky, ids[index]);
    for (const el of guide?.querySelectorAll("[data-guide-forecast]") || []) updateForecast(el, el.dataset.guideForecast);
  };
  const backLabel = id => T("Back to {place}").replace("{place}", T(places[id].name));
  function centerStop() {
    const pin = stops.children[index];
    stops.scrollLeft = pin.offsetLeft + (pin.offsetWidth - stops.clientWidth) / 2;
  }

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
    for (const {label, done, place} of tasks) {
      const item = document.createElement("li"), status = document.createElement("span");
      item.dataset.done = String(done);
      status.className = "clearing__sr";
      status.textContent = T(done ? "Completed" : "Still needed") + ". ";
      item.append(status);
      if (place && !done) {
        const link = document.createElement("button");
        link.type = "button";
        link.dataset.routeStep = place;
        link.textContent = T(label);
        link.setAttribute("aria-label", T(label) + " " + T("View {place}").replace("{place}", T(places[place].name)));
        item.append(link);
      } else item.append(T(label));
      list.append(item);
    }
  }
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
  // Count exactly the entries shown on this stop, including its specialty.
  this.progress = id => {
    const { locals, harvest } = places[id];
    const foods = [...harvest, window.RaskellTrails.discoveries[id].food];
    const met = locals.filter(friend => codex.friends.has(friend)).length;
    const found = foods.filter(food => codex.items.has(food)).length;
    return (met + found) + "/" + (locals.length + foods.length);
  };
  function localDiscoveries(info, id) {
    const place = places[id], specialty = window.RaskellTrails.discoveries[id];
    discoveryRow(info, "Friends", place.locals, codex.friends, key => guests[key].name, "Met in person", "Still to meet");
    discoveryRow(info, "Local tastes", place.harvest, codex.items, key => itemNames[key], "Found", "Still to find");
    discoveryRow(info, "Regional specialty", [specialty.food], codex.items, key => itemNames[key], "Found", "Still to find");
  }
  for (const [i, id] of ids.entries()) {
    const place = places[id], slide = document.createElement("div");
    slide.className = "foldout__slide"; slide.setAttribute("aria-hidden", "true");
    slide.append(panorama(place)); track.append(slide);
    const pin = document.createElement("button");
    pin.type = "button"; pin.textContent = T(place.name);
    pin.addEventListener("click", () => turnTo(i));
    stops.append(pin);
  }
  function describe() {
    const id = ids[index], place = places[id], here = id === origin;
    map.querySelector(".foldout__notes").scrollTop = 0;
    const title = map.querySelector("[data-map-name]");
    title.textContent = T(place.name);
    const position = document.createElement("small");
    position.textContent = (index + 1) + "/" + ids.length;
    position.setAttribute("aria-label", T("Stop {number} of {total}").replace("{number}", index + 1).replace("{total}", ids.length));
    title.append(position);
    showMail(id);
    updateForecast(sky, id);
    back.hidden = !returnTo;
    if (returnTo) back.textContent = backLabel(returnTo);
    map.querySelector("[data-map-description]").textContent = T(place.description);
    const discoveries = map.querySelector(".foldout__discoveries");
    discoveries.replaceChildren();
    localDiscoveries(discoveries, id);
    go.dataset.destination = id;
    const access = routeAccess(id);
    checklist(map.querySelector("[data-map-needs]"), access.open ? [] : access.needs);
    go.disabled = here || !access.open;
    go.textContent = T(here ? "You are here" : access.open ? "Travel here" : "Route locked");
    prev.disabled = index === 0; next.disabled = index === ids.length - 1;
    for (const [i, pin] of Array.from(stops.children).entries()) {
      const stop = ids[i];
      const locked = !routeAccess(stop).open;
      pin.toggleAttribute("data-locked", locked);
      pin.toggleAttribute("data-here", stop === origin);
      const letter = mailLabel(stop);
      pin.toggleAttribute("data-mail", !!letter);
      const status = T(stop === origin ? "You are here" : locked ? "Route locked" : "Route open");
      pin.dataset.label = [T(places[stop].name), status, letter].filter(Boolean).join(" · ");
      pin.setAttribute("aria-pressed", String(i === index));
      pin.tabIndex = i === index ? 0 : -1;
    }
    showBookmark();
    centerStop();
  }
  function turnTo(i, animate = true, previous = null) {
    const nextIndex = Math.max(0, Math.min(ids.length - 1, i));
    if (animate && nextIndex !== index) turnPage();
    index = nextIndex;
    returnTo = previous;
    describe();
    aiming = true;
    track.scrollTo({ left: index * track.clientWidth, behavior: animate && !reduced.matches ? "smooth" : "instant" });
  }
  track.addEventListener("scroll", () => {
    if (map.hidden || !track.clientWidth) return;
    const page = track.scrollLeft / track.clientWidth;
    if (aiming && Math.abs(page - index) < .015) aiming = false;
    const nearest = Math.max(0, Math.min(ids.length - 1, Math.round(page)));
    if (!aiming && nearest !== index) { index = nearest; returnTo = null; turnPage(); describe(); }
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
    else if (!event.target.isConnected || event.target.disabled || event.target.hidden) track.focus({ preventScroll: true });
  });
  prev.addEventListener("click", () => turnTo(index - 1));
  next.addEventListener("click", () => turnTo(index + 1));
  go.addEventListener("click", () => { if (!go.disabled) travel(ids[index]); });
  map.querySelector("[data-fold]").addEventListener("click", () => fold());
  map.querySelector("[data-map-needs]").addEventListener("click", event => {
    const button = event.target.closest("[data-route-step]");
    if (!button) return;
    turnTo(ids.indexOf(button.dataset.routeStep), true, ids[index]);
    back.focus({ preventScroll: true });
  });
  back.addEventListener("click", () => {
    const step = ids[index];
    turnTo(ids.indexOf(returnTo));
    const opener = map.querySelector('[data-route-step="' + step + '"]');
    (opener || track).focus();
  });
  map.addEventListener("click", event => { if (event.target === map) fold(); });
  new ResizeObserver(() => {
    if (!map.hidden && track.clientWidth) {
      track.scrollLeft = index * track.clientWidth;
      centerStop();
    }
  }).observe(track);
  this.mark = (container, marked) => {
    for (const button of container.querySelectorAll("[data-mark-route]")) {
      const active = button.dataset.markRoute === marked;
      button.setAttribute("aria-pressed", String(active));
      button.textContent = T(active ? "Remove bookmark" : "Bookmark route");
      const row = button.closest("details");
      row.toggleAttribute("data-marked", active);
      row.querySelector(".footpath-bookmark-label").hidden = !active;
    }
  };
  this.guide = (container, current, selected, marked, from) => {
    container.replaceChildren();
    for (const id of ids) {
      const place = places[id], access = routeAccess(id);
      const row = document.createElement("details"), summary = document.createElement("summary");
      const name = document.createElement("strong"), status = document.createElement("small");
      row.name = "footpath-place";
      row.open = id === selected;
      row.dataset.route = id;
      name.textContent = T(place.name);
      const letter = mailLabel(id);
      if (letter) {
        const note = document.createElement("span");
        note.className = "footpath-mail";
        note.textContent = T(guests[pendingPostcard(id)].name);
        note.setAttribute("role", "img");
        note.setAttribute("aria-label", letter);
        note.title = letter;
        name.append(note);
      }
      status.textContent = T(id === current ? "You are here" : access.open ? "Route open" : "Route locked");
      const count = document.createElement("span");
      count.className = "footpath-count";
      count.textContent = this.progress(id);
      count.setAttribute("aria-label", T("Local discoveries") + " " + count.textContent);
      status.append(count);
      summary.append(panorama(place), name, status);
      const body = document.createElement("div"), about = document.createElement("p"), list = document.createElement("ul");
      if (from && id === selected) {
        const back = document.createElement("button");
        back.type = "button";
        back.className = "footpath-back";
        back.dataset.guideDestination = from;
        back.textContent = backLabel(from);
        body.append(back);
      }
      about.textContent = T(place.description);
      body.append(about);
      const info = document.createElement("dl");
      const label = document.createElement("dt"), weather = document.createElement("dd");
      label.textContent = T("Local forecast");
      weather.dataset.guideForecast = id;
      updateForecast(weather, id);
      info.append(label, weather);
      const specialty = window.RaskellTrails.discoveries[id];
      localDiscoveries(info, id);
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
        const actions = document.createElement("div");
        actions.className = "footpath-actions";
        const view = document.createElement("button");
        view.type = "button";
        view.dataset.viewRoute = id;
        view.textContent = T("Show on the map");
        actions.append(view, button);
        body.append(actions);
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
