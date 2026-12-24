# Art styles for heroes and cards

A catalog of the looks raskell.io uses, so that each new piece starts from a preset instead of a blank prompt. Pick the
style when the draft is written (the outline knows the mood), not when the hero is due. Choose by what the piece is:
its kind, its mood, its series, and whether it carries one joke or one landscape of an idea. Say which preset you chose
and why.

How to use a preset: copy its STYLE paragraph into `hero-prompt-<slug>.md`, upload its reference picture, and write a
new SCENE for the piece (the `chatgpt-image` skill has the prompt shape and the Chrome steps). Uploading a reference
holds a style far better than words. A series keeps one preset for all its parts.

When a new look works, add it here with its reference and the piece it was made for. When a preset stops fitting the
site, mark it retired rather than deleting it, so older heroes still make sense.

## Choosing

| The piece is... | Try first | Then |
|---|---|---|
| A long essay about where a field is going; two forces meeting (wild and built, old and new) | shan-shui | ukiyo-e |
| About agents, systems, old patterns in new clothes; the Agent Platform Handbook | pixel-rpg | meme-restaged |
| A trade-off or a choice between options; a calm explainer | ukiyo-e | instruction-sheet |
| A reference implementation, a how-to, a build | instruction-sheet | isometric-cutaway |
| An architecture explained in layers or rooms | isometric-cutaway | editorial-vector |
| A stack piece (what to build it in, and with what) | editorial-vector | ukiyo-e |
| History of ideas, science, machines of the past | engraved-plate | atomic-age |
| A review of a book with a story (novel, thriller, science history) | film-still | anime-still |
| Personal, a routine, a place, nostalgia | city-pop | anime-still |
| One sharp joke that a caption lands | meme-restaged | game-cameo |
| A note about an aesthetic or a feeling | mood-board | risograph |
| A picture in the text of a thing that does not exist (a device, a machine, a site) | blueprint | isometric-cutaway |

## Presets

### shan-shui: ink landscape meets white architecture

- Reference: `static/the-river-and-the-canal.png`
- Used on: The River and the Canal; Solved Enough
- Suits: long essays, forecasts, infrastructure and durability, anything where untouched nature and calm, built order
  meet. Quiet, spacious, no joke; the idea is in the landscape.

STYLE: Match the attached picture: a finely detailed painted landscape in the manner of a Chinese shan shui scroll,
rendered with soft watercolour light, where wild nature (granite peaks, mist, gnarled pines, white water) meets calm,
minimal modern architecture in white stone and glass. Pale morning sky, warm haze on the horizon, turquoise water,
muted greens and greys, the white of the buildings. Serene, spacious and precise. It is a companion to the attached
picture, not a copy of it: a new place, the same hand and the same light.

Notes: figures stay small, as in a scroll. Read the scene left to right like a scroll unrolled. The sky gives a natural
calm corner for the badge.

### pixel-rpg: 16-bit role-playing game

- Reference: `static/your-agents-are-a-cluster.png`, `static/the-run-outlives-the-process.png`
- Used on: Always Has Been, The Run Outlives the Process, Hire the Harness, Write the Job
- Suits: agents, distributed systems, durable execution; old patterns in new clothes. The small white robot is the
  mascot's disguise and can recur.

STYLE: A pastiche of a 1990s 16-bit role-playing video game, drawn as crisp pixel art with a limited, warm palette:
night-sky indigo, campfire orange, moss green, parchment beige, and the bright white of the small robots. Cosy and a
little funny, the way those games looked on a television in the living room. All characters are original; nothing
resembles a character, sprite or logo from a real game.

Notes: one long side-scrolling level, read left to right. Swap the palette per piece (teal and amber for the telephone
exchange) but keep the hand.

### ukiyo-e: woodblock print

- Reference: `static/almost-irrelevant.png` (960x300, older format)
- Used on: Almost Irrelevant (an alternative), What to build it in
- Suits: trade-offs, choosing between options, crafts and trades, calm explainers.

