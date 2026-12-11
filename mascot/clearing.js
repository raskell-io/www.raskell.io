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
  const almanac = room.querySelector(".clearing__almanac");
  const animal = dialog.querySelector(".clearing__animal");
  const actor = new window.RaskellMascot(animal.querySelector("canvas"), "tanuki");
  const actions = dialog.querySelector(".clearing__actions");
  const choices = dialog.querySelector(".clearing__choices");
  const patches = dialog.querySelector(".clearing__patches");
  const tools = dialog.querySelector(".clearing__tools");
  const control = name => dialog.querySelector(`[data-care="${name}"]`);
  const guess = control("guess"), nap = control("nap"), hint = control("hint"), back = control("back");
  const exit = dialog.querySelector(".clearing__exit");
  const journal = dialog.querySelector(".clearing__album");
  const album = journal.querySelector("ol");
  const albumNote = journal.querySelector(".clearing__album-note");
  const meter = dialog.querySelector("meter");
  const berriesLabel = dialog.querySelector(".clearing__berries span");
  const messages = dialog.querySelector(".clearing__messages");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const found = new Set();
  const storageKey = "raskell-mascot-disguise-";
  const suppliesKey = "raskell-clearing-supplies";
  const capacity = 3;
  let energy = 3, berries = 1;
  let canStoreSupplies = true;
  let target = null, lastForm = null;
  let sleeping = false;
  let turn = 0, visit = 0;
  let ownsFullscreen = false, restoring = false, saveQueued = false;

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

  function updateAlbum() {
    const focused = document.activeElement?.dataset.replay;
    album.replaceChildren();
    for (const [id, [name]] of Object.entries(forms)) {
      try { if (localStorage.getItem(storageKey + id) === "1") found.add(id); } catch {}
      const slot = document.createElement("li");
      if (found.has(id) && actor.data) {
        const clip = actor.data.clips["costume-" + id];
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = actor.data.size;
        canvas.setAttribute("aria-hidden", "true");
        actor.paint(canvas.getContext("2d"), clip.sheet, clip.frames[0]);
        const button = document.createElement("button");
        button.type = "button";
        button.dataset.replay = id;
        button.setAttribute("aria-label", T("Try on {name}").replace("{name}", T(name)));
        button.append(canvas, T(name));
        slot.append(button);
      } else {
        slot.textContent = found.has(id) ? T(name) : "?";
        slot.setAttribute("aria-label", found.has(id) ? T(name) : T("Undiscovered disguise"));
      }
      album.append(slot);
    }
    dialog.querySelector(".clearing__total").textContent = found.size + " / " + album.children.length;
    updateAlbumControls();
    if (focused) album.querySelector(`[data-replay="${focused}"]:enabled`)?.focus();
  }

  function updateAlbumControls() {
    const busy = ["guess", "forage"].includes(room.dataset.activity);
    for (const btn of album.querySelectorAll("button")) btn.disabled = busy;
    albumNote.textContent = T(!found.size ? "Guess a disguise to add it here." :
      busy ? "Disguises you have found." : "Choose a disguise to try it on again.");
  }

  function readSupplies() {
    if (!canStoreSupplies) return;
    try {
      const saved = JSON.parse(localStorage.getItem(suppliesKey));
      if (!saved) return;
      const valid = value => Number.isInteger(value) && value >= 0 && value <= capacity;
      energy = valid(saved?.energy) ? saved.energy : capacity;
      berries = valid(saved?.berries) ? saved.berries : 1;
    } catch { canStoreSupplies = false; }
  }

  function drawSupplies() {
    meter.value = energy;
    meter.setAttribute("aria-valuetext", energy + " / " + capacity);
    berriesLabel.textContent = berries + " / " + capacity;
  }

  function saveSupplies() {
    if (canStoreSupplies) {
      try { localStorage.setItem(suppliesKey, JSON.stringify({ energy, berries })); }
      catch { canStoreSupplies = false; }
    }
    drawSupplies();
  }

  function setActivity(activity) {
    ++turn;
    room.dataset.activity = activity;
    target = null;
    actor.holdDisguise = false;
    animal.disabled = activity !== "care";
    actions.hidden = activity !== "care";
    choices.hidden = activity !== "guess";
    choices.replaceChildren();
    patches.hidden = activity !== "forage";
    patches.replaceChildren();
    tools.hidden = activity === "care";
    hint.hidden = true;
    updateAlbumControls();
    return turn;
  }

  function setSleeping(value) {
    sleeping = value;
    room.toggleAttribute("data-resting", value);
    nap.querySelector("span").textContent = T(value ? "Wake up" : "Take a nap");
    animal.setAttribute("aria-label", T(value ? "Wake up" : "Greet the tanuki"));
  }

  function shuffled(items) {
    const result = items.slice();
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  function leaveActivity(text, focus) {
    const transformed = actor.changing;
    setActivity("care");
    actor.lastActive = performance.now();
    actor.play(transformed && !matchMedia("(prefers-reduced-motion: reduce)").matches ? "outof" : "idle");
    showMessage(text);
    focus.focus();
  }

  function putOn(id) {
    setSleeping(false);
    actor.lastActive = performance.now();
    actor.play("idle");
    actor.disguise(actor.data.forms.indexOf(id), true);
  }

  function answer(event) {
    const button = event.target.closest("button[data-form]");
    if (!button || !target) return;
    if (button.dataset.form !== target) {
      showMessage(T("Look again.") + " " + T(forms[target][1]));
      button.disabled = true;
      hint.hidden = true;
      choices.querySelector("button:enabled").focus();
      return;
    }
    const id = target, isNew = !found.has(id);
    found.add(id);
    try { localStorage.setItem(storageKey + id, "1"); } catch {}
    updateAlbum();
    readSupplies();
    energy = Math.max(0, energy - 1);
    saveSupplies();
    const description = isNew && found.size === album.children.length ? T("You found all nine disguises!") :
      T(isNew ? "{name} joined your album." : "{name}! You guessed it.").replace("{name}", T(forms[id][0]));
    leaveActivity(description, energy ? guess : control(berries ? "berry" : "forage"));
  }

  async function beginRound() {
    readSupplies();
    drawSupplies();
    if (!energy) {
      showMessage(T("A berry or a nap will give the tanuki energy to play."));
      control(berries ? "berry" : "nap").focus();
      return;
    }
    const round = setActivity("guess");
    if (!actor.data) {
      showMessage(T("Loading…"));
      back.focus();
      await actor.load();
    }
    if (!dialog.open || turn !== round) return;
    if (!actor.data) {
      leaveActivity(T("The disguises could not load. Try again."), guess);
      return;
    }
    const ids = actor.data.forms;
    const missing = ids.filter(id => !found.has(id));
    target = shuffled(missing.length ? missing : ids.filter(id => id !== lastForm))[0];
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
      button.dataset.form = id;
      button.textContent = T(forms[id][0]);
      button.disabled = missed.includes(id);
      choices.append(button);
    }
  }

  const forageLabels = {
    leaves: "A patch of folded leaves", flowers: "A patch with white flowers", ripe: "A patch with red berries"
  };

  function forage() {
    readSupplies();
    drawSupplies();
    if (berries >= capacity) {
      showMessage(T("Your pouch is full. Offer the tanuki a berry."));
      control("berry").focus();
      return;
    }
    setSleeping(false);
    setActivity("forage");
    actor.lastActive = performance.now();
    actor.play("look");
    drawPatches(shuffled(Object.keys(forageLabels)));
    showMessage(T("Find the ripe berries among the leaves."));
    patches.firstElementChild.focus();
  }

  function drawPatches(plants, missed = []) {
    for (const plant of plants) {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.plant = plant;
      button.disabled = missed.includes(plant);
      button.setAttribute("aria-label", T(forageLabels[plant]));
      patches.append(button);
    }
  }

  function harvest(event) {
    const button = event.target.closest("button[data-plant]");
    if (!button || room.dataset.activity !== "forage") return;
    if (button.dataset.plant !== "ripe") {
      showMessage(T(button.dataset.plant === "flowers" ? "Flowers first. Berries come later." : "Just leaves on this one. Keep looking."));
      button.disabled = true;
      patches.querySelector("button:enabled").focus();
      return;
    }
    readSupplies();
    if (berries < capacity) {
      berries++;
      saveSupplies();
      leaveActivity(T("You tucked a ripe berry into your pouch."), control("berry"));
    } else {
      drawSupplies();
      leaveActivity(T("Your pouch is full. Offer the tanuki a berry."), control("berry"));
    }
  }

  function feed() {
    readSupplies();
    if (!berries) {
      drawSupplies();
      showMessage(T("Your pouch is empty. Look for berries in the clearing."));
      control("forage").focus();
      return;
    }
    setSleeping(false);
    actor.lastActive = performance.now();
    actor.play("feed");
    if (!actor.data) actor.load();
    berries--;
    energy = Math.min(capacity, energy + 1);
    saveSupplies();
    showMessage(T("The tanuki takes the berry in both paws."));
  }

  function rest() {
    if (sleeping || actor.asleep) {
      actor.wake();
      readSupplies();
      energy = capacity;
      saveSupplies();
      setSleeping(false);
      showMessage(T("Wide awake and ready to play."));
    } else {
      actor.play("doze");
      setSleeping(true);
      showMessage(T("The tanuki curls up under its tail."));
    }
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
        energy, berries, found: [...found], activity, sleeping, lastForm,
        form: activity === "replay" ? actor.data.forms[actor.formIndex] : target,
        items: items.map(id), missed: items.filter(b => b.disabled).map(id), hinted: hint.hidden,
        lang: document.documentElement.lang, messages: Array.from(messages.children, p => p.textContent),
        almanac: Array.from(almanac.querySelectorAll("select"), select => select.value)
      });
    });
  }

  function resume(saved) {
    const activity = saved?.activity;
    const items = Array.isArray(saved?.items) ? saved.items : [];
    const missed = Array.isArray(saved?.missed) ? saved.missed : [];
    const trio = new Set(items).size === 3 && items.length === 3;
    let caption = T("The tanuki peeks out of the grass.");
    if (activity === "guess" && actor.data && trio && items.every(id => Object.hasOwn(forms,id)) && items.includes(saved.form)) {
      setActivity("guess");
      target = saved.form;
      putOn(target);
      drawChoices(items, missed.filter(id => id !== target));
      hint.hidden = !!saved.hinted;
      caption = hint.hidden ? T(forms[target][1]) : T("Which disguise is it?");
    } else if (activity === "forage" && trio && items.every(id => Object.hasOwn(forageLabels,id))) {
      setActivity("forage");
      drawPatches(items, missed.filter(id => id !== "ripe"));
      caption = T("Find the ripe berries among the leaves.");
    } else if (activity === "replay" && actor.data && found.has(saved.form)) {
      setActivity("replay");
      putOn(saved.form);
      caption = T(forms[saved.form][1]);
    } else if (saved?.sleeping && activity === "care") {
      setSleeping(true);
      actor.play("sleep");
      caption = T("The tanuki curls up under its tail.");
    }
    messages.replaceChildren();
    const history = saved?.lang === document.documentElement.lang && Array.isArray(saved.messages) && room.dataset.activity === activity
      ? saved.messages.filter(line => typeof line === "string").slice(-3) : [];
    for (const line of history.length ? history : [caption]) showMessage(line);
  }

  // A modal covers the viewport on phones. A direct press also requests native full screen, as on the Map.
  function leaveNative() {
    if (document.fullscreenElement === document.documentElement) document.exitFullscreen().catch(() => {});
  }
  async function openRoom(native) {
    if (dialog.open) return;
    const currentVisit = ++visit;
    restoring = true;
    dialog.querySelector(".clearing__commands").inert = true;
    dialog.querySelector(".clearing__scene").inert = true;
    setSleeping(false);
    journal.open = almanac.open = false;
    setActivity("care");
    dialog.showModal();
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
      if (valid(saved.energy)) energy = saved.energy;
      if (valid(saved.berries)) berries = saved.berries;
      for (const id of saved.found || []) if (Object.hasOwn(forms,id)) found.add(id);
      lastForm = saved.lastForm;
      almanac.querySelectorAll("select").forEach((select,i) => {
        const value = saved.almanac?.[i];
        if (Array.from(select.options).some(o => o.value === value)) select.value = value;
      });
      world.start();
    }
    readSupplies();
    drawSupplies();
    if (["guess","replay"].includes(saved?.activity) && !actor.data) await actor.load();
    if (!dialog.open || currentVisit !== visit) return;
    updateAlbum();
    resume(saved);
    restoring = false;
    if (!saved) remember();
    dialog.querySelector(".clearing__commands").inert = false;
    dialog.querySelector(".clearing__scene").inert = false;
    actor.load()?.then(() => { if (dialog.open && visit === currentVisit) updateAlbum(); });
  }

  almanac.addEventListener("change", remember);
  almanac.querySelector("[data-now]").addEventListener("click", remember);
  choices.addEventListener("click", answer);
  control("forage").addEventListener("click", forage);
  patches.addEventListener("click", harvest);
  hint.addEventListener("click", () => {
    if (!target) return;
    showMessage(T(forms[target][1]));
    hint.hidden = true;
    choices.querySelector("button:enabled").focus();
  });
  back.addEventListener("click", () => {
    const activity = room.dataset.activity;
    leaveActivity(T("The tanuki peeks out of the grass."), activity === "replay" ? journal.querySelector("summary") :
      activity === "forage" ? control("forage") : guess);
  });
  album.addEventListener("click", event => {
    const entry = event.target.closest("button[data-replay]");
    if (!entry || entry.disabled) return;
    const id = entry.dataset.replay;
    journal.open = false;
    setActivity("replay");
    putOn(id);
    showMessage(T(forms[id][1]));
    back.focus();
  });
  animal.addEventListener("click", () => {
    if (sleeping || actor.asleep) return rest();
    actor.lastActive = performance.now();
    actor.play("wave");
    showMessage(T("The tanuki raises a paw to greet you."));
  });
  guess.addEventListener("click", beginRound);
  actions.querySelector('[data-care="berry"]').addEventListener("click", feed);
  nap.addEventListener("click", rest);
  launch.hidden = false;
  launch.addEventListener("click", () => openRoom(true));
  exit.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (journal.open && !journal.contains(event.target)) journal.open = false;
    if (almanac.open && !almanac.contains(event.target)) almanac.open = false;
  });
  function dismissActivity(event) {
    if (!event.cancelable) return;
    const book = journal.open ? journal : almanac.open ? almanac : null;
    if (book) {
      event.preventDefault();
      book.open = false;
      book.querySelector("summary").focus();
    } else if (room.dataset.activity !== "care") {
      event.preventDefault();
      back.click();
    }
  }
  dialog.addEventListener("cancel", dismissActivity);
  document.addEventListener("fullscreenchange", () => {
    if (ownsFullscreen && !document.fullscreenElement && dialog.open) dialog.close();
  });
  dialog.addEventListener("keydown", event => {
    if (event.key === "Escape") dismissActivity(event);
    if (event.key === "/") event.stopPropagation();
  });
  dialog.addEventListener("close", () => {
    ++visit;
    ++turn;
    actor.stop();
    world.stop();
    document.documentElement.classList.remove("clearing-open");
    if (ownsFullscreen) leaveNative();
    ownsFullscreen = false;
    if (location.hash === "#play") history.replaceState(history.state, "", location.pathname + location.search);
    launch.focus({ preventScroll: true });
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
      if (dialog.open) updateAlbum();
    }
  });
  followLink();
});
