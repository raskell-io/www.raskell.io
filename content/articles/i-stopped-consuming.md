+++
title = "I Stopped Consuming"
date = 2026-11-24
draft = true
description = "I stopped renting my entertainment and started building it: games, a language app, a chess app, ambient music. What it costs, and why it feels like play."

[taxonomies]
tags = ["attention-economy", "games", "game-design", "local-first", "augmentation", "simulation", "future-of-work"]

[extra]
hero = "bleed"
cover = "covers/i-stopped-consuming.avif"
image = "i-stopped-consuming.avif"
author = "Raffael"
in_short = [
  "Grand Theft Auto VI is out and I want to play it, but my terminal has become the better open-world game: exploration, side quests, and the occasional boss fight with a bug.",
  "Over the past year the apps I open in my free time have become apps I built: three games, a chess, shogi and Go app, a language app, and an ambient music engine.",
  "Three of them are love letters to games I grew up with: Advance Wars, Legend of the River King, and Gangsters: Organized Crime.",
  "The idea is older than agents. Robin Sloan called it home cooking in 2020; agents changed how large a meal one person can cook.",
  "Building with agents meets the three conditions psychologists give for flow, which is why it feels like play. Feeling fast is not the same as being fast, and one study measured the gap.",
  "I did not stop consuming. I swapped several subscriptions for one larger one, and what I get back is things that stay.",
  "Next I want to build worlds: city builders, god games, and stories that write themselves.",
]
+++

<!--
DRAFT NOTES (remove before publish)
1. GTA VI: the opening says it came out on 19 November 2026 (Wikipedia, checked 2026-11-22) and that you have
   not played it yet, following your LinkedIn post. Correct it if that has changed by the release.
2. The "year in first commits" table and the weekend share come from the public Git history of the eight public
   repositories, counted on 2026-11-23 (341 commits since 31 December 2025, 208 of them on a Saturday or Sunday,
   29 distinct days). Waterfront is private, so it is in the table by month only.
3. "Two hundred dollars a month" is your own figure from How I Work These Days (March 2026). Update it if the
   plan or the price has changed. I name no other subscription prices, because I do not know yours.
4. Sources cited second-hand: Kevin Roose's New York Times piece (through Wikipedia's Vibe coding article), the
   IKEA effect paper (through its Wikipedia article; check the year against the journal), and Clay Shirky's
   argument (through the Wikipedia summary).
5. Waterfront is described only as far as the two published notes go.
6. On release day: the back-link from the note "Ideas stop waiting".
-->