STYLE: A Japanese ukiyo-e woodblock print in the manner of the great landscape series of the 1830s: bold, flat colour
areas, crisp black key-block outlines, visible wood grain and soft bokashi gradations in the sky and water, slightly
uneven pigment as if printed by hand. Palette of traditional woodblock pigments: Prussian blue, vermilion, pale ochre,
soft green and off-white paper.

### instruction-sheet: wordless assembly instructions

- Reference: `static/building-it-intelligence.png` when the manual version is used; otherwise the prompt alone
- Used on: Almost Irrelevant (first version), Building IT Intelligence (a variant)
- Suits: reference implementations, step-by-step builds, anything with a procedure.

STYLE: A wordless assembly instruction sheet, the kind that comes with flat-pack furniture: clean, even black line
drawings on an off-white sheet, isometric views, numbered steps in small circles, dotted arrows showing where parts go,
and one cheerful, simple round-headed figure doing the work. One accent colour, a warm orange, used only where noted.

### isometric-cutaway: technical cutaway

- Reference: `static/agent-experience.png`
- Used on: Agent Experience, Building IT Intelligence (the archaeology variant)
- Suits: architectures in layers, rooms or strata; what sits under what.

STYLE: A clean isometric technical illustration, like a cutaway diagram in a modern engineering magazine. Precise thin
outlines, flat colours with soft shading, a light warm-grey background. Limited palette: slate blue, warm amber, a muted
teal and white, with one accent of signal red used only where it matters.

### editorial-vector: magazine spot illustration

- Reference: none yet; the prompts `hero-prompt-the-enterprise-stack-nextjs-go-and-temporal.md` and
  `hero-prompt-the-solo-stack-elixir-and-phoenix.md` were written, but neither article has a hero
- Used on: not yet (planned for the stack pieces)
- Suits: the stack pieces, as a set; one palette per piece, the same hand.

STYLE: A modern editorial illustration, like a spot drawing for a thoughtful magazine essay: clean vector shapes,
subtle paper grain, soft flat shadows, generous negative space. Palette: four colours chosen for the piece (canal green,
slate blue, warm off-white, brass gold for the enterprise stack). Orderly, quietly busy and a little poetic.

### engraved-plate: engraved book illustration

- Reference: `static/three-parts-and-no-brain.png`, `static/the-behavioural-turn.png`
- Used on: Three Parts and No Brain, The Behavioural Turn
- Suits: history of ideas, old machines, science told through its instruments. One colour may break the monochrome to
  carry the point (the green ticks of The Behavioural Turn).

STYLE: Antique engraved book illustration with fine pen-and-ink cross-hatching, lightly hand-tinted in muted colours
(aged brass, walnut brown, faded green, a little rust) on warm cream parchment, like a plate from an 18th-century
encyclopaedia of machines. Or the 1950s variant: warm sepia on cream, like a plate from a mid-century textbook.

### atomic-age: mid-century futurism

- Reference: `static/review-a-brief-history-of-intelligence.png`
- Used on: Five Breakthroughs and a Dishwasher
- Suits: the future as it was imagined; playful reviews about technology and its promises.

STYLE: Early-1960s American atomic-age futurism, as in mid-century magazine illustrations of the home of tomorrow:
flat colour areas, clean ink outlines, boomerang and starburst shapes, a muted palette of teal, cream, coral and
mustard. Friendly and deadpan funny. Not 3D-rendered, not photorealistic.

### film-still: painted still from an imagined film

- Reference: the prompt `hero-prompt-review-the-code-breaker.md`
- Used on: The Fire and the Apple (1990s science thriller), The Spec the Agent Does Not Write (high-fantasy matte)
- Suits: reviews of books that tell a story; one scene that carries the book's tension. Pick the genre from the book.

STYLE: A painted still from an imagined film of a named genre and decade (a 1990s science thriller, an epic fantasy):
its lighting, its palette, soft film grain. Painted, not photographic. All characters are original; nobody resembles a
real actor, and nothing is copied from a real film.

### anime-still and city-pop

- Reference: `static/review-infinite-jest.png` (anime still), `static/context-is-king.png`, `static/i-stopped-consuming.png`
  (city-pop and early-2000s pastiche)
