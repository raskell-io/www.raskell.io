+++
title = "Worlds That Talk Back"
date = 2026-12-19
draft = true
description = "Worlds I want to build, where AI, simulation, economics and history meet: what they are, how they could be built, and where each is likely to fail."

[taxonomies]
tags = ["simulation", "game-design", "games", "emergence", "agents", "world-building", "world-engines", "google-deepmind"]

[extra]
hero = "bleed"
cover = "covers/worlds-that-talk-back.avif"
image = "worlds-that-talk-back.avif"
author = "Raffael"
reads = ["seeing-like-a-state", "a-city-on-mars", "micromotives-and-macrobehavior", "growing-artificial-societies"]
in_short = [
  "In 2026 I started building my own entertainment; the part I want to go on with is worlds that run without me and surprise me.",
  "City builders, god games and immersive sims all have inhabitants that want things; none has inhabitants you can really talk to, and language models change that.",
  "Most of the ideas share one design: plain rules own the facts, a language model only speaks and judges, and nothing it says changes the world until the rules accept it.",
  "Four worlds are described here: a city whose people answer, a chronicle written by its own inhabitants, a duel in a city of machines, and a colony too far away for help.",
  "The arithmetic decides a lot: at local speeds a town can afford a few hundred spoken sentences per game day, so a world has to choose who gets to think.",
  "They are entertainment and an escape, they taught me economics and history as a child, and they are also how I think: the Human Macroscope asks how people add up, I understand what I can rebuild, and robots learn in simulation before the real world.",
  "On the surface it is about games; underneath it joins machine learning, robotics, simulation, economics, politics, geopolitics, anthropology and history in one kind of model.",
  "None of these exists. The smallest first step for each is at the end.",
]
+++

In *Anno 1602*, the people of my island could tell me exactly four or five things: that they wanted cloth, or spices, or a chapel, or that the taxes were too high. I was happy to spend whole evenings on it. What I wondered was what they said to each other when I was looking at another island.

This piece is about that question, and about the worlds I would like to build to answer it. On the surface it is about games. To me it is the one place where a dozen things I have carried around in my head for years meet: machine learning and robotics, simulation and game engines, economics small and large, how power and politics work in a town and between towns, anthropology and history, and the plain wish to be somewhere else for an evening. [I Stopped Consuming](/articles/i-stopped-consuming/) was about the year I began building my own entertainment, and it ended with a direction: I want to build worlds. What follows is the longer version: where my love of these games comes from, what they never managed to do, and four worlds I have not built yet, with my best guess at how each could be built and where it would fail. I am writing them down because [ideas have stopped waiting](/notes/ideas-stop-waiting/), and an idea that is written down is most of the way to a first prompt.

## Games about running a place

The games I mean have several names, and none of them fits exactly. The oldest is the city builder. In 1985 Will Wright began work on a game with no enemy to beat and no level to finish: you zone land, lay roads and power lines, set a tax rate, and watch a city grow or decline by rules you can learn but not command. Publishers turned it down, because it had none of the arcade action that sold games in the 1980s, and *SimCity* only came out in 1989, when Broderbund agreed to distribute it. It sold slowly at first and then very well, and it stands at the start of a whole genre, the [construction and management simulation](https://en.wikipedia.org/wiki/Construction_and_management_simulation), in which, as Wikipedia puts it, the goal is *"not to defeat an enemy, but to build something within the context of an ongoing process."*

{% graded_figure(src="worlds-that-talk-back-micropolis.avif", alt="A large city in Micropolis seen from above, with zones, roads, rail and a burnt district, and a message box listing pollution, traffic and crime") %}
*Micropolis*, the freed source code of the original *SimCity*. The whole city speaks through the box at the top left: *"Pollution very high. Heavy Traffic reported. Crime very high."* Screenshot by Tomhannen and bayo, GPLv3, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Micropolis_-_big_city.png).
{% end %}