[Grand Theft Auto VI](https://en.wikipedia.org/wiki/Grand_Theft_Auto_VI) came out on 19 November, after two delays. I really want to play it. The problem is that my terminal has become a surprisingly good open-world game, and it keeps winning.

I have always loved games where you explore, build, experiment, and slowly work out how everything fits together. Building software with AI agents scratches that same itch. There is exploration, a ridiculous number of side quests, and the occasional boss fight with a bug that should have taken five minutes. "One more mission" has become "one more feature", with the same effect on my bedtime.

I did not plan this and I did not give anything up. Over the past year one kind of fun replaced another, and this piece is my attempt to say what changed, what it costs, and why I think it feels the way it does.

## What replaced what {#what-replaced-what}

The list is short, and a little embarrassing in how literal it is.

| What I paid for or opened in my free time | What I open now |
|---|---|
| A video streaming subscription | the things below, mostly |
| Duolingo, LingoDeer, and a handful of dictionary apps | [Manabi](https://manabi.raskell.io), a reading-first app for Chinese, Japanese, Korean, and Hebrew that runs offline in the browser |
| Chess, Go, and shogi apps | [Kishi](https://kishi.raskell.io), all three games against engines I wrote and trained myself |
| A music streaming subscription | [Driftscape](https://driftscape.raskell.io), ambient music generated on my own machine |
| Mobile and console games | [Paw & Claw](https://pawandclaw.raskell.io), [Rainbow River](https://rainbowriver.raskell.io), and Waterfront, which I am still building |
| A book-tracking site | the [reading log](/reading/) and the reviews on this site |

Measured the way products are measured, none of these beats what it replaced. Manabi has one user who matters. Kishi's board is quieter than any chess app, on purpose. My reading log has no social feed and no reading challenge. What each of them has is that it works the way I think it should, and when it does not, I change it.

A streaming service decides what I watch next. A language app decides how I learn, and most of them decided long ago that streaks and a disappointed mascot were the way. When the app is mine, those decisions are mine, and making them is the entertaining part.

## Three love letters {#three-love-letters}

The games came first, and each one is a letter to a game I grew up with.

**Paw & Claw** is my love letter to [Advance Wars](https://en.wikipedia.org/wiki/Advance_Wars) and its sequel, [Black Hole Rising](https://en.wikipedia.org/wiki/Advance_Wars_2:_Black_Hole_Rising), which Intelligent Systems made for the Game Boy Advance; the sequel reached North America in June 2003. Paw & Claw keeps the grid, the capturing of buildings, and unit types that each beat one thing and lose to another. It replaces the tanks with woodland armies: raccoons, badgers, red pandas, and lions fighting over every thicket and creek. It is written in Rust with Bevy and plays in the browser.

**Rainbow River** goes back to [Legend of the River King](https://en.wikipedia.org/wiki/Legend_of_the_River_King), a fishing role-playing game that came to the Game Boy in Japan in 1997 and to the Game Boy Color in North America in November 1999. It is a serene game. You walk a river, you learn which fish like which water, and nothing explodes. My version is a fishing game with a log of hand-drawn species, written in Rust and compiled to WebAssembly. It is also the first cartridge for [WASM-AD](https://wasmad.raskell.io), a small fantasy console I built around it, because one side quest was apparently not enough.

**Waterfront** is the obscure one. [Gangsters: Organized Crime](https://en.wikipedia.org/wiki/Gangsters:_Organized_Crime), by Hothouse Creations for Eidos, came out for Windows in December 1998 and has had no real successor. You planned a week of orders for your crew with the clock stopped, and then the working week played out in real time while your plans met everyone else's. I wrote about that rhythm in [orders for the week](/notes/orders-for-the-week/), and in [Plan, then let go](/notes/plan-then-execute/) about finding the same idea in an agent pattern I use at work. Waterfront is my attempt at the game I have waited twenty-eight years for someone else to make.

Rebuilding a game you love shows you what the original was made of. It is easy to rebuild the features and miss the feeling, and finding the difference is the education. Advance Wars works because every turn asks one clear question with a visible cost. River King works because the world does not hurry you. Neither of those is a feature you can list.

## The apps I actually live in {#the-apps-i-actually-live-in}

The games are the showpieces. Three other things I use far more often.

**Kishi** is now where I play chess, Go, and shogi. The engines are written in Rust, compiled to WebAssembly, and run on my own device, so the app works offline. I trained them by self-play and wrote up how in [Learning to Play](/articles/learning-to-play/). Losing to an engine you trained yourself is a different experience from losing to someone else's.

**Manabi** replaced Duolingo, LingoDeer, and the dictionary apps I kept beside them. It is built around reading, because reading is what I want from Chinese, Japanese, Korean, and Hebrew. It trains recognition, pronunciation, listening, context, and recall as separate skills, with spaced repetition, and it has no handwriting drills and no mascot. The apps it replaced are built for millions of learners. I wanted one built for exactly one.

**Driftscape** makes ambient music. It is a local engine: the music is generated on my own machine as it plays, and under it can sit a bed of rain, wind, waves, or fire that is synthesised on the spot. Nothing is streamed, so it works where streaming does not. On a long-haul flight with no connection I can still ask for something I have never heard before.

## A year in first commits {#a-year-in-first-commits}

I checked the public history of these projects to see what the year actually looked like, because memory flatters.

| First commit | Project | What it is |
|---|---|---|
| 31 December 2025 | [Terrarium](https://terrarium.raskell.io) | LLM agents forming small societies |
| 1 January 2026 | Paw & Claw | turn-based tactics with woodland armies |
| 22 February | Driftscape | local ambient music engine |
| 23 June | Manabi | reading-first language app |
| 17 October | Rainbow River, WASM-AD, [Hotaru](https://hotaru.raskell.io) | a fishing game, its fantasy console, and simulated neurons playing Pong |
| 22 October | Kishi | chess, shogi, and Go engines |
| November | Waterfront | a successor to Gangsters, not public yet |

Two things in that history corrected my own story. I think of this as what I do with my evenings, but of the 341 commits in the eight public repositories, 208 landed on a Saturday or Sunday. It is mostly a weekend habit. And three projects share one first-commit date, 17 October, which was a single weekend. That is the part that would have been impossible before: a fishing game, the console it runs on, and a neuron simulation started on the same weekend, and all three are online now.

Commit counts are a poor measure of effort, and agents make them worse, since they commit in bursts. I read the table as a calendar only. It says the year had a shape: a new project every few months in the first half, and several at once from October on.

## A home-cooked meal, on a weeknight {#a-home-cooked-meal}

None of this is my idea, and it is older than coding agents. In February 2020 the novelist Robin Sloan described a messaging app he had built for his family in about a week. *"I am the programming equivalent of a home cook,"* he wrote, and of the app: *"It is ruthlessly simple; we love it; no one else will ever use it."* Software, in his telling, does not have to be a product. Free it *"from the requirement to be professional and scalable"* and programming *"becomes a different activity altogether"*.

Others saw where that was heading. In March 2023 Geoffrey Litt predicted that *"soon all computer users will have the ability to develop small software tools from scratch"*. In May 2024 Maggie Appleton told the Local-first Conference in Berlin that language models would bring *"a golden age of local, home-cooked software"*, made by people she called barefoot developers: technically savvy, interested in solving problems for themselves and the people around them, and with no wish to become full-time programmers. In February 2025 Andrej Karpathy gave the careless end of the practice its name, vibe coding, and a few weeks later Kevin Roose of the New York Times called the small apps he had built for himself *"software for one"*. In June 2025 the researchers at Ink & Switch described what all of it reacts to. They want software that anyone can adapt to their own needs. *"Instead, we got appliances: built far away, sealed, unchangeable."*

Agents changed the size of the meal. In 2020 a working programmer could cook a family messaging app in a week. A language app good enough to use every day was still a year of evenings, and three game engines with the training loop behind them were a winter at least. Nobody with a day job did five of those for fun. Now agents write most of the code. I described the feeling in [Ideas stop waiting](/notes/ideas-stop-waiting/): Kishi, which would have been that winter, was done in a month beside a day job. The bottleneck moved from typing the thing to deciding what it should be, which is the part I enjoy. I called that [power, in the good sense](/notes/power-in-the-good-sense/): the plain capability to make a thing exist.

There is an ownership argument too, the one Nassim Nicholas Taleb makes in *Skin in the Game*, which I wrote about in [The Phrase That Stayed](/articles/review-skin-in-the-game/). When I rent my entertainment, someone else owns the outcome. When I build it, I do, bugs included.

## Why it feels like a game {#why-it-feels-like-a-game}

I meant the open-world comparison literally, and there is research that explains why it holds.

In 1975 the psychologist Mihály Csíkszentmihályi described flow, the state of being so absorbed in an activity that time goes missing. Flow theory names three conditions for it: clear goals with visible progress, clear and immediate feedback, and a good balance between the challenge of the task and your own skill. A good game meets all three almost by definition. An afternoon with a coding agent meets them too.

| Condition for flow | In a good game | Building with agents |
|---|---|---|
| Clear goals and progress | the mission, and the map filling in | the feature, and the list of tests turning green |
| Clear and immediate feedback | the hit lands or it does not | the build passes or it does not, usually within a minute |
| Challenge matched to skill | the difficulty curve | I choose the next problem, and the agent carries the part that is beyond my patience but not beyond my judgement |

The third row is the new one. Before agents, the challenge of a hobby project was badly matched to the time I had. Most of the effort went into plumbing I already knew how to do and did not want to do again. Now the plumbing is the agent's, and what is left for me is the interesting part of the problem at roughly the difficulty I can handle. That is a difficulty curve, and I get to draw it myself.

Compare that with the default. The American Time Use Survey for 2025 found that watching television was the leisure activity that took the most time, 2.6 hours a day, *"accounting for half of all leisure time, on average"*. Those are American numbers and I do not have Swiss ones, but they match my own past well enough. Clay Shirky looked at that mountain of hours in 2010 and argued, in *Cognitive Surplus*, that people were learning to spend their free time on making things and not only on consuming them. He was thinking of Wikipedia. I think the larger shift had to wait for the tools.

There is also a reason the result feels better than it objectively is. Psychologists call it the IKEA effect: people place a disproportionately high value on things they partly made themselves. Kishi is not the best chess app in the world, and I like it more than the best chess app in the world. The researchers who named the effect found a condition on it. Labour leads to love, they wrote, *"only when labor results in successful completion of tasks"*. A half-built thing gives you nothing, which is one more reason to ship.

## The objections I take seriously {#objections}

The comparison with a game cuts both ways, and I would rather make the case against myself than leave it to a reader.

**Feeling fast is not being fast.** In July 2025 the research group METR ran a controlled trial with sixteen experienced open-source developers on 246 real tasks in large repositories they knew well. With AI tools allowed, the tasks took 19 percent longer. The developers had expected to be 24 percent faster, and after the study *"they still believed AI had sped them up by 20%."* The follow-up, published in February 2026 with newer tools and more developers, pointed the other way, towards a speedup, but the authors call their own data an unreliable signal, in part because developers increasingly declined to take part: they did not want to do the tasks without AI. I read that second finding as the more telling one. My projects are new and small, which is the opposite of the setting METR measured, and I do believe they exist because of agents. But I hold my sense of speed loosely. A state of flow is precisely a state in which you misjudge time.

**The loop is a hook.** Game designers have a name for what keeps a player going: a compulsion loop, *"a habitual chain of activities that a user may feel compelled to repeat"*. Prompt, wait, see what came back, prompt again. The reward arrives on an irregular schedule, which is the kind that holds attention best. "One more feature" at one in the morning is the same pull as "one more mission", and I should not pretend otherwise because the output looks like work. What separates the two, for me, is what is left afterwards. A night of a game leaves a save file. A night of building leaves something I can use on Monday, and that other people can use too.

**I did not stop consuming.** I swapped several subscriptions for one larger one. In [How I Work These Days](/articles/how-i-work-these-days/) I put the cost of the agents at two hundred dollars a month, and that is not a small subscription. I consume compute now, by the token, from a handful of companies, and I wrote in [The Economics of Inference](/articles/the-economics-of-inference/) about why those tokens behave like a utility. The honest title for this piece would be "I Stopped Consuming Entertainment". The trade is still a good one to me: the old subscriptions left me with nothing, and this one leaves me with software I own, on my own devices, that keeps working if the subscription ends. But it is a trade and not an escape.

**The smaller costs.** Nobody watches my apps with me, so the shared culture of a series everyone is talking about passes me by. Building takes more energy than watching, and on a tired evening the sensible choice is to read or sleep. And there is the risk of tinkering forever, building tools to build tools. My guard is the same condition the IKEA researchers found: finish things. Most of what is in the tables above is online and free to use, unfinished in places, and real enough that other people can find its faults.

None of this is a position against Netflix or against anyone's evening. People who love films should watch films, and nobody who learns to cook stops going to restaurants. Grand Theft Auto VI is the work of a very large studio over many years, and no weekend of mine will produce anything like it. I will play it, and I expect to love it.

## The polymath part {#the-polymath-part}

There is a second half to this. Building is how I play now, and it is also how I learn.

I have always been interested in far more fields than one career leaves room for: life science, neuroscience, game development, simulation, mathematics, machine learning, robotics, space. For most of my life that curiosity ended at the bookshelf. Reading about a field is one thing; doing anything in it took a lab, a team, or years. Now it takes a project, and the project teaches me the field because the thing has to work.

| A field I always wanted to get into | What I built or wrote to get in |
|---|---|
| Life science and microbiology | [Cyanea](https://cyanea.bio), bioinformatics notebooks that re-run in the browser; reviews of [How Life Works](/articles/review-how-life-works/) and [A Brief History of Intelligence](/articles/review-a-brief-history-of-intelligence/) |
| Neuroscience | Hotaru, simulated neuron cultures playing Pong, after the [DishBrain experiment](https://doi.org/10.1016/j.neuron.2022.09.001) |
| Simulation | Terrarium and Waterfront |
| Game development | Paw & Claw, Rainbow River, Waterfront |
| Mathematics, machine learning, game AI | Kishi and the [Learning to Play](/articles/learning-to-play/) series |
| Robotics | [RoboGym](https://github.com/raskell-io/robogym), robot training in the browser, still very early |
| Smell, of all things | the note [Smell is pattern recognition](/notes/smell-is-pattern-recognition/) |
| Space and aeronautics | so far only the [reading log](/reading/) |

The [map](/map/) of this site shows the same thing from above: one person's interests as a graph, with projects and reading and writing joined wherever they touch. When I [started the map](/articles/this-site-is-becoming-a-map/) I thought of it as a way to organise writing. It has become the most honest description of what I do with my free time.

The obvious objection is breadth without depth, the dilettante who knows a little about everything. My answer is that building is a strong cure for it. Reading lets you believe you understand a field. A simulation of neurons that refuses to learn, or an engine that [loses 176 Elo to one constant](/articles/the-engine-plays-itself/) you forgot to fit, does not let you believe anything. The thing works, or it shows you exactly where your understanding ran out.

## What I want to build next {#what-next}

I cannot say what I will be building to entertain myself in 2027, and I like not knowing. I do know the direction.

I want to build worlds. The games I return to most on my [GOAT list](/notes/goat-games/) are the ones where you set a world going and then watch what it does: Anno 1602 and the city builders that followed it, Black & White with its creature that learned from how you treated it, and Dwarf Fortress, where the best stories are the ones nobody wrote. Those games had to fake their inhabitants with rules, because rules were all there was. Now there are language models that can speak for a character, classifiers that can judge what just happened, and multimodal models that can draw and score a place that did not exist an hour ago. Terrarium was my first small step in that direction. I want to find out what a city builder or a god game becomes when its people can talk back, and whether a simulation can tell me a story I did not see coming.

I work as an engineer, and what I love most about all this is how the technology brings out the artist and the storyteller in me. They were there all along, waiting for the cost of making things to drop. I used to buy my entertainment. Now I make it, and making it is the fun.

## References

- Robin Sloan, [An app can be a home-cooked meal](https://www.robinsloan.com/notes/home-cooked-app/), February 2020.
- Geoffrey Litt, [Malleable software in the age of LLMs](https://www.geoffreylitt.com/2023/03/25/llm-end-user-programming.html), March 2023.
- Maggie Appleton, [Home-Cooked Software and Barefoot Developers](https://maggieappleton.com/home-cooked-software), talk at the Local-first Conference, Berlin, May 2024.
- Geoffrey Litt, Josh Horowitz, Peter van Hardenberg, and Todd Matthews, [Malleable software: Restoring user agency in a world of locked-down apps](https://www.inkandswitch.com/essay/malleable-software/), Ink & Switch, June 2025.
- [Vibe coding](https://en.wikipedia.org/wiki/Vibe_coding), Wikipedia, for Andrej Karpathy's post of 2 February 2025 and Kevin Roose, "Not a Coder? With A.I., Just Having an Idea Can Be Enough.", The New York Times, 27 February 2025.
- U.S. Bureau of Labor Statistics, [American Time Use Survey Summary, 2025 results](https://www.bls.gov/news.release/atus.nr0.htm), released 25 June 2026. People aged 15 and over in the United States.
- [Flow (psychology)](https://en.wikipedia.org/wiki/Flow_(psychology)), Wikipedia, for the three conditions; the concept was first presented in Mihály Csíkszentmihályi, Beyond Boredom and Anxiety, 1975.
- Michael I. Norton, Daniel Mochon, and Dan Ariely, [The IKEA effect: When labor leads to love](https://doi.org/10.1016/j.jcps.2011.08.002), Journal of Consumer Psychology 22(3), 453 to 460, 2012. Quoted from the [Wikipedia article](https://en.wikipedia.org/wiki/IKEA_effect) on the effect.
- Joel Becker, Nate Rush, Beth Barnes, and David Rein, [Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/), METR, 10 July 2025; and the follow-up, [We are Changing our Developer Productivity Experiment Design](https://metr.org/blog/2026-02-24-uplift-update/), METR, 24 February 2026.
- [Compulsion loop](https://en.wikipedia.org/wiki/Compulsion_loop), Wikipedia, for the definition quoted.
- Clay Shirky, [Cognitive Surplus](https://en.wikipedia.org/wiki/Cognitive_Surplus), Penguin, 2010. The argument as summarised in the linked Wikipedia article.
- Nassim Nicholas Taleb, [Skin in the Game: Hidden Asymmetries in Daily Life](https://en.wikipedia.org/wiki/Skin_in_the_Game_(book)), Random House, 2018.
- Brett J. Kagan and others, [In vitro neurons learn and exhibit sentience when embodied in a simulated game-world](https://doi.org/10.1016/j.neuron.2022.09.001), Neuron 110(23), 3952 to 3969, 2022. The DishBrain experiment behind Hotaru.
- The games: [Grand Theft Auto VI](https://en.wikipedia.org/wiki/Grand_Theft_Auto_VI) (Rockstar Games, 2026), [Advance Wars 2: Black Hole Rising](https://en.wikipedia.org/wiki/Advance_Wars_2:_Black_Hole_Rising) (Intelligent Systems, Nintendo, 2003), [Legend of the River King](https://en.wikipedia.org/wiki/Legend_of_the_River_King) (Tose, Natsume, 1997), and [Gangsters: Organized Crime](https://en.wikipedia.org/wiki/Gangsters:_Organized_Crime) (Hothouse Creations, Eidos Interactive, 1998). Dates and studios are from the linked Wikipedia articles.
- My own earlier notes this piece builds on: [Ideas stop waiting](/notes/ideas-stop-waiting/), [Power, in the good sense](/notes/power-in-the-good-sense/), [My GOAT games](/notes/goat-games/), [How I Work These Days](/articles/how-i-work-these-days/), [The Economics of Inference](/articles/the-economics-of-inference/), [The Engine Plays Itself](/articles/the-engine-plays-itself/), [orders for the week](/notes/orders-for-the-week/), [Plan, then let go](/notes/plan-then-execute/), and [This Site Is Becoming a Map](/articles/this-site-is-becoming-a-map/).
