---
title: "Worlds That Talk Back"
url: https://raskell.io/articles/worlds-that-talk-back/
author: Raffael Schneider
date: 2026-12-21
description: "Worlds I want to build, where AI, simulation, economics and history meet: what they are, how they could be built, and where each is likely to fail."
tags: [simulation, game-design, games, emergence, agents, world-building, world-engines, google-deepmind]
---

# Worlds That Talk Back

## In short

In 2026 I started building my own entertainment. What I want to build next is worlds that run without me and surprise me. In city builders, god games and immersive sims the people want things, but you cannot really talk to them. Language models could change that. In my design plain rules decide what is true. A language model speaks for the people, and what it proposes only happens if the rules accept it. I describe four worlds: a city you govern by asking people, a chronicle written by its own inhabitants, a duel in a city of machines, and a colony too far away for help. At local speeds a town can afford a few hundred spoken sentences per game day, so a world has to choose who gets to think. These games taught me economics and history as a child. Building one is also a way to study how a town comes out of its people, and robots learn in simulation for similar reasons. None of these exists. The smallest first step for each is at the end.

In *Anno 1602*, the people of my island could tell me exactly four or five things: that they wanted cloth, or spices, or a chapel, or that the taxes were too high. I was happy to spend whole evenings on it. What I wondered was what they said to each other when I was looking at another island.

