+++
title = "I Stopped Consuming"
date = 2026-12-08
draft = true
description = "I stopped renting my entertainment and started building it: games, a language app, a chess app, ambient music. It is the most fun I have had in years."

[taxonomies]
tags = ["attention-economy", "games", "game-design", "local-first", "augmentation", "simulation", "future-of-work"]

[extra]
hero = "bleed"
cover = "covers/i-stopped-consuming.avif"
image = "i-stopped-consuming.avif"
author = "Raffael"
in_short = [
  "Grand Theft Auto VI is out and I want to play it, but my terminal has become the better open-world game: exploration, side quests, and the occasional boss fight with a bug.",
  "Over the past year the apps I open in the evening have quietly become apps I built: three games, a chess, shogi and Go app, a language app, and an ambient music engine.",
  "Three of them are love letters to games I grew up with: Advance Wars, Legend of the River King, and Gangsters: Organized Crime.",
  "The idea is older than agents. Robin Sloan called it home cooking in 2020; what changed is that a home cook can now make a three-course meal on a weeknight.",
  "Building with agents meets the three conditions psychologists give for flow, which is why it feels like play and not like a second job.",
  "It has costs, and it is not a stance against Netflix. Next I want to build worlds: city builders, god games, and stories that write themselves.",
]
+++

<!--
DRAFT NOTES (remove before publish)
1. GTA VI: the opening says it came out on 19 November 2026 (Wikipedia, checked 2026-11-22) and that you have
   not played it yet, following your LinkedIn post. Correct the second half if that has changed by 8 December.
2. The concrete moment is still missing: when and where did you first notice? One real evening would beat
   "over the past year" in the second section.
3. Named services: Duolingo and LingoDeer are named because you named them. The streaming and music services
   stay generic; name them if you want to.
4. Driftscape: "on a long-haul flight with no connection" is from you. I describe it from its README (local
   engine, runs the model in the browser, synthesised ambience bed). Check the paragraph against how you use it.
5. Waterfront: described only as far as the two published notes go (a successor to Gangsters, plan the week,
   then watch). Add the setting or the state of the build if you want them public.
6. Sources I could not open directly: Kevin Roose's New York Times piece and the IKEA effect paper are cited
   through their Wikipedia articles. The paper's year (2012, volume 22) should be checked against the journal.
