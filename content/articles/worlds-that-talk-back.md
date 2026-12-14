+++
title = "Worlds That Talk Back"
date = 2026-12-19
draft = true
description = "The worlds, games and simulations I have not built yet: what they are, how I think they could be built, and where each of them is likely to fail."

[taxonomies]
tags = ["simulation", "game-design", "games", "emergence", "agents", "world-building", "world-engines"]

[extra]
hero = "bleed"
cover = "covers/worlds-that-talk-back.avif"
image = "worlds-that-talk-back.avif"
author = "Raffael"
in_short = [
  "In 2026 I started building my own entertainment; the part I want to go on with is worlds that run without me and surprise me.",
  "City builders, god games and immersive sims all have inhabitants that want things; none has inhabitants you can really talk to, and language models change that.",
  "Most of the ideas share one design: plain rules own the facts, a language model only speaks and judges, and nothing it says changes the world until the rules accept it.",
  "Four worlds are described here: a city whose people answer, a chronicle written by its own inhabitants, a duel in a city of machines, and a colony too far away for help.",
  "The arithmetic decides a lot: at local speeds a town can afford a few hundred spoken sentences per game day, so a world has to choose who gets to think.",
  "They are entertainment and an escape, they taught me economics and history as a child, and they are also how I think: the Human Macroscope asks how people add up, I understand what I can rebuild, and robots learn in simulation before the real world.",
  "None of these exists. The smallest first step for each is at the end.",
]
+++

In *Anno 1602*, the people of my island could tell me exactly four or five things: that they wanted cloth, or spices, or a chapel, or that the taxes were too high. I was happy to spend whole evenings on it. What I wondered was what they said to each other when I was looking at another island.

[I Stopped Consuming](/articles/i-stopped-consuming/) was about the year I began building my own entertainment, and it ended with a direction: I want to build worlds. This is the longer version of that last section. It is a list of things I have not built, with my best guess at how each could be built and what would go wrong. I am writing them down because [ideas have stopped waiting](/notes/ideas-stop-waiting/), and an idea that is written down is most of the way to a first prompt.

## Towns that speak in numbers

The games I have in mind belong to a family with two names. The larger one is the [construction and management simulation](https://en.wikipedia.org/wiki/Construction_and_management_simulation), with the city builder as its best-known kind: you look down on a town from above, decide where its buildings go and what its taxes and work priorities are, and the town grows by rules you can learn but not command. Wikipedia draws the line against the strategy game well: the goal is *"not to defeat an enemy, but to build something within the context of an ongoing process."* *SimCity*, from 1989, is the early classic. The other name is the [god game](https://en.wikipedia.org/wiki/God_game), which *Populous* began in the same year. There you are a deity, or simply a great leader, in charge of characters who act on their own, and you can guard and influence them but never steer them.

What the family shares is that you govern rather than act. You never carry a brick. You set conditions, the people decide what to do with them, and you watch what comes of it. The town answers through meters, charts and an adviser's message box, and that is the only voice it has.

{% graded_figure(src="worlds-that-talk-back-micropolis.avif", alt="A large city in Micropolis seen from above, with zones, roads, rail and a burnt district, and a message box listing pollution, traffic and crime") %}
*Micropolis*, the freed source code of the original *SimCity*. The whole city speaks through the box at the top left: *"Pollution very high. Heavy Traffic reported. Crime very high."* Screenshot by Tomhannen and bayo, GPLv3, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Micropolis_-_big_city.png).
{% end %}

Three games from this family made me want what follows. *Anno 1602* (1998) is a colony sim on an archipelago: you sail out, settle islands, and everything you do follows from the needs of the settlers, which grow as they prosper. In *Black & White*, a god game, the creature learned from what you did: according to the [Wikipedia article](https://en.wikipedia.org/wiki/Black_%26_White_(video_game)), it was taught with a reinforcement learning system of slaps and strokes, on top of a model of beliefs, desires and intentions. *Dwarf Fortress*, in alpha since 2006, generates a world and then [lets its history develop](https://en.wikipedia.org/wiki/Dwarf_Fortress) for as many years as you choose before you arrive; Wikipedia files it as a management simulation and a roguelike at once.

{% graded_figure(src="worlds-that-talk-back-unknown-horizons.avif", alt="An isometric island town with red-roofed houses, a lighthouse, a market square and three sailing ships offshore") %}
*Unknown Horizons*, an open-source city builder inspired by the *Anno* series, in its 2011.3 release: an island, a harbour, ships, and a town that needs things. Screenshot by the Unknown Horizons team, CC BY-SA 3.0, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Unknown_horizons_3176.PNG), cropped.
{% end %}

