// The signpost, local harvests and neighbours introduced on the footpaths.
window.RaskellTrails = {
  places: {
    home: { name: "Satoyama clearing", description: "The straw nest lies under the roots. Look for three-toed tracks after snow.",
      locals: ["crow", "mouse"], harvest: ["berry", "plum", "persimmon", "yuzu", "apple", "pear", "chestnut", "bamboo", "mushroom"] },
    lake: { row: 0, name: "Reed Lake", description: "The frog runs a leaf ferry between the reeds. Bring a fallen leaf.",
      locals: ["heron", "frog"], harvest: ["lotus", "loquat"] },
    shore: { row: 1, name: "Coral Shore", description: "A gecko keeps watch over the tide pools below the red roofs.",
      locals: ["gecko", "crabs", "shisa"], harvest: ["lime", "pineapple"] },
    town: { row: 2, name: "Market Lane", description: "A calico cat tends the sweet potato brazier outside the shops.",
      locals: ["cat", "python"], harvest: ["potato", "cracker"] },
    terraces: { row: 3, name: "Rice Terraces", description: "A bamboo sluice feeds the flooded paddies one ledge at a time.",
      locals: ["dragonfly", "sparrow"], harvest: ["onigiri", "edamame"],
      feature: { tile: 77, action: "Lift the bamboo sluice", memory: "Water for the last paddy", icon: "drop",
        first: "You lift the gate. Water curls down three terraces and reaches the little frog in the last paddy.",
        again: "The frog is floating in the last paddy with only its eyes above water." } },
    bus: { row: 4, name: "Konbini Bus Stop", description: "A wooden bench and a warm shop window. Pick up a day pass by the timetable.",
      locals: ["shiba", "tux"], harvest: ["sandwich", "pudding"],
      feature: { tile: 78, action: "Check the bus timetable", memory: "The konbini day pass", icon: "page",
        first: "The shopkeeper slips a day pass into your paw. The timetable shows what else you need for each city.",
        again: "Your day pass is still good. Where shall we go?" } },
    hongkong: { row: 5, name: "Hong Kong", description: "Watch a green Star Ferry cross Victoria Harbour from the Kowloon pier.",
      connection: ["ferry", "Help the ant make its return crossing at Reed Lake."],
      locals: ["kite", "puffy"], harvest: ["eggtart", "pinebun"],
      feature: { tile: 79, action: "Punch the ferry ticket", memory: "A star from the ferry pier", icon: "spark",
        first: "The old ticket punch bites a star out of your ticket. Through the hole, a green ferry glides by.",
        again: "The ferry lines up with the star-shaped hole again." } },
    sf: { row: 6, name: "San Francisco", description: "Cable car rails run down the hill toward the bay.",
      connection: ["roast", "Roast a sweet potato at the Market Lane brazier."],
      locals: ["sealion", "gopher"], harvest: ["sourdough", "fortune"],
      feature: { tile: 80, action: "Ring the cable car bell", memory: "Two rings on the hill", icon: "glow",
        first: "You give the brass bell two gentle rings. A cable car answers from down the hill.",
        again: "A second bell answers from a little farther down the hill." } },
    basel: { row: 7, name: "Basel", description: "A reaction ferry crosses the Rhine beneath the twin towers of the Münster.",
      connection: ["terraces", "Lift the bamboo sluice in the Rice Terraces."],
      locals: ["swan", "moth"], harvest: ["laeckerli", "weggli"],
      feature: { tile: 81, action: "Cast off the Rhine ferry", memory: "Across on the current", icon: "breeze",
        first: "You ease the mooring line loose. The ferryman angles the boat and the Rhine carries it sideways.",
        again: "The ferry slips into the current. Even the wake seems unhurried." } },
    telaviv: { row: 8, name: "Tel Aviv", description: "Follow the palms along the seafront, with Jaffa in the distance.",
      connection: ["glass", "Find sea glass in the Coral Shore tide pool."],
      locals: ["hoopoe", "jackal"], harvest: ["jaffa", "boureka"],
      feature: { tile: 82, action: "Return the beach ball", memory: "One more game of matkot", icon: "heart",
        first: "A little ball bounces over from the beach. One tap of the wooden paddle sends it back to the players.",
        again: "The players send another ball your way. This rally could last all afternoon." } },
    santiago: { row: 9, name: "Santiago de Chile", description: "Fly a paper kite above the Mapocho with the Andes in the distance.",
      connection: ["picnic", "Share food with a friend at a picnic."],
      locals: ["degu", "thrush"], harvest: ["marraqueta", "mote"],
      feature: { tile: 147, action: "Fly the paper kite", memory: "A kite over the Mapocho", icon: "breeze",
        first: "You loosen the spool. The little diamond climbs until its tail brushes the snowy outline of the Andes.",
        again: "A tug from the kite. There is still plenty of wind over the river." } },
    corfu: { row: 10, name: "Corfu", description: "Rest beneath an olive tree by Corfu Town's Old Fortress and the Ionian Sea.",
      connection: ["rainbow", "Visit the Coral Shore tide pool during a sunshower."],
      locals: ["owl", "lizard"], harvest: ["kumquat", "pasteli"],
      feature: { tile: 148, action: "Rub an olive leaf", memory: "An olive leaf in ink", icon: "leaf",
        first: "You slip an olive leaf under the paper. A stroke of charcoal brings out every tiny vein.",
        again: "Hold the rubbing against the light. The leaf is still there in every line." } }
  },
  foods: {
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
      name: "Park degu", hello: "The best lookout is the smooth stone. I warmed it for you.",
      postcard: { place: "A stone by the Mapocho", note: "map",
        text: "I marked the smoothest stepping stone with a seed. I ate the mark. Ask me for directions." },
      topics: [
        ["Watch the kite tail", "My tail has a tassel too. Mine is better at turning corners.", "map", "The kite tried my turn and tied itself in a knot."],
        ["Warm the stone", "Sit on this half. The Andes fit in the view from either side.", "notes", "I saved the half with the mountain view. Both halves, actually."]
      ]
    },
    thrush: {
      name: "Austral thrush", hello: "The river carries the low notes. I sing the ones above it.",
      postcard: { place: "Under a plane tree", note: "map",
        text: "I wrote the first note down. For the rest, open a window toward the park." },
      topics: [
        ["Whistle a reply", "Two short notes will do. I can leave the last one for you.", "map", "I heard your last note all the way across the river."],
        ["Turn a fallen leaf", "Breakfast is usually under the third leaf I try.", "notes", "Second leaf today. An early breakfast!"]
      ]
    },
    owl: {
      name: "Olive grove owl", hello: "I look like a knot in this olive tree. The trick is remembering when to blink.",
      postcard: { place: "The crooked olive branch", note: "map",
        text: "I drew my own portrait. If it looks like tree bark, I got it exactly right." },
      topics: [
        ["Spot the owl", "Count two knots and one pair of eyebrows. Those are mine.", "map", "You found me before I blinked this time."],
        ["Listen after dusk", "One little whistle from the grove. Wait. Here comes its answer.", "notes", "The answer came from one branch nearer."]
      ]
    },
    lizard: {
      name: "Ionian wall lizard", hello: "These fortress stones store a whole afternoon of sunshine.",
      postcard: { place: "A gap in the fortress wall", note: "map",
        text: "I measured the sunny wall in lizard lengths. Halfway along I forgot to count myself." },
      topics: [
        ["Find the warm stone", "The pale one by the step. Try it with just one paw first.", "map", "The sun moved one stone over. So did I."],
        ["Uncurl a leaf", "Silver on the back, green on the front. Both sides make a good sunshade.", "notes", "Your leaf is still shading my favourite crack."]
      ]
    },
    dragonfly: {
      name: "Scarlet dragonfly", hello: "Hold still. Your ear is the highest perch in this whole paddy.",
      postcard: { place: "A reed above the sluice", note: "map",
        text: "I tried every reed. Yours was the only perch that walked me home." },
      topics: [
        ["Count the wings", "Four. The other four belong to my reflection.", "map", "The wind counted twelve today. It counts too fast."],
        ["Race a ripple", "You take the bank. I get the air. The ripple gets a head start.", "notes", "The ripple won. I stopped on your ear again."]
      ]
    },
    sparrow: {
      name: "Tree sparrow", hello: "I found a grain under this straw. Now where did I put the straw?",
      postcard: { place: "The lowest terrace", note: "map",
        text: "I folded a straw around a single grain. Open it over a bowl." },
      topics: [
        ["Share the shade", "Under the scarecrow's hat is the coolest seat in the field.", "map", "He saved us both a seat."],
        ["Balance a grain", "Right on my beak. Now make me laugh.", "notes", "I laughed. We had to look for it again."]
      ]
    },
    shiba: {
      name: "Bus stop shiba", hello: "That bus smells of rain. The next one usually smells of bread.",
      postcard: { place: "The end of the bench", note: "map",
        text: "The last bus has gone. I kept the warm end of the bench for you." },
      topics: [
        ["Wait for the driver", "She waves through the same little window every morning.", "map", "Today she waved twice. Once for each of us."],
        ["Read the timetable", "I know the last bus by the shopkeeper turning the soup down low.", "notes", "Right on time. The soup is still warm."]
      ]
    },
    kite: {
      name: "Harbour kite", hello: "From up here the green ferry looks just like a leaf with windows.",
      postcard: { place: "Above the Star Ferry", note: "map",
        text: "I traced the ferry wake on this card. The wobbly bit was a gust." },
      topics: [
        ["Follow the wake", "The foam lasts just long enough to draw one white street.", "map", "Today's street took a left turn."],
        ["Catch the updraft", "The warm air by the pier will carry me without a single flap.", "notes", "I stayed up until the ferry came back."]
      ]
    },
    sealion: {
      name: "Wharf sea lion", hello: "I can hear the cable car from my dock. It never hears me clap back.",
      postcard: { place: "A sunny floating dock", note: "traveller",
        text: "I pressed a wet flipper on the card. Give it a minute before you turn it over." },
      topics: [
        ["Try the echo", "One bark under the pier. Listen for the smaller bark coming back.", "traveller", "The little bark still lives under there."],
        ["Save a sunny spot", "Take the dry plank. The splashing plank is my favourite.", "notes", "Your plank dried just in time."]
      ]
    },
    swan: {
      name: "Rhine swan", hello: "The ferry and I cross at different angles. We both end up at lunch.",
      postcard: { place: "The red sandstone steps", note: "basel",
        text: "Two spires in the sky and two in the water. My wake put a bend in the second pair." },
      topics: [
        ["Watch the current", "Drop a leaf by the step. Now watch where it goes without a paddle.", "basel", "Your leaf beat the ferry today."],
        ["Count the towers", "Wait until I stop paddling. There should be four.", "notes", "Four. Nobody paddle!"]
      ]
    },
    hoopoe: {
      name: "Promenade hoopoe", hello: "My crest opens in the sea breeze. Sometimes it opens when I sneeze.",
      postcard: { place: "A palm above the promenade", note: "map",
        text: "One crest feather makes quite a good pen. The wind wrote half of this." },
      topics: [
        ["Open the fan", "Count the black tips before the wind folds them up.", "map", "I held it open longer this time."],
        ["Trace the footprints", "Three toes, one step. The next wave gets a fresh page.", "notes", "The whole beach is blank again."]
      ]
    },
    jackal: {
      name: "Golden jackal", hello: "The promenade cools from the sea side first. Feel it with your paws.",
      postcard: { place: "The last warm tile", note: "map",
        text: "The players went home. One last paddle tap is still travelling down the beach." },
      topics: [
        ["Listen for the ball", "That hollow knock is wood on rubber. I know the rally by ear.", "map", "Nobody dropped it this time."],
        ["Walk the cool tiles", "One cool tile, two warm ones. Keep to my footprints.", "notes", "Tonight the cool tiles go all the way to Jaffa."]
      ]
    },
    heron: {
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