7. Lines I wrote in your voice that only you can confirm: what Advance Wars taught you ("cheerful and merciless
   at once"), "annoyed and proud in equal parts" when Kishi beats you, the "terrible opening repertoire", "the
   games are for weekends", and River King as "one of the most peaceful games I know". Change or cut freely.
8. On release day: the back-link from the note "Ideas stop waiting".
-->

[Grand Theft Auto VI](https://en.wikipedia.org/wiki/Grand_Theft_Auto_VI) came out on 19 November, after two delays. I really want to play it. The problem is that my terminal has become a surprisingly good open-world game, and it keeps winning the evening.

I have always loved games where you explore, build, experiment, and slowly work out how everything fits together. These days, building software with AI agents scratches that same itch. There is exploration. There is a ridiculous number of side quests. There is the occasional boss fight with a bug that should have taken five minutes. And "one more mission" has become "one more feature", with the same effect on my bedtime.

I did not plan any of this, and I did not give anything up. I swapped one kind of fun for a bigger one.

## What replaced what

Over the past year the things I open in the evening have quietly changed. The list is short and a little embarrassing in how literal it is.

| What I paid for or opened every evening | What I open now |
|---|---|
| A video streaming subscription | the things below, mostly |
| Duolingo, LingoDeer, and a handful of dictionary apps | [Manabi](https://manabi.raskell.io), a reading-first app for Chinese, Japanese, Korean, and Hebrew that runs offline in the browser |
| Chess, Go, and shogi apps | [Kishi](https://kishi.raskell.io), all three games against engines I wrote and trained myself |
| A music streaming subscription | [Driftscape](https://driftscape.raskell.io), ambient music generated on my own machine |
| Mobile and console games | [Paw & Claw](https://pawandclaw.raskell.io), [Rainbow River](https://rainbowriver.raskell.io), and Waterfront, which I am still building |
| A book-tracking site | the [reading log](/reading/) and the reviews on this site |

None of these are better products than the ones they replaced, measured the way products are measured. Manabi has one user who matters. Kishi's board is quieter than any chess app, on purpose. My reading log has no social feed and no reading challenge. What they have instead is that every one of them works the way I think it should, and when it does not, I change it.

That difference turns out to be enormous. A streaming service decides what I watch next. A language app decides how I learn, and it decided long ago that streaks and a disappointed mascot were the way. When the app is mine, the decisions are mine, and making those decisions is the entertaining part.

## Three love letters

The games came first, and all three are letters to games I grew up with.

**Paw & Claw** is my love letter to [Advance Wars](https://en.wikipedia.org/wiki/Advance_Wars) and its sequel, [Black Hole Rising](https://en.wikipedia.org/wiki/Advance_Wars_2:_Black_Hole_Rising), which Intelligent Systems made for the Game Boy Advance; the sequel reached North America in June 2003. Those two cartridges taught me that a strategy game can be cheerful and merciless at once: bright little tanks, and a single misplaced infantry unit that loses you the map. Paw & Claw keeps the grid, the capturing of buildings, and the rock-paper-scissors of unit types, and replaces the tanks with woodland armies. Raccoons, badgers, red pandas, and lions fight over every thicket and creek. It is written in Rust with Bevy and plays in the browser.

**Rainbow River** goes back to [Legend of the River King](https://en.wikipedia.org/wiki/Legend_of_the_River_King), a fishing role-playing game that came to the Game Boy in Japan in 1997 and to the Game Boy Color in North America in November 1999. It is one of the most peaceful games I know. You walk a river, you learn which fish like which water, and nothing explodes. My version is a fishing game with a log of hand-drawn species, written in Rust and compiled to WebAssembly. It is also the first cartridge for [WASM-AD](https://wasmad.raskell.io), a small fantasy console I built around it, because apparently one side quest was not enough.

**Waterfront** is the obscure one. [Gangsters: Organized Crime](https://en.wikipedia.org/wiki/Gangsters:_Organized_Crime), by Hothouse Creations for Eidos, came out for Windows in December 1998 and has had no real successor since. You planned a week of orders for your crew with the clock stopped, and then the working week played out in real time while you watched your plans meet everyone else's. I wrote about that rhythm in [orders for the week](/notes/orders-for-the-week/), and about how it turned out to be the same idea as an agent pattern I use at work in [Plan, then let go](/notes/plan-then-execute/). Waterfront is my attempt at the game I have been waiting twenty-eight years for someone else to make.

Rebuilding a game you love is a strange and specific pleasure. You find out what the original was actually made of. Advance Wars is not fun because of its units; it is fun because every turn asks one clear question with a visible cost. River King is not about fish; it is about a world that does not hurry you. You only learn these things when your own version has all the features and none of the feeling, and you have to go looking for what is missing.

## The apps I actually live in

The games are for weekends. Three other things I use almost every day.

**Kishi** is now where I play chess, Go, and shogi. The engines are written in Rust, compiled to WebAssembly, and run on my own device, so the app works offline and nothing about my terrible opening repertoire leaves the room. I trained the engines by self-play and wrote up how in [Learning to Play](/articles/learning-to-play/). Playing against something you built yourself changes the game. When it beats me I am annoyed and proud in equal parts.

**Manabi** replaced Duolingo, LingoDeer, and the dictionary apps I kept beside them. It is built around reading, because reading is what I want from Chinese, Japanese, Korean, and Hebrew. It trains recognition, pronunciation, listening, context, and recall as separate skills, and it has no handwriting drills and no mascot to feel guilty in front of. That is not a judgement on the apps it replaced. They are built for millions of learners, and I wanted one built for exactly one.

**Driftscape** makes ambient music. It is a local engine: the music is generated on my own machine as it plays, and underneath it can sit a bed of rain, wind, waves, or fire that is synthesised on the spot. Because nothing is streamed, it works where streaming does not. On a long-haul flight with no connection I can still ask for something I have never heard before, and get it.

## A home-cooked meal, on a weeknight

None of this is my idea, and it is older than coding agents. In February 2020 the novelist Robin Sloan described a messaging app he had built for his family in about a week. *"I am the programming equivalent of a home cook,"* he wrote, and of the app: *"It is ruthlessly simple; we love it; no one else will ever use it."* His point was that software does not have to be a product. Free it *"from the requirement to be professional and scalable"*, he wrote, and programming *"becomes a different activity altogether"*.

Others saw where that was going. In March 2023 Geoffrey Litt predicted that *"soon all computer users will have the ability to develop small software tools from scratch"*. In May 2024 Maggie Appleton told the Local-first Conference in Berlin that language models would bring *"a golden age of local, home-cooked software"*, made by people she called barefoot developers: technically savvy, interested in solving problems for themselves and the people around them, and with no wish to become full-time programmers. In February 2025 Andrej Karpathy gave the careless end of the practice its name, vibe coding, and a few weeks later Kevin Roose of the New York Times called the small apps he had built for himself *"software for one"*. And in June 2025 the researchers at Ink & Switch described what all of it is a reaction to. They want software that anyone can adapt to their own needs. *"Instead, we got appliances: built far away, sealed, unchangeable."*

What agents changed is the size of the meal. In 2020 a working programmer could cook a family messaging app in a week. Building a language app good enough to use every day was still a year of evenings, and three game engines with the training loop behind them were a winter at least. Nobody with a day job did five of those for fun. Now agents write most of the code. I described the feeling in [Ideas stop waiting](/notes/ideas-stop-waiting/): Kishi, which would have been that winter, was done in a month beside a day job. The bottleneck moved from typing the thing to deciding what it should be, and deciding what it should be is the part I enjoy. I called that [power, in the good sense](/notes/power-in-the-good-sense/): the plain capability to make a thing exist.

There is an ownership argument too, the one Nassim Nicholas Taleb makes in *Skin in the Game*, which I wrote about in [The Phrase That Stayed](/articles/review-skin-in-the-game/). When I rent my entertainment, someone else owns the outcome. When I build it, I do, including the bugs, and I like it much better that way.

## Why it feels like a game

I meant the open-world comparison literally, and there is research that explains why it holds.

In 1975 the psychologist Mihály Csíkszentmihályi described flow, the state of being so absorbed in an activity that time goes missing. Flow theory names three conditions for it: clear goals with visible progress, clear and immediate feedback, and a good balance between the challenge of the task and your own skill. A good game meets all three almost by definition. What surprised me is how exactly an evening with a coding agent meets them too.

| Condition for flow | In a good game | In an evening of building with agents |
|---|---|---|
| Clear goals and progress | the mission, and the map filling in | the feature, and the list of tests turning green |
| Clear and immediate feedback | the hit lands or it does not | the build passes or it does not, usually within a minute |
| Challenge matched to skill | the difficulty curve | I choose the next problem, and the agent carries the part that is beyond my patience but not beyond my judgement |

The third row is the new one. Before agents, the challenge of a hobby project was badly matched to an evening. Most of the effort went into plumbing I already knew how to do and did not want to do again. Now the plumbing is the agent's, and what is left for me is the interesting part of the problem at roughly the difficulty I can handle. That is a difficulty curve, and I get to draw it myself.

Compare that with what the evening used to be. The American Time Use Survey for 2025 found that watching television was the leisure activity that took the most time, 2.6 hours a day, *"accounting for half of all leisure time, on average"*. Those are American numbers and I do not have Swiss ones, but they match my own past well enough. Clay Shirky looked at that mountain of hours in 2010 and argued, in *Cognitive Surplus*, that people were learning to spend their free time on making things and not only on consuming them. He was thinking of Wikipedia and of people working together. I think the larger shift he was pointing at had to wait for the tools to catch up.

There is also a reason the result feels better than it objectively is. Psychologists call it the IKEA effect: people place a disproportionately high value on things they partly made themselves. I know that Kishi is not the best chess app in the world, and I like it more than the best chess app in the world. The researchers who named the effect found a condition on it that I take seriously. Labour leads to love, they wrote, *"only when labor results in successful completion of tasks"*. A half-built thing gives you nothing. That is one more reason to ship.

## The polymath part

There is a second half to this. Building is how I play now, and it is also how I learn.

I have always been interested in far more fields than one career leaves room for: life science, neuroscience, game development, simulation, mathematics, machine learning, robotics, space. For most of my life that curiosity ended at the bookshelf. Reading about a field is one thing; doing anything in it took a lab, a team, or years. Now it takes a project, and the project teaches me the field because the thing has to work.

| A field I always wanted to get into | What I built or wrote to get in |
|---|---|
| Life science and microbiology | [Cyanea](https://cyanea.bio), bioinformatics notebooks that re-run in the browser; reviews of [How Life Works](/articles/review-how-life-works/) and [A Brief History of Intelligence](/articles/review-a-brief-history-of-intelligence/) |
| Neuroscience | [Hotaru](https://hotaru.raskell.io), simulated neuron cultures playing Pong, after the [DishBrain experiment](https://doi.org/10.1016/j.neuron.2022.09.001) |
| Simulation | [Terrarium](https://terrarium.raskell.io), where LLM agents form societies, and Waterfront |
| Game development | Paw & Claw, Rainbow River, Waterfront |
| Mathematics, machine learning, game AI | Kishi and the [Learning to Play](/articles/learning-to-play/) series |
| Robotics | [RoboGym](https://github.com/raskell-io/robogym), robot training in the browser, still very early |
| Smell, of all things | the note [Smell is pattern recognition](/notes/smell-is-pattern-recognition/) |
| Space and aeronautics | so far only the [reading log](/reading/) |

The [map](/map/) of this site shows the same thing from above: one person's interests as a graph, with projects and reading and writing joined wherever they touch. When I [started the map](/articles/this-site-is-becoming-a-map/) I thought of it as a way to organise writing. It has turned into the most honest description of what I do with my evenings.

The obvious objection is breadth without depth, the dilettante who knows a little about everything. I take it seriously, and my answer is that building is a strong cure for it. Reading lets you believe you understand a field. A simulation of neurons that refuses to learn, or an engine that loses 176 Elo to one constant you forgot to fit, does not let you believe anything. The thing either works or it shows you exactly where your understanding ran out.

## What it is not

It is not a productivity system. I am not optimising my evenings; I am enjoying them. It is not a moral position against Netflix either. People who love films should watch films, and nobody who learns to cook stops going to restaurants. Grand Theft Auto VI is the work of a very large studio over many years, and no evening of mine will produce anything like it. I will play it, and I expect to love it.

There are real costs, and I would rather name them. Nobody watches my apps with me, so the shared culture of a series everyone is talking about passes me by. Building takes more energy than watching, and on a tired evening the honest choice is to read or sleep, not to open an editor. And there is a risk I watch for: tinkering forever, building tools to build tools, never finishing anything anyone else can use. My guard against that is the same condition the IKEA researchers found. Most of what is in the tables above is online and free to use, unfinished in places, and real enough that other people can find its faults.

## What I want to build next

I cannot say what I will be building to entertain myself in 2027, and that is the best part. I do know the direction.

I want to build worlds. The games I return to most on my [GOAT list](/notes/goat-games/) are the ones where you set a world going and then watch what it does: Anno 1602 and the city builders that followed it, Black & White with its creature that learned from how you treated it, and Dwarf Fortress, where the best stories are the ones nobody wrote. Those games had to fake their inhabitants with rules, because rules were all there was. Now there are language models that can speak for a character, classifiers that can judge what just happened, and multimodal models that can draw and score a place that did not exist an hour ago. [Terrarium](https://terrarium.raskell.io) was my first small step in that direction. I want to find out what a city builder or a god game becomes when its people can talk back, and whether a simulation can tell a story I did not see coming.

What I notice most is what this does to me. I work as an engineer, and what I love most is how this technology brings out the artist and the storyteller in me. They were there all along, waiting for the cost of making things to drop. I used to think of entertainment as something I bought. It is something I make now, and the making is the fun part.

## References

- Robin Sloan, [An app can be a home-cooked meal](https://www.robinsloan.com/notes/home-cooked-app/), February 2020.
- Geoffrey Litt, [Malleable software in the age of LLMs](https://www.geoffreylitt.com/2023/03/25/llm-end-user-programming.html), March 2023.
- Maggie Appleton, [Home-Cooked Software and Barefoot Developers](https://maggieappleton.com/home-cooked-software), talk at the Local-first Conference, Berlin, May 2024.
- Geoffrey Litt, Josh Horowitz, Peter van Hardenberg, and Todd Matthews, [Malleable software: Restoring user agency in a world of locked-down apps](https://www.inkandswitch.com/essay/malleable-software/), Ink & Switch, June 2025.
- [Vibe coding](https://en.wikipedia.org/wiki/Vibe_coding), Wikipedia, for Andrej Karpathy's post of 2 February 2025 and Kevin Roose, "Not a Coder? With A.I., Just Having an Idea Can Be Enough.", The New York Times, 27 February 2025.
- U.S. Bureau of Labor Statistics, [American Time Use Survey Summary, 2025 results](https://www.bls.gov/news.release/atus.nr0.htm), released 25 June 2026. People aged 15 and over in the United States.
- [Flow (psychology)](https://en.wikipedia.org/wiki/Flow_(psychology)), Wikipedia, for the three conditions; the concept was first presented in Mihály Csíkszentmihályi, Beyond Boredom and Anxiety, 1975.
- Michael I. Norton, Daniel Mochon, and Dan Ariely, [The IKEA effect: When labor leads to love](https://doi.org/10.1016/j.jcps.2011.08.002), Journal of Consumer Psychology 22(3), 453 to 460, 2012. Quoted from the [Wikipedia article](https://en.wikipedia.org/wiki/IKEA_effect) on the effect.
- Clay Shirky, [Cognitive Surplus](https://en.wikipedia.org/wiki/Cognitive_Surplus), Penguin, 2010. The argument as summarised in the linked Wikipedia article.
- Nassim Nicholas Taleb, [Skin in the Game: Hidden Asymmetries in Daily Life](https://en.wikipedia.org/wiki/Skin_in_the_Game_(book)), Random House, 2018.
- Brett J. Kagan and others, [In vitro neurons learn and exhibit sentience when embodied in a simulated game-world](https://doi.org/10.1016/j.neuron.2022.09.001), Neuron 110(23), 3952 to 3969, 2022. The DishBrain experiment behind Hotaru.
- The games: [Grand Theft Auto VI](https://en.wikipedia.org/wiki/Grand_Theft_Auto_VI) (Rockstar Games, 2026), [Advance Wars 2: Black Hole Rising](https://en.wikipedia.org/wiki/Advance_Wars_2:_Black_Hole_Rising) (Intelligent Systems, Nintendo, 2003), [Legend of the River King](https://en.wikipedia.org/wiki/Legend_of_the_River_King) (Tose, Natsume, 1997), and [Gangsters: Organized Crime](https://en.wikipedia.org/wiki/Gangsters:_Organized_Crime) (Hothouse Creations, Eidos Interactive, 1998). Dates and studios are from the linked Wikipedia articles.
- My own earlier notes this piece builds on: [Ideas stop waiting](/notes/ideas-stop-waiting/), [Power, in the good sense](/notes/power-in-the-good-sense/), [My GOAT games](/notes/goat-games/), [orders for the week](/notes/orders-for-the-week/), [Plan, then let go](/notes/plan-then-execute/), and [This Site Is Becoming a Map](/articles/this-site-is-becoming-a-map/).