I would like to build worlds that answer that question. [I Stopped Consuming](https://raskell.io/articles/i-stopped-consuming/) was about the year I began building my own entertainment, and it ended with this plan. Here is the longer version: where my love of these games comes from, what they never managed to do, and four worlds I have not built yet, with my best guess at how each could be built and where it would fail. They are games, but a lot of what I have been reading and building around for years comes together in them, from machine learning, robotics and simulation to economics, politics, anthropology and history. I am writing the ideas down now because [ideas have stopped waiting](https://raskell.io/notes/ideas-stop-waiting/).

## Games about running a place

The games I mean have several names, and none of them fits exactly. The oldest is the city builder. In 1985 Will Wright began work on a game with no enemy to beat and no level to finish: you zone land, lay roads and power lines, set a tax rate, and watch a city grow or decline by rules you can learn but not command. Publishers turned it down, because it had none of the arcade action that sold games in the 1980s, and *SimCity* only came out in 1989, when Broderbund agreed to distribute it. It sold slowly at first and then very well, and it stands at the start of a whole genre, the [construction and management simulation](https://en.wikipedia.org/wiki/Construction_and_management_simulation), in which, as Wikipedia puts it, the goal is *"not to defeat an enemy, but to build something within the context of an ongoing process."*

![A large city in Micropolis seen from above, with zones, roads, rail and a burnt district, and a message box listing pollution, traffic and crime](https://raskell.io/worlds-that-talk-back-micropolis.avif)

**Micropolis*, the freed source code of the original *SimCity*. The whole city speaks through the box at the top left: *"Pollution very high. Heavy Traffic reported. Crime very high."* Screenshot by Tomhannen and bayo, GPLv3, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Micropolis_-_big_city.png).*

In the same year the British studio Bullfrog released *Populous*, designed by Peter Molyneux and first tried out as a board game the team built from Lego. It makes you a deity over a people who walk, farm and multiply on their own, and whom you lead through direction, manipulation and divine intervention, never by the hand. It is considered the first [god game](https://en.wikipedia.org/wiki/God_game). Bullfrog went on to *Theme Park*, whose visitors get thirsty when you oversalt the chips and sick when the roller coaster runs too fast; the teenager who built them was Demis Hassabis, who later founded DeepMind. Molyneux's most ambitious god game was *Black & White* (2001), in which you also raise a creature that learns from what you do: according to the [Wikipedia article](https://en.wikipedia.org/wiki/Black_%26_White_(video_game)), it was taught with a reinforcement learning system of slaps and strokes, on top of a model of beliefs, desires and intentions. Hassabis worked on its early design for that reason, as I wrote in [Win Everything, Control No One](https://raskell.io/articles/win-everything-control-no-one/): it was the first game whose creatures changed their own rules.

Where I grew up, the genre had a German accent and a German name, *Aufbauspiele*, the building games. *Anno 1602* came out in 1998, made by the Austrian studio Max Design and published by Sunflowers, and by 2002 it was the most commercially successful German video game ever. It is a colony sim on an archipelago: you sail out, settle islands, and then spend your evenings answering to the people who moved there. Pioneers become settlers, settlers become citizens and then merchants, and each class wants something finer than the last: cloth, then alcohol, tobacco and spices. Around it stood a whole shelf of German-language games: *Der Patrizier* (1992), a trading game among the towns of the Hanseatic League; *Die Siedler* (1993), whose carriers walk every log and sack of grain along the roads you build; *Die Völker* (1999), from the Viennese studio Neo Software; and *Die Gilde* (2002), a family saga played out over the generations of a late medieval town.

These games grew up next to the German board games, the *Autorenspiele* I wrote about in [Board games already solved agent coordination](https://raskell.io/notes/board-games-already-solved-agent-coordination/), and they have a lot in common with them: you compete for the same land and the same goods, you hurt each other only indirectly, and nobody is knocked out. In 2020 Martin Wallace even turned *Anno 1800* into a board game for Kosmos.

![An island in Anno 1602 seen from above at an angle, built over with houses, squares and a palace to its shores, sailing ships at the quays and a farming colony on a neighbouring island](https://raskell.io/worlds-that-talk-back-anno-1602.avif)

**Anno 1602*, in the *History Edition* that Ubisoft announced in May 2020: one island built over to its shores, ships at the quays, and the next colony on the island beside it. Press screenshot © Ubisoft, from the [Ubisoft newsroom](https://newsroom.ubisoft-press.com/anno-history-collectionab-dem-25-juni-verfugbar), cropped.*

## Why they are a joy

What I like about a game without an enemy is watching it work. You set up a chain, wood to planks to houses, sheep to wool to cloth, and then the carts move, the warehouse fills, and a district that wanted cloth stops complaining. Then a new class appears and wants something you cannot make yet, and the evening is over. Most of these games have an army somewhere in their menus, and you can mostly leave it there. A failing town fails slowly enough for you to see it coming and do something about it. As I put it in [Learning to Play](https://raskell.io/articles/learning-to-play/), I like games best when they try to mimic reality and let a thick ruleset generate stories nobody wrote. *Anno 1602*, *Black & White* and *Dwarf Fortress* are all on [my list of the greatest games](https://raskell.io/notes/goat-games/) for that reason.

It is also escapism, as I admitted in [Blue water, white plastic](https://raskell.io/notes/blue-water-white-plastic/), and I do not mind. A town that keeps living when I look away asks nothing of me, and I come back from it rested.

I also learned from them. As a child I first understood from *Anno* what an economy is: that a town depends on chains of goods, that people accept a tax only up to a point, and that settlers who are not given cloth and spices do not stay quiet. *Anno 1602* put me on islands in a sea that looked to me like the Caribbean, in the century of colonies. *Anno 1404* (2009) split its world into an Occident and an Orient, and the western towns could not grow without spice and indigo shipped from the east, which was my first picture of the trade between East and West that ran along the Silk Road. *Anno 1800* (2019) is the Industrial Revolution, with its factories and its workers. I learned a good deal of history and economics from these games, roughly and with mistakes.

![A harbour basin in Anno 1800 surrounded by red-brick warehouses with green roofs, small boats unloading, and factory chimneys smoking behind](https://raskell.io/worlds-that-talk-back-anno-1800.avif)

**Anno 1800* (2019), the seventh game of the series, in its *Speicherstadt* expansion from 2021: warehouses around a harbour basin, chimneys behind them, and a town that needs things. Press screenshot © Ubisoft, from the [Ubisoft newsroom](https://newsroom.ubisoft-press.com/anno-1800-mit-dem-season-3-pass-zuruck-in-die-alte-welt), cropped.*

## Two ways into a world

All of these games look down from above. A second family goes in at street level. The [immersive sim](https://en.wikipedia.org/wiki/Immersive_sim) puts you inside the world, in the first person, among systems that respond to what you do, so that a problem can be solved in ways nobody designed: *System Shock* (1994) on a space station run by a hostile AI, *Deus Ex* (2000) across a cyberpunk 2052 in which most missions can be talked, sneaked or shot through. *Shenmue* (1999) is not usually counted among them, but it went furthest with the town itself. In its 1980s Yokosuka, shops open and close, buses run to timetables, and the people keep daily routines by the game's clock; during development, Wikipedia records, several of them walked into the convenience store as part of their routine and got trapped there.

One game tried to have both views at once. *Dwarf Fortress*, in alpha since 2006, generates a world and [lets its history develop](https://en.wikipedia.org/wiki/Dwarf_Fortress) for as many years as you choose before you arrive, and then lets you run a fortress of dwarves in it or walk through it as a single adventurer. Wikipedia files it as a management simulation and a roguelike at once.

![Part of a Dwarf Fortress world map drawn in coloured text characters: grey mountains, green forests, blue sea and rivers](https://raskell.io/worlds-that-talk-back-dwarf-fortress.avif)

*Part of a world generated by *Dwarf Fortress*, every mountain, forest and river a character on the screen. Map by Aaron A. Reed for *50 Years of Text Games*, PNG version by Dabmasterars, CC BY 4.0, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Drawf_Fortress_-_Aaron_A._Reed_world_map.png), cropped.*

## What was missing

The people in all of these games want things, and you cannot really talk to any of them. The management games show you the whole town, but it speaks only through meters, charts and an adviser's message box. The immersive sims put you in front of one person at a time, who answers from a script, says the same few lines on the second visit, and has nothing more to say where the writers stopped. There was no affordable way to make anything else. In [The traveller mode](https://raskell.io/notes/the-traveller-mode/) I quoted Ken Levine, who made *BioShock*, on why games are full of violence: it is relatively easy to simulate. A sword swing is a few numbers, and a conversation with a rice merchant is not.

Then, in April 2023, Joon Sung Park and others put twenty-five language model agents into a small town. They told one of them that she wanted to throw a Valentine's Day party. Over the next two days of game time the agents spread the invitations, made new acquaintances, asked each other out, and coordinated to arrive together ([Generative Agents](https://arxiv.org/abs/2304.03442)). What they needed for it was a way to observe, to plan, and to reflect on what they remembered.

So it can be done. I want to know whether it can also be a game, with stakes and rules that hold, running on a machine I own, and still interesting in the third hour. My own first try was [Terrarium](https://terrarium.raskell.io), a small society of language model agents with personalities, needs, memories, and beliefs that can be wrong.

The first run was called First Winter: ten people on a ten-by-ten map, with too little food and, from day seventy-five, a winter. I stopped it after three days, long before the winter came. I had given them personalities, aspirations, and a larder that was meant to run short, and what they did with it was pass the food around. Faye gave Hana a ration, Hana gave one back, and they kept that up every day for three days; Bria and Petra did the same. Half the town did nothing the chronicle could record. Garen, whose aspiration was to become powerful and influential, ended the run with the most food of anyone, without having done anything. Nobody went hungry, nobody died, and nothing happened. It was the most polite society I have seen, and the dullest. Left alone, a model is agreeable, so the conflict has to come from the rules, and it has to come well before day seventy-five.

## One design under all of them

All four worlds would be built the same way, in three layers with a gate between them.

*Rules own the facts, models own the voices*

```text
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
```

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

A baker can promise you a hundred loaves, and you will remember that he did, but `check` counts the flour. If the model could write to the world directly, the loaves would simply appear, and by the second evening nothing in the place would mean anything.

I want the same separation at work, where a model proposes and something stricter than a model decides. It is the second idea I have found in both a game and an agent harness; the first is in [Plan, then let go](https://raskell.io/notes/plan-then-execute/).

## Who gets to think

Five hundred people is a small town, but not if each of them has to think with a language model. In [the article on my home lab](https://raskell.io/articles/shiioo-reimagined-and-a-home-ai-lab/) I worked out a ceiling of about 34 tokens per second for a dense 70-billion-parameter model at 4-bit precision on the Mac Studio I am still waiting for. Take that ceiling, allow sixty tokens for a sentence and an action, and ignore the time to read the prompt:

```text
one utterance             60 tokens / 34 tokens per second   ≈  1.8 seconds
500 people, once a day    500 x 1.8 s                        ≈  15 minutes per game day
500 people, hourly        16 waking hours x 15 min           ≈  4 hours per game day
```

So the world has to choose who thinks and when. I would use four levels of attention:

| Level | Who | What runs them |
|---|---|---|
| Crowd | everyone, always | needs and timetables, plain code |
| Neighbour | people near you, or near something unusual | a small model, one line, often reused |
| Character | the twenty or so you know by name | a larger model, memory, reflection overnight |
| Chronicler | nobody in the town | reads the event log after the week and decides what mattered |

People move between the levels. The woman who sells fish belongs to the crowd until you ask her about her brother, and after that the world has to remember her. That is roughly how well I would know people in a real town, so the limit does not feel like one.

Each of the four worlds below starts with a scene from an evening in it.

## World one: a city whose people answer

It is the third autumn on the island, and the tobacco is late. The ledger says the plantation on the north shore is fine. The harbour master says it is not: a sloop came in yesterday, its captain was drinking in the tavern by the quay, and he swears the planters up north are holding back their leaves until you lower the export duty. You walk down to the warehouse and ask the clerk. He has heard nothing of the kind, but he did see two planters arguing with your tax collector last week and does not trust the man. By the evening you have four stories, two of them flattering to whoever is telling them, and a decision to make about the duty that one of them will hold against you.

This is a city builder on an island, in the tradition of *Anno*, but without a satisfaction meter or an adviser's message box. If you want to know how the dockers are doing, you go down to the dock and ask one. He tells you what he believes, coloured by his mood and by what his cousin said, and the foreman will tell you something else. The petitions you receive are written by people who can exaggerate. You have to govern on testimony.

City builders have always reported feelings on instruments. *Frostpunk* (11 bit studios, 2018), set in an endless winter, has a hope meter and a discontent meter at the top of the screen and laws that move them, and the people revolt if you let things go too far. Those meters are always right, and in a real town nobody has one. I would replace the meter with a crowd of people who each know a little and get some of it wrong. The Valentine's Day party in *Generative Agents* suggests that this can work, because there the news travelled from person to person without anyone writing the route.

The economy underneath is the classic one, fully simulated, with production chains, warehouses and ships. The people sit on the four levels from above, so the dockers you will never meet are numbers, and the harbour master is a character with a memory. A rumour is an object of its own:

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

Testimony is generated from a person's beliefs and never from the true state. When someone misleads you, it is because they are wrong or partial, and not because the model made something up. Each retelling may add drift, and people repeat more readily what flatters their friends. The world keeps the true event in its log, so at the end of a year the game can show you, if you want, which of your decisions rested on things that never happened.

James C. Scott's *Seeing Like a State* (1998), which is still on my reading list, is about grand plans that fail because a state can only govern what it has made legible, and ignores what it cannot see. A city builder normally gives you perfect measurement for free. I would like to know what governing feels like without it, and my guess is that you would start to value the people who bring you bad news.

The danger is that it becomes work. A city that talks produces text, and an evening of *Anno* is mostly spent looking. So most testimony would have to be a line or a glance: a sour face at the market, or a song the dockers stop singing when you arrive. Long conversations would be for the handful of people you have chosen to know.

## World two: the chronicle

You open a book. It is the history of a valley, written by its own people over a hundred years, and it begins with the founding of the mill in the village by the river. The scribe of the upper village records that the mill was built with stone from their quarry and never paid for. The scribe of the river village, three entries later, records that the upper village offered the stone as a gift at a wedding. Forty years on, a third scribe repeats the first version as plain fact, because her teacher had copied it. In the year the river floods, every scribe blames someone else. You read to the end, and then you do what the book cannot: you walk into the last year of the valley, find the oldest woman in the upper village, and ask her about the stone.

Nobody plays this world while it runs. You generate a valley with four or five villages, let a hundred years pass overnight, and receive the book in the morning. Then you read it, start to doubt it, and go and ask.

*Dwarf Fortress* generates a world's history before you play and keeps all of it in its Legends mode, a record of every civilisation, site and figure that ever lived; one of its two makers, Zach Adams, studied ancient history, and the writings of Assyrian kings and Suetonius's *The Twelve Caesars* shaped it. *Caves of Qud* invents five ancient rulers in each game, the Sultans, and the player learns about them from word of mouth and old texts, which the game lets be biased and contradict each other. In both, the bias comes from rules and templates. With a language model the scribes could be biased in their own words, for their own reasons, and they could read each other.

There is an old experiment behind this as well. In *Remembering* (1932), the psychologist Frederic Bartlett gave English readers a Native American folk tale, *The War of the Ghosts*, and asked them to recall it later. What did not fit their own expectations dropped out, or turned into something more familiar. I expect a chain of scribes to do the same over a century, with a village's pride added. Akira Kurosawa's *Rashomon* (1950) gave its name to the related effect, one event told by several witnesses who do not agree.

The true event log exists and is never shown. Each village has a scribe with loyalties, a temperament and a limited view, who writes one entry a year from what reached them. Later scribes read the earlier entries and inherit their mistakes along with their facts, and the book is assembled from the entries as they stand:

```text
Year 31, upper village (Ida, miller's daughter)
  The river people opened the sluice in the night, and our meadow drowned.

Year 31, river village (Tomas, priest)
  The rain came for six days. God spared the church and took the low meadows.

Event log, year 31 (never shown)
  Rain, six days. Sluice opened by a river villager to save the mill. Upper meadow flooded.
```

My historical atlas [Chronicle of Earth](https://chronicle-of-earth.github.io/) also preserves disagreement between sources instead of settling it, and this would be the game version. It can run overnight, since nobody is waiting, which makes it the cheapest of the four, and probably the first I would build.

I do not know whether a model can keep a point of view for a hundred years, which is a harder test than keeping one for a conversation. I would also run the same seed twice, to see how much of a valley's history repeats and how much is chance. In [Humanity as a person](https://raskell.io/notes/humanity-as-a-person/) I asked whether humanity, started again, would grow into the same personality, and this is a version of that question that fits on a desk.

What worries me is sameness. First Winter was dull after three days, and a hundred years of reasonable people would be a dull book. Scarcity, inheritance, weather and grudges have to be in the rules, so that the scribes have something real to disagree about.

## World three: a duel in a city of machines

Two minutes in, you have taken the factory by the river and lost the radar hill. Your tanks are rolling toward the enemy gate on their own, slowly, and you know that his helicopters will reach them before they arrive, unless you go with them. Going with them means leaving the factory, and the factory is the only thing paying for the next wave. So you ride with the tanks, in the hover form, fast and thin-skinned, and you hear the factory fall behind you.

I wrote about this one in [a note on Future Cop](https://raskell.io/notes/a-duel-between-genres/): one against one, a ruined city, and a single transforming unit per player that is both hero and commander. Everything you own can be taken, and the only way to protect a place is to be there. *Future Cop: L.A.P.D.* had it in 1998 as a side mode called Precinct Assault, and *Herzog Zwei* had something close on the Mega Drive in 1989. Nobody has built the version I want since.

It needs no language model at all. It is here because I want to play it, and because it needs an opponent, which is a problem I know something about.

AlphaZero learned Go, chess and shogi from self-play alone, and I trained small engines of my own that way in [Learning to Play](https://raskell.io/articles/learning-to-play/). Real-time strategy is harder: in the history I reviewed in [Win Everything, Control No One](https://raskell.io/articles/win-everything-control-no-one/), DeepMind's AlphaStar ended up beating 99.8 percent of ranked human players at StarCraft II, while a purely self-taught StarCraft agent never got off the ground. Valve's *Left 4 Dead* (2008) went at it from the other side. Its Director watches how each player is doing and places enemies and supplies to keep the tension up, and it is not trying to win. I would like an opponent that does a little of both.

I would write a deterministic simulation that can run much faster than real time without graphics, and train an opponent on it by self-play. Hidden information, real time and continuous movement make it far harder than chess, so I would start on one small arena with five turrets and two tanks, and grow the map only when the opponent stops being stupid on the small one.

An opponent trained to win is not necessarily any fun to play against. It would need a second goal, such as staying close to the player's strength the way the Director does, without the player noticing. I do not know yet how to write that goal down. It interests me beyond the game, because an agent that should help a person, and not only beat a benchmark, has the same problem, and here I would see the answer in twenty minutes.

## World four: too far for help

The message from the colony arrives at 9:14 in the evening. It was sent at 8:52. Ana, the engineer, writes that the second greenhouse has a crack along its seal, that Joon wants to patch it tonight and Mirela wants to wait for daylight, and that they would like your opinion. You write back that they should wait. The answer will reach them at 9:36. You make tea. At 10:01 the next message comes in: they did not wait, the patch held for now, Joon is fine, and Mirela has not spoken to him since. Ana adds, at the end, that they read your message after it was done.

A colony on Mars, and you are mission control on Earth. You can only write, and every message takes between three and twenty-two minutes to arrive, depending on where the two planets stand. By the time your advice lands, the people there have often decided already. Terrarium already has a Mars scenario and a space station among its settings; this would make the distance the game.

*Lifeline* (Three Minute Games, 2015) is the nearest thing I know: you text with Taylor, a student stranded on a moon, and Taylor answers in real time, so that *"[Taylor is busy]"* can mean an hour of waiting, and a wrong suggestion can get Taylor killed. It is a written story with branches, though, and Taylor never stops listening to you. The delay in my version is the real one: one way, a signal from Earth to Mars takes about three minutes at the closest and about twenty-two at the farthest. *A City on Mars* by Kelly and Zach Weinersmith, which is waiting on my reading list, promises that the hard part of living there is mostly not the rockets, and that is the part I am interested in.

Your messages enter the world as letters, delivered late. Each colonist reads them with their own opinion of you, and that opinion is stored in the world: it rises when your last advice turned out well, falls when it did not, and falls further when you were right and rude about it. The colonists also talk about you among themselves, and over months you find out whether they still listen. [Waterfront](https://raskell.io/notes/orders-for-the-week/), my successor to *Gangsters*, has a similar rhythm at the scale of a week: you plan, let go, and live with the result, which wargamers call WEGO and which I wrote about in [Plan, then let go](https://raskell.io/notes/plan-then-execute/).

I am curious what authority is when you cannot enforce anything. Mission control has only its advice, and a record of how good that advice has been. Anyone who runs agents they cannot watch in real time is in a similar position.

For this to work, the player has to feel why trust went up or down, or it will seem like a mood the model improvises. And the player has to care. If the six people up there stay names, waiting twenty minutes for them is just waiting.

## Worlds nobody writes

I am far from the first to want a world that runs by itself and tells a story nobody wrote. I know of three traditions that have tried, one of them for half a century, and I borrow from all of them.

The oldest is agent-based modelling. In 1969 and 1971 the economist Thomas Schelling published what he called a general theory of tipping. Its best-known model is a grid of households, each of which only wants a few neighbours like itself and moves when it has too few. Nobody in it wants a divided town, but the mild preference, repeated, produces de facto segregation. Schelling later called the book *Micromotives and Macrobehavior* (1978), which is the best name I know for what a simulated town does. In 1996 Joshua Epstein and Robert Axtell went further in *Growing Artificial Societies: Social Science from the Bottom Up*. Their Sugarscape is a grid of 51 by 51 cells with sugar on it; agents look around, move to the nearest sugar and eat. Depending on the rules switched on, they also trade, lend, inherit, pollute, fight and pass on diseases, and out of that come migrations and unequal wealth that nobody programmed. My [Human Macroscope](https://human-macroscope.github.io/) descends directly from this. But a Sugarscape agent has a vision range and a metabolism, and you cannot ask it anything.

The second tradition is three years old and uses language models. *Generative Agents* is where it starts. *Project Sid*, from October 2024, put from ten to more than a thousand agents into *Minecraft* and reported that they took on specialised roles, kept and changed shared rules, and passed on culture and religion. Further back, Hassabis's Gaia tried to grow a simulated natural world for agents, and the history I reviewed in [Win Everything, Control No One](https://raskell.io/articles/win-everything-control-no-one/) counts it among DeepMind's failures. The voices work in these projects, and at a scale that would have sounded absurd five years ago. What I miss is something that decides what is true. If the model can narrate its way past a shortage, the town has no shortages.

The third gives up on rules altogether and lets a model be the world. In *World Models* (2018), David Ha and Jürgen Schmidhuber trained a network to predict a game's next moments, then trained an agent entirely inside that prediction, its own dream, and the agent still worked when moved back to the real game. In August 2024 *GameNGen* ran *Doom* with no game engine at all, only a diffusion model drawing the next frame from the last ones and the player's input, at 20 frames per second on a single TPU; people shown short clips could barely tell it from the original. Google DeepMind's [Genie 3](https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/), from August 2025, generates an environment you can walk through at 24 frames per second in 720p, and stays consistent for a few minutes. NVIDIA's Cosmos platform, from January 2025, makes the same bet for robots, and its paper opens with *"Physical AI needs to be trained digitally first."*

I am betting on rules that remember everything exactly, with models that only speak. I could be wrong about it. A world generated frame by frame is astonishing to see, but it forgets what is behind me after a few minutes, and I want people who still hold a grudge the next year. For a robot that matters less, because it has to learn about light and friction that nobody can write down as rules. My guess is that the approaches will be combined, with rules for memory, language models for speech and generative models for the pictures. I would be glad to be overtaken by someone who does it better.

## Why worlds

I do not need a reason to play these games beyond the evening. I have a few more for building one.

Many of the things I think about would have to work together in a running world, because the town falls over if one of them is missing:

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

I have been reading and building around each of these for years, mostly as separate subjects.

I also think a lot about how people add up: how traits, roles and relations combine into a town, a culture and a history. That question is the [Human Macroscope](https://human-macroscope.github.io/), a research project of mine that looks at people at every distance, from one person to a civilisation; I wrote about where it began in [Humanity as a person](https://raskell.io/notes/humanity-as-a-person/). In a simulation I would not have to describe how a town comes out of its people. I could let the people run and see whether one does.

And I understand a system best when I have rebuilt it, even badly, because I notice which parts I had to invent. Richard Feynman left the short version on his blackboard when he died in 1988: *"What I cannot create, I do not understand."* Hassabis likes to cite it, and it is why I trained my own game engines in [Learning to Play](https://raskell.io/articles/learning-to-play/).

Robots are trained in simulation first because a simulated world is cheap to reset and nothing in it can be damaged. What survives there is then tried with a real arm or on a real road. In January I started [RoboGym](https://github.com/raskell-io/robogym) as a training ground of that kind, in the browser, and in [Solved Enough](https://raskell.io/articles/solved-enough/) I wrote about why I think data from the physical world is where the next work is. A town of talking agents and a gym for robots look like different projects, but in both I build a small world, let something live or learn in it, and compare it with the real one. Claude Shannon argued in 1950 that chess is worth solving as a wedge into problems of the same shape that matter more, and in [Shannon's wedge](https://raskell.io/notes/shannons-wedge/) I followed that wedge all the way to proteins.

## What could be said against it

Nobody asked for these worlds. I would build them for myself first, and the [home-cooked argument](https://raskell.io/articles/i-stopped-consuming/#a-home-cooked-meal) holds for a world as well as for an app: it can be fitted to one person, and then it may turn out that a few others have the same taste.

They may not be fun. Most simulations are more fun to build than to play, so I will ask myself whether I open one on an evening when I do not feel like working on it.

And a world full of persuasive voices that remember you could easily be used to manipulate people. Mine would run locally, forget everything when I delete the save, and have nothing to sell.

## The smallest first steps

| World | First evening | I continue if |
|---|---|---|
| The city | one dock, three dockers, one false rumour | asking around feels like finding something out |
| The chronicle | one village, ten years, two scribes | I read to the end |
| The duel | one arena, no art, a scripted opponent | I ask for a rematch |
| The colony | six people, letters by hand | I worry about one of them the next day |

The last row is really the test for all four. I would like to catch myself wondering how these people are when I am looking at another island.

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