{% graded_figure(src="worlds-that-talk-back-dwarf-fortress.avif", alt="Part of a Dwarf Fortress world map drawn in coloured text characters: grey mountains, green forests, blue sea and rivers") %}
Part of a world generated by *Dwarf Fortress*, every mountain, forest and river a character on the screen. Map by Aaron A. Reed for *50 Years of Text Games*, PNG version by Dabmasterars, CC BY 4.0, via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Drawf_Fortress_-_Aaron_A._Reed_world_map.png), cropped.
{% end %}

*Anno* had company. In the 1990s and early 2000s the German-speaking world made a whole shelf of these games: *Der Patrizier* (1992), in which a merchant with one ship and a trading office in a Hanseatic town is elected first mayor and then head of the League; *Die Siedler* (1993), whose carriers walk every log and sack of grain along the roads you build; *Die Völker* (1999), from the Viennese studio Neo Software; and *Die Gilde* (2002), in which you guide a family through generations to wealth and political office. They grew up next to the German board games, the *Autorenspiele* I wrote about in [Board games already solved agent coordination](@/notes/board-games-already-solved-agent-coordination.md), and they kept the rule usually given for that form: players compete for the same resources, interact indirectly, and nobody is eliminated. At a table, the other players make that interesting. On a PC the town had to be the other player, and it could only speak in numbers.

