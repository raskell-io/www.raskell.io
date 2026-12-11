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
  const actor = new window.RaskellMascot(dialog.querySelector(".clearing__animal canvas"), "tanuki");
  const actions = dialog.querySelector(".clearing__actions");
  const choices = dialog.querySelector(".clearing__choices");
  const guess = actions.querySelector('[data-care="guess"]');
  const nap = actions.querySelector('[data-care="nap"]');
  const exit = dialog.querySelector(".clearing__exit");
  const journal = dialog.querySelector(".clearing__album");
  const album = journal.querySelector("ol");
  const meter = dialog.querySelector("meter");
  const message = dialog.querySelector(".clearing__message");
  const found = new Set();
  const storageKey = "raskell-mascot-disguise-";
  let energy = 3;
  let target = null;
  let sleeping = false;
  let feedingTimer;
  let visit = 0;
  let ownsFullscreen = false;

  function updateAlbum() {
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
        slot.append(canvas, T(name));
      } else {
        slot.textContent = found.has(id) ? T(name) : "?";
        slot.setAttribute("aria-label", found.has(id) ? T(name) : T("Undiscovered disguise"));
      }
      album.append(slot);
    }
    dialog.querySelector(".clearing__total").textContent = found.size + " / " + album.children.length;
  }

  function setEnergy(value) {
    energy = Math.min(meter.max, Math.max(0, value));
    meter.value = energy;
    meter.setAttribute("aria-valuetext", energy + " / " + meter.max);
  }

  function showCare() {
    target = null;
    actor.holdDisguise = false;
    actions.hidden = false;
    choices.hidden = true;
    choices.replaceChildren();
    guess.disabled = false;
  }

  function setSleeping(value) {
    sleeping = value;
    dialog.querySelector(".clearing__room").toggleAttribute("data-resting", value);
    nap.querySelector("span").textContent = T(value ? "Wake up" : "Take a nap");
  }

  function pick(items) {
    return items[Math.floor(Math.random() * items.length)];
  }

  function answer(event) {
    const button = event.target.closest("button");
    if (!button || !target) return;
    if (button.dataset.form !== target) {
      message.textContent = T("Look again.") + " " + T(forms[target][1]);
      button.disabled = true;
      choices.querySelector("button:enabled").focus();
      return;
    }
    found.add(target);
    try { localStorage.setItem(storageKey + target, "1"); } catch {}
    updateAlbum();
    message.textContent = found.size === album.children.length ? T("You found all nine disguises!") :
      T("{name}! You guessed it.").replace("{name}", T(forms[target][0]));
    setEnergy(energy - 1);
    showCare();
    actor.lastActive = performance.now();
    actor.play(matchMedia("(prefers-reduced-motion: reduce)").matches ? "idle" : "outof");
    guess.focus();
  }

  async function beginRound() {
    if (energy === 0) {
      message.textContent = T("A berry or a nap will give the tanuki energy to play.");
      return;
    }
    const currentVisit = visit;
    guess.disabled = true;
    if (!actor.data) {
      message.textContent = T("Loading…");
      await actor.load();
    }
    if (!dialog.open || visit !== currentVisit) return;
    guess.disabled = false;
    if (!actor.data) {
      message.textContent = T("The disguises could not load. Try again.");
      return;
    }
    const ids = actor.data.forms;
    const missing = ids.filter(id => !found.has(id));
    target = pick(missing.length ? missing : ids);
    const other = ids.filter(id => id !== target);
    const first = pick(other);
    const options = [first, pick(other.filter(id => id !== first))];
    options.splice(Math.floor(Math.random() * 3), 0, target);
    setSleeping(false);
    actor.lastActive = performance.now();
    actor.play("idle");
    actor.disguise(ids.indexOf(target), true);
    message.textContent = T("Which disguise is it?") + " " + T(forms[target][1]);
    for (const id of options) {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.form = id;
      button.textContent = T(forms[id][0]);
      choices.append(button);
    }
    actions.hidden = true;
    choices.hidden = false;
    choices.firstElementChild.focus();
  }

  function feed() {
    setSleeping(false);
    actor.lastActive = performance.now();
    actor.play("idle");
    actor.wave(true);
    setEnergy(energy + 1);
    message.textContent = T("The tanuki takes the berry in both paws.");
    clearTimeout(feedingTimer);
    dialog.classList.add("is-feeding");
    feedingTimer = setTimeout(() => dialog.classList.remove("is-feeding"), 850);
  }

  function rest() {
    if (sleeping) {
      actor.wake();
      setEnergy(meter.max);
      message.textContent = T("Wide awake and ready to play.");
    } else {
      actor.play("doze");
      message.textContent = T("The tanuki curls up under its tail.");
    }
    setSleeping(!sleeping);
  }

  // A modal covers the viewport on phones. A direct press also requests native full screen, as on the Map.
  function leaveNative() {
    if (document.fullscreenElement === document.documentElement) document.exitFullscreen().catch(() => {});
  }
  function openRoom(native) {
    if (dialog.open) return;
    const currentVisit = ++visit;
    setSleeping(false);
    journal.open = false;
    showCare();
    dialog.showModal();
    document.documentElement.classList.add("clearing-open");
    if (native && !document.fullscreenElement && document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen().then(() => {
        if (currentVisit === visit && dialog.open) ownsFullscreen = true;
        else if (!dialog.open) leaveNative();
      }).catch(() => {}); // Permission denied or unavailable: the viewport dialog is already open.
    }
    message.textContent = T("The tanuki peeks out of the grass.");
    setEnergy(energy);
    actor.start();
    updateAlbum();
    actor.load()?.then(() => { if (dialog.open && visit === currentVisit) updateAlbum(); });
  }

  choices.addEventListener("click", answer);
  guess.addEventListener("click", beginRound);
  actions.querySelector('[data-care="berry"]').addEventListener("click", feed);
  nap.addEventListener("click", rest);
  launch.hidden = false;
  launch.addEventListener("click", () => openRoom(true));
  exit.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (journal.open && !journal.contains(event.target)) journal.open = false;
  });
  dialog.addEventListener("cancel", event => {
    if (!journal.open) return;
    event.preventDefault();
    journal.open = false;
    journal.querySelector("summary").focus();
  });
  document.addEventListener("fullscreenchange", () => {
    if (ownsFullscreen && !document.fullscreenElement && dialog.open) dialog.close();
  });
  dialog.addEventListener("keydown", event => {
    if (event.key === "/") event.stopPropagation();
  });
  dialog.addEventListener("close", () => {
    ++visit;
    actor.stop();
    clearTimeout(feedingTimer);
    dialog.classList.remove("is-feeding");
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
    if (event.key === null || event.key.startsWith(storageKey)) {
      found.clear();
      if (dialog.open) updateAlbum();
    }
  });
  followLink();
});
