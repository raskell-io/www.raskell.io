// Pickups, the pouch, and conversations share the clearing's existing visit save.
window.RaskellField = function (room, game) {
  const { T, remember, message } = game;
  const habitat = room.querySelector(".clearing__habitat");
  const animal = room.querySelector(".clearing__animal");
  const pouch = room.querySelector(".clearing__pouch");
  const nearby = room.querySelector(".clearing__nearby");
  const slots = pouch.querySelector(".clearing__slots");
  const stock = pouch.querySelector(".clearing__stock");
  const heldIcon = pouch.querySelector(".clearing__held");
  const speech = room.querySelector(".clearing__speech");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const chat = room.querySelector(".clearing__chat");
  const visitCard = chat.querySelector("[data-visit-card]");
  visitCard.addEventListener("click", () => {
    if (state.visit && game.hasPostcard(state.visit.friend)) game.readPostcard(state.visit.friend, visitCard);
  });
  const replies = chat.querySelector(".clearing__replies");
  const spots = Object.fromEntries(Array.from(habitat.children, el => [el.dataset.spot, el]));
  const { places, foods, discoveries } = window.RaskellTrails;
  const nearbyActions = nearby.querySelector("[data-nearby-actions]");
  const highlights = nearby.querySelector("[data-highlights]");
  const localGuide = nearby.querySelector("[data-local-guide]");
  const putAway = pouch.querySelector("[data-put-away]");
  const symbols = { bush: "wonder", sign: "page", scenery: "breeze", counter: "spark",
    bed: "sleep", landmark: "glow", fruit: "berry", leaf: "leaf" };
  function illustratedAction(button, id) {
    const image = document.createElement("i");
    image.className = "field-icon";
    image.dataset.icon = id;
    image.setAttribute("aria-hidden", "true");
    button.append(image, document.createElement("span"));
  }
  for (const key of Object.keys(symbols)) {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.nearby = key;
    illustratedAction(button, symbols[key]);
    const marker = document.createElement("i");
    marker.setAttribute("aria-hidden", "true");
    spots[key].append(marker);
    nearbyActions.append(button);
  }
  const gather = document.createElement("button");
  gather.type = "button";
  gather.dataset.gather = "";
  gather.setAttribute("aria-keyshortcuts", "G");
  gather.hidden = true;
  nearbyActions.after(gather);
  gather.addEventListener("click", () => this.gather());

  const forage = document.createElement("button");
  forage.type = "button";
  forage.dataset.forage = "";
  illustratedAction(forage, "berry");
  forage.lastElementChild.textContent = T("Forage for berries");
  nearbyActions.append(forage);
  forage.addEventListener("click", () => {
    if (state.place !== "home" || habitat.hidden || game.busy()) return;
    nearby.open = false;
    game.whenAwake(game.forage);
  });
  highlights.addEventListener("click", () => {
    const enabled = room.toggleAttribute("data-show-spots");
    highlights.setAttribute("aria-pressed", String(enabled));
    const hint = room.querySelector(".clearing__message");
    const intro = T("Tap Nearby to see what you can explore.");
    const marked = T("Tap a gold diamond to explore.");
    if (hint && (hint.textContent === intro || hint.textContent === marked)) {
      hint.textContent = enabled ? marked : intro;
    }
    game.effect("leaf");
    nearby.open = false;
    nearby.querySelector("summary").focus({ preventScroll: true });
  });
  localGuide.addEventListener("click", () => game.localGuide(nearby.querySelector("summary")));
  const nearbyTitle = nearby.querySelector("summary");
  const bushAction = nearbyActions.querySelector('[data-nearby="bush"]');
  const bushIcon = bushAction.firstElementChild;
  const bushLabel = bushAction.lastElementChild;
  const visitNote = document.createElement("small");
  const refillNote = document.createElement("small");
  const specialtyIcon = document.createElement("span");
  specialtyIcon.className = "field-icon clearing__specialty";
  specialtyIcon.setAttribute("aria-hidden", "true");
  spots.counter.append(specialtyIcon);

  // Both waits use the saved deadlines. Only the open panel needs a running clock.
  let nearbyTimer;
  function updateWaits() {
    clearTimeout(nearbyTimer);
    if (!active || !nearby.open) return;
    const now = Date.now();
    let next = Infinity;
    for (const [note, until, label] of [[visitNote, state.bushAt, "Friends"], [refillNote, state.refillAt, "Regional specialty"]]) {
      if (!note.hasAttribute("data-waiting")) continue;
      const left = until - now;
      if (left <= 0) return drawField();
      const seconds = Math.ceil(left / 1000);
      note.textContent = T(label) + " ·\u00a0" + Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
      next = Math.min(next, (left - 1) % 1000 + 1);
    }
    if (Number.isFinite(next)) nearbyTimer = setTimeout(updateWaits, next);
  }
  function updateBush() {
    visitNote.removeAttribute("data-waiting");
    const sender = state.postcard;
    const ready = state.bushAt <= Date.now();
    const familiar = ready && game.metFriend(state.nextFriend) ? state.nextFriend : null;
    const friend = sender || familiar || undefined;
    const mail = sender && T("Postcard from {friend}").replace("{friend}", T(friends[sender].name));
    nearbyTitle.toggleAttribute("data-mail", !!sender);
    if (sender) nearbyTitle.setAttribute("aria-label", T("Nearby") + " · " + mail);
    else nearbyTitle.removeAttribute("aria-label");
    bushAction.toggleAttribute("data-ready", !!sender || ready);
    if (bushAction.firstElementChild.dataset.friend !== friend) {
      bushAction.firstElementChild.replaceWith(friend ? game.friendPortrait(friend) : bushIcon);
    }
    bushLabel.textContent = mail || (familiar ? T(friends[familiar].name) : spots.bush.dataset.label);
    if (sender) return;
    if (familiar) {
      const topics = friends[familiar].topics;
      const heard = topics.filter((_, i) => game.heardStory(familiar, i)).length;
      visitNote.textContent = T("Stories heard") + " " + heard + "/" + topics.length;
      bushLabel.append(visitNote);
    } else if (!ready && nearby.open) {
      bushLabel.append(visitNote);
      visitNote.dataset.waiting = "";
    }
  }
  const routeNote = document.createElement("div");
  routeNote.className = "clearing__route-note";
  routeNote.hidden = true;
  const instruction = document.createElement("span");
  const weatherButton = document.createElement("button");
  weatherButton.type = "button";
  weatherButton.textContent = T("Almanac");
  weatherButton.addEventListener("click", () => game.openWeather(nearbyTitle));
  routeNote.append(instruction, weatherButton);
  nearbyActions.before(routeNote);
  function needsPotato(route) {
    return state.place === "town" && !count("potato") &&
      route?.needs.some(step => step.memory === "roast" && !step.done);
  }
  function routeHint(route) {
    let show = false;
    const hint = findHint(route, (text, weather = false) => {
      if (instruction.textContent !== text) instruction.textContent = text;
      weatherButton.hidden = !weather;
      show = true;
    });
    routeNote.hidden = !show;
    return hint;
  }
  function findHint(route, advise) {
    if (!nearby.open || !route) return null;
    if (route.open) return "sign";
    const task = route.needs.find(step => !step.done && step.place === state.place);
    if (!task) {
      if (!route.needs.some(step => !step.done && step.memory === "picnic")) return null;
      if (!hasSnacks()) return ready("fruit") ? "fruit" : null;
      return !state.postcard && state.bushAt <= Date.now() ? "bush" : null;
    }
    // Point at an available ingredient before suggesting the landmark that uses it.
    if (needsPotato(route)) {
      if (state.fruit && !ready("fruit")) return null;
      if (!state.fruit) advise(T("A sweet potato will be the next find here."));
      else if (state.fruit !== "potato") {
        advise(hasSpace(state.fruit) ? T("Pick up {item} to make room for a sweet potato.").replace("{item}", T(names[state.fruit])) :
          T("There is plenty in your pouch. Offer some to the tanuki."));
      }
      return ready("fruit") ? "fruit" : null;
    }
    if (task.memory === "ferry") {
      if (state.ferry === "across") {
        advise(T("Leave the lake and come back for the ant."));
        return "sign";
      }
      if (state.ferry !== "waiting" && !count("leaf") && !count("broad")) {
        advise(T("Bring a fallen leaf to the landing."));
        return ready("leaf") ? "leaf" : null;
      }
    }
    if (task.memory === "rainbow" || task.memory === "glass") {
      const wantShower = task.memory === "rainbow";
      if ((game.conditions().weather === "Sunshower") !== wantShower) {
        const clue = T(wantShower ? "Check the tide pool during a sunshower." : "Look for sea glass after the sunshower.");
        advise(clue + "\n" + game.shoreForecast(wantShower), true);
        return null;
      }
    }
    return "landmark";
  }
  function updateNearby() {
    if (nearby.open) {
      localGuide.textContent = T("Finds") + " " + game.localProgress(state.place);
      localGuide.setAttribute("aria-label", T("View {place} in Footpaths").replace("{place}", T(places[state.place].name)) +
        " · " + localGuide.textContent);
    }
    nearby.querySelector("strong").textContent = T(places[state.place].name);
    forage.hidden = state.place !== "home";
    const available = gatherable();
    updateBush();
    const local = discoveries[state.place];
    refillNote.removeAttribute("data-waiting");
    const route = game.bookmarkedStop();
    const hint = routeHint(route);
    gather.hidden = !available.length;
    if (available.length) gather.textContent = available.length === 2 ? T("Gather both") :
      T("Pack {item}").replace("{item}", T(names[state[available[0]]]));
    for (const button of nearbyActions.querySelectorAll("[data-nearby]")) {
      const key = button.dataset.nearby;
      button.toggleAttribute("data-route-hint", key === hint);
      if (key === hint) button.setAttribute("aria-description", T("Bookmarked") + " · " + route.name);
      else button.removeAttribute("aria-description");
      if (button === bushAction) continue;
      const spot = spots[key];
      button.hidden = spot.hidden;
      if (spot.hidden) continue;
      const ready = key === "counter" && state.specialtyReady;
      button.firstElementChild.dataset.icon = ready ? discoveries[state.place].food : spot.dataset.icon || symbols[key];
      const pickup = key === "fruit" || key === "leaf";
      const item = ready ? local.food : pickup ? state[key] : null;
      const full = item && !hasSpace(item);
      button.lastElementChild.textContent = full ? fullLabel(item) : spot.dataset.label;
      button.toggleAttribute("data-ready", !!item && !full);
      if (key === "counter" && !ready && state.refillAt > Date.now()) {
        refillNote.dataset.waiting = "";
        button.lastElementChild.append(refillNote);
      }
      if (key === "sign" && route) {
        const note = document.createElement("small");
        const progress = route.open ? "" : " " + route.needs.filter(task => task.done).length + "/" + route.needs.length;
        note.textContent = route.name + " · " + T(route.open ? "Route open" : "Route locked") + progress;
        button.lastElementChild.append(note);
      }
    }
    updateWaits();
  }
  nearby.addEventListener("toggle", () => {
    if (nearby.open) drawField();
    else clearTimeout(nearbyTimer);
  });
  nearbyActions.addEventListener("click", event => {
    const key = event.target.closest("[data-nearby]")?.dataset.nearby;
    if (!key || spots[key].hidden || habitat.hidden || game.busy()) return;
    nearby.open = false;
    const opener = nearby.querySelector("summary");
    opener.focus({ preventScroll: true });
    game.revealSpot(spots[key]);
    activateSpot(key, opener);
  });
  const names = {
    berry: "Berry", plum: "Plum", persimmon: "Persimmon", yuzu: "Yuzu",
    apple: "Apple", pear: "Pear", chestnut: "Chestnut", bamboo: "Bamboo shoot", mushroom: "Forest mushroom",
    leaf: "Small leaf", broad: "Broad leaf", ...Object.fromEntries(Object.entries(foods).map(([id, [name]]) => [id, name])),
    button: "Brass button"
  };
  const origins = { roast: "town", crumb: "lake" };
  const specialties = new Set();
  for (const [place, { harvest }] of Object.entries(places)) {
    const specialty = discoveries[place].food;
    specialties.add(specialty);
    for (const id of [...harvest, specialty]) origins[id] = place;
  }
  // Both pickers use the same regions, including prepared foods and the friends' specialties.
  function matchesGroup(id, group) {
    if (!group) return true;
    if (group === "unshared" || group === "familiar") {
      return game.sharedBefore(state.visit.friend, id) === (group === "familiar");
    }
    if (group === "snacks") return Object.hasOwn(tastes, id);
    if (group === "leaves") return id === "leaf" || id === "broad";
    if (group === "specialties") return specialties.has(id);
    return group === (origins[id] || "trail");
  }
  function stockFilter(grid, allLabel, label) {
    const select = document.createElement("select");
    select.className = "clearing__stock-filter";
    select.setAttribute("aria-label", T(label));
    select.hidden = true;
    grid.before(select);
    const itemOf = button => button.dataset.item || button.dataset.reply.slice(4);
    function apply() {
      for (const button of grid.children) {
        button.hidden = !matchesGroup(itemOf(button), select.value);
      }
    }
    select.addEventListener("change", () => { apply(); grid.scrollTop = 0; game.effect("pouch"); });
    return (requested) => {
      const ids = Array.from(grid.children, itemOf), groups = new Set(ids.map(id => origins[id] || "trail"));
      const keys = Object.keys(places).filter(place => groups.has(place));
      if (groups.has("trail")) keys.push("trail");
      if (ids.some(id => specialties.has(id)) && ids.some(id => !specialties.has(id))) keys.unshift("specialties");
      if (grid === slots) {
        for (const type of ["leaves", "snacks"]) {
          if (ids.some(id => matchesGroup(id, type)) && ids.some(id => !matchesGroup(id, type))) keys.unshift(type);
        }
      }
      if (grid !== slots && ids.some(id => matchesGroup(id, "unshared")) && ids.some(id => matchesGroup(id, "familiar"))) {
        keys.unshift("unshared", "familiar");
      }
      select.hidden = keys.length < 2 || (ids.length <= 6 && !requested && !select.value);
      const totals = ["", ...keys].map(key => ids.reduce((sum, id) =>
        sum + (matchesGroup(id, key) ? count(id) : 0), 0));
      const signature = keys.join(",") + ":" + totals.join(",");
      const previous = requested ?? select.value;
      if (select.dataset.groups !== signature) {
        select.replaceChildren(new Option(totals[0] + " · " + T(allLabel), ""));
        for (const [index, key] of keys.entries()) {
          const filters = {
            unshared: "Not shared yet", familiar: "Shared before", snacks: "Snacks only",
            leaves: "Leaves only", specialties: "Regional specialties", trail: "Trail items"
          };
          const name = filters[key] || places[key].name;
          select.add(new Option(totals[index + 1] + " · " + T(name), key));
        }
        select.dataset.groups = signature;
      }
      select.value = !select.hidden && keys.includes(previous) ? previous : "";
      apply();
    };
  }
  const refreshPouchFilter = stockFilter(slots, "All items", "Filter pouch");
  const arrivals = { roll: 1950, sprout: 2650, drift: 3200, drop: 1450, tumble: 1250 };
  const motions = { berry: "tumble", chestnut: "roll", bamboo: "sprout", mushroom: "sprout", leaf: "drift", broad: "drift",
    lime: "roll", lotus: "sprout", potato: "roll", cracker: "tumble" };
  const arrivalOf = id => motions[id] || "drop";
  const seasonalFood = {
    Spring: ["plum", "bamboo"], Summer: ["berry", "pear", "apple"],
    Autumn: ["apple", "pear", "persimmon", "chestnut", "mushroom"], Winter: ["yuzu", "apple", "chestnut"]
  };
  // Every page a line can point to: notes, articles, reviews, projects, and the site's own rooms.
  // A path in `rooms` has a translation, so it keeps the reader's language.
  const notes = {
    go: ["Go on raskell.io", "/tags/golang/"],
    pythonGuide: ["The Python Tutorial", "https://docs.python.org/3/tutorial/"],
    bsdSongs: ["OpenBSD release songs", "https://www.openbsd.org/lyrics.html"],
    linux: ["The Linux Kernel Archives", "https://www.kernel.org/"],
    gopherArt: ["The Go Gopher", "https://go.dev/blog/gopher"],
    workflow: ["The enterprise stack: Next.js, Go and Temporal", "/articles/the-enterprise-stack-nextjs-go-and-temporal/"],
    gate: ["Standing at the Door", "https://learn-you-the-web.raskell.io/standing-at-the-door/"],
    busy: ["When Things Get Busy", "https://learn-you-the-web.raskell.io/when-things-get-busy/"],
    web: ["Learn You the Web", "https://learn-you-the-web.raskell.io/"],
    notes: ["Notes are the smallest unit", "/notes/notes-are-the-smallest-unit/"],
    games: ["Board games already solved agent coordination", "/notes/board-games-already-solved-agent-coordination/"],
    memory: ["Strategic forgetting", "/notes/strategic-forgetting/"],
    haskell: ["The H in raskell", "/notes/the-h-in-raskell/"],
    lindy: ["Lindy for software", "/notes/lindy-for-software/"],
    tools: ["What I use", "/notes/what-i-use/"],
    languages: ["Seven languages, unevenly", "/notes/seven-languages-unevenly/"],
    basel: ["Basel, at home on the Rhine", "/notes/basel/"],
    home: ["Where I feel at home", "/notes/where-i-feel-at-home/"],
    traveller: ["The traveller mode", "/notes/the-traveller-mode/"],
    novels: ["My GOAT novels", "/notes/goat-novels/"],
    goat: ["My GOAT games", "/notes/goat-games/"],
    scripts: ["Scripts", "/notes/scripts/"],
    typefaces: ["Typefaces I build with", "/notes/typefaces-i-build-with/"],
    compression: ["Intelligence is compression", "/notes/intelligence-is-compression/"],
    source: ["Own the source, rent the sinks", "/notes/own-the-source-rent-the-sinks/"],
    zookeeper: ["The zookeeper", "/notes/the-zookeeper/"],
    jest: ["Choose With Care", "/articles/review-infinite-jest/"],
    skin: ["The Phrase That Stayed", "/articles/review-skin-in-the-game/"],
    root: ["Your Agent Wants Root", "/articles/your-agent-wants-root/"],
    readers: ["Agent Experience: The Third Reader of Everything You Build", "/articles/agent-experience/"],
    sixteen: ["What Sixteen AI Agents Taught Me About Management", "/articles/what-sixteen-ai-agents-taught-me-about-management/"],
    consuming: ["I Stopped Consuming", "/articles/i-stopped-consuming/"],
    selfplay: ["The Engine Plays Itself", "/articles/the-engine-plays-itself/"],
    mise: ["Mise ate my Makefile", "/articles/mise-ate-my-makefile/"],
    mascot: ["The mascot", "/mascot/"],
    reading: ["Reading", "/reading/"],
    map: ["Map", "/map/"],
    lexicon: ["Lexicon", "/lexicon/"],
    radar: ["Raskell Radar", "/radar/"],
    zentinel: ["Zentinel", "https://zentinelproxy.io"],
    archipelag: ["Archipelag.io", "https://archipelag.io"],
    sango: ["Sango", "https://sango.raskell.io"],
    ushio: ["Ushio", "https://github.com/raskell-io/ushio"],
    rainbow: ["Rainbow River", "https://rainbowriver.raskell.io"],
    paw: ["Paw & Claw", "https://pawandclaw.raskell.io"],
    kishi: ["Kishi", "https://kishi.raskell.io"],
    hotaru: ["Hotaru", "https://hotaru.raskell.io"],
    kurumi: ["Kurumi", "https://kurumi.raskell.io"],
    manabi: ["Manabi", "https://manabi.raskell.io"],
    peace: ["The Art of Peace", "https://artofpeace.raskell.io"]
  };
  const rooms = new Set(["mascot", "reading", "map", "lexicon", "radar", "go"]);
  const language = location.pathname.match(/^\/(zh|ko)\//)?.[1];
  const thoughts = [
    ["spark", "One berry is a snack. Two berries and a line between them? Now you have a map.", "notes"],
    ["wonder", "If we both reach for the last plum, who gets the next turn?", "games"],
    ["spark", "I buried a note about where I buried my notes.", "memory"],
    ["heart", "Which two things did you notice today that belong on the same page?", "notes"],
    ["wonder", "If you remember every wrong turn, how do you choose the next one?", "memory"],
    ["heart", "I would lend you my bookmark. Unfortunately, it is also my hat."],
    ["wink", "People call me a raccoon. I am a raccoon dog. The difference is about eight disguises.", "mascot"],
    ["wink", "The little robot in the corner of every page is me. Please keep it quiet. The tail gives it away anyway.", "mascot"],
    ["still", "Two cousins of mine stand outside a shop in Shigaraki, in clay, with a hat and a sake bottle. They never take a break.", "mascot"],
    ["page", "Bashō heard a frog jump into an old pond and wrote three lines about it. I jumped in after the frog and wrote nothing.", "languages"],
    ["still", "Once a year, at four in the morning, Basel turns off its lights and waits for the drums. I am a light sleeper.", "languages"],
    ["breeze", "In Basel the river is the main street. Nobody has ever been stuck in traffic floating downstream.", "basel"],
    ["wonder", "A town around a clock tower, getting ready for its carnival, with something enormous hanging over it. Basel, or Termina?", "basel"],
    ["page", "Erasmus had his Greek New Testament printed in Basel in 1516. I left a pawprint on the paper mill wall. Less influential.", "basel"],
    ["spark", "Nietzsche was a professor in Basel at twenty-four. At twenty-four days old I had only mastered the nap.", "basel"],
    ["heart", "Ten ThinkPads on one shelf. I asked which is the favourite. The X220 pretended not to hear.", "tools"],
    ["gear", "The Happy Hacking Keyboard has no arrow keys. I move around by thinking very hard about the direction.", "tools"],
    ["spark", "The first Linux came on a CD a school friend burnt at home. Some of the best software arrives in a friend's handwriting.", "tools"],
    ["page", "They say a monad is like a burrito. I checked my lunch. It is not a monad. It is a persimmon.", "haskell"],
    ["still", "A show that has run a hundred days can expect a hundred more. I have napped in this clearing for a hundred days. Draw your own conclusions.", "lindy"],
    ["spark", "A model that has to predict the world has to compress it. I compressed the whole autumn into one persimmon.", "compression"],
    ["glow", "Own the source, rent the sinks. My source is the hollow under the roots. The sinks are wherever I leave footprints.", "source"],
    ["breeze", "Mise ate the Makefile. For once, nobody suspected the tanuki.", "mise"],
    ["sleep", "I stopped consuming and started building. Today I built a nap. It is in early access.", "consuming"],
    ["wonder", "The radar has rings: rely on, build with, try, watch, let go. I would like the same rings for snacks.", "radar"],
    ["page", "The lexicon says where each word came from and who said it first. My words came from the wind and my grandmother.", "lexicon"],
    ["spark", "Every link on this site is a line on the map. I have been walking along lines all day and calling it a stroll.", "map"],
    ["heart", "The reading log says reading, next, backlog. My pile says snack, nap, later.", "reading"],
    ["wonder", "Kurumi means walnut. Somewhere a squirrel has a second brain, offline first, and I am a little jealous.", "kurumi"],
    ["glow", "Hotaru means firefly. The ones in the browser are a dish of simulated neurons playing Pong. They beat me at dusk.", "hotaru"],
    ["wink", "There is a war game where raccoons and badgers fight over thickets and creeks. My cousins asked me to be the spy. Naturally.", "paw"],
    ["drop", "Rainbow River keeps a log of every fish you catch. I keep a log of every fish that got away. Mine is longer.", "rainbow"],
    ["gear", "Kishi plays shogi on your own device, even offline. Good. I prefer to lose without witnesses.", "kishi"],
    ["page", "Manabi trains reading, listening and recall separately. I train eating, napping and recalling where the berries are.", "manabi"],
    ["heart", "The Art of Peace is a short book on living together without thinking alike. The fox and I are still on chapter one.", "peace"],
    ["wonder", "Before any page loads, someone asks the way, someone shakes hands, and someone agrees to wait their turn. The web is good manners.", "web"]
  ];
  // Each borrowed shape has a feeling, two oblique clues for the guess, and thoughts for the album, each with a page.
  const voices = {
    kettle: { mood: "steam", clues: ["I was perfectly calm until someone put this problem on the boil.", "Give me another minute. My best arguments arrive in a cloud."], lines: [
      ["I reheated yesterday’s argument. It still tastes like yesterday.", "memory"],
      ["Four terminal panes, an agent in each. I whistle when one of them is done.", "zookeeper"],
      ["Hot water, a few leaves, and patience. Most good protocols are tea.", "web"]] },
    lantern: { mood: "glow", clues: ["I feel braver when I can see just the next step.", "Something in the dark has been reading over my shoulder."], lines: [
      ["A good link lights one more step. Who needs to see the whole forest?", "notes"],
      ["Stone lanterns by every creek, fireflies over the Katsura river. I have never felt so outnumbered.", "traveller"],
      ["A lantern shows you the next step. The map shows you all of them. I am the modest option.", "map"]] },
    flask: { mood: "drop", clues: ["I feel lighter every time I have company.", "There is enough to go round if we settle whose turn it is."], lines: [
      ["Pouring for everyone is easy. Deciding who pours next takes a whole board game.", "games"],
      ["In Osaka the shop says maido ōkini: thanks, as always. I say it at every refill.", "languages"],
      ["Sixteen agents at one table and a single flask. Somebody has to be the manager.", "sixteen"]] },
    stone: { mood: "still", clues: ["I have been considering your question since the path was a river.", "Silence is my favourite unit of time."], lines: [
      ["I forgot the river. The river left its argument in my shape.", "memory"],
      ["I have lasted a very long time, so I expect to last a very long time more. Ask Lindy.", "lindy"],
      ["Before paper, people carved hieroglyphs into my cousins. Stones keep some of the oldest notes.", "scripts"]] },
    hat: { mood: "breeze", clues: ["I worry about the traveller who left me in the rain.", "I prefer a change of weather to a change of head."], lines: [
      ["Take a thought for a walk. I will mind the rain.", "notes"],
      ["Hong Kong, San Francisco, Tel Aviv. Three cities that feel like home. A hat feels at home on any head.", "home"],
      ["Under the Andes stands a temple with nine sides. Nine, like the disguises, if you count the robot.", "home"]] },
    book: { mood: "page", clues: ["I feel rather overlooked when everyone praises my cover.", "Someone folded my corner. I am trying to take it as affection."], lines: [
      ["A margin is a fine place to introduce two ideas that have never met.", "notes"],
      ["Taleb gave the reader one phrase that stayed: skin in the game. I am a book. I have spine in the game.", "skin"],
      ["There is a chart of the twenty greatest novels on this site. I am not on it. I am taking it calmly. Mostly.", "novels"]] },
    daruma: { mood: "heart", clues: ["Gravity keeps proposing the same experiment. So do I.", "One more wobble. I have a very patient ambition."], lines: [
      ["Failure is much easier to study when you get another turn.", "games"],
      ["Fall down seven times, get up eight. One more than the fox, again.", "mascot"],
      ["An engine that plays itself loses to itself over and over, and sits up a little wiser each time. I know the feeling.", "selfplay"]] },
    fox: { mood: "wink", clues: ["Count my tails again. I enjoy a replication study.", "I promise everything except a reliable first impression."], lines: [
      ["Two witnesses saw two different tails. Shall we compare their notes?", "memory"],
      ["The saying gives me seven disguises and the tanuki eight. I have filed an appeal.", "mascot"],
      ["The lexicon credits whoever named a word first. A trickster's worst enemy is a footnote.", "lexicon"]] },
    robot: { mood: "gear", clues: ["My ears passed inspection. The tail is still in review.", "I scheduled spontaneity for noon. I am nervous about being late."], lines: [
      ["Two processes requested the last berry. My lock is a very small paw.", "games"],
      ["I am the companion in the corner of every page. Press the slash key and I search for you. Please do not poke the ears.", "mascot"],
      ["An agent with a shell is code execution with a friendly face. That is my face. It is friendly.", "root"]] }
  };
  // A taste of the season.
  const tastes = {
    ...Object.fromEntries(Object.entries(foods).map(([id, [, line]]) => [id, [line]])),
    berry: ["Peer review tastes better with a snack.", "Same colour, same taste, every time. Berries are content-addressed."],
    plum: ["Peer review tastes better with a snack.", "Blossom in spring, plums by summer. Patience is a slow way of eating."],
    persimmon: ["Peer review tastes better with a snack.", "A ripe persimmon is a lesson in waiting. An unripe one is a lesson in regret."],
    yuzu: ["My hypothesis was sour. So was my evidence."],
    apple: ["Did you hear that crunch? I think the crow heard it too."],
    pear: ["A drop of pear juice went all the way to my elbow."],
    chestnut: ["I chased this chestnut halfway down the hill."],
    bamboo: ["Yesterday that was a bump in the path. Today, lunch."],
    mushroom: ["It grew its own little hat. I like that in a snack."]
  };
  let spokenForm = null, guessing = false, thoughtIndex = 0;
  function costume(id, mode, arriving = false) {
    const voice = voices[id];
    if (!voice) return;
    // A guess cycles the two clues; a replay starts with the thoughts and then goes round everything.
    const pool = mode === "guess" ? voice.clues.map(line => [line]) : [...voice.lines, ...voice.clues.map(line => [line])];
    if (arriving || spokenForm !== id || guessing !== (mode === "guess")) thoughtIndex = 0;
    else thoughtIndex = (thoughtIndex + 1) % pool.length;
    spokenForm = id;
    guessing = mode === "guess";
    const [line, note] = pool[thoughtIndex];
    say(voice.mood, line, mode === "guess" ? null : note || null);
  }

  // A friend brings a few things to talk about. Each visit offers two the tanuki has not talked about yet,
  // and the next visit opens with what came of the last one.
  // A topic: [reply label, what the friend says, the page it links, how the friend greets you next time].
  const friends = {
    ...window.RaskellTrails.friends,
    shisa: {
      picnic: "The shisa sets a speck by the gate. The snail has a place at lunch again.",
      postcard: { place: "The gate at closing time", note: "gate",
        text: "The snail came back for her umbrella. I had been standing under it all afternoon. Next time you visit, duck under the mushroom by the latch." },
      name: "Shisa",
      hello: "Tanuki! There you are. Mind the snail on the threshold. I have been holding the gate for her since breakfast.",
      topics: [
        ["Sit with the snail", "She has moved the length of one whisker. Tea? We have time.", "gate", "Our snail made it through. I gave her the afternoon off."],
        ["Practice a welcome", "One paw up, one eyebrow down. There. A warm welcome with excellent security.", "gate", "I tried your wave at the gate. Even the postman waved back."],
        ["Ask about Okinawa", "My family guards the roofs of Okinawa. The islands were a kingdom of their own until 1879, and between us, the roofs still are.", "home", "I told the roof shisa about you. They want to know if you can turn into a roof tile."],
        ["Talk about proxies", "I stand between the road and the house and decide who comes in. Zentinel does the same for the web, with explicit rules instead of whiskers.", "zentinel", "I wrote my gate rules down, like Zentinel. No hidden defaults. The snail approves."],
        ["Learn the handshake", "First you ask the way, then you shake hands, then you agree on a secret nobody else can hear. That is the web saying hello.", "web", "The postman and I now shake hands before every letter. It takes longer. It is much safer."],
        ["Ask who knocks", "A person, a crawler, and an agent, all at the same door. Three kinds of reader. I give each of them the page they can read.", "readers", "The agent came back. It read everything, took nothing, and said thank you in JSON."],
        ["Check the locks", "Somebody's agent asked me for root today. I gave it a sandbox, a snack, and a very small key.", "root", "The agent in the sandbox sent me a poem. It was a shell script. I did not run it."]
      ]
    },
    crabs: {
      picnic: "The crabs pass your share from claw to claw. It reaches you with a tiny shell for a spoon.",
      postcard: { place: "Low tide picnic", note: "rainbow",
        text: "Tanuki, we drew the fish for our river log. By the time we found a pencil for its tail, the tide had given us an entirely different fish. Both are on the back." },
      name: "Shore crabs",
      hello: "Tanuki! We brought a picnic from the beach. Who has the blanket? Oh. We all brought spoons.",
      topics: [
        ["Spread out a leaf", "A table for six! Seven, if the smallest of us sits in the jam.", "busy", "We still set an extra place on the blanket for you."],
        ["Walk home sideways", "Left, left, left. We have been going in a circle. Lovely scenery, though.", "busy", "We tried your sideways parade on the beach. The gulls joined in."],
        ["Ask about the coral", "Sango means coral. A reef has a thousand doors, and someone has to check every one of them for a slow answer. Us, mostly.", "sango", "We checked the whole reef again. One door had a bad certificate. We gave it a stern look."],
        ["Count the islands", "An archipelago is many small islands agreeing to be one place. Archipelag.io does it with computers. We do it with picnic blankets.", "archipelag", "We named our blankets after islands. Nobody can find the jam now, but the map is lovely."],
        ["Watch the tide", "Ushio means tide. It comes back the same way every time, so you can replay it and see what it does to your sandcastle.", "ushio", "We replayed yesterday's tide. Same wave, same castle, same collapse. Very reassuring."],
        ["Organise the picnic", "Sixteen of us, one blanket, no plan. We learned more about management in an afternoon than from any book.", "sixteen", "We tried having a manager this time. He walked sideways too, but with more authority."],
        ["Go fishing", "There is a river with a log of every fish anyone has caught. We are not in it. We are crabs. We are filing a complaint.", "rainbow", "Still not in the fish log. We started a crab log. It has us in it."],
        ["Float down the Rhine", "We heard of a city where everyone floats down the river in summer and climbs out on the steps of the old town. Sideways, we assume.", "basel", "We floated past the old town. Someone waved from a little bathhouse, so we waved every claw we have."]
      ]
    },
    moth: {
      picnic: "The moth sits on the edge of your leaf like a footnote, quietly keeping you company.",
      postcard: { place: "The paper mill", note: "basel",
        text: "This card came from the mill in Basel. Hold it up to the lamp and you can see where my wing rested while the sheet was wet. That corner is especially soft." },
      name: "Footnote moth",
      hello: "I saw your lamp from the ridge, Tanuki. May I read over your shoulder again?",
      topics: [
        ["Share a bookmark", "A pear leaf! Now even with the lamp out I can find our page by smell.", "notes", "I kept our place. Page nine still smells faintly of pear."],
        ["Count stars together", "Let us draw the ones above this roof. Leave a little space for the fireflies.", "notes", "I found two stars missing from our map. One turned out to be a firefly."],
        ["Read the endnotes", "One novel, close to four hundred endnotes, and some of the best scenes are hiding at the back. So am I, usually.", "jest", "I reached the last endnote. It sent me back to the beginning. I was delighted."],
        ["Browse the shelves", "Reading, next, backlog, set aside. My shelf has one more: nibbled. I keep that one private.", "reading", "I nibbled nothing on the shelves this time. Almost nothing. The margins were very tempting."],
        ["Look up a word", "The lexicon says where each word came from and who named it first. I like a word that remembers its parents.", "lexicon", "I found a word two people named years apart. The lexicon calls it sharpened. I call it romance."],
        ["Follow a light", "Fireflies over the Katsura river, stone lanterns by every creek. Some lights are for moths, and some are for remembering.", "traveller", "I met a firefly that plays Pong in a browser. Hotaru, it is called. It beat me twice."],
        ["Visit the paper mill", "In Basel a canal was turned to papermaking in 1453. Every page I ever loved started as river water somewhere.", "basel", "I went back to the paper mill and watched a sheet being made. I did not eat it. Mostly."],
        ["Talk about type", "Geist is German for ghost. I flew all over this site looking for it, and it was only the letters.", "typefaces", "I found the italics. Computer Modern, like old mathematics papers. I read them very slowly, out of respect."]
      ]
    },
    gopher: {
      picnic: "The gopher pops up through the picnic leaf. Lunch now has its own front door.",
      postcard: { place: "Under the fork in the path", note: "map",
        text: "I dug a tunnel to the little dot on my map. The dot was a crumb. I ate it and drew the tunnel in its place. Come by for lunch and bring another landmark." },
      name: "Go Gopher",
      hello: "Tanuki! I dug a shortcut to your clearing. It comes out under this very bush. I owe the bush an apology.",
      topics: [
        ["Try the acorn channel", "Put an acorn in this end. I'll catch it at the other end. Wait until you hear my paws!", "busy", "Your acorn came through. So did three more. I think the squirrels found our channel."],
        ["Unroll the tunnel map", "This dot is the kitchen. This other dot is also the kitchen. I drew the map before I noticed I'd walked in a circle.", "map", "I rubbed out the second kitchen. Now there's room on the map for your nest."],
        ["Tidy the signposts", "I ran gofmt on my tunnel signs. Every arrow lines up. The one pointing into the pond worries me.", "go", "I turned the pond sign around. A very damp frog came by to thank us."],
        ["Put the kettle on", "You watch the kettle. I'll fetch the cups. Whoever finishes first gets to sit on the warm stone.", "games", "I found a stone wide enough for both of us. Shall we put the kettle on again?"],
        ["Sketch the Gopher", "Renee French drew my ears like this. Hold still, Tanuki. Let me try yours.", "gopherArt", "I put your portrait above my burrow door. Everyone knows whose ears they are."],
        ["Mark the fork", "I leave a pebble at each fork. If I drop the lunch basket, I can pick up where I left off.", "workflow", "Your pebble was right where we left it. The basket was there too. Only the plum was missing."]
      ]
    },
    crow: {
      picnic: "The crow pins its share under one foot and taps it twice for luck.",
      postcard: { place: "The top of the pine", note: "map",
        text: "From this branch I can see the bend in the path, your straw nest and one orange ear. I marked all three on the map. Please keep that ear still until the ink dries." },
      name: "Hill crow",
      hello: "Hold out your paw, Tanuki. I brought you something shiny. Careful, it still thinks it's a snail.",
      topics: [
        ["Inspect the treasure", "See that stripe? I've flown over rivers that look just like it.", "notes", "The shell walked off my shelf. I've left a gap in case it walks back."],
        ["Look down from the pine", "From the top branch your path looks like a bent twig. Your nest is the knot in it.", "map", "I found your nest from the air today. I followed the knot."],
        ["Crack a chestnut", "Steady it with one paw. I'll tap here. Oh, that's the stone. No wonder lunch is taking so long.", "tools", "I brought the right chestnut this time. I tasted it first. Half of it, actually."],
        ["Hide a button", "Under the third root. Say it back to me? Good. Now two of us can forget.", "memory", "Third root! I remembered in the middle of the night. Sorry for the cawing."]
      ]
    },
    frog: {
      picnic: "The frog sets a crumb aside for the ferry passenger.",
      postcard: { place: "The reed landing", note: "rainbow",
        text: "My leaf ferry has a timetable now. One trip when the big drop falls, another when the reed springs back. The ants are always early. I saved you the broadest leaf." },
      name: "Tree frog",
      hello: "Tanuki, would you listen to this puddle? The big drops go plonk and the little ones go pip.",
      topics: [
        ["Launch a leaf boat", "That curled edge makes a good bow. I'll sit at the stern. Push when I tuck my toes in.", "map", "We made it to the far bank. An ant asked when the next ferry leaves."],
        ["Write down the rain", "One reed for a long plonk, one seed for a pip. There. Now we can play the shower again.", "notes", "I played our rain song at dusk. Three frogs sang the puddle part."],
        ["Hop the stepping stones", "Pick my next stone and I'll pick yours. Hmm. I forgot your paws are bigger.", "games", "I found a flatter stone for you. I tested it with four feet at once."],
        ["Name the little pool", "I call it Deep Water. You call it Wet Toes. We should both sign the map.", "lexicon", "The new sign says Wet Toes above the water and Deep Water below it."]
      ]
    },
    mouse: {
      picnic: "The mouse wraps half in a leaf. Tomorrow's breakfast fits under one arm.",
      postcard: { place: "The pantry shelf", note: "kurumi",
        text: "I wrote down every place I hid a seed this winter. Under the last jar I found a much older list, in my own handwriting, and one perfectly good sunflower seed. Tea tomorrow?" },
      name: "Field mouse",
      hello: "Is there a dry corner under your pack? I have a crumb here I'd rather keep crisp.",
      topics: [
        ["Split a rice cracker", "One half for you, one half for me. The bit that fell between us is tomorrow's breakfast.", "games", "Breakfast was right where we left it. You even put a leaf over it."],
        ["Line the nest", "Dry grass at the bottom, thistledown on top. Press here with one finger. See how it springs back?", "home", "I slept so well in that lining that a whole beetle walked over me."],
        ["Count the seed jars", "Five jars, six lids. I sat on this problem all morning. Oh. Here's the sixth jar.", "memory", "Six jars and six lids today. I sit on a stone now, just in case."],
        ["Follow the whisker trail", "The fence is one whisker away all the way home. In the dark that matters more than the moon.", "map", "I knew it was your paw beside the fence. The wood never tickles back."]
      ]
    },
    python: {
      picnic: "The python curls around the picnic. Nothing rolls down Market Lane today.",
      postcard: { place: "One long line", note: "scripts",
        text: "I practised writing my name in the soft mud. The first letter went beautifully. To see the rest I had to turn around, and now it says S twice." },
      name: "Python",
      hello: "Morning, Tanuki. Mind the blue loop by your foot. That's still me.",
      topics: [
        ["Count a word", "Try len('tanuki'). Six! I'd count on my fingers, but here we are.", "pythonGuide", "I tried len('ssss'). Four letters. You would not believe how long I can make them sound."],
        ["Unpack the picnic", "Plum, pear, persimmon. Three fruits, three names. That last bump under the cloth is my tail.", "pythonGuide", "I packed my tail separately today. The pears have more room."],
        ["Indent the tracks", "Four little steps in from the margin, please. I like to see which pawprints belong to the loop.", "scripts", "The centipede tried our indentation lesson. The whole path is indented now."],
        ["Whisper a line of Python", "I like print('hello'). One line and the whole burrow knows I'm home.", "lexicon", "The burrow answered hello. Three voices, then a fourth from inside the teapot."]
      ]
    },
    puffy: {
      picnic: "Puffy blows a single bubble of thanks. It drifts past the pier with your reflections inside.",
      postcard: { place: "The shell bandstand", note: "bsdSongs",
        text: "The clams shut on the downbeat. I come in a beat later, once the bubbles reach the surface. If you listen from the bank we sound exactly on time." },
      name: "Puffy",
      hello: "Puffy from OpenBSD, arriving by bubble. May I moor at that blade of grass?",
      topics: [
        ["Hum a release song", "You tap the shell. I'll do the low notes. Give me a moment to fill up on bubbles.", "bsdSongs", "We tried our song at the reef. The clams kept excellent time."],
        ["Mind the tide gate", "When the tide rises, lift that little twig. The water can come in and my picnic stays dry.", "gate", "The gate worked. Even the crumbs stayed dry. The water had to bring its own lunch."],
        ["Patch the bubble", "See that little leak? A dab of pine sap should hold until I get back to the shore.", "tools", "Your patch held all the way home. It smells of pine at the bottom of the sea now."],
        ["Draw the spines", "Start with the outline. Leave room at the edges. I get a little rounder when people draw me.", "notes", "I hung your drawing in the cabin. It nearly fills the porthole."]
      ]
    },
    tux: {
      picnic: "Tux slides over to make room. One flipper keeps your picnic leaf from slipping between the slats.",
      postcard: { place: "A seat on the ice", note: "reading",
        text: "I took the reading pile out on the ice. The wind turned the pages faster than I could read, so I sat on the index. There is room beside me if you bring a cushion." },
      name: "Tux",
      hello: "Tux here. I followed the Linux penguin tracks on your sign. Halfway up the hill I realised they were mine.",
      topics: [
        ["Make room on the log", "Yes, both yellow feet have to fit. There. A perfectly good bench with a tanuki at one end.", "linux", "I brought a smooth pebble for the short end of our bench. No more wobble."],
        ["Sort the pebbles", "Small to large, please. The last one belongs at the far end. Oh. That's my foot.", "scripts", "I sorted the beach. One wave and I have a whole new afternoon's work."],
        ["Slide down the bank", "Flippers flat, feet forward. If anyone asks, we meant to land in the leaves.", "games", "I still have a maple leaf behind my flipper. Best hill I've tried all year."],
        ["Read over a shoulder", "I'll hold the book open with a flipper. You turn the pages. Corners are a bit beyond me.", "reading", "I kept our place with a feather. For a moment I forgot it was still attached."]
      ]
    }
  };
  const neighbours = Object.keys(friends);
  const between = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
  function drawFriend(previous) {
    const pool = places[state.place].locals;
    const choices = pool.filter(id => id !== previous);
    return choices[between(0, choices.length - 1)];
  }
  const emptyGround = { fruit: null, leaf: null, fruitAt: 0, leafAt: 0, fruitLandsAt: 0, leafLandsAt: 0, fruitPlace: 1, leafPlace: 1, bushAt: 0, nextFriend: null, postcard: null,
    specialtyReady: false, refillAt: 0, wetUntil: 0 };
  const fresh = () => ({ ...emptyGround, place: "home", grounds: {}, bag: {}, memories: {}, talked: {}, visit: null, ferry: "home", button: null, lastFriend: null });
  const quantity = (n, limit) => Number.isInteger(n) && n >= 0 && n <= limit;
  let state = fresh(), held = null, timer, landingTimer, active = false;
  let speechUntil = 0, nextThought = 0, lastThought = -1;
  // Let the reader linger over a bubble while its unlinked text passes clicks through.
  let mouse;
  room.addEventListener("pointermove", event => {
    mouse = event.pointerType === "mouse" ? { x: event.clientX, y: event.clientY } : null;
  });
  room.addEventListener("pointerleave", () => { mouse = null; });
  function readingBubble() {
    if (speech.hidden || !mouse) return false;
    const box = speech.getBoundingClientRect();
    return mouse.x >= box.left && mouse.x <= box.right && mouse.y >= box.top && mouse.y <= box.bottom;
  }

  function linkTo(link, id) {
    link.hidden = !id;
    if (id) {
      const [title, path] = notes[id];
      link.href = language && rooms.has(id) ? "/" + language + path : path;
      link.target = "_blank";
      link.rel = "noopener";
      link.title = T("Opens in a new tab");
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
    speech.parentElement.toggleAttribute("data-has-text", Boolean(line));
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
  function muse() {
    if (Math.random() < 0.35) return say("heart");
    lastThought = (lastThought + between(1, thoughts.length - 1)) % thoughts.length;
    const [icon, line, note] = thoughts[lastThought];
    say(icon, line, note, true);
  }
  function count(id) {
    if (id === "button") return Number(state.button === "carried");
    return id === "berry" ? game.berries() : state.bag[id] || 0;
  }
  function change(id, n) {
    if (id === "berry") game.addBerries(n);
    else state.bag[id] = count(id) + n;
  }
  function drawPouch() {
    if (held && !count(held)) held = null;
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
      const full = id !== "button" && !hasSpace(id);
      slot.toggleAttribute("data-full", full);
      slot.style.setProperty("--quantity", n);
      slot.lastElementChild.textContent = n;
      slot.disabled = id === "button" || room.dataset.activity !== "care";
      slot.setAttribute("aria-pressed", String(held === id));
      slot.title = full ? fullLabel(id) : T(name) + " × " + n;
      slot.setAttribute("aria-label", slot.title);
    }
    refreshPouchFilter();
    stock.textContent = total;
    putAway.hidden = !held;
    if (held) putAway.textContent = T("Put away {item}").replace("{item}", T(names[held]));
    heldIcon.hidden = !held;
    if (held) {
      heldIcon.dataset.icon = held;
      heldIcon.setAttribute("role", "img");
      heldIcon.setAttribute("aria-label", T("Offer {item}").replace("{item}", T(names[held])));
    }
    animal.setAttribute("aria-label", held ? T("Offer {item}").replace("{item}", T(names[held])) :
      T(room.hasAttribute("data-resting") ? "Wake up" : room.dataset.activity === "guess" ? "Touch the disguise" :
        game.currentForm() === "robot" ? "Talk to the robot" : game.currentForm() ? "Touch the disguise" : "Pet the tanuki"));
  }
  function describe(el, label) {
    el.dataset.label = label;
    el.setAttribute("aria-label", label);
  }
  function drawField() {
    clearTimeout(landingTimer);
    const now = Date.now();
    let nextLanding = Infinity;
    for (const slot of ["fruit", "leaf"]) {
      const id = state[slot], el = spots[slot];
      const landsAt = state[slot + "LandsAt"];
      el.hidden = !id || landsAt > now;
      el.dataset.place = state[slot + "Place"];
      if (!id) { delete el.dataset.icon; continue; }
      el.dataset.icon = id;
      el.dataset.arrival = arrivalOf(id);
      el.dataset.duration = arrivals[el.dataset.arrival];
      el.dataset.landsAt = landsAt;
      if (landsAt > now) nextLanding = Math.min(nextLanding, landsAt);
      describe(el, T("Pick up {item}").replace("{item}", T(names[id])));
    }
    if (active && Number.isFinite(nextLanding)) landingTimer = setTimeout(drawField, nextLanding - now);
    const ready = state.bushAt <= Date.now();
    spots.bush.dataset.ready = String(ready);
    spots.bush.toggleAttribute("data-postcard", !!state.postcard);
    describe(spots.bush, T(state.postcard ? "Read the postcard in the bush" : ready ? "Investigate the rustling bush" : "Listen to the bush"));
    describe(spots.bed, T(room.hasAttribute("data-resting") ? "Wake up" : "Rest in the straw nest"));
    describe(spots.sign, T("Follow the signpost"));
    const local = discoveries[state.place];
    describe(spots.scenery, T(local.play));
    describe(spots.counter, state.specialtyReady ? T("Pick up {item}").replace("{item}", T(names[local.food])) : T(local.inspect));
    specialtyIcon.dataset.icon = local.food;
    specialtyIcon.hidden = !state.specialtyReady;
    spots.counter.toggleAttribute("data-ready-to-pick", state.specialtyReady);
    drawLandmark();
    drawPouch();
  }
  function drawLandmark() {
    const labels = { lake: "Inspect the reed landing", shore: "Look in the tide pool", town: "Tend the brazier", home: "Follow the three-toed tracks" };
    spots.landmark.hidden = !state.place || (state.place === "home" && game.conditions()?.weather !== "Snow");
    if (!spots.landmark.hidden) describe(spots.landmark, T(places[state.place].feature?.action || labels[state.place]));
    room.toggleAttribute("data-local-memory", game.hasOuting(state.place));
    room.toggleAttribute("data-sea-glass", game.hasOuting("glass"));
    room.toggleAttribute("data-crow-straw", game.hasOuting("tracks"));
    updateNearby();
  }
  function foodInSeason() {
    const { season, weather, dark } = game.conditions();
    // A booked trip only affects the next spawn. Never replace a find already on the ground.
    if (needsPotato(game.bookmarkedStop())) return "potato";
    const [first, second] = places[state.place].harvest;
    if (Math.random() < .28) return places[state.place].harvest.at(-1);
    if (state.place === "lake") return weather === "Light rain" || weather === "Sunshower" || Math.random() < .38 ? first : second;
    if (state.place === "shore") return weather === "Breezy" || Math.random() < .55 ? first : second;
    if (state.place === "town") return weather === "Snow" || Math.random() < .55 ? first : second;
    if (state.place !== "home") return Math.random() < .5 ? first : second;
    if (weather === "Breezy") return season === "Autumn" || season === "Winter" ? "chestnut" : "plum";
    if (Math.random() < (weather === "Light rain" ? 0.58 : dark ? 0.38 : 0.22)) return "berry";
    const choices = seasonalFood[season];
    return choices[between(0, choices.length - 1)];
  }
  function arrive(slot, id, now) {
    state[slot] = id;
    state[slot + "Place"] = between(0, 2);
    state[slot + "LandsAt"] = reducedMotion.matches ? 0 : now + arrivals[arrivalOf(id)];
  }
  function tick() {
    if (!active || document.hidden) return;
    game.creditNap();
    const now = Date.now();
    let changed = false;
    const inClearing = room.dataset.activity === "care" && !room.matches("[data-menu], [data-map-open]");
    if (inClearing && !state.fruit && now >= state.fruitAt) {
      arrive("fruit", foodInSeason(), now);
      changed = true;
    }
    if (inClearing && !state.leaf && now >= state.leafAt) {
      arrive("leaf", state.leafAt && Math.random() < 0.10 ? "broad" : "leaf", now);
      changed = true;
    }
    if (changed || (spots.bush.dataset.ready === "false" && now >= state.bushAt)) {
      drawField();
      remember();
    }
    const mode = room.dataset.activity;
    if (game.busy() || !["care","guess","replay"].includes(mode) || speech.contains(document.activeElement) || readingBubble()) return;
    if (!speech.hidden && now >= speechUntil) speech.hidden = true;
    if (mode === "care" && !held && speech.hidden) game.wander();
    if (!room.hasAttribute("data-watching") && now >= nextThought && !held && !pouch.open && !nearby.open && !room.hasAttribute("data-menu") && !room.hasAttribute("data-resting")) {
      const form = game.currentForm();
      if (form) costume(form, mode);
      else if (mode === "care") muse();
    }
  }
  function ready(slot) {
    return state[slot] && state[slot + "LandsAt"] <= Date.now();
  }
  function hasSpace(id) {
    return count(id) < (id === "berry" ? 3 : 9);
  }
  function gatherable() {
    return ["fruit", "leaf"].filter(slot => ready(slot) && hasSpace(state[slot]));
  }
  function fullLabel(id) {
    return T("{item} full ({count})").replace("{item}", T(names[id])).replace("{count}", count(id));
  }
  function showFullStack(slot) {
    message(T("There is plenty in your pouch. Offer some to the tanuki."));
    openGroup(slot === "leaf" ? "leaves" : "snacks", state[slot]);
  }
  function pocket(slot) {
    const id = state[slot];
    game.effect(slot === "leaf" ? "leaf" : "pick");
    game.pocketItem(id, spots[slot]);
    change(id, 1);
    game.collect?.("items", id);
    state[slot] = null;
    state[slot + "At"] = Date.now() + (slot === "fruit" ? between(32, 65) : between(48, 94)) * 1000;
    return id;
  }
  // Store each find as soon as the tanuki reaches it. Leave the current offer alone.
  this.gather = () => {
    if (game.busy() || habitat.hidden) return;
    const available = gatherable();
    nearby.open = false;
    nearby.querySelector("summary").focus({ preventScroll: true });
    if (!available.length) {
      const full = ["fruit", "leaf"].find(ready);
      if (full) showFullStack(full);
      else message(T("Wait for something to land."));
      return;
    }
    const packed = {};
    game.whenAwake(() => game.gather(available, slot => {
      if (!ready(slot) || !hasSpace(state[slot])) return false;
      packed[slot] = T(names[pocket(slot)]);
      drawField();
      remember();
      return true;
    }, () => {
      message(packed.fruit && packed.leaf ?
        T("Packed {food} and {leaf}.").replace("{food}", packed.fruit).replace("{leaf}", packed.leaf) :
        T("Packed {item}.").replace("{item}", packed.fruit || packed.leaf));
      say("heart");
    }));
  };
  function pick(slot) {
    if (!ready(slot)) return;
    if (!hasSpace(state[slot])) return showFullStack(slot);
    const id = pocket(slot);
    held = id;
    drawField();
    message(T("Picked up {item}. Touch the tanuki to offer it.").replace("{item}", T(names[id])));
    if (id === "broad") say("spark", "A broad leaf! I can try a shape you have never seen.");
    else if (id === "leaf") say("breeze", "Small leaves remember familiar shapes. Broad ones let me improvise.");
    else say("heart");
    animal.focus({ preventScroll: true });
  }

  function inspectLandmark(opener) {
    const keepsake = (id, line) => { game.collect("outings", id); message(T(line)); };
    const feature = places[state.place].feature;
    if (feature) {
      const returning = game.hasOuting(state.place);
      keepsake(state.place, returning ? feature.again : feature.first);
      game.inspectPlace(state.place);
      if (state.place === "bus" && returning) game.openPaths(spots.landmark, opener);
    } else if (state.place === "home") {
      game.inspectPlace("home");
      if (game.hasOuting("tracks")) message(T("The crow left the nest warm and dry."));
      else keepsake("tracks", "The prints lead to the nest. Someone tucked dry straw under the rim. A black feather gives the crow away.");
    } else if (state.place === "shore") {
      game.inspectPlace("shore");
      if (game.conditions().weather === "Sunshower") keepsake("rainbow", "Sunlit drops make a tiny rainbow over the pool. You can see the hermit crab through its seven colours.");
      else if (!game.hasOuting("glass")) keepsake("glass", "A hermit crab tries on a striped shell and marches off in it. A piece of sea glass lies underneath.");
      else message(T("The gecko points out the little claw marks where the shell used to be."));
    } else if (state.place === "town") {
      game.inspectPlace("town");
      if (!count("potato")) return message(T("The coals are ready. Look for a sweet potato on the market lane and bring it here."));
      if (count("roast") >= 9) return message(T("Make room in your pouch first."));
      change("potato", -1); change("roast", 1); held = "roast";
      game.collect("items", "roast");
      keepsake("roast", "The cat rolls your sweet potato through the coals. The skin splits and golden steam curls out.");
    } else if (state.place === "lake") {
      if (game.sailing()) return;
      game.inspectPlace("lake");
      if (state.ferry === "across") return message(T("The ant is packing a picnic on the far bank. Visit the lake again for the return crossing."));
      if (state.ferry === "waiting") {
        if (count("crumb") >= 9) return message(T("Make room in your pouch first."));
        change("crumb", 1); held = "crumb"; state.ferry = "home";
        game.collect("items", "crumb");
        keepsake("ferry", "The ferry comes home. The ant unloads a picnic crumb as big as its head.");
        game.sail(true);
      } else {
        const leaf = count("leaf") ? "leaf" : "broad";
        if (!count(leaf)) return message(T("The frog taps the empty landing. A fallen leaf from your pouch would make a fine ferry."));
        change(leaf, -1); if (held === leaf && !count(leaf)) held = null;
        state.ferry = "across"; game.sail(false);
        message(T("A drop hits the water. The frog gives the leaf a push and the ant sails across."));
      }
      room.dataset.ferry = state.ferry;
    }
    drawField();
    remember();
  }
  function touchScenery(slot) {
    const local = discoveries[state.place], now = Date.now(), playing = slot === "scenery";
    speech.hidden = true;
    game.touchScenery(slot);
    game.effect(local.sounds[playing ? 0 : 1]);
    if (playing) {
      const sky = game.conditions();
      const rainy = ["Light rain", "Sunshower"].includes(sky.weather);
      const waiting = now < state.refillAt;
      const available = (!local.outing || game.hasOuting(local.outing)) &&
        (!local.periods || local.periods.includes(sky.period)) && (!local.afterRain || rainy || now < state.wetUntil);
      if (!waiting && available) state.specialtyReady = true;
      if (state.specialtyReady) message(T(local.response));
      else message(T(waiting ? "Another helping will be ready in a little while." : local.clue));
    } else if (state.specialtyReady) {
      if (!hasSpace(local.food)) {
        message(T("Make room in your pouch first."));
        openGroup("snacks", local.food);
        return;
      }
      game.pocketItem(local.food, spots.counter);
      change(local.food, 1);
      held = local.food;
      game.collect("items", held);
      state.specialtyReady = false;
      state.refillAt = now + 120000;
      message(T("Picked up {item}. Touch the tanuki to offer it.").replace("{item}", T(names[held])));
      animal.focus({ preventScroll: true });
    } else {
      message(T(now < state.refillAt ? "Another helping will be ready in a little while." : local.clue));
    }
    drawField();
    remember();
  }
  function encounter(opener) {
    game.effect("bush");
    game.shakeBush();
    if (state.postcard) {
      const sender = state.postcard;
      state.postcard = null;
      game.collect("postcards", sender);
      drawField();
      game.readPostcard(sender, opener);
      return;
    }
    if (Date.now() < state.bushAt) {
      message(T("A few leaves stir. Your friends are out on the path."));
      return;
    }
    const friend = state.nextFriend;
    state.lastFriend = friend;
    state.nextFriend = drawFriend(friend);
    const packed = Object.hasOwn(tastes, held) && count(held) ? held : null;
    state.visit = { friend, last: state.memories[friend] ?? null, reply: null, offer: offerFor(friend), packed };
    game.collect?.("friends", friend);
    game.meet(friend, paintVisit);
    remember();
  }
  // Offer an unheard topic first. When one remains in the cycle, pair it with an older story.
  function offerFor(friend) {
    const all = friends[friend].topics.map((_, i) => i);
    if (all.length === 2) return state.memories[friend] === 0 ? [1, 0] : all;
    let talked = (state.talked[friend] || []).filter(i => all.includes(i));
    if (all.every(i => talked.includes(i))) talked = [];
    state.talked[friend] = talked;
    const open = all.filter(i => !talked.includes(i) && (talked.length || i !== state.memories[friend]));
    const first = open.find(i => !game.heardStory(friend, i)) ?? open[0];
    const rest = open.length > 1 ? open.filter(i => i !== first) : all.filter(i => i !== first && i !== state.memories[friend]);
    const unheard = rest.filter(i => !game.heardStory(friend, i));
    const pool = unheard.length ? unheard : rest;
    return [first, pool[between(0, pool.length - 1)]];
  }
  function replyButton(label, value, parent = replies) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = T(label);
    button.dataset.reply = value;
    parent.append(button);
    return button;
  }
  // Sharing one snack opens the other offered story, in either order.
  function availableStories(visit) {
    if (visit.reply === null) return visit.offer;
    if (!visit.snack || visit.firstReply !== undefined) return [];
    return visit.offer.filter(index => index !== visit.reply);
  }

  const stories = document.createElement("button");
  stories.type = "button";
  stories.className = "clearing__stories";
  const pageIcon = document.createElement("i");
  pageIcon.className = "field-icon";
  pageIcon.dataset.icon = "page";
  pageIcon.setAttribute("aria-hidden", "true");
  const closeStories = document.createElement("button");
  closeStories.type = "button";
  closeStories.textContent = T("Close");
  closeStories.hidden = true;
  visitCard.before(stories, closeStories);

  // Rereading changes only the visible dialogue. The live offer and rewards stay intact.
  this.closeStories = () => {
    if (!state.visit || stories.getAttribute("aria-expanded") !== "true") return false;
    paintVisit();
    stories.focus();
    return true;
  };
  closeStories.addEventListener("click", this.closeStories);
  stories.addEventListener("click", () => {
    if (!state.visit || game.busy() || this.closeStories()) return;
    const { friend, reply, last } = state.visit;
    const topics = friends[friend].topics;
    stories.setAttribute("aria-expanded", "true");
    visitCard.hidden = true;
    closeStories.hidden = false;
    replies.replaceChildren();
    const choices = new Map();
    function read(index) {
      for (const [id, button] of choices) button.setAttribute("aria-pressed", String(index === id));
      chat.querySelector(".clearing__dialogue").textContent = T(topics[index][1]);
      linkTo(chat.querySelector("a"), topics[index][2]);
      game.effect("page");
    }
    topics.forEach(([label], index) => {
      if (!game.heardStory(friend, index)) return;
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = T(label);
      button.addEventListener("click", () => read(index));
      choices.set(index, button);
      replies.append(button);
    });
    const selected = choices.has(reply) ? reply : choices.has(last) ? last : choices.keys().next().value;
    read(selected);
    choices.get(selected).focus();
  });

  function paintVisit() {
    const { friend, last, reply } = state.visit;
    const guest = friends[friend];
    const speaker = chat.querySelector("strong");
    speaker.replaceChildren(game.friendPortrait(friend), T(guest.name));
    const heard = guest.topics.filter((_, index) => game.heardStory(friend, index)).length;
    const total = heard + "/" + guest.topics.length;
    stories.disabled = !heard || state.visit.show === "menu";
    stories.replaceChildren(pageIcon, total);
    stories.title = T("Stories heard");
    stories.setAttribute("aria-label", stories.title + " " + total);
    stories.setAttribute("aria-expanded", "false");
    closeStories.hidden = true;
    visitCard.hidden = !game.hasPostcard(friend);
    const greeting = friend === "mouse" && state.button === "carried"
      ? "This grass belt keeps slipping. I think my coat used to have a button here."
      : last === null ? guest.hello : guest.topics[last][3];
    const visit = state.visit;
    const local = discoveries[state.place];
    const specials = { clue: local.clue, menu: "Choose a snack to put on the leaf.", snack: guest.picnic,
      carried: "The crow drops a brass button into your paw. A loop of grey thread still hangs from it.",
      returned: "The mouse slips the button through its coat. The blade of grass holding it shut can go back to being a belt." };
    chat.querySelector(".clearing__dialogue").textContent = T(specials[visit.show] || (reply === null ? greeting : guest.topics[reply][1]));
    const shared = chat.querySelector(".clearing__shared-snack");
    shared.hidden = !visit.snack;
    if (visit.snack) {
      shared.querySelector("i").dataset.icon = visit.snack;
      shared.querySelector("span").textContent = T("Shared on the leaf · {item}").replace("{item}", T(names[visit.snack]));
    }
    replies.replaceChildren();
    if (visit.show === "menu") {
      const tray = document.createElement("div"), foods = document.createElement("div");
      tray.className = "clearing__picnic-tray";
      foods.className = "clearing__picnic-foods";
      foods.setAttribute("role", "group");
      foods.setAttribute("aria-label", T("Choose a snack to put on the leaf."));
      foods.addEventListener("keydown", event => navigateItems(event, foods));
      tray.append(foods);
      replies.append(tray);
      const snacks = Object.keys(tastes).filter(id => count(id));
      // Keep a packed treat first, then suggest new tastes from this stop.
      const score = id => (game.sharedBefore(friend, id) ? 2 : 0) + (origins[id] === state.place ? 0 : 1);
      const ordered = new Set([visit.packed, ...snacks.sort((a, b) => score(a) - score(b))]);
      for (const id of ordered) {
        if (!id || !count(id)) continue;
        const choice = replyButton(names[id], "eat-" + id, foods);
        const quantity = document.createElement("small");
        quantity.textContent = "×" + count(id);
        choice.append(quantity);
        let label = T("Share {item} ({count} in pouch)").replace("{item}", T(names[id])).replace("{count}", count(id));
        const familiar = game.sharedBefore(friend, id);
        if (id === visit.packed || familiar) {
          const caption = document.createElement("span");
          caption.className = "clearing__packed-label";
          const labels = [];
          if (id === visit.packed) labels.push(T("Brought along"));
          if (familiar) labels.push(T("Shared before"));
          caption.textContent = labels.join(" · ");
          choice.append(caption);
          label += ". " + caption.textContent;
        }
        choice.setAttribute("aria-label", label);
        const icon = document.createElement("i");
        icon.className = "field-icon";
        icon.dataset.icon = id;
        icon.setAttribute("aria-hidden", "true");
        choice.prepend(icon);
      }
      const refresh = stockFilter(foods, "All snacks", "Filter picnic snacks");
      refresh();
      replyButton("Fold the picnic leaf", "fold");
    } else {
      for (const index of availableStories(visit)) {
        const topic = replyButton(guest.topics[index][0], index);
        if (!game.heardStory(friend, index)) {
          topic.dataset.unheard = "";
          topic.title = T("New story");
          topic.setAttribute("aria-label", topic.textContent + " · " + topic.title);
        }
      }
      if (friend === local.friend && visit.show !== "clue") replyButton("Ask about the local specialty", "clue");
      if (!visit.snack && Object.keys(tastes).some(id => count(id))) {
        replyButton(reply === null ? "Spread a picnic leaf" : "Share a snack to hear another story.", "picnic");
      }
      if (friend === "crow" && !state.button) replyButton("Take the brass button", "button");
      if (friend === "mouse" && state.button === "carried") replyButton("Return the brass button", "button");
    }
    if (visit.snack || visit.show === "menu") room.dataset.picnic = visit.snack || "leaf";
    else delete room.dataset.picnic;
    replyButton("See you soon", "bye");
    linkTo(chat.querySelector("a"), visit.show || reply === null ? null : guest.topics[reply][2]);
  }
  function leaveVisit() {
    if (game.busy() || !state.visit) return;
    const { friend, reply, heardClue, snack } = state.visit;
    if ((reply !== null || heardClue || snack) && !game.hasPostcard(friend)) state.postcard = friend;
    game.replySound(friend);
    state.visit = null;
    delete room.dataset.picnic;
    state.bushAt = Date.now() + between(32, 54) * 1000;
    game.farewell(spots.bush, state.postcard);
    drawField();
  }
  // Holding Enter while opening the leaf must not share the newly focused snack.
  replies.addEventListener("keydown", event => {
    if (event.repeat && event.key === "Enter" && event.target.matches("button")) event.preventDefault();
    if (!event.target.matches("button[aria-pressed]") || event.altKey || event.ctrlKey || event.metaKey) return;
    const next = event.key === "ArrowRight" ? event.target.nextElementSibling :
      event.key === "ArrowLeft" ? event.target.previousElementSibling : null;
    if (!next) return;
    event.preventDefault();
    next.focus();
    next.click();
  });
  replies.addEventListener("click", event => {
    const button = event.target.closest("[data-reply]");
    const visit = state.visit;
    if (!button || !visit || game.busy() || room.dataset.activity !== "visit") return;
    const choice = button.dataset.reply;
    if (choice === "bye") return leaveVisit();
    if (choice === "clue" && visit.friend === discoveries[state.place].friend) {
      visit.show = "clue"; visit.heardClue = true;
      game.replySound(visit.friend);
      paintVisit(); replies.firstElementChild.focus(); remember();
      return;
    }
    if (["picnic", "fold", "button"].includes(choice) || choice.startsWith("eat-")) {
      if (choice === "picnic" && !visit.snack) {
        visit.beforePicnic = visit.show;
        visit.show = "menu";
      } else if (choice === "fold") {
        visit.show = visit.beforePicnic;
        delete visit.beforePicnic;
      } else if (choice === "button" && visit.friend === "crow" && !state.button) {
        room.dataset.button = state.button = visit.show = "carried";
        game.collect("items", "button");
      } else if (choice === "button" && visit.friend === "mouse" && state.button === "carried") {
        room.dataset.button = state.button = visit.show = "returned";
        game.collect("outings", "button");
      } else if (choice.startsWith("eat-")) {
        const id = choice.slice(4);
        if (visit.snack || visit.show !== "menu" || !Object.hasOwn(tastes, id) || !count(id)) return;
        change(id, -1); visit.snack = id; visit.show = "snack";
        delete visit.beforePicnic;
        game.collect("picnics", visit.friend + "/" + id);
        game.collect("outings", "picnic");
      } else return;
      game.effect(choice === "button" ? "button" : choice.startsWith("eat-") ? "bite" : "leaf");
      drawPouch(); paintVisit();
      if (choice.startsWith("eat-")) game.shareSnack();
      const next = choice === "fold" ? replies.querySelector("[data-reply=picnic]") : null;
      (next || replies.querySelector("button:not([hidden])")).focus();
      remember();
      return;
    }
    const index = Number(choice);
    if (!availableStories(visit).includes(index)) return;
    if (visit.reply !== null) visit.firstReply = visit.reply;
    game.replySound(visit.friend);
    visit.reply = index;
    game.collect("conversations", visit.friend + "/" + index);
    visit.show = null;
    const first = Object.keys(state.memories).length === 0;
    state.memories[visit.friend] = index;
    if (!state.talked[visit.friend]?.includes(index)) (state.talked[visit.friend] ||= []).push(index);
    // Roll for a gift once per visit, even when a picnic extends the chat.
    const gift = visit.firstReply === undefined && (first || between(1, 12) === 1) ? "broad" : null;
    if (gift && count(gift) < 9) {
      change(gift, 1);
      drawPouch();
      game.collect?.("items", gift);
      message(T("Your friend tucks a broad leaf into your pouch."));
    }
    paintVisit();
    replies.firstElementChild.focus();
    remember();
  });

  function activateSpot(slot, opener) {
    if (!slot || game.busy() || room.dataset.activity !== "care") return;
    if (slot === "sign") game.openPaths(spots.sign, opener);
    else if (slot === "scenery" || slot === "counter") touchScenery(slot);
    else if (slot === "landmark") inspectLandmark(opener);
    else if (slot === "bush") encounter(opener);
    else if (slot === "bed") { held = null; game.rest(); drawField(); }
    else pick(slot);
  }
  habitat.addEventListener("click", event => {
    const spot = event.target.closest("[data-spot]");
    if (spot) activateSpot(spot.dataset.spot, spot);
  });
  habitat.addEventListener("keydown", event => {
    if (event.target.matches("[data-spot]") && ["Enter"," "].includes(event.key)) {
      event.preventDefault();
      if (!event.repeat) event.target.click();
    }
  });
  function putAwayItem() {
    if (!held || game.busy()) return;
    const item = held;
    held = null;
    game.effect("pouch");
    drawPouch();
    message(T("Put away {item}.").replace("{item}", T(names[item])));
    pouch.open = false;
    pouch.querySelector("summary").focus({ preventScroll: true });
  }
  putAway.addEventListener("click", putAwayItem);
  // Use the rendered columns so rotation and filtering never leave an invisible target.
  pouch.addEventListener("keydown", event => {
    if (!pouch.open) return;
    const fromSummary = event.target.matches("summary");
    if (fromSummary ? event.key !== "ArrowDown" : !slots.contains(event.target)) return;
    navigateItems(event, slots, fromSummary);
  });
  function navigateItems(event, grid, fromSummary = false) {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    const items = Array.from(grid.querySelectorAll("button:not([hidden])"));
    if (!items.length) return;
    const index = items.indexOf(event.target);
    const columns = getComputedStyle(grid).gridTemplateColumns.split(" ").length;
    let next;
    if (fromSummary) next = Math.max(0, items.findIndex(item => item.getAttribute("aria-pressed") === "true"));
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = items.length - 1;
    else if (event.key === "ArrowLeft") next = index - 1;
    else if (event.key === "ArrowRight") next = index + 1;
    else if (event.key === "ArrowUp" && grid === slots && index < columns) {
      event.preventDefault();
      const filter = pouch.querySelector("select");
      (filter.hidden ? pouch.querySelector("summary") : filter).focus({ preventScroll: true });
      return;
    } else if (event.key === "ArrowUp") next = index - columns;
    else if (event.key === "ArrowDown") next = Math.min(index + columns, items.length - 1);
    else return;
    event.preventDefault();
    const direction = event.key === "Home" ? 1 : event.key === "End" ? -1 : Math.sign(next - index);
    if (!direction) return;
    while (items[next]?.disabled) next += direction;
    if (!items[next]) return;
    items[next].focus({ preventScroll: true });
    items[next].scrollIntoView({ block: "nearest" });
  }
  slots.addEventListener("click", event => {
    const id = event.target.closest("[data-item]")?.dataset.item;
    if (!id || game.busy() || room.dataset.activity !== "care" || !count(id)) return;
    if (held === id) return putAwayItem();
    game.effect("pouch");
    held = id;
    remember();
    drawPouch();
    pouch.open = false;
    message(T("Touch the tanuki to offer {item}.").replace("{item}", T(names[id])));
    animal.focus({ preventScroll: true });
  });

  this.offer = () => {
    if (!held || !count(held)) return false;
    const id = held;
    game.whenAwake(() => {
      if (["leaf","broad"].includes(id)) {
        game.round(id);  // A solved round spends the leaf.
      } else if (this.spend(id)) {
        game.feed(id);
        const lines = tastes[id] || tastes.berry;
        say("heart", lines[between(0, lines.length - 1)]);
      }
    });
    return true;
  };
  this.spend = id => {
    if (count(id) < 1) return false;
    change(id,-1); held = null; drawPouch(); remember();
    return true;
  };
  this.costume = costume;
  // The album lists everything the field can show, in the order a player meets it.
  this.catalogue = { names, friends, thoughts, voices, origins };
  this.linkTo = linkTo;
  function hasSnacks() { return Object.keys(tastes).some(id => count(id)); }
  this.hasSnacks = hasSnacks;
  let previousFilter, temporaryFilter;
  this.chooseSnack = preferred => openGroup("snacks", preferred);
  this.chooseLeaf = () => openGroup("leaves", count("leaf") ? "leaf" : "broad");
  function openGroup(group, preferred) {
    const item = Array.from(slots.children).find(slot =>
      preferred ? slot.dataset.item === preferred : matchesGroup(slot.dataset.item, group));
    if (!item) return;
    previousFilter = pouch.querySelector("select").value;
    temporaryFilter = group;
    refreshPouchFilter(group);
    pouch.open = true;
    game.effect("pouch");
    item.focus({ preventScroll: true });
    item.scrollIntoView({ block: "nearest" });
    return item;
  }
  // Shortcuts narrow this opening only. Ordinary pouch filters stay put.
  pouch.addEventListener("toggle", () => {
    if (pouch.open || previousFilter === undefined) return;
    if (pouch.querySelector("select").value === temporaryFilter) refreshPouchFilter(previousFilter);
    previousFilter = undefined;
  });
  this.hasOffer = () => !!held && count(held) > 0;
  this.react = say;
  this.leaveVisit = leaveVisit;
  this.draw = drawPouch;
  this.resting = value => {
    describe(spots.bed, T(value ? "Wake up" : "Rest in the straw nest"));
    updateNearby();
  };
  this.activity = mode => {
    nearby.hidden = mode !== "care";
    if (nearby.hidden) nearby.open = false;
    habitat.hidden = mode !== "care";
    speech.hidden = true;
    if (mode !== "care") held = null;
    drawPouch();
  };
  this.conditionsChanged = () => {
    if (active && state.place === "bus" && ["Light rain", "Sunshower"].includes(game.conditions().weather)) {
      state.wetUntil = Date.now() + 180000;
      remember();
    }
    drawLandmark();
  };
  this.moveTo = place => {
    state.grounds[state.place] = Object.fromEntries(Object.keys(emptyGround).map(k => [k, state[k]]));
    Object.assign(state, state.grounds[place] || emptyGround);
    delete state.grounds[place];
    if (state.postcard && game.hasPostcard(state.postcard)) state.postcard = null;
    state.place = place;
    if (!state.nextFriend) state.nextFriend = places[place].locals[0];
    if (state.nextFriend === state.lastFriend) state.nextFriend = drawFriend(state.lastFriend);
    if (place === "lake" && state.ferry === "across") state.ferry = "waiting";
    room.dataset.ferry = state.ferry;
    game.setPlace(place);
    speech.hidden = true;
    drawField();
    tick();
    remember();
  };
  function readGround(saved, place) {
    const ground = { ...emptyGround };
    if (!saved) return ground;
    if (neighbours.includes(saved.postcard) && !game.hasPostcard(saved.postcard)) ground.postcard = saved.postcard;
    ground.specialtyReady = saved.specialtyReady === true;
    for (const key of ["fruitAt", "leafAt", "bushAt", "refillAt", "wetUntil"])
      if (Number.isSafeInteger(saved[key]) && saved[key] >= 0) ground[key] = saved[key];
    ground.fruit = places[place].harvest.includes(saved.fruit) ? saved.fruit : null;
    if (saved.fruit && !ground.fruit) ground.fruitAt = 0;
    ground.leaf = ["leaf", "broad"].includes(saved.leaf) ? saved.leaf : null;
    for (const slot of ["fruit", "leaf"]) {
      const key = slot + "LandsAt", remaining = saved[key] - Date.now();
      if (!reducedMotion.matches && ground[slot] && Number.isSafeInteger(saved[key]) &&
          remaining > 0 && remaining <= arrivals[arrivalOf(ground[slot])]) ground[key] = saved[key];
      if (quantity(saved[slot + "Place"], 2)) ground[slot + "Place"] = saved[slot + "Place"];
    }
    // Early saves identified the four original visitors by index.
    const queued = Number.isInteger(saved.nextFriend) ? ["shisa", "crabs", "moth", "gopher"][saved.nextFriend] : saved.nextFriend;
    if (places[place].locals.includes(queued)) ground.nextFriend = queued;
    return ground;
  }
  this.pendingPostcard = place => {
    const sender = (place === state.place ? state : state.grounds[place])?.postcard;
    return sender && !game.hasPostcard(sender) ? sender : null;
  };
  this.snapshot = () => ({ ...state, held });
  this.open = (saved, almanac) => {
    state = fresh(); held = null;
    if (saved) {
      if (Object.hasOwn(places, saved.place)) state.place = saved.place;
      Object.assign(state, readGround(saved, state.place));
      for (const id of Object.keys(places))
        if (id !== state.place && saved.grounds?.[id]) state.grounds[id] = readGround(saved.grounds[id], id);
      if (neighbours.includes(saved.lastFriend)) state.lastFriend = saved.lastFriend;
      if (["across", "waiting"].includes(saved.ferry)) state.ferry = state.place === "lake" ? "waiting" : saved.ferry;
      if (["carried", "returned"].includes(saved.button)) state.button = saved.button;
      if (game.hasOuting("button")) state.button = "returned";
      for (const id of Object.keys(names)) if (!["berry", "button"].includes(id) && quantity(saved.bag?.[id],9)) state.bag[id] = saved.bag[id];
      if (saved.held !== "button" && Object.hasOwn(names, saved.held) && count(saved.held)) held = saved.held;
      for (const id of neighbours) {
        const limit = friends[id].topics.length - 1;
        if (quantity(saved.memories?.[id], limit)) state.memories[id] = saved.memories[id];
        const talked = Array.isArray(saved.talked?.[id]) ? saved.talked[id].filter(i => quantity(i, limit)) : [];
        // A save from before the topic pool knew only the topic of the last visit.
        state.talked[id] = talked.length || state.memories[id] === undefined ? [...new Set(talked)] : [state.memories[id]];
        // Recover the conversations that older saves kept for repeat greetings.
        for (const topic of new Set([...state.talked[id], state.memories[id]])) {
          if (topic !== undefined) game.collect("conversations", id + "/" + topic);
        }
      }
      const v = saved.visit;
      const topic = (id, n) => n === null || quantity(n, friends[id].topics.length - 1);
      if (v && neighbours.includes(v.friend) && topic(v.friend, v.reply) && topic(v.friend, v.last)) {
        // A visit saved before offers were kept was always offered the first two topics.
        const offer = Array.isArray(v.offer) && v.offer.length === 2 && v.offer.every(n => n !== null && topic(v.friend, n)) ? v.offer : [0, 1];
        if (v.reply === null || offer.includes(v.reply)) state.visit = { friend: v.friend, reply: v.reply, last: v.last, offer,
          packed: typeof v.packed === "string" && Object.hasOwn(tastes, v.packed) && count(v.packed) ? v.packed : null,
          snack: Object.hasOwn(tastes, v.snack) ? v.snack : null,
          beforePicnic: v.show === "menu" && ["clue", "carried", "returned"].includes(v.beforePicnic) ? v.beforePicnic : null,
          heardClue: v.heardClue === true, show: ["carried", "returned", "snack", "menu", "clue"].includes(v.show) ? v.show : null };
        if (state.visit?.snack && v.reply !== null && offer.includes(v.firstReply) && v.firstReply !== v.reply) {
          state.visit.firstReply = v.firstReply;
        }
      } else if (saved.debate) {
        // A visitor already on the old path stays for a friendly conversation.
        state.visit = { friend: "moth", reply: null, last: null, offer: [0, 1] };
      }
    }
    if (state.visit?.snack) game.collect("picnics", state.visit.friend + "/" + state.visit.snack);
    delete room.dataset.picnic;
    room.dataset.ferry = state.ferry;
    room.dataset.button = state.button || "";
    game.setPlace(state.place, almanac);
    if (!state.nextFriend || state.nextFriend === state.visit?.friend) state.nextFriend = drawFriend(state.visit?.friend);
    active = true;
    this.conditionsChanged();
    speech.hidden = true;
    nextThought = Date.now() + 18000;
    drawField();
    queueMicrotask(tick); // Let the room restore its activity before admitting new pickups.
    clearInterval(timer); timer = setInterval(tick,1500);
  };
  this.resumeVisit = () => {
    if (!state.visit) return false;
    game.meet(state.visit.friend, paintVisit);
    return true;
  };
  this.close = () => { active = false; clearTimeout(nearbyTimer); clearInterval(timer); clearTimeout(landingTimer); };
  reducedMotion.addEventListener("change", () => {
    if (!active || !reducedMotion.matches) return;
    state.fruitLandsAt = state.leafLandsAt = 0;
    drawField();
    remember();
  });
  document.addEventListener("visibilitychange", tick);
};