A second family tries the same thing from the ground. The [immersive sim](https://en.wikipedia.org/wiki/Immersive_sim) puts you inside the world, in the first person, among systems that respond to what you do, so that a problem can be solved in ways nobody designed: *System Shock* (1994) on a space station run by a hostile AI, *Deus Ex* (2000) across a cyberpunk 2052 in which most missions can be talked, sneaked or shot through. *Shenmue* (1999) is not usually counted among them, but it went furthest with the town itself. In its 1980s Yokosuka, shops open and close, buses run to timetables, and the people keep daily routines by the game's clock; during development, Wikipedia records, several of them walked into the convenience store as part of their routine and got trapped there. Where the management games show you the whole town and let you hear nobody, these put you in front of one person at a time. Even there, the person answers from a script: a few lines, the same ones on the second visit, and a dialogue tree that ends where the writers stopped.

## What was missing

All of these have inhabitants that want things. None of them has inhabitants you can really talk to, because there was no way to make that. Then, in April 2023, Joon Sung Park and others put twenty-five language model agents into a small town. They told one of them that she wanted to throw a Valentine's Day party. Over the next two days of game time the agents spread the invitations, made new acquaintances, asked each other out, and coordinated to arrive together ([Generative Agents](https://arxiv.org/abs/2304.03442)). What they needed for it was a way to observe, to plan, and to reflect on what they remembered.

That paper answered whether it can be done. It left open whether it can be a game: something with stakes and rules that hold, running on a machine I own, and interesting in the third hour. My own first try was [Terrarium](https://terrarium.raskell.io), a small society of language model agents with personalities, needs, memories, and beliefs that can be wrong.

The first run was called First Winter: ten people on a ten-by-ten map, for three days. I had given them personalities, aspirations, and food, and what they did with it was pass the food around. Faye gave Hana a ration, Hana gave one back, and they kept that up every day for three days; Bria and Petra did the same. Half the town did nothing the chronicle could record. Garen, whose aspiration was to become powerful and influential, ended the run with the most food of anyone, without having done anything. Nobody went hungry, nobody died, and nothing happened. It was the most polite society I have seen and the dullest, and it taught me what the rest of this piece rests on: left alone, a model is agreeable, so the conflict has to come from the rules.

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

A town of five hundred people sounds modest until everyone has to think with a language model. In [the article on my home lab](/articles/shiioo-reimagined-and-a-home-ai-lab/) I worked out a ceiling of about 34 tokens per second for a dense 70-billion-parameter model at 4-bit precision on my Mac Studio. Take that ceiling, allow sixty tokens for a sentence and an action, and ignore the time to read the prompt:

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

## World one: a city whose people answer

A city builder on an island, in the tradition of *Anno*, in which you never see a satisfaction meter or an adviser's message box. If you want to know how the dockers are doing, you go down to the dock and ask one. He tells you what he believes, coloured by his mood and by what his cousin said. Ask the foreman and you get a different city. Petitions arrive in the handwriting of people who can exaggerate. You have to govern on testimony.

**How.** The economy is classic and fully simulated. The people are the four levels above. Rumours are objects: a claim, where it came from, and how much it has drifted on the way. Testimony is generated from a person's beliefs and never from the true state, so being misled is a rule of the game and not a hallucination.

**Where it fails.** Reading. A city that talks is a city that produces text, and text is work. I think it needs few words, well chosen, and a way to play a whole evening on glances and tone.

## World two: the chronicle

Generate a small valley with four or five villages, and let a hundred years pass. Nobody plays. At the end you receive a book: the history of the valley as its own people wrote it, with the village scribes contradicting each other. You can then walk into the last year and find out which of them lied.

**How.** The event log is the truth and is never shown. Each village has a scribe with loyalties and a limited view, who writes one entry a year, and later scribes read earlier ones and copy their mistakes. It can run overnight, since nobody is waiting, which makes it the cheapest of the four and probably the first I would build.

**Where it fails.** Sameness. First Winter was dull after three days, and a hundred years of reasonable people would be a dull book. Scarcity, inheritance, weather and grudges have to be in the rules, so that the scribes have something real to disagree about.

## World three: a duel in a city of machines

I wrote about this one in [a note on Future Cop](/notes/a-duel-between-genres/): one against one, a ruined city, and a single transforming unit per player that is both hero and commander. Everything you own can be taken, and the only way to protect a place is to be there.

It needs no language model at all. I include it because a world can also be interesting through tension, and because it raises a problem I do know something about. A duel needs an opponent, and the opponent has to be built.

**How.** A deterministic simulation that can run much faster than real time without graphics, and an opponent trained by self-play, as with the engines in [Learning to Play](/articles/learning-to-play/). Real time, hidden information and continuous movement make it a great deal harder than chess, so I would start on one small arena with five turrets and two tanks.

**Where it fails.** An opponent trained to win is not trained to be fun. That needs a second goal, such as staying close to the player's strength, and I do not know yet how to write that goal down.

## World four: too far for help

A colony somewhere that a message takes twenty minutes to reach. You are mission control. You never act, you only write, and by the time your advice arrives the situation has changed and the people there have already decided something. Terrarium has a Mars scenario and a space station among its settings; this would make the distance the game.

**How.** Your messages enter the world as letters. Each colonist reads them with their own opinion of you, which grows or wears out with how well your last advice turned out. Over months you find out whether they still listen. Waterfront, my successor to *Gangsters*, has the same rhythm at a weekly scale: plan, let go, live with the result.

**Where it fails.** Trust has to be earned and lost by rules the player can feel, or it becomes a mood that the model improvises.

## Worlds nobody writes

There is another road, which is to have the model be the world. Google DeepMind's [Genie 3](https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/), from August 2025, generates an environment you can walk through at 24 frames per second in 720p, and stays consistent for a few minutes. It is an astonishing thing to see described, and it is the opposite of what I want. A world that forgets what is behind me cannot hold a grudge. My guess is that the two meet, with rules remembering and models drawing, and I would be glad to be overtaken by someone who does it better.

## Why worlds

These worlds tie together several things I care about, and they are not all serious.

The first is plain: they are entertainment, and a way out. A town that keeps living when I look away is a place to go on an evening when my own day had no room left in it. I do not think escapism needs an excuse. A world I built myself is at least an escape I chose, and one that does not want anything from me.

The second is that they taught me. *Anno* was where the child I was first learned what an economy is: that a town grows on chains of goods, that a tax rate is a bargain with the people who pay it, and that settlers who are not given cloth and spices do not stay quiet. *Anno 1602* put me on islands in a sea that looked to me like the Caribbean, in the century of colonies. *Anno 1404* (2009) split its world into an Occident and an Orient, and the western towns could not grow without spice and indigo shipped from the east, which was my first picture of the trade between East and West that ran along the Silk Road. *Anno 1800* (2019) is the Industrial Revolution, with its factories and its workers. I learned a good deal of history and economics from these games, roughly and with mistakes, and I kept the questions they raised.

The third is scale. I think a lot about how people add up: how traits, roles and relations combine into a town, a culture and a history. That question is the [Human Macroscope](https://human-macroscope.github.io/), a research project of mine that looks at people at every distance, from one person to a civilisation; I wrote about where it began in [Humanity as a person](@/notes/humanity-as-a-person.md). A simulation at the level of a civilisation is the same question turned into a machine. Instead of describing how a town comes out of its people, you let the people run and see whether a town comes out.

The fourth is how I understand anything at all. I understand a system best when I have rebuilt it, even badly. A model I made myself shows me which parts I had to invent because I did not know them, and those parts mark where my understanding ends. Richard Feynman left the short version on his blackboard when he died in 1988: *"What I cannot create, I do not understand."*

The fifth is where this goes beyond games. Robots are trained in simulation first for the same reason: a world that is cheap to reset and impossible to damage is the right place to learn, and only what survives there is trusted with a real arm or a real road. In January I started [RoboGym](https://github.com/raskell-io/robogym) as a training ground of that kind, in the browser, and in [Solved Enough](@/articles/solved-enough.md) I wrote about why I think data from the physical world is where the next work is. A town of talking agents and a gym for robots look like different projects. To me they are one habit: build the world small enough to run, let something live or learn in it, and see what the copy teaches me about the original.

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
- [Anno 1404](https://en.wikipedia.org/wiki/Anno_1404) (Related Designs and Blue Byte, 2009) and [Anno 1800](https://en.wikipedia.org/wiki/Anno_1800) (Ubisoft Blue Byte, 2019), Wikipedia, read 14 December 2026.
- Richard Feynman's blackboard at the time of his death, February 1988, [Caltech Archives](https://digital.archives.caltech.edu/collections/Images/1.10-29/), quoted via [Wikiquote](https://en.wikiquote.org/wiki/Richard_Feynman).
- Google DeepMind, [Genie 3: A new frontier for world models](https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/), 5 August 2025.
- [Anno 1602](https://en.wikipedia.org/wiki/Anno_1602) (Max Design, 1998), [Black & White](https://en.wikipedia.org/wiki/Black_%26_White_(video_game)) (Lionhead Studios, 2001) and [Dwarf Fortress](https://en.wikipedia.org/wiki/Dwarf_Fortress) (Bay 12 Games, first alpha 2006), Wikipedia.
- [The Patrician](https://en.wikipedia.org/wiki/The_Patrician_(video_game)) (Ascaron, 1992), [The Settlers](https://en.wikipedia.org/wiki/The_Settlers_(1993_video_game)) (Blue Byte, 1993), [Die Völker](https://de.wikipedia.org/wiki/Die_V%C3%B6lker) (Neo Software and JoWooD, 1999, in German), [Europa 1400: The Guild](https://en.wikipedia.org/wiki/Europa_1400:_The_Guild) (4HEAD Studios, 2002) and [Eurogame](https://en.wikipedia.org/wiki/Eurogame), Wikipedia, read 14 December 2026.
- [Immersive sim](https://en.wikipedia.org/wiki/Immersive_sim), [System Shock](https://en.wikipedia.org/wiki/System_Shock) (Looking Glass Technologies, 1994), [Deus Ex](https://en.wikipedia.org/wiki/Deus_Ex_(video_game)) (Ion Storm, 2000) and [Shenmue](https://en.wikipedia.org/wiki/Shenmue_(video_game)) (Sega AM2, 1999), Wikipedia, read 14 December 2026.
- [Construction and management simulation](https://en.wikipedia.org/wiki/Construction_and_management_simulation), [God game](https://en.wikipedia.org/wiki/God_game), [SimCity](https://en.wikipedia.org/wiki/SimCity_(1989_video_game)) (Will Wright, Maxis, 1989), [Populous](https://en.wikipedia.org/wiki/Populous_(video_game)) (Bullfrog Productions, 1989) and [Unknown Horizons](https://en.wikipedia.org/wiki/Unknown_Horizons), Wikipedia, read 14 December 2026.
- Screenshots and map from Wikimedia Commons: [Micropolis, big city](https://commons.wikimedia.org/wiki/File:Micropolis_-_big_city.png) (GPLv3), [Unknown Horizons 2011.3](https://commons.wikimedia.org/wiki/File:Unknown_horizons_3176.PNG) (CC BY-SA 3.0), and Aaron A. Reed's [Dwarf Fortress world map](https://commons.wikimedia.org/wiki/File:Drawf_Fortress_-_Aaron_A._Reed_world_map.png) (CC BY 4.0).