In the same year the British studio Bullfrog released *Populous*, designed by Peter Molyneux and first tried out as a board game the team built from Lego. It makes you a deity over a people who walk, farm and multiply on their own, and whom you lead through direction, manipulation and divine intervention, never by the hand. It is considered the first [god game](https://en.wikipedia.org/wiki/God_game). Bullfrog went on to *Theme Park*, whose visitors get thirsty when you oversalt the chips and sick when the roller coaster runs too fast; the teenager who built them was Demis Hassabis, who later founded DeepMind. Molyneux carried the god game furthest in 2001 with *Black & White*, in which you also raise a creature that learns from what you do: according to the [Wikipedia article](https://en.wikipedia.org/wiki/Black_%26_White_(video_game)), it was taught with a reinforcement learning system of slaps and strokes, on top of a model of beliefs, desires and intentions. Hassabis worked on its early design for that reason, as I wrote in [Win Everything, Control No One](@/articles/win-everything-control-no-one.md): it was the first game whose creatures changed their own rules.

Where I grew up, the genre had a German accent and a German name, *Aufbauspiele*, the building games. *Anno 1602* came out in 1998, made by the Austrian studio Max Design and published by Sunflowers, and by 2002 it was the most commercially successful German video game ever. It is a colony sim on an archipelago: you sail out, settle islands, and then spend your evenings answering to the people who moved there. Pioneers become settlers, settlers become citizens and then merchants, and each class wants something finer than the last: cloth, then alcohol, tobacco and spices. Around it stood a whole shelf of German-language games: *Der Patrizier* (1992), a trading game among the towns of the Hanseatic League; *Die Siedler* (1993), whose carriers walk every log and sack of grain along the roads you build; *Die Völker* (1999), from the Viennese studio Neo Software; and *Die Gilde* (2002), a family saga played out over the generations of a late medieval town.

These games grew up next to the German board games, the *Autorenspiele* I wrote about in [Board games already solved agent coordination](@/notes/board-games-already-solved-agent-coordination.md), and they share their temperament: you compete for the same land and the same goods, you hurt each other only indirectly, and nobody is knocked out. The circle closed in 2020, when Martin Wallace turned *Anno 1800* into a board game for Kosmos.

{% graded_figure(src="worlds-that-talk-back-anno-1602.avif", alt="An island in Anno 1602 seen from above at an angle, built over with houses, squares and a palace to its shores, sailing ships at the quays and a farming colony on a neighbouring island") %}
*Anno 1602*, in the *History Edition* that Ubisoft announced in May 2020: one island built over to its shores, ships at the quays, and the next colony on the island beside it. Press screenshot © Ubisoft, from the [Ubisoft newsroom](https://newsroom.ubisoft-press.com/anno-history-collectionab-dem-25-juni-verfugbar), cropped.
{% end %}

## Why they are a joy

What is the pleasure in a game without an enemy? For me it is a particular kind of attention. You set up a chain, wood to planks to houses, sheep to wool to cloth, and then you watch it work: the carts move, the warehouse fills, and a district that wanted cloth stops complaining. Then a new class appears and wants something you cannot make yet, and the evening is gone. Most of these games have an army somewhere in their menus, and none of them needs it. Nothing is in a hurry, and a failing town fails slowly enough for you to see it coming and do something about it. As I put it in [Learning to Play](@/articles/learning-to-play.md), I like games best when they try to mimic reality and let a thick ruleset generate stories nobody wrote. *Anno 1602*, *Black & White* and *Dwarf Fortress* are all on [my list of the greatest games](@/notes/goat-games.md) for that reason.

It is also, plainly, a way out. A town that keeps living when I look away is a place that is not mine and asks nothing of me. I know that is escapism, as I admitted in [Blue water, white plastic](@/notes/blue-water-white-plastic.md), and I do not mind: the good kind of escape sends you back rested.

And the games taught me. *Anno* was where the child I was first learned what an economy is: that a town grows on chains of goods, that a tax rate is a bargain with the people who pay it, and that settlers who are not given cloth and spices do not stay quiet. *Anno 1602* put me on islands in a sea that looked to me like the Caribbean, in the century of colonies. *Anno 1404* (2009) split its world into an Occident and an Orient, and the western towns could not grow without spice and indigo shipped from the east, which was my first picture of the trade between East and West that ran along the Silk Road. *Anno 1800* (2019) is the Industrial Revolution, with its factories and its workers. I learned a good deal of history and economics from these games, roughly and with mistakes, and I kept the questions they raised.

{% graded_figure(src="worlds-that-talk-back-anno-1800.avif", alt="A harbour basin in Anno 1800 surrounded by red-brick warehouses with green roofs, small boats unloading, and factory chimneys smoking behind") %}
*Anno 1800* (2019), the seventh game of the series, in its *Speicherstadt* expansion from 2021: warehouses around a harbour basin, chimneys behind them, and a town that needs things. Press screenshot © Ubisoft, from the [Ubisoft newsroom](https://newsroom.ubisoft-press.com/anno-1800-mit-dem-season-3-pass-zuruck-in-die-alte-welt), cropped.
{% end %}

## Two ways into a world

All of these games look down from above. A second family goes in at street level. The [immersive sim](https://en.wikipedia.org/wiki/Immersive_sim) puts you inside the world, in the first person, among systems that respond to what you do, so that a problem can be solved in ways nobody designed: *System Shock* (1994) on a space station run by a hostile AI, *Deus Ex* (2000) across a cyberpunk 2052 in which most missions can be talked, sneaked or shot through. *Shenmue* (1999) is not usually counted among them, but it went furthest with the town itself. In its 1980s Yokosuka, shops open and close, buses run to timetables, and the people keep daily routines by the game's clock; during development, Wikipedia records, several of them walked into the convenience store as part of their routine and got trapped there.

One game tried to have both views at once. *Dwarf Fortress*, in alpha since 2006, generates a world and [lets its history develop](https://en.wikipedia.org/wiki/Dwarf_Fortress) for as many years as you choose before you arrive, and then lets you run a fortress of dwarves in it or walk through it as a single adventurer. Wikipedia files it as a management simulation and a roguelike at once.

{% graded_figure(src="worlds-that-talk-back-dwarf-fortress.avif", alt="Part of a Dwarf Fortress world map drawn in coloured text characters: grey mountains, green forests, blue sea and rivers") %}
Part of a world generated by *Dwarf Fortress*, every mountain, forest and river a character on the screen. Map by Aaron A. Reed for *50 Years of Text Games*, PNG version by Dabmasterars, CC BY 4.0, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Drawf_Fortress_-_Aaron_A._Reed_world_map.png), cropped.
{% end %}

## What was missing

All of these games have inhabitants that want things. None of them has inhabitants you can really talk to. The management games show you the whole town and let you hear nobody: it speaks through meters, charts and an adviser's message box. The immersive sims put you in front of one person at a time, and that person answers from a script, with a few lines, the same ones on the second visit, and a dialogue tree that ends where the writers stopped. There was no affordable way to make anything else. In [The traveller mode](@/notes/the-traveller-mode.md) I quoted Ken Levine, who made *BioShock*, on why games are full of violence: it is relatively easy to simulate. A sword swing is a few numbers. A conversation with a rice merchant is not.

Then, in April 2023, Joon Sung Park and others put twenty-five language model agents into a small town. They told one of them that she wanted to throw a Valentine's Day party. Over the next two days of game time the agents spread the invitations, made new acquaintances, asked each other out, and coordinated to arrive together ([Generative Agents](https://arxiv.org/abs/2304.03442)). What they needed for it was a way to observe, to plan, and to reflect on what they remembered.

That paper answered whether it can be done. It left open whether it can be a game: something with stakes and rules that hold, running on a machine I own, and interesting in the third hour. My own first try was [Terrarium](https://terrarium.raskell.io), a small society of language model agents with personalities, needs, memories, and beliefs that can be wrong.

The first run was called First Winter: ten people on a ten-by-ten map, with too little food and, from day seventy-five, a winter. I stopped it after three days, long before the winter came. I had given them personalities, aspirations, and a larder that was meant to run short, and what they did with it was pass the food around. Faye gave Hana a ration, Hana gave one back, and they kept that up every day for three days; Bria and Petra did the same. Half the town did nothing the chronicle could record. Garen, whose aspiration was to become powerful and influential, ended the run with the most food of anyone, without having done anything. Nobody went hungry, nobody died, and nothing happened. It was the most polite society I have seen and the dullest, and it taught me what the rest of this piece rests on: left alone, a model is agreeable, so the conflict has to come from the rules, and the rules have to bite early. A winter due on day seventy-five is a winter nobody stays for.

## One design under all of them

When I sketch these worlds, I keep arriving at the same three layers.

{% diagram(title="Rules own the facts, models own the voices") %}
  THE WORLD     plain code, deterministic, saved
                grain, walls, weather, who is where, who owns what
                   │                                  ▲
                   │ what this person could know      │ accepted actions only
                   ▼                                  │
  THE PERSON    needs, traits, memory, beliefs     THE GATE
                (beliefs may be wrong)             is it possible? is it allowed?
                   │                                  ▲
                   ▼                                  │
  THE VOICE     a language model: speaks, chooses one proposed action
{% end %}

The world is ordinary code, and it alone decides what is true. The person is data: what they need, what they remember, and what they believe, which is not always what happened. The voice is a language model that is shown only what that person could know, and returns a sentence and one proposed action. The gate checks the proposal against the rules and either applies it or tells the person that it did not work.

In Rust, the important part is small:

```rust
/// What the voice may ask for. It cannot write to the world.
enum Intent {
    Say { to: PersonId, text: String },
    Give { to: PersonId, what: Good, amount: u32 },
    Go { to: PlaceId },
    Wait,
}

fn step(world: &mut World, who: PersonId, intent: Intent) -> Result<Event, Refusal> {
    let action = world.check(who, intent)?;   // enough grain? same room? alive?
    Ok(world.apply(action))                   // the only place facts change
}
```

A baker can promise you a hundred loaves. The promise is real, because he said it and you will remember it, and the loaves are not, because `check` counts the flour. That gap is where the stories come from. A model that could write to the world directly would simply have the loaves appear, and by the second evening nothing in the place would mean anything.

It is the same separation I care about at work, where a model proposes and something stricter than a model decides. In [Plan, then let go](/notes/plan-then-execute/) I enjoyed finding one idea in a game and in an agent harness, and this is a second.

## Who gets to think

A town of five hundred people sounds modest until everyone has to think with a language model. In [the article on my home lab](/articles/shiioo-reimagined-and-a-home-ai-lab/) I worked out a ceiling of about 34 tokens per second for a dense 70-billion-parameter model at 4-bit precision on the Mac Studio I am still waiting for. Take that ceiling, allow sixty tokens for a sentence and an action, and ignore the time to read the prompt:

```text
one utterance             60 tokens / 34 tokens per second   ≈  1.8 seconds
500 people, once a day    500 x 1.8 s                        ≈  15 minutes per game day
500 people, hourly        16 waking hours x 15 min           ≈  4 hours per game day
```

So a world like this has to choose who thinks and when. My answer is four levels of attention:

| Level | Who | What runs them |
|---|---|---|
| Crowd | everyone, always | needs and timetables, plain code |
| Neighbour | people near you, or near something unusual | a small model, one line, often reused |
| Character | the twenty or so you know by name | a larger model, memory, reflection overnight |
| Chronicler | nobody in the town | reads the event log after the week and decides what mattered |

People move between the levels. The woman who sells fish is crowd until you ask her about her brother, and from then on she is somebody. That happens to be how attention works in a real town, too. I like that the budget and the fiction want the same thing.

The four worlds below use this design and these levels in different proportions. Each starts with an evening in it, then names what already exists, how it would work, what I would find out by building it, and where it would fail.

## World one: a city whose people answer

It is the third autumn on the island, and the tobacco is late. The ledger says the plantation on the north shore is fine. The harbour master says it is not: a sloop came in yesterday, its captain was drinking in the tavern by the quay, and he swears the planters up north are holding back their leaves until you lower the export duty. You walk down to the warehouse and ask the clerk. He has heard nothing of the kind, but he did see two planters arguing with your tax collector last week, and he would not trust that tax collector with a goat. By the evening you have four stories, two of them flattering to whoever is telling them, and a decision to make about the duty that one of them will hold against you.

That is the whole idea: a city builder on an island, in the tradition of *Anno*, in which you never see a satisfaction meter or an adviser's message box. If you want to know how the dockers are doing, you go down to the dock and ask one. He tells you what he believes, coloured by his mood and by what his cousin said. Ask the foreman and you get a different city. Petitions arrive in the handwriting of people who can exaggerate. You have to govern on testimony.

**What already exists.** The genre has always told you how people feel through instruments. *Frostpunk* (11 bit studios, 2018) is the boldest recent case: a city in an endless winter, with a hope meter and a discontent meter at the top of the screen, and laws that move them, until the people revolt if you let them fall too far. The meters are honest, which is exactly what real towns are not. The *Generative Agents* paper showed the other half: in a small town of twenty-five agents, one agent was given the wish to throw a Valentine's Day party, and over the next two days the others spread the invitations, asked each other out, and turned up together at the right time. News travelled from person to person without anyone writing the route. Put the two together and the meter turns into a crowd of people, each of whom knows a little and gets some of it wrong.

**How.** The economy is classic and fully simulated: production chains, warehouses, ships, the usual. The people sit on the four levels from above, so the dockers you will never meet are numbers, and the harbour master is a character with a memory. Rumours are objects, and their shape is what makes the game:

```rust
/// A claim about the world, as one person holds it.
struct Rumour {
    claim: Fact,            // "the planters hold back tobacco"
    heard_from: PersonId,   // who told me
    hops: u8,               // how many mouths it passed through
    drift: f32,             // how far the claim has moved from what happened
    flatters: Option<PersonId>, // whom the telling makes look good
}
```

Testimony is generated from a person's beliefs and never from the true state, so being misled is a rule of the game and not a hallucination. Each retelling may add drift, and people repeat more readily what flatters their friends. The world keeps the true event in its log, so at the end of a year the game can show you, if you want, which of your decisions rested on things that never happened.

**What I would find out.** How much a ruler can know. James C. Scott's *Seeing Like a State* (1998), which is still on my reading list, is about grand plans that fail because a state can only govern what it has made legible, and ignores what it cannot see. A city builder hands you perfect measurement for free; this one takes it away and asks what governing feels like without it. My guess is that you would start to value the people who tell you bad news, and that the game would teach that faster than any book.

**Where it fails.** Reading. A city that talks is a city that produces text, and text is work. An evening of *Anno* is mostly looking, and a game that turns it into an evening of reading has lost what it was copying. I think it needs few words, well chosen: most testimony as a line or a glance, a sour face at the market, a song the dockers stop singing when you arrive, and long conversations only with the handful of people you have chosen to know.

## World two: the chronicle

You open a book. It is the history of a valley, written by its own people over a hundred years, and it begins with the founding of the mill in the village by the river. The scribe of the upper village records that the mill was built with stone from their quarry and never paid for. The scribe of the river village, three entries later, records that the upper village offered the stone as a gift at a wedding. Forty years on, a third scribe repeats the first version as plain fact, because her teacher had copied it. In the year the river floods, every scribe blames someone else. You read to the end, and then you do what the book cannot: you walk into the last year of the valley, find the oldest woman in the upper village, and ask her about the stone.

Nobody plays this world while it runs. You generate a valley with four or five villages, let a hundred years pass overnight, and receive the book in the morning. The game starts when you begin to doubt it.

**What already exists.** *Dwarf Fortress* generates a world's history before you play and keeps all of it in its Legends mode, a record of every civilisation, site and figure that ever lived; one of its two makers, Zach Adams, studied ancient history, and the writings of Assyrian kings and Suetonius's *The Twelve Caesars* shaped it. *Caves of Qud* goes a step further: each game invents five ancient rulers, the Sultans, and the player learns about them from word of mouth and old texts, which the game lets be biased and contradict each other. Both write the bias themselves, from rules and templates. What a language model adds is scribes who are biased in their own words, for their own reasons, and who read each other.

There is an old experiment behind this as well. In *Remembering* (1932), the psychologist Frederic Bartlett gave English readers a Native American folk tale, *The War of the Ghosts*, and asked them to recall it later. What did not fit their own expectations dropped out, or turned into something more familiar. A chain of scribes is that experiment, run for a century, with a village's pride added. Akira Kurosawa's *Rashomon* (1950) gave the result a name: one event, several witnesses, and no telling that agrees.

**How.** The event log is the truth and is never shown. Each village has a scribe with loyalties, a temperament and a limited view, who writes one entry a year from what reached them. Later scribes read the earlier entries and inherit their mistakes along with their facts. The book is assembled from the entries as they stand, so a scribe can be wrong for sixty pages before anyone notices:

```text
Year 31, upper village (Ida, miller's daughter)
  The river people opened the sluice in the night, and our meadow drowned.

Year 31, river village (Tomas, priest)
  The rain came for six days. God spared the church and took the low meadows.

Event log, year 31 (never shown)
  Rain, six days. Sluice opened by a river villager to save the mill. Upper meadow flooded.
```

It is my historical atlas [Chronicle of Earth](https://chronicle-of-earth.github.io/), in which disagreement between sources is preserved rather than settled, turned into a game. It can run overnight, since nobody is waiting, which makes it the cheapest of the four, and probably the first I would build.

**What I would find out.** Two things. Whether a model can keep a point of view for a hundred years, which is a harder test than keeping one for a conversation. And, with the same seed run twice, how much of a valley's history is fate and how much is chance; that is the question of [Humanity as a person](@/notes/humanity-as-a-person.md), whether humanity started again would grow into the same personality, small enough to run on a desk.

**Where it fails.** Sameness. First Winter was dull after three days, and a hundred years of reasonable people would be a dull book. Scarcity, inheritance, weather and grudges have to be in the rules, so that the scribes have something real to disagree about. A chronicle of a valley where nothing happened is accurate and unreadable.

## World three: a duel in a city of machines

Two minutes in, you have taken the factory by the river and lost the radar hill. Your tanks are rolling toward the enemy gate on their own, slowly, and you know that his helicopters will reach them before they arrive, unless you go with them. Going with them means leaving the factory, and the factory is the only thing paying for the next wave. So you ride with the tanks, in the hover form, fast and thin-skinned, and you hear the factory fall behind you.

I wrote about this one in [a note on Future Cop](/notes/a-duel-between-genres/): one against one, a ruined city, and a single transforming unit per player that is both hero and commander. Everything you own can be taken, and the only way to protect a place is to be there. *Future Cop: L.A.P.D.* had it in 1998 as a side mode called Precinct Assault, and *Herzog Zwei* had something close on the Mega Drive in 1989. Nobody has built the version I want since.

It needs no language model at all. I include it because a world can be interesting through tension as well as through talk, and because it raises a problem I do know something about. A duel needs an opponent, and the opponent has to be built.

**What already exists.** AlphaZero learned Go, chess and shogi from self-play alone, and I trained small engines of my own that way in [Learning to Play](/articles/learning-to-play/). Real-time strategy is harder: in the history I reviewed in [Win Everything, Control No One](@/articles/win-everything-control-no-one.md), DeepMind's AlphaStar ended up beating 99.8 percent of ranked human players at StarCraft II, while a purely self-taught StarCraft agent never got off the ground. On the side of fun, Valve's *Left 4 Dead* (2008) has a Director, a system that watches how each player is doing and places enemies and supplies to keep the tension up. Nobody wins against the Director; it is there to make a good evening. The opponent I want is a little of both.

**How.** A deterministic simulation that can run much faster than real time without graphics, and an opponent trained by self-play on it. Hidden information, real time and continuous movement make it far harder than chess, so I would start on one small arena with five turrets and two tanks, and grow the map only when the opponent stops being stupid on the small one.

**What I would find out.** Whether a learned opponent can be taught to be a good sparring partner rather than a wall. That is the same question as an agent that should help a person rather than beat a benchmark, in a form where the answer shows on a scoreboard in twenty minutes.

**Where it fails.** An opponent trained to win is not trained to be fun. That needs a second goal, such as staying close to the player's strength the way the Director does, without the player noticing the hand on the scale. I do not know yet how to write that goal down.

## World four: too far for help

The message from the colony arrives at 9:14 in the evening. It was sent at 8:52. Ana, the engineer, writes that the second greenhouse has a crack along its seal, that Joon wants to patch it tonight and Mirela wants to wait for daylight, and that they would like your opinion. You write back that they should wait. The answer will reach them at 9:36. You make tea. At 10:01 the next message comes in: they did not wait, the patch held for now, Joon is fine, and Mirela has not spoken to him since. Ana adds, at the end, that they read your message after it was done.

A colony on Mars, and you are mission control on Earth. You never act, you only write, and every message takes between three and twenty-two minutes to arrive, depending on where the two planets stand. By the time your advice lands, the situation has moved and the people there have decided something. Terrarium already has a Mars scenario and a space station among its settings; this would make the distance the game.

**What already exists.** *Lifeline* (Three Minute Games, 2015) is the nearest thing I know: you text with Taylor, a student stranded on a moon, and Taylor answers in real time, so that *"[Taylor is busy]"* can mean an hour of waiting, and a wrong suggestion can get Taylor killed. It is a written story with branches, though, and Taylor never stops listening to you. The delay itself is real: one way, a signal from Earth to Mars takes about three minutes at the closest and about twenty-two at the farthest. *A City on Mars* by Kelly and Zach Weinersmith, which is waiting on my reading list, promises that the hard part of living there is mostly not the rockets, and that is the part this world is about.

**How.** Your messages enter the world as letters, delivered late. Each colonist reads them with their own opinion of you, and that opinion is state in the world, not a mood the model improvises: it rises when your last advice turned out well, falls when it did not, and falls further when you were right and rude about it. The colonists talk among themselves about you, as the dockers of world one talk about their governor. Over months you find out whether they still listen. [Waterfront](@/notes/orders-for-the-week.md), my successor to *Gangsters*, has the same rhythm at the scale of a week: plan, let go, and live with the result, which wargamers call WEGO and which I wrote about in [Plan, then let go](/notes/plan-then-execute/).

**What I would find out.** What authority is when you cannot enforce anything. Mission control has no hands; it only has advice, and a record of how good that advice has been. That is also the position of anyone who runs agents they cannot watch in real time, and I would like to feel it from the other side.

**Where it fails.** Trust has to be earned and lost by rules the player can feel, or it becomes a mood that the model improvises. And waiting is only suspense while you care: if the six people up there stay names, twenty minutes is just a loading screen.

## Worlds nobody writes

I am far from the first to want a world that runs by itself and tells a story nobody wrote. Three traditions have been at it, one of them for half a century, each from a different side, and each got one part right that the others missed. My worlds borrow from all three, so it is worth saying what each of them is.

**Small rules, whole societies.** In 1969 and 1971 the economist Thomas Schelling published what he called a general theory of tipping. Its best-known model is a grid of households, each of which only wants a few neighbours like itself and moves when it has too few. Nobody in it wants a divided town, and a divided town is what comes out: a mild preference, repeated, produces de facto segregation. Schelling later called the book *Micromotives and Macrobehavior* (1978), which is the best name I know for what a simulated town does. In 1996 Joshua Epstein and Robert Axtell went further in *Growing Artificial Societies: Social Science from the Bottom Up*. Their Sugarscape is a grid of 51 by 51 cells with sugar on it; agents look around, move to the nearest sugar and eat. Depending on the rules switched on, they also trade, lend, inherit, pollute, fight and pass on diseases, and out of that come migrations and unequal wealth that nobody programmed. This is the tradition of agent-based modelling, and it is the honest ancestor of the [Human Macroscope](https://human-macroscope.github.io/): the large picture grown from the small one. What it never had was people who could tell you anything. A Sugarscape agent has a vision range and a metabolism, and no opinion of you.

**Societies of language models.** The second tradition is three years old. *Generative Agents* gave twenty-five people in a small town a memory, reflection and a language model, and a party invitation spread through them by itself. *Project Sid*, from October 2024, put from ten to more than a thousand agents into *Minecraft* and reported that they took on specialised roles, kept and changed shared rules, and passed on culture and religion. Further back, Hassabis's Gaia tried to grow a simulated natural world for agents, and the history I reviewed in [Win Everything, Control No One](@/articles/win-everything-control-no-one.md) counts it among DeepMind's failures. These projects show that the voices work, and at a scale that would have sounded absurd five years ago. The open question for me is the other half: in such a society, what is true, and who decides it? A town in which the model can narrate its way past a shortage has no shortages.

**The model as the world.** The third road gives up on rules altogether. In *World Models* (2018), David Ha and Jürgen Schmidhuber trained a network to predict a game's next moments, then trained an agent entirely inside that prediction, its own dream, and the agent still worked when moved back to the real game. In August 2024 *GameNGen* ran *Doom* with no game engine at all, only a diffusion model drawing the next frame from the last ones and the player's input, at 20 frames per second on a single TPU; people shown short clips could barely tell it from the original. Google DeepMind's [Genie 3](https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/), from August 2025, generates an environment you can walk through at 24 frames per second in 720p, and stays consistent for a few minutes. NVIDIA's Cosmos platform, from January 2025, makes the same bet for robots and opens its paper with the sentence that sums up the whole road: *"Physical AI needs to be trained digitally first."*

Set side by side, the three look like this, with my own design as a fourth row:

| | Who decides what is true | What it remembers | What it is good for | What it lacks |
|---|---|---|---|---|
| Agent-based models | the rules | everything, exactly | seeing how the large comes out of the small | people who can speak |
| Language-model societies | often the model itself | what the agents write down | voices, plans, gossip, culture | facts that cannot be talked away |
| The model as the world | the model, frame by frame | a few minutes | pictures, physics, endless places | a past, and therefore consequences |
| My worlds | the rules, through the gate | everything, exactly | people who speak inside a world that holds | the pictures, for now |

The last row is a bet, and I could be wrong about it. A world that is generated frame by frame is an astonishing thing to see, and it is the opposite of what I want: a world that forgets what is behind me cannot hold a grudge, and a town without grudges has no history. Robots need the drawn world, because the real one is made of light and friction that nobody can write down as rules. Towns need the remembered world, because what matters in them is who owes whom. My guess is that the roads meet, with rules remembering, language models speaking and generative models drawing, and that the first good world built that way will feel as new as *SimCity* did in 1989. I would be glad to be overtaken by someone who does it better.

## Why worlds

Playing these games needs no reason beyond the evening it fills. Building them is another matter, and my reasons for it go past entertainment.

A world that runs is the one kind of model in which all the things I think about have to work together, because none of them can be left out without the town falling over. This is where each of them shows up in the four worlds:

| Field | Where it lives in these worlds |
|---|---|
| Machine learning and AI | the voices, the scribes, the opponent trained by self-play |
| Robotics and physical AI | the habit of learning in a world that is cheap to reset before trusting the real one |
| Simulation and game engines | the world layer: deterministic rules, saved state, a clock that can run faster than real time |
| Graphics and virtual worlds | what the player sees and walks through, and the question of whether a model should draw the world or only remember it |
| Microeconomics | production chains, a baker who counts his flour, a price that moves with a rumour |
| Macroeconomics | duties, taxes and trade between islands, and what a whole economy does when one of them changes |
| Politics and society | governing on testimony, whose story is believed, when people stop listening to you |
| Geopolitics | villages and islands with their own interests, who trades with whom, who controls the passage |
| Anthropology and history | how a culture comes out of its people, and how its history gets written, wrongly, by them |
| Entertainment and escape | the evening in it, which has to be worth having or none of the rest matters |

None of these is new to me; I have been reading and building around each of them for years. What is new is a place where they stop being separate subjects.

The first is scale. I think a lot about how people add up: how traits, roles and relations combine into a town, a culture and a history. That question is the [Human Macroscope](https://human-macroscope.github.io/), a research project of mine that looks at people at every distance, from one person to a civilisation; I wrote about where it began in [Humanity as a person](@/notes/humanity-as-a-person.md). A simulation at the level of a civilisation is the same question turned into a machine. Instead of describing how a town comes out of its people, you let the people run and see whether a town comes out.

The second is how I understand anything at all. I understand a system best when I have rebuilt it, even badly. A model I made myself shows me which parts I had to invent because I did not know them, and those parts mark where my understanding ends. Richard Feynman left the short version on his blackboard when he died in 1988: *"What I cannot create, I do not understand."* Hassabis likes to cite it, and it was the honest reason I trained my own game engines in [Learning to Play](@/articles/learning-to-play.md).

The third is where this goes beyond games. Robots are trained in simulation first for the same reason: a world that is cheap to reset and impossible to damage is the right place to learn, and only what survives there is trusted with a real arm or a real road. In January I started [RoboGym](https://github.com/raskell-io/robogym) as a training ground of that kind, in the browser, and in [Solved Enough](@/articles/solved-enough.md) I wrote about why I think data from the physical world is where the next work is. A town of talking agents and a gym for robots look like different projects. To me they are one habit: build the world small enough to run, let something live or learn in it, and see what the copy teaches me about the original. Claude Shannon argued the same about chess in 1950: a game is worth solving as a wedge into problems of the same shape that matter more, and in [Shannon's wedge](@/notes/shannons-wedge.md) I followed that wedge all the way to proteins.

The child who learned from *Anno* what a tax rate is and the person who now wants to know how a town comes out of its people are the same, and the games asked the question first.

## The objections

**Nobody asked for these.** That is the point of them. The [home-cooked argument](/articles/i-stopped-consuming/#a-home-cooked-meal) holds for a world as well as for an app: it can be fitted to one person, and then it may turn out that a few others have the same taste.

**It may not be fun.** Most simulations are more fun to build than to play. My test is simple and hard: do I open it on an evening when I do not feel like working on it?

**Simulated people can be used carelessly.** A world full of persuasive voices that remember you is also a description of something manipulative. Mine run locally, forget when I delete the save, and have nothing to sell.

## The smallest first steps

| World | First evening | I continue if |
|---|---|---|
| The city | one dock, three dockers, one false rumour | asking around feels like finding something out |
| The chronicle | one village, ten years, two scribes | I read to the end |
| The duel | one arena, no art, a scripted opponent | I ask for a rematch |
| The colony | six people, letters by hand | I worry about one of them the next day |

The worry in the last row is the measure for all of them. I do not need the people in these worlds to be real. I need to catch myself wondering how they are when I am looking at another island.

## References

- Joon Sung Park, Joseph C. O'Brien, Carrie J. Cai, Meredith Ringel Morris, Percy Liang and Michael S. Bernstein, [Generative Agents: Interactive Simulacra of Human Behavior](https://arxiv.org/abs/2304.03442), arXiv:2304.03442, 2023.
- [Anno 1503](https://en.wikipedia.org/wiki/Anno_1503) (on Max Design as an Austrian studio, and Anno 1602 as the most commercially successful German video game by 2002), [Anno 1404](https://en.wikipedia.org/wiki/Anno_1404) (Related Designs and Blue Byte, 2009) and [Anno 1800](https://en.wikipedia.org/wiki/Anno_1800) (Ubisoft Blue Byte, 2019), Wikipedia, read 14 December 2026.
- Ubisoft newsroom: [Anno History Collection ab dem 25. Juni verfügbar](https://newsroom.ubisoft-press.com/anno-history-collectionab-dem-25-juni-verfugbar), 26 May 2020 (the Anno 1602 screenshot), [Anno 1800 mit dem Season 3 Pass zurück in die Alte Welt](https://newsroom.ubisoft-press.com/anno-1800-mit-dem-season-3-pass-zuruck-in-die-alte-welt), 9 February 2021 (the press screenshot), and [Anno 1800: Das Brettspiel ab sofort erhältlich](https://newsroom.ubisoft-press.com/anno-1800-das-brettspiel-ab-sofort-erhaltlich), 21 October 2020, both in German.
- Richard Feynman's blackboard at the time of his death, February 1988, [Caltech Archives](https://digital.archives.caltech.edu/collections/Images/1.10-29/), quoted via [Wikiquote](https://en.wikiquote.org/wiki/Richard_Feynman).
- Games behind the four worlds: [Frostpunk](https://en.wikipedia.org/wiki/Frostpunk) (11 bit studios, 2018), [Caves of Qud](https://en.wikipedia.org/wiki/Caves_of_Qud) (Freehold Games), [Left 4 Dead](https://en.wikipedia.org/wiki/Left_4_Dead) (Valve, 2008) and its AI Director, [Lifeline](https://en.wikipedia.org/wiki/Lifeline_(2015_video_game)) (Three Minute Games, 2015, written by Dave Justus), [Future Cop: LAPD](https://en.wikipedia.org/wiki/Future_Cop:_LAPD) (EA Redwood Shores, 1998) and [Herzog Zwei](https://en.wikipedia.org/wiki/Herzog_Zwei) (Technosoft, 1989), Wikipedia, read 14 December 2026.
- Frederic Bartlett, *Remembering: A Study in Experimental and Social Psychology*, Cambridge University Press, 1932, and its *War of the Ghosts* experiment, summarised in [Frederic Bartlett](https://en.wikipedia.org/wiki/Frederic_Bartlett), Wikipedia; [Rashomon effect](https://en.wikipedia.org/wiki/Rashomon_effect), after Akira Kurosawa's *Rashomon* (1950) and Ryūnosuke Akutagawa's story *In a Grove*.
- [Colonization of Mars](https://en.wikipedia.org/wiki/Colonization_of_Mars), Wikipedia, for the one-way signal delay of about 3 to 22 minutes; Kelly and Zach Weinersmith, *A City on Mars*, 2023.
- James C. Scott, *Seeing Like a State: How Certain Schemes to Improve the Human Condition Have Failed*, Yale University Press, 1998.
- Thomas C. Schelling, *Micromotives and Macrobehavior*, W. W. Norton, 1978, after his articles of 1969 and 1971; [Schelling's model of segregation](https://en.wikipedia.org/wiki/Schelling%27s_model_of_segregation) and [Thomas Schelling](https://en.wikipedia.org/wiki/Thomas_Schelling), Wikipedia.
- Joshua M. Epstein and Robert Axtell, *Growing Artificial Societies: Social Science from the Bottom Up*, Brookings Institution Press and MIT Press, 1996; [Sugarscape](https://en.wikipedia.org/wiki/Sugarscape) and [Agent-based model](https://en.wikipedia.org/wiki/Agent-based_model), Wikipedia.
- Altera.AL, [Project Sid: Many-agent simulations toward AI civilization](https://arxiv.org/abs/2411.00114), arXiv:2411.00114, 2024.
- David Ha and Jürgen Schmidhuber, [World Models](https://arxiv.org/abs/1803.10122), arXiv:1803.10122, 2018.
- Dani Valevski, Yaniv Leviathan, Moab Arar and Shlomi Fruchter, [Diffusion Models Are Real-Time Game Engines](https://arxiv.org/abs/2408.14837) (GameNGen), arXiv:2408.14837, 2024.
- NVIDIA, [Cosmos World Foundation Model Platform for Physical AI](https://arxiv.org/abs/2501.03575), arXiv:2501.03575, 2025.
- Google DeepMind, [Genie 3: A new frontier for world models](https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/), 5 August 2025.
- [Anno 1602](https://en.wikipedia.org/wiki/Anno_1602) (Max Design, 1998), [Black & White](https://en.wikipedia.org/wiki/Black_%26_White_(video_game)) (Lionhead Studios, 2001) and [Dwarf Fortress](https://en.wikipedia.org/wiki/Dwarf_Fortress) (Bay 12 Games, first alpha 2006), Wikipedia.
- [The Patrician](https://en.wikipedia.org/wiki/The_Patrician_(video_game)) (Ascaron, 1992), [The Settlers](https://en.wikipedia.org/wiki/The_Settlers_(1993_video_game)) (Blue Byte, 1993), [Die Völker](https://de.wikipedia.org/wiki/Die_V%C3%B6lker) (Neo Software and JoWooD, 1999, in German), [Europa 1400: The Guild](https://en.wikipedia.org/wiki/Europa_1400:_The_Guild) (4HEAD Studios, 2002) and [Eurogame](https://en.wikipedia.org/wiki/Eurogame), Wikipedia, read 14 December 2026.
- [Immersive sim](https://en.wikipedia.org/wiki/Immersive_sim), [System Shock](https://en.wikipedia.org/wiki/System_Shock) (Looking Glass Technologies, 1994), [Deus Ex](https://en.wikipedia.org/wiki/Deus_Ex_(video_game)) (Ion Storm, 2000) and [Shenmue](https://en.wikipedia.org/wiki/Shenmue_(video_game)) (Sega AM2, 1999), Wikipedia, read 14 December 2026.
- [Construction and management simulation](https://en.wikipedia.org/wiki/Construction_and_management_simulation), [God game](https://en.wikipedia.org/wiki/God_game), [SimCity](https://en.wikipedia.org/wiki/SimCity_(1989_video_game)) (Will Wright, Maxis, 1989) and [Populous](https://en.wikipedia.org/wiki/Populous_(video_game)) (Bullfrog Productions, 1989), Wikipedia, read 14 December 2026.
- Screenshots and map from Wikimedia Commons: [Micropolis, big city](https://commons.wikimedia.org/wiki/File:Micropolis_-_big_city.png) (GPLv3), and Aaron A. Reed's [Dwarf Fortress world map](https://commons.wikimedia.org/wiki/File:Drawf_Fortress_-_Aaron_A._Reed_world_map.png) (CC BY 4.0).
