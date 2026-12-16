// The signpost, local harvests and neighbours introduced on the footpaths.
window.RaskellTrails = {
  // Each row in friends.png holds a portrait, four idle poses and six walking poses.
  visitorArt: {
    cat: { row: 0, height: 26, shadow: 15, strides: 4 },
    crabs: { row: 1, height: 17, shadow: 12, strides: 6 },
    crow: { row: 2, height: 23, shadow: 13, strides: 4 },
    degu: { row: 3, height: 19, shadow: 10, strides: 5 },
    dragonfly: { row: 4, height: 14, shadow: 10, strides: 7 },
    frog: { row: 5, height: 18, shadow: 12, strides: 3 },
    gecko: { row: 6, height: 17, shadow: 12, strides: 5 },
    gopher: { row: 7, height: 25, shadow: 12, strides: 4 },
    heron: { row: 8, height: 29, shadow: 11, strides: 3 },
    hoopoe: { row: 9, height: 23, shadow: 10, strides: 5 },
    jackal: { row: 10, height: 24, shadow: 14, strides: 6 },
    kite: { row: 11, height: 25, shadow: 14, strides: 3 },
    lizard: { row: 12, height: 16, shadow: 11, strides: 6 },
    moth: { row: 13, height: 21, shadow: 9, strides: 5 },
    mouse: { row: 14, height: 20, shadow: 10, strides: 6 },
    owl: { row: 15, height: 23, shadow: 11, strides: 3 },
    puffy: { row: 16, height: 22, shadow: 13, strides: 4 },
    python: { row: 17, height: 20, shadow: 17, strides: 4 },
    sealion: { row: 18, height: 23, shadow: 16, strides: 4 },
    shiba: { row: 19, height: 25, shadow: 15, strides: 5 },
    shisa: { row: 20, height: 26, shadow: 14, strides: 5 },
    sparrow: { row: 21, height: 17, shadow: 8, strides: 4 },
    swan: { row: 22, height: 26, shadow: 16, strides: 4 },
    thrush: { row: 23, height: 21, shadow: 10, strides: 4 },
    tux: { row: 24, height: 26, shadow: 15, strides: 4 }
  },
  places: {
    home: { name: "Satoyama clearing", description: "The straw nest lies under the roots. Look for three-toed tracks after snow.",
      locals: ["crow", "mouse"], harvest: ["berry", "plum", "persimmon", "yuzu", "apple", "pear", "chestnut", "bamboo", "mushroom", "dango"] },
    lake: { row: 0, name: "Reed Lake", description: "The frog runs a leaf ferry between the reeds. Bring a fallen leaf.",
      locals: ["heron", "frog"], harvest: ["lotus", "loquat", "pickle"] },
    shore: { row: 1, name: "Coral Shore", description: "A gecko keeps watch over the tide pools below the red roofs.",
      locals: ["gecko", "crabs", "shisa"], harvest: ["lime", "pineapple", "seagrapes"] },
    town: { row: 2, name: "Market Lane", description: "A calico cat tends the sweet potato brazier outside the shops.",
      locals: ["cat", "python"], harvest: ["potato", "cracker", "taiyaki"] },
    terraces: { row: 3, name: "Rice Terraces", description: "A bamboo sluice feeds the flooded paddies one ledge at a time.",
      locals: ["dragonfly", "sparrow"], harvest: ["onigiri", "edamame", "yakionigiri"],
      feature: { tile: 77, action: "Lift the bamboo sluice", memory: "Water for the last paddy", icon: "drop",
        first: "You lift the gate. Water curls down three terraces and reaches the little frog in the last paddy.",
        again: "The frog is floating in the last paddy with only its eyes above water." } },
    bus: { row: 4, name: "Konbini Bus Stop", description: "A wooden bench and a warm shop window. Pick up a day pass by the timetable.",
      locals: ["shiba", "tux"], harvest: ["sandwich", "pudding", "melonpan"],
      feature: { tile: 78, action: "Check the bus timetable", memory: "The konbini day pass", icon: "page",
        first: "The shopkeeper slips a day pass into your paw. The timetable shows what else you need for each city.",
        again: "Your day pass is still good. Where shall we go?" } },
    hongkong: { row: 5, name: "Hong Kong", description: "Watch a green Star Ferry cross Victoria Harbour from the Kowloon pier.",
      connection: { memory: "ferry", place: "lake", label: "Help the ant make its return crossing at Reed Lake." },
      locals: ["kite", "puffy"], harvest: ["eggtart", "pinebun", "eggwaffle"],
      feature: { tile: 79, action: "Punch the ferry ticket", memory: "A star from the ferry pier", icon: "spark",
        first: "The old ticket punch bites a star out of your ticket. Through the hole, a green ferry glides by.",
        again: "The ferry lines up with the star-shaped hole again." } },
    sf: { row: 6, name: "San Francisco", description: "Cable car rails run down the hill toward the bay.",
      connection: { memory: "roast", place: "town", label: "Roast a sweet potato at the Market Lane brazier." },
      locals: ["sealion", "gopher"], harvest: ["sourdough", "fortune", "burrito"],
      feature: { tile: 80, action: "Ring the cable car bell", memory: "Two rings on the hill", icon: "glow",
        first: "You give the brass bell two gentle rings. A cable car answers from down the hill.",
        again: "A second bell answers from a little farther down the hill." } },
    basel: { row: 7, name: "Basel", description: "A reaction ferry crosses the Rhine beneath the twin towers of the Münster.",
      connection: { memory: "terraces", place: "terraces", label: "Lift the bamboo sluice in the Rice Terraces." },
      locals: ["swan", "moth"], harvest: ["laeckerli", "weggli", "pretzel"],
      feature: { tile: 81, action: "Cast off the Rhine ferry", memory: "Across on the current", icon: "breeze",
        first: "You ease the mooring line loose. The ferryman angles the boat and the Rhine carries it sideways.",
        again: "The ferry slips into the current. Even the wake seems unhurried." } },
    telaviv: { row: 8, name: "Tel Aviv", description: "Follow the palms along the seafront, with Jaffa in the distance.",
      connection: { memory: "glass", place: "shore", label: "Find sea glass in the Coral Shore tide pool." },
      locals: ["hoopoe", "jackal"], harvest: ["jaffa", "boureka", "sabich"],
      feature: { tile: 82, action: "Return the beach ball", memory: "One more game of matkot", icon: "heart",
        first: "A little ball bounces over from the beach. One tap of the wooden paddle sends it back to the players.",
        again: "The players send another ball your way. This rally could last all afternoon." } },
    santiago: { row: 9, name: "Santiago de Chile", description: "Fly a paper kite above the Mapocho with the Andes in the distance.",
      connection: { memory: "picnic", label: "Share food with a friend at a picnic." },
      locals: ["degu", "thrush"], harvest: ["marraqueta", "mote", "sopaipilla"],
      feature: { tile: 147, action: "Fly the paper kite", memory: "A kite over the Mapocho", icon: "breeze",
        first: "You loosen the spool. The little diamond climbs until its tail brushes the snowy outline of the Andes.",
        again: "A tug from the kite. There is still plenty of wind over the river." } },
    corfu: { row: 10, name: "Corfu", description: "Rest beneath an olive tree by Corfu Town's Old Fortress and the Ionian Sea.",
      connection: { memory: "rainbow", place: "shore", label: "Visit the Coral Shore tide pool during a sunshower." },
      locals: ["owl", "lizard"], harvest: ["kumquat", "pasteli", "olivebread"],
      feature: { tile: 148, action: "Rub an olive leaf", memory: "An olive leaf in ink", icon: "leaf",
        first: "You slip an olive leaf under the paper. A stroke of charcoal brings out every tiny vein.",
        again: "Hold the rubbing against the light. The leaf is still there in every line." } }
  },
  discoveries: {
    home: { row: 0, friend: "mouse", food: "hoshigaki",
      play: "Brush the drying strings", inspect: "Pick the still persimmon", sounds: ["leaf", "leaf"],
      response: "The strings swing under the eaves. One persimmon stays perfectly still.",
      clue: "Brush the cords under the eaves, then pick the persimmon that stays still." },
    lake: { row: 1, friend: "frog", food: "lotusjelly",
      play: "Tap the lily pad", inspect: "Lift the picnic basket lid", sounds: ["water", "pouch"],
      response: "A ripple rocks the frog’s basket. A little spoon rattles inside.",
      clue: "Tap my lily pad and follow the ripple to the lidded basket." },
    shore: { row: 2, friend: "gecko", food: "satandagi", periods: ["Noon", "Afternoon", "Late afternoon"],
      play: "Ring the shell chime", inspect: "Look in the stall’s paper bag", sounds: ["bell", "pouch"],
      response: "The shell swings under the red roof. A paper bag stirs on the counter.",
      clue: "Ring the shell at noon or in the afternoon, then open the bag at the stall." },
    town: { row: 3, friend: "cat", food: "roastnuts",
      play: "Fan the market coals", inspect: "Lift the chestnut pan lid", sounds: ["embers", "button"],
      response: "One ember glows, then another. A chestnut gives a little pop.",
      clue: "Fan the coals and listen for the pop. Then lift the lid of the copper pan." },
    terraces: { row: 4, friend: "sparrow", food: "mochi", outing: "terraces",
      play: "Brush the rice heads", inspect: "Visit the water mill", sounds: ["leaf", "paddle"],
      response: "A wave runs along the rice heads, one golden row after another.",
      clue: "Lift the bamboo sluice. Brush the rice and follow its wave to the water mill." },
    bus: { row: 5, friend: "shiba", food: "nikuman", afterRain: true,
      play: "Shake the konbini awning", inspect: "Peek through the shop window", sounds: ["water", "pouch"],
      response: "The shiba follows the awning’s fringe to the warm shop window.",
      clue: "Shake the awning during or just after a shower. Follow my wet nose to the shop window." },
    hongkong: { row: 6, friend: "kite", food: "sesamesoup", periods: ["Evening", "Dusk"],
      play: "Send the little ferry across", inspect: "Turn the pier stall sign", sounds: ["water", "sign"],
      response: "The ferry slips away and its wake folds against the pier.",
      clue: "Send the ferry across in the evening or at dusk, then turn the stall sign on the pier." },
    sf: { row: 7, friend: "gopher", food: "berrypie",
      play: "Fog the bakery glass", inspect: "Trace a circle on the pane", sounds: ["settle", "rubbing"],
      response: "A little cloud of breath spreads across the bakery glass.",
      clue: "Fog the bakery glass with your breath. Rub a circle on the next pane to see what’s warm." },
    basel: { row: 8, friend: "swan", food: "cherrytart",
      play: "Pluck the mooring rope", inspect: "Spin the postcard rack", sounds: ["paddle", "page"],
      response: "The rope hums. The ferry tugs once, and the swan looks up.",
      clue: "Tug the mooring rope to get my attention. Turn the card rack and I’ll show you the cherry bakery." },
    telaviv: { row: 9, friend: "jackal", food: "malabi", periods: ["Dusk"],
      play: "Unroll the café awning", inspect: "Look for the cooling bowls", sounds: ["leaf", "pouch"],
      response: "The striped shade unrolls over two little bowls.",
      clue: "At dusk, open the café awning and look for the bowls cooling underneath." },
    santiago: { row: 10, friend: "degu", food: "chirimoya",
      play: "Tap the degu’s lookout", inspect: "Ring the ice-cream cart bell", sounds: ["leaf", "bell"],
      response: "The degu turns both ears towards the little cart by the river.",
      clue: "Tap my lookout stone. See where my ears point? Ring the bell on that cart." },
    corfu: { row: 11, friend: "owl", food: "nougat", periods: ["Evening", "Dusk"],
      play: "Skim a stone", inspect: "Open the blue shutter", sounds: ["water", "sign"],
      response: "One skip, two skips, three. In the olive tree an owl turns its head.",
      clue: "Skip a stone as the cicadas quiet down in the evening or at dusk. Then open the blue shutter." }
  },
  foods: {
    dango: ["Mitarashi dango", "I turned the skewer so the last drop of glaze landed on the last dumpling."],
    hoshigaki: ["Dried persimmon", "There was a whole autumn folded up inside that wrinkle."],
    pickle: ["Cucumber pickle", "The crunch went all the way to the far bank."],
    lotusjelly: ["Lotus jelly", "The jelly wobbled three times after I put my spoon down."],
    seagrapes: ["Sea grapes", "One tiny pop for every bead of salt water."],
    satandagi: ["Brown-sugar doughnut", "The crisp little cracks are where the brown sugar hides."],
    taiyaki: ["Taiyaki", "I started at the tail. There was bean paste all the way to the tip."],
    roastnuts: ["Roasted chestnuts", "The cat split the shell. I got the warm middle."],
    yakionigiri: ["Grilled rice ball", "I saved the toasty corner for my last bite."],
    mochi: ["Freshly pounded mochi", "My paws are getting farther apart. The mochi is still in one piece."],
    melonpan: ["Melon bread", "The crust came apart in neat little squares."],
    nikuman: ["Steamed pork bun", "Steam fogged up my nose before I even took a bite."],
    eggwaffle: ["Egg waffle", "I broke off one warm bubble for the walk back."],
    sesamesoup: ["Black sesame soup", "My spoon left a silver crescent in the black sesame."],
    burrito: ["Mission burrito", "The foil keeps my lunch together. Two paws definitely help."],
    berrypie: ["Warm blackberry pie", "One purple berry escaped onto my paw. Dessert for later."],
    pretzel: ["Butter pretzel", "A grain of salt landed right in the curl of my tail."],
    cherrytart: ["Cherry tart", "There’s a cherry in every forkful if I plan my route."],
    sabich: ["Sabich pita", "The aubergine slipped down into the bread. I found it on the next bite."],
    malabi: ["Rosewater malabi", "The rose scent stayed on my spoon all the way home."],
    sopaipilla: ["Sopaipilla", "The warm squash dough is just the colour of my paws."],
    chirimoya: ["Chirimoya ice cream", "Cold whiskers, warm paws. I’m eating as fast as the sunshine."],
    olivebread: ["Olive bread", "Every dark little pocket held another olive."],
    nougat: ["Almond nougat", "Honey stuck to my tooth. I counted three almonds while it let go."],
    marraqueta: ["Marraqueta bread", "Four crisp little humps. It breaks apart just right for sharing."],
    mote: ["Mote con huesillo", "I drank the peach juice and found a whole second snack at the bottom."],
    kumquat: ["Kumquat spoon sweet", "One whole little kumquat on a spoon. My whiskers are sticky now."],
    pasteli: ["Sesame pasteli", "Honey holding hands with a hundred sesame seeds. Crunch!"],
    onigiri: ["Rice ball", "One corner of seaweed keeps the sticky rice off my paws."],
    edamame: ["Edamame", "Three beans popped out. I caught two. Lunch and a little treasure hunt."],
    sandwich: ["Egg sandwich", "Soft bread, soft egg. I can barely hear myself having lunch."],
    pudding: ["Custard pudding", "I tapped the cup once and my whole dessert waved hello."],
    eggtart: ["Egg tart", "The custard stayed put. The flaky bits are mostly on my nose."],
    pinebun: ["Pineapple bun", "The crackly top broke into a tiny map of the harbour."],
    sourdough: ["Sourdough heel", "The crust goes crunch all the way to my ears."],
    fortune: ["Fortune cookie", "The little paper says to go outside. Good news from inside a biscuit."],
    laeckerli: ["Basler Läckerli", "Honey, spice, and a bit of candied peel that stuck to my tooth."],
    weggli: ["Weggli roll", "That little crease down the middle is exactly where two paws should pull."],
    jaffa: ["Jaffa orange", "I peeled it in one long ribbon. Both paws smell of orange."],
    boureka: ["Cheese boureka", "Warm cheese in a little triangle. The sesame seeds went everywhere."],
    loquat: ["Loquat", "That stone took up most of my loquat. I might plant it."],
    lotus: ["Lotus root", "I can see you through my lunch."],
    lime: ["Shikuwasa lime", "Both my ears folded up at the first bite."],
    pineapple: ["Pineapple", "I left the crown on the beach. It suits the crab."],
    cracker: ["Rice cracker", "One bite, and every sparrow in town knows where I am."],
    potato: ["Sweet potato", "This one would be lovely by the coals."],
    roast: ["Roasted sweet potato", "Warm right down to my paws."],
    crumb: ["Picnic crumbs", "A lunch packed by somebody very small."]
  },
  friends: {
    degu: {
      picnic: "The degu pats the warm stone twice. The sunny half is yours.",
      name: "Park degu", hello: "The best lookout is the smooth stone. I warmed it for you.",
      postcard: { place: "A stone by the Mapocho", note: "map",
        text: "I marked the smoothest stepping stone with a seed. I ate the mark. Ask me for directions." },
      topics: [
        ["Watch the kite tail", "My tail has a tassel too. Mine is better at turning corners.", "map", "The kite tried my turn and tied itself in a knot."],
        ["Warm the stone", "Sit on this half. The Andes fit in the view from either side.", "notes", "I saved the half with the mountain view. Both halves, actually."]
      ]
    },
    thrush: {
      picnic: "The thrush sings between bites. You can tell exactly when it swallows.",
      name: "Austral thrush", hello: "The river carries the low notes. I sing the ones above it.",
      postcard: { place: "Under a plane tree", note: "map",
        text: "I wrote the first note down. For the rest, open a window toward the park." },
      topics: [
        ["Whistle a reply", "Two short notes will do. I can leave the last one for you.", "map", "I heard your last note all the way across the river."],
        ["Turn a fallen leaf", "Breakfast is usually under the third leaf I try.", "notes", "Second leaf today. An early breakfast!"]
      ]
    },
    owl: {
      picnic: "Two amber eyes open in the olive tree. A little while later the empty leaf floats down.",
      name: "Olive grove owl", hello: "I look like a knot in this olive tree. The trick is remembering when to blink.",
      postcard: { place: "The crooked olive branch", note: "map",
        text: "I drew my own portrait. If it looks like tree bark, I got it exactly right." },
      topics: [
        ["Spot the owl", "Count two knots and one pair of eyebrows. Those are mine.", "map", "You found me before I blinked this time."],
        ["Listen after dusk", "One little whistle from the grove. Wait. Here comes its answer.", "notes", "The answer came from one branch nearer."]
      ]
    },
    lizard: {
      picnic: "The lizard moves your picnic a pawspan to the left, onto the warmest stone.",
      name: "Ionian wall lizard", hello: "These fortress stones store a whole afternoon of sunshine.",
      postcard: { place: "A gap in the fortress wall", note: "map",
        text: "I measured the sunny wall in lizard lengths. Halfway along I forgot to count myself." },
      topics: [
        ["Find the warm stone", "The pale one by the step. Try it with just one paw first.", "map", "The sun moved one stone over. So did I."],
        ["Uncurl a leaf", "Silver on the back, green on the front. Both sides make a good sunshade.", "notes", "Your leaf is still shading my favourite crack."]
      ]
    },
    dragonfly: {
      picnic: "The dragonfly lands on your paw. Four wing shadows stretch across the picnic leaf.",
      name: "Scarlet dragonfly", hello: "Hold still. Your ear is the highest perch in this whole paddy.",
      postcard: { place: "A reed above the sluice", note: "map",
        text: "I tried every reed. Yours was the only perch that walked me home." },
      topics: [
        ["Count the wings", "Four. The other four belong to my reflection.", "map", "The wind counted twelve today. It counts too fast."],
        ["Race a ripple", "You take the bank. I get the air. The ripple gets a head start.", "notes", "The ripple won. I stopped on your ear again."]
      ]
    },
    sparrow: {
      picnic: "The sparrow pecks the leaf clean, then peeks underneath. Just in case.",
      name: "Tree sparrow", hello: "I found a grain under this straw. Now where did I put the straw?",
      postcard: { place: "The lowest terrace", note: "map",
        text: "I folded a straw around a single grain. Open it over a bowl." },
      topics: [
        ["Share the shade", "Under the scarecrow's hat is the coolest seat in the field.", "map", "He saved us both a seat."],
        ["Balance a grain", "Right on my beak. Now make me laugh.", "notes", "I laughed. We had to look for it again."]
      ]
    },
    shiba: {
      picnic: "The bus pulls away. The shiba stays on the bench, nose tucked into your picnic leaf.",
      name: "Bus stop shiba", hello: "That bus smells of rain. The next one usually smells of bread.",
      postcard: { place: "The end of the bench", note: "map",
        text: "The last bus has gone. I kept the warm end of the bench for you." },
      topics: [
        ["Wait for the driver", "She waves through the same little window every morning.", "map", "Today she waved twice. Once for each of us."],
        ["Read the timetable", "I know the last bus by the shopkeeper turning the soup down low.", "notes", "Right on time. The soup is still warm."]
      ]
    },
    kite: {
      picnic: "The kite catches a corner of the leaf just before the harbour wind takes your lunch.",
      name: "Harbour kite", hello: "From up here the green ferry looks just like a leaf with windows.",
      postcard: { place: "Above the Star Ferry", note: "map",
        text: "I traced the ferry wake on this card. The wobbly bit was a gust." },
      topics: [
        ["Follow the wake", "The foam lasts just long enough to draw one white street.", "map", "Today's street took a left turn."],
        ["Catch the updraft", "The warm air by the pier will carry me without a single flap.", "notes", "I stayed up until the ferry came back."]
      ]
    },
    sealion: {
      picnic: "The sea lion gives lunch one soft clap. A second pair of flippers answers from under the wharf.",
      name: "Wharf sea lion", hello: "I can hear the cable car from my dock. It never hears me clap back.",
      postcard: { place: "A sunny floating dock", note: "traveller",
        text: "I pressed a wet flipper on the card. Give it a minute before you turn it over." },
      topics: [
        ["Try the echo", "One bark under the pier. Listen for the smaller bark coming back.", "traveller", "The little bark still lives under there."],
        ["Save a sunny spot", "Take the dry plank. The splashing plank is my favourite.", "notes", "Your plank dried just in time."]
      ]
    },
    swan: {
      picnic: "The swan eats beside the ferry. Your picnic leaf bobs in the wake of its last mouthful.",
      name: "Rhine swan", hello: "The ferry and I cross at different angles. We both end up at lunch.",
      postcard: { place: "The red sandstone steps", note: "basel",
        text: "Two spires in the sky and two in the water. My wake put a bend in the second pair." },
      topics: [
        ["Watch the current", "Drop a leaf by the step. Now watch where it goes without a paddle.", "basel", "Your leaf beat the ferry today."],
        ["Count the towers", "Wait until I stop paddling. There should be four.", "notes", "Four. Nobody paddle!"]
      ]
    },
    hoopoe: {
      picnic: "At the first taste the hoopoe’s crest opens like a fan. It stays that way until the leaf is empty.",
      name: "Promenade hoopoe", hello: "My crest opens in the sea breeze. Sometimes it opens when I sneeze.",
      postcard: { place: "A palm above the promenade", note: "map",
        text: "One crest feather makes quite a good pen. The wind wrote half of this." },
      topics: [
        ["Open the fan", "Count the black tips before the wind folds them up.", "map", "I held it open longer this time."],
        ["Trace the footprints", "Three toes, one step. The next wave gets a fresh page.", "notes", "The whole beach is blank again."]
      ]
    },
    jackal: {
      picnic: "The jackal holds the leaf down with one paw and listens to the surf while you eat.",
      name: "Golden jackal", hello: "The promenade cools from the sea side first. Feel it with your paws.",
      postcard: { place: "The last warm tile", note: "map",
        text: "The players went home. One last paddle tap is still travelling down the beach." },
      topics: [
        ["Listen for the ball", "That hollow knock is wood on rubber. I know the rally by ear.", "map", "Nobody dropped it this time."],
        ["Walk the cool tiles", "One cool tile, two warm ones. Keep to my footprints.", "notes", "Tonight the cool tiles go all the way to Jaffa."]
      ]
    },
    heron: {
      picnic: "The heron balances its bite on the tip of its beak before swallowing.",
      name: "Blue heron",
      hello: "I marked the depth with my knees. Do you want the measurement in frogs or in feet?",
      postcard: { place: "A post in the reeds", note: "rainbow",
        text: "I stood so still that the ant tied the ferry to my ankle. I shall wait here until the last crossing." },
      topics: [
        ["Count the ripples", "One for a fish, two for a drop. That long one is my reflection scratching its nose.", "rainbow", "I kept one ripple for you. It went all the way to the reeds."],
        ["Hold the mooring line", "Just one loop, please. Last time I had to take the jetty along for my evening walk.", "map", "The frog has promoted me to harbourmaster. My salary is a reed."],
        ["Wait for the minnow", "There. Under my other foot. Would you mind if we stood here a little longer?", "notes", "The minnow came back with its sister."]
      ]
    },
    gecko: {
      picnic: "The gecko eats upside down. Every crumb lands neatly on the picnic leaf.",
      name: "Roof gecko",
      hello: "Hold out a paw. The tiles are hot and I have four feet to cool.",
      postcard: { place: "The fourth roof tile", note: "map",
        text: "The best view of the reef is upside down beneath the fourth red tile. I drew you a map. Turn it over." },
      topics: [
        ["Turn a shell over", "Gently. Sometimes the house is out for a walk with the owner still inside.", "rainbow", "Our shell has moved three pebbles down the beach."],
        ["Taste the green lime", "It makes my toes curl. This is quite useful on a ceiling.", "home", "I saved the smallest lime. It has the biggest bite."],
        ["Find the sea on the map", "Put your paw anywhere blue. Good. Now we only have to find our particular bit of blue.", "map", "I marked our pool with a grain of sand."]
      ]
    },
    cat: {
      picnic: "The cat nudges the bigger piece toward you with one paw.",
      name: "Market cat",
      hello: "Mind the tray. I counted twelve sweet potatoes before my nap and eleven after. I still smell of the twelfth.",
      postcard: { place: "Under the blue awning", note: "home",
        text: "When the shutters close, the warmest brick is yours. I scratched a little paw into the flour so the baker would remember." },
      topics: [
        ["Turn the potatoes", "Listen for the skin to sigh. Then a quarter turn, just like a cat finding a warm spot.", "notes", "That last potato came out golden all the way through."],
        ["Fold a paper bag", "One crease for the bottom, two for the ears. Every bag in my shop has ears.", "scripts", "A child asked if the paper bag could purr."],
        ["Mind the counter", "If anyone asks the price, blink slowly. It buys us a surprising amount of time.", "games", "The greengrocer has started blinking back."]
      ]
    }
  }
};
