// Pickups, the pouch, and conversations share the clearing's existing visit save.
window.RaskellField = function (room, game) {
  const { T, remember, message } = game;
  const habitat = room.querySelector(".clearing__habitat");
  const animal = room.querySelector(".clearing__animal");
  const pouch = room.querySelector(".clearing__pouch");
  const slots = pouch.querySelector(".clearing__slots");
  const stock = pouch.querySelector(".clearing__stock");
  const heldIcon = pouch.querySelector(".clearing__held");
  const speech = room.querySelector(".clearing__speech");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const chat = room.querySelector(".clearing__chat");
  const replies = chat.querySelector(".clearing__replies");
  const spots = Object.fromEntries(Array.from(habitat.children, el => [el.dataset.spot, el]));
  const names = { berry: "Berry", plum: "Plum", persimmon: "Persimmon", yuzu: "Yuzu", leaf: "Small leaf", broad: "Broad leaf" };
  const notes = {
    gate: ["Standing at the Door", "https://learn-you-the-web.raskell.io/standing-at-the-door/"],
    busy: ["When Things Get Busy", "https://learn-you-the-web.raskell.io/when-things-get-busy/"],
    notes: ["Notes are the smallest unit", "/notes/notes-are-the-smallest-unit/"],
    games: ["Board games already solved agent coordination", "/notes/board-games-already-solved-agent-coordination/"],
    memory: ["Strategic forgetting", "/notes/strategic-forgetting/"]
  };
  const thoughts = [
    ["spark", "One berry is a snack. Two berries and a line between them? Now you have a map.", "notes"],
    ["wonder", "If we both reach for the last plum, who gets the next turn?", "games"],
    ["spark", "I buried a note about where I buried my notes.", "memory"],
    ["heart", "Which two things did you notice today that belong on the same page?", "notes"],
    ["wonder", "If you remember every wrong turn, how do you choose the next one?", "memory"],
    ["heart", "I would lend you my bookmark. Unfortunately, it is also my hat."]
  ];
  // Each borrowed shape has a feeling, two oblique clues and a thought for its album visitor.
  const voices = {
    kettle: ["steam", "memory", "I was perfectly calm until someone put this problem on the boil.", "Give me another minute. My best arguments arrive in a cloud.", "I reheated yesterday’s argument. It still tastes like yesterday."],
    lantern: ["glow", "notes", "I feel braver when I can see just the next step.", "Something in the dark has been reading over my shoulder.", "A good link lights one more step. Who needs to see the whole forest?"],
    flask: ["drop", "games", "I feel lighter every time I have company.", "There is enough to go round if we settle whose turn it is.", "Pouring for everyone is easy. Deciding who pours next takes a whole board game."],
    stone: ["still", "memory", "I have been considering your question since the path was a river.", "Silence is my favourite unit of time.", "I forgot the river. The river left its argument in my shape."],
    hat: ["breeze", "notes", "I worry about the traveller who left me in the rain.", "I prefer a change of weather to a change of head.", "Take a thought for a walk. I will mind the rain."],
    book: ["page", "notes", "I feel rather overlooked when everyone praises my cover.", "Someone folded my corner. I am trying to take it as affection.", "A margin is a fine place to introduce two ideas that have never met."],
    daruma: ["heart", "games", "Gravity keeps proposing the same experiment. So do I.", "One more wobble. I have a very patient ambition.", "Failure is much easier to study when you get another turn."],
    fox: ["wink", "memory", "Count my tails again. I enjoy a replication study.", "I promise everything except a reliable first impression.", "Two witnesses saw two different tails. Shall we compare their notes?"],
    robot: ["gear", "games", "My ears passed inspection. The tail is still in review.", "I scheduled spontaneity for noon. I am nervous about being late.", "Two processes requested the last berry. My lock is a very small paw."]
  };
  let spokenForm = null, thoughtIndex = 0;
  function costume(id, mode, arriving = false) {
    const voice = voices[id];
    if (!voice) return;
    if (arriving || spokenForm !== id) thoughtIndex = mode === "guess" ? 0 : 2;
    else thoughtIndex = (thoughtIndex + 1) % (mode === "guess" ? 2 : 3);
    spokenForm = id;
    say(voice[0], voice[2 + thoughtIndex], mode === "guess" ? null : voice[1]);
  }

  const friends = {
    shisa: {
      name: "Shisa", note: "gate",
      hello: "Tanuki! There you are. Mind the snail on the threshold. I have been holding the gate for her since breakfast.",
      again: ["Our snail made it through. I gave her the afternoon off.", "I tried your wave at the gate. Even the postman waved back."],
      topics: [
        ["Sit with the snail", "She has moved the length of one whisker. Tea? We have time."],
        ["Practice a welcome", "One paw up, one eyebrow down. There. A warm welcome with excellent security."]
      ]
    },
    crabs: {
      name: "Shore crabs", note: "busy",
      hello: "Tanuki! We brought a picnic from the beach. Who has the blanket? Oh. We all brought spoons.",
      again: ["We still set an extra place on the blanket for you.", "We tried your sideways parade on the beach. The gulls joined in."],
      topics: [
        ["Spread out a leaf", "A table for six! Seven, if the smallest of us sits in the jam."],
        ["Walk home sideways", "Left, left, left. We have been going in a circle. Lovely scenery, though."]
      ]
    },
    moth: {
      name: "Footnote moth", note: "notes",
      hello: "I saw your lamp from the ridge, Tanuki. May I read over your shoulder again?",
      again: ["I kept our place. Page nine still smells faintly of pear.", "I found two stars missing from our map. One turned out to be a firefly."],
      topics: [
        ["Share a bookmark", "A pear leaf! Now even with the lamp out I can find our page by smell."],
        ["Count stars together", "Let us draw the ones above this roof. Leave a little space for the fireflies."]
      ]
    }
  };
  const neighbours = Object.keys(friends);
  const between = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
  const fresh = () => ({ bag: {}, fruit: null, leaf: "leaf", fruitAt: 0, leafAt: 0, fruitPlace: 1, leafPlace: 1, bushAt: 0, nextFriend: 0, memories: {}, visit: null });
  const quantity = (n, limit) => Number.isInteger(n) && n >= 0 && n <= limit;
  let state = fresh(), held = null, timer, active = false;
  let speechUntil = 0, nextThought = 0, lastThought = -1;

  function linkTo(link, id) {
    link.hidden = !id;
    if (id) {
      const [title, path] = notes[id];
      link.href = path;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = T(title);
    } else link.removeAttribute("href");
  }
  function say(icon, line, note, thinking = false) {
    game.heard?.(icon, line);
    const mark = speech.querySelector("i");
    mark.dataset.icon = icon;
    mark.setAttribute("role", "img");
    mark.setAttribute("aria-hidden", String(Boolean(line)));
    if (!line) mark.setAttribute("aria-label", T(icon === "sleep" ? "Sleepy" : "Contented"));
    speech.querySelector("span").textContent = line ? T(line) : "";
    linkTo(speech.querySelector("a"), note);
    speech.dataset.kind = thinking || !line ? "thought" : "speech";
    speech.hidden = false;
    if (!reducedMotion.matches) {
      for (const animation of speech.getAnimations()) animation.cancel();
      speech.animate([{ opacity: .45 }, { opacity: 1 }], { duration: 150, easing: "ease-out" });
    }
    speechUntil = Date.now() + (note ? 20000 : line ? 10500 : 3800);
    nextThought = Date.now() + between(34000, 55000);
  }
  function muse(ambient) {
    if (ambient && Math.random() < 0.35) return say("heart");
    lastThought = (lastThought + between(1, thoughts.length - 1)) % thoughts.length;
    const [icon, line, note] = thoughts[lastThought];
    say(icon, line, note, ambient);
  }
  function count(id) { return id === "berry" ? game.berries() : state.bag[id] || 0; }
  function change(id, n) {
    if (id === "berry") game.addBerries(n);
    else state.bag[id] = count(id) + n;
  }
  function drawPouch() {
    // Keep the focused item alive across quantity changes.
    let total = 0;
    for (const [id, name] of Object.entries(names)) {
      const n = count(id);
      total += n;
      let slot = slots.querySelector('[data-item="' + id + '"]');
      if (!n) { slot?.remove(); continue; }
      if (!slot) {
        slot = document.createElement("button");
        slot.type = "button";
        slot.dataset.item = id;
        const icon = document.createElement("i");
        icon.className = "field-icon";
        icon.dataset.icon = id;
        icon.setAttribute("aria-hidden", "true");
        const label = document.createElement("span");
        label.textContent = T(name);
        slot.append(icon, label, document.createElement("small"));
        slots.append(slot);
      }
      slot.lastElementChild.textContent = n;
      slot.disabled = room.dataset.activity !== "care";
      slot.setAttribute("aria-pressed", String(held === id));
      slot.title = T(name) + " × " + n;
      slot.setAttribute("aria-label", slot.title);
    }
    stock.textContent = total;
    heldIcon.hidden = !held;
    if (held) {
      heldIcon.dataset.icon = held;
      heldIcon.setAttribute("role", "img");
      heldIcon.setAttribute("aria-label", T("Offer {item}").replace("{item}", T(names[held])));
    }
    animal.setAttribute("aria-label", ["guess", "replay"].includes(room.dataset.activity) ? T("Listen to the disguise") : held ? T("Offer {item}").replace("{item}", T(names[held])) :
      T(room.hasAttribute("data-resting") ? "Wake up" : "Greet the tanuki"));
  }
  function describe(el, label) {
    el.dataset.label = label;
    el.setAttribute("aria-label", label);
  }
  function drawField() {
    for (const slot of ["fruit", "leaf"]) {
      const id = state[slot], el = spots[slot];
      el.hidden = !id;
      el.dataset.place = state[slot + "Place"];
      if (!id) continue;
      el.dataset.icon = id;
      describe(el, T("Pick up {item}").replace("{item}", T(names[id])));
    }
    const ready = state.bushAt <= Date.now();
    spots.bush.dataset.ready = String(ready);
    describe(spots.bush, T(ready ? "Investigate the rustling bush" : "Listen to the bush"));
    describe(spots.bed, T(room.hasAttribute("data-resting") ? "Wake up" : "Rest in the straw nest"));
    drawPouch();
  }
  function fruitInSeason() {
    const { season, weather, dark } = game.conditions();
    if (Math.random() < (weather === "Light rain" ? 0.58 : dark ? 0.38 : 0.22)) return "berry";
    return { Spring: "plum", Summer: "berry", Autumn: "persimmon", Winter: "yuzu" }[season];
  }
  function tick() {
    if (!active || document.hidden) return;
    const now = Date.now();
    let changed = false;
    if (!state.fruit && now >= state.fruitAt) {
      state.fruit = fruitInSeason(); state.fruitPlace = between(0, 2); changed = true;
    }
    if (!state.leaf && now >= state.leafAt) {
      state.leafPlace = between(0, 2);
      state.leaf = Math.random() < 0.10 ? "broad" : "leaf";
      changed = true;
    }
    if (changed || (spots.bush.dataset.ready === "false" && now >= state.bushAt)) {
      drawField();
      remember();
    }
    const mode = room.dataset.activity;
    if (!["care","guess","replay"].includes(mode) || speech.contains(document.activeElement) || speech.matches(":hover")) return;
    if (!speech.hidden && now >= speechUntil) speech.hidden = true;
    if (mode === "care" && !held && speech.hidden) game.wander();
    if (now >= nextThought && !held && !room.querySelector("details[open]") && !room.hasAttribute("data-menu") && !room.hasAttribute("data-resting")) {
      if (mode === "care") muse(true);
      else costume(game.currentForm(), mode);
    }
  }
  function pick(slot) {
    const id = state[slot];
    if (!id) return;
    if (count(id) >= (id === "berry" ? 3 : 9)) {
      message(T("There is plenty in your pouch. Offer some to the tanuki."));
      return;
    }
    change(id, 1);
    game.collect?.("items", id);
    state[slot] = null;
    state[slot + "At"] = Date.now() + (slot === "fruit" ? between(32, 65) : between(48, 94)) * 1000;
    held = id;
    drawField();
    message(T("Picked up {item}. Touch the tanuki to offer it.").replace("{item}", T(names[id])));
    if (id === "broad") say("spark", "A broad leaf! I can try a shape you have never seen.");
    else if (id === "leaf") say("breeze", "Small leaves remember familiar shapes. Broad ones let me improvise.");
    else say("heart");
    animal.focus({ preventScroll: true });
  }

  function encounter() {
    if (Date.now() < state.bushAt) {
      message(T("A few leaves stir. Your friends are out on the path."));
      return;
    }
    game.wake();
    const friend = neighbours[state.nextFriend];
    state.nextFriend = (state.nextFriend + 1) % neighbours.length;
    state.visit = { friend, last: state.memories[friend] ?? null, reply: null };
    game.collect?.("friends", friend);
    game.activity("visit");
    message(T("The tanuki waves an old friend over."));
    paintVisit();
    replies.firstElementChild.focus();
  }
  function replyButton(label, value) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = T(label);
    button.dataset.reply = value;
    replies.append(button);
  }
  function paintVisit() {
    const { friend, last, reply } = state.visit;
    const guest = friends[friend];
    room.dataset.friend = friend;
    chat.querySelector("strong").textContent = T(guest.name);
    const greeting = last === null ? guest.hello : guest.again[last];
    chat.querySelector(".clearing__dialogue").textContent = T(reply === null ? greeting : guest.topics[reply][1]);
    replies.replaceChildren();
    if (reply === null) guest.topics.forEach(([label], index) => replyButton(label, index));
    replyButton("See you soon", "bye");
    linkTo(chat.querySelector("a"), reply === null ? null : guest.note);
  }
  function leaveVisit() {
    state.visit = null;
    state.bushAt = Date.now() + between(32, 54) * 1000;
    game.leave(T("The tanuki waves until the path bends out of sight."), spots.bush);
    drawField();
  }
  replies.addEventListener("click", event => {
    const button = event.target.closest("[data-reply]");
    const visit = state.visit;
    if (!button || !visit || room.dataset.activity !== "visit") return;
    if (button.dataset.reply === "bye") return leaveVisit();
    const index = Number(button.dataset.reply);
    if (visit.reply !== null || !quantity(index, 1)) return;
    visit.reply = index;
    const first = Object.keys(state.memories).length === 0;
    state.memories[visit.friend] = index;
    const gift = first || between(1, 12) === 1 ? "broad" : null;
    if (gift && count(gift) < 9) {
      change(gift, 1);
      game.collect?.("items", gift);
      message(T("Your friend tucks a broad leaf into your pouch."));
    }
    paintVisit();
    replies.firstElementChild.focus();
    remember();
  });

  habitat.addEventListener("click", event => {
    const slot = event.target.closest("[data-spot]")?.dataset.spot;
    if (!slot || room.dataset.activity !== "care") return;
    if (slot === "bush") encounter();
    else if (slot === "bed") { held = null; game.rest(); drawField(); say(room.hasAttribute("data-resting") ? "sleep" : "heart"); }
    else pick(slot);
  });
  habitat.addEventListener("keydown", event => {
    if (event.target.matches("[data-spot]") && ["Enter"," "].includes(event.key)) {
      event.preventDefault();
      if (!event.repeat) event.target.click();
    }
  });
  slots.addEventListener("click", event => {
    const id = event.target.closest("[data-item]")?.dataset.item;
    if (!id || room.dataset.activity !== "care" || !count(id)) return;
    held = held === id ? null : id;
    remember();
    drawPouch();
    pouch.open = false;
    if (held) {
      message(T("Touch the tanuki to offer {item}.").replace("{item}", T(names[id])));
      animal.focus({ preventScroll: true });
    } else pouch.querySelector("summary").focus();
  });

  this.offer = () => {
    if (!held || !count(held)) return false;
    const id = held;
    game.wake();
    if (["leaf","broad"].includes(id)) {
      game.round(id);  // Spend the leaf only after the disguise sheet is ready.
    } else {
      this.spend(id);
      game.feed(id);
      say("heart", id === "yuzu" ? "My hypothesis was sour. So was my evidence." : "Peer review tastes better with a snack.");
    }
    return true;
  };
  this.spend = id => {
    if (count(id) < 1) return false;
    change(id,-1); held = null; drawPouch(); remember();
    return true;
  };
  this.costume = costume;
  // The album lists everything the field can show, in the order a player meets it.
  this.catalogue = { names, friends, thoughts, voices };
  this.greet = () => muse(false);
  this.react = say;
  this.leaveVisit = leaveVisit;
  this.draw = drawPouch;
  this.resting = value => describe(spots.bed, T(value ? "Wake up" : "Rest in the straw nest"));
  this.activity = mode => {
    habitat.hidden = mode !== "care";
    chat.hidden = mode !== "visit";
    if (mode !== "visit") delete room.dataset.friend;
    speech.hidden = true;
    if (mode !== "care") held = null;
    drawPouch();
  };
  this.snapshot = () => ({ ...state, held });
  this.open = saved => {
    state = fresh(); held = null;
    if (saved) {
      for (const id of Object.keys(names)) if (id !== "berry" && quantity(saved.bag?.[id],9)) state.bag[id] = saved.bag[id];
      for (const key of ["fruitAt","leafAt","bushAt"]) if (Number.isSafeInteger(saved[key]) && saved[key]>=0) state[key]=saved[key];
      state.fruit = ["berry","plum","persimmon","yuzu"].includes(saved.fruit) ? saved.fruit : null;
      state.leaf = ["leaf","broad"].includes(saved.leaf) ? saved.leaf : null;
      for (const k of ["fruitPlace", "leafPlace"]) if (quantity(saved[k], 2)) state[k] = saved[k];
      if (Object.hasOwn(names, saved.held) && count(saved.held)) held = saved.held;
      if (quantity(saved.nextFriend, neighbours.length - 1)) state.nextFriend = saved.nextFriend;
      for (const id of neighbours) {
        if (quantity(saved.memories?.[id], 1)) state.memories[id] = saved.memories[id];
      }
      const v = saved.visit;
      if (v && neighbours.includes(v.friend) && [null, 0, 1].includes(v.reply) && [null, 0, 1].includes(v.last)) {
        state.visit = { friend: v.friend, reply: v.reply, last: v.last };
      } else if (saved.debate) {
        // A visitor already on the old path stays for a friendly conversation.
        state.visit = { friend: "moth", reply: null, last: null };
      }
    }
    active = true;
    speech.hidden = true;
    nextThought = Date.now() + 18000;
    tick(); drawField();
    clearInterval(timer); timer = setInterval(tick,1500);
  };
  this.resumeVisit = () => {
    if (!state.visit) return false;
    game.activity("visit"); paintVisit(); return true;
  };
  this.close = () => { active = false; clearInterval(timer); };
  document.addEventListener("visibilitychange", tick);
};