- Used on: Choose With Care, Context Is King, I Stopped Consuming
- Suits: personal pieces, routines, places, melancholy or warm reviews of novels.

STYLE: A hand-painted still from a 1990s Japanese slice-of-life anime: clean cel-shaded figures over soft watercolour
backgrounds, gentle light, a little film grain; or a 1980s city-pop illustration, airbrushed, pastel and sunlit. All
characters are original.

### mood-board: aesthetics collage

- Reference: the `hero-prompt-bwwp-*.md` prompts
- Used on: Blue water, white plastic (one board per aesthetic)
- Suits: notes about an aesthetic, an era or a feeling.

STYLE: A mood board, the way the aesthetics community makes them: a tidy collage of eight to ten rectangular tiles of
different sizes, separated by thin gutters, on a plain background, each tile a photograph or a render that could have
been found online. No text, no logos, no real products.

### risograph: Swiss-modernist print

- Reference: the prompts `hero-prompt-what-i-do.md`, `hero-prompt-almost-irrelevant-risograph.md`
- Suits: small spot pictures, diagrams turned into posters, calm notes.

STYLE: A contemporary risograph print in the spirit of Swiss modernist design: flat geometric shapes, a strict grid,
generous white space, visible grain and slight misregistration between colour layers, three or four inks on off-white
paper.

### blueprint: technical rendering of an imagined thing

- Reference: `static/images/unbuilt/wasabi.webp`, `static/images/unbuilt/scent-device.avif`,
  `static/images/unbuilt/scent-robot.avif`
- Used on: Wasabi in Switzerland; The last sense to go digital
- Suits: renderings inside a note or article, of things that have not been built. Never graphs or diagrams: those are
  drawn on the page's paper (`AGENTS.md`, "A figure: drawing or rendering"). The caption says "imagined".

STYLE: Concept art, landscape, a technical blueprint illustration on a deep navy grid background, fine pale-blue
wireframe linework with restrained cyan and warm amber accents; living things keep their natural green. The object is
shown whole, as an isometric cutaway or in its setting. Amber marks the one thing to notice. No text, no letters, no
logos, no people.

## Pop culture, memes and games

The silly register. It is welcome: a hero may be funny, and a well-chosen meme says in one picture what a paragraph
says in two hundred words. The rule is taste, not solemnity.

- **Silly, not stale.** A meme the reader would scroll past as old (the ones every LinkedIn post used three years ago)
  makes the piece look old with it. Use a format only while it is alive, or one old enough to be a classic, and twist
  it so it says something about the piece. When unsure, choose a fresher one or a different preset.
- **Restage, do not paste.** The picture recreates the meme's composition, its pose and its joke, with original
  characters drawn in a style from the list above. No screenshot of the original, no real person's face, no character
  owned by a studio.
- **Our face on it.** The face or icon collaged onto the scene is ours: the raccoon of the badge, the small white robot,
  or the tanuki from the clearing. They can recur across pieces like a running gag.
- **One joke, and the caption lands it.** `mise run hero --caption "..."` adds the line; the picture carries no text.

### meme-restaged

- Reference: `static/the-spec-the-agent-does-not-write.png` (a fantasy-film meme restaged, with caption);
  `static/almost-irrelevant.png` and the other 960x300 heroes from before November 2026
- Suits: one sharp point; the pieces whose argument has a punchline.

STYLE: A restaging of a well-known meme format with original characters: the same composition, poses and timing as the
format, drawn as a [preset] (a painted film still, pixel art, a woodblock print), with the raccoon or the small white
robot in the main role. Nothing traced from the original image.

### game-cameo

- Reference: the pixel-rpg heroes
- Suits: pieces about play, engines, learning, simulation; anything that is secretly a game.

STYLE: A scene in the visual language of a game genre (a 16-bit RPG, a platformer, a racing game, a strategy map, a
fighting-game versus screen), drawn as an original game that never existed, with our mascot as the playable character.
No real game's characters, sprites, logos or interface.
