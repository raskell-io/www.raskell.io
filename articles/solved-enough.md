---
title: "Solved Enough"
url: https://raskell.io/articles/solved-enough/
author: Raffael Schneider
date: 2026-12-14
description: "In 2026 I came to think that software engineering is largely solved. What I mean by that, where the interesting work goes next, and how I could be wrong."
tags: [ai-engineering, machine-learning, forecasting, interfaces, life-sciences, fractals, robotics, openai, google-deepmind, nvidia]
---

# Solved Enough

## In short

Sometime in 2026 I stopped asking whether a piece of software could be built; I think software engineering is now solved enough that attention moves to what it is applied to. The benchmarks do not prove this, and some evidence points the other way; it is a judgement from a year of building, and I say where it stops holding. The next innovations will come less from people writing rules for a processor and more from learning on data about the world, with every kind of machine learning and not only generative models. I expect physical AI first, with robots, maps and farms; ontologies that connect data nobody has connected; voice as the normal interface by about 2028; and the life sciences later. Content will split into ever finer niches, like a fractal, and the hard part there will be finding things, as it already is. What is left for engineers is the manager's half of the work joined to the builder's: saying what should exist, judging what comes back, deciding with the risk in view, with breadth and taste.

For most of my career, the first question about any idea was whether we could build it. Did we have the people, would it take a year, would it hold up in production. Sometime this year I noticed that I had stopped asking. The question I ask now is whether the thing should exist and what it should know about the world.

It did not happen in one moment, and not in one place. At my day job, which runs somewhat behind the frontier, as large companies do, the conversations about what can be built became conversations about what should be. At night, on my own projects, I stopped writing code myself: I decide what gets built, write it down, hand it to agents, and check what comes back, which is the work of a manager more than a programmer. And in the wider community, on X, on LinkedIn, among peers, the examples stopped being remarkable.

The one I read about in December is [RSCode](https://github.com/rokartur/rscode), Artur Rok's port of Visual Studio Code 1.150.0 to a native Rust application. According to its own README, it was written by AI agents in 1,997 sessions between 23 November and 11 December 2026, 18.7 billion tokens for about 10,400 dollars at list prices. It reports that the 442 parts of VS Code it covers match the original one to one, that extensions run unchanged, and that it peaks at 199 MiB of memory where VS Code takes 1,153. I have not checked those numbers, and I believe them anyway, because nothing in them surprises me any more, and that is the change: a year ago, an editor rebuilt in three weeks would have been a story. Now it is one example among many: duplicates of existing programs, rewrites in Rust, closed programs decompiled and rebuilt in the open. Software made to measure, for one need or one person, has become the rule.

Much of it is in Rust, and I think that is for the better. When agents write the code, the language worth having is the one whose compiler refuses the most mistakes before a person ever reads the result. I made the longer case in [Almost Irrelevant](https://raskell.io/articles/almost-irrelevant/): the choice of language matters much less than it did, and where it still matters, it points to Rust. It has become, to my mind, the language of the agentic era, the closest thing that era has to a holy grail.

I have come to a conclusion that sounds bigger than I mean it: software engineering is largely solved. This piece is about what I mean, why I believe it against some good evidence, and where I think the interesting work goes from here.

## What I mean by solved

Bridge building is solved. People still build bridges, it still takes skill, and now and then one fails. But whether a river of a given width can be crossed is no longer an open question. The questions that remain are where the bridge should go, who pays for it, and what it does to the town on the other side.

That is the sense I mean. Given a clear description of what a program should do, getting a working program has become a matter of routine, cost and patience. The weight sits in the first half of that sentence. A clear description was always the scarce part, and for most of the history of the trade it was hidden inside the work of programming: you found out what you meant while you typed it, because the typing was slow enough to think during. Now the typing takes minutes, and the thinking that used to happen along the way has to happen before, or it does not happen at all. The bottleneck moved upstream, to the person who has to say what they want. In [The Behavioural Turn](https://raskell.io/articles/the-behavioural-turn/) I wrote that we increasingly judge software by what it does and less by reading how it does it. That, and the shrinking weight of the language, are symptoms of the same thing.

The measurements do not settle it.

| Points towards solved | Points away from it |
|---|---|
| On SWE-bench Pro, public scores rose from 23.3% to 80.3% in about eight months (OpenAI, July 2026) | The same post says about 30% of those tasks are broken, and OpenAI stopped reporting SWE-bench Verified in February because it is contaminated |
| METR estimated in November that the length of task an agent can complete doubles roughly every 3.6 months | METR found in March that roughly half of the pull requests that pass the benchmark's tests would not be merged by the maintainers |
| In METR's developer study, the measured slowdown of 2025 turned into a speedup in early 2026 | METR calls that newer data an unreliable signal, and the 2025 DORA report found that AI use goes with lower delivery stability |

So the benchmarks show fast progress on tests that are themselves wearing out. My claim rests on something less tidy: a year in which I, one person with a day job, built a reverse proxy, three game engines, a compiler front end, a language app and a fantasy console, and in which the software was never what stopped me. That is an anecdote, and I hold it as one. But I notice that the people I talk to who build things report the same, and that the arguments I hear against it are mostly about the last ten percent.

There are three places where it does not hold, and they have something in common.

The first is software with an adversary. A program that only has to work for its users is a different problem from one that has to keep working while someone clever tries to make it fail. Generating code that passes its tests tells you nothing about the input nobody wrote a test for, and an attacker lives exactly there. Anyone who has tuned a web application firewall knows that the hard part was never writing the filter.

The second is software where a mistake costs lives: medical devices, flight control, a signal box. There the code was never the expensive part either. The expensive part is the argument that it is correct, written down so that someone else can check it, and that argument does not get cheaper because the code did.

The third is the old, large codebase that nobody understands any more. A model can read it faster than a person, but reading is not understanding, and the knowledge of why a branch exists often left the building with the person who wrote it. What these three share is that the difficulty is outside the code: in an opponent, in a proof, in a memory. That is also why I expect them to stay hard for some years. Solved enough is not the same as finished.

## The rule-writing era

For seventy years, software meant this: a person understands a piece of the world, turns that understanding into rules, and the rules are mapped onto a processor. We called the rules business logic. A bank's interest calculation, a routing table and a tax form are all of this kind, and it works wherever people know the rules.

Where people did not know the rules, we wrote heuristics, which are guesses in the shape of rules. A great deal of engineering effort went there. The early spam filters were lists of forbidden words, and each list was beaten within weeks by spammers who learned to misspell them. Fraud detection was a thousand thresholds, each added after a loss. Recognising a face in a picture meant a researcher describing, by hand, what an edge and an eye look like. All of it worked a little, and all of it had the same shape: the better the result had to be, the more rules someone had to write, and every rule was a place where the world could disagree with the person who wrote it. All three are now mostly done by learning, and I know nobody who wants the lists back.

The other way has been described for a while. Andrej Karpathy called it Software 2.0 in 2017, observing that *"a large portion of real-world problems have the property that it is significantly easier to collect the data (or more generally, identify a desirable behavior) than to explicitly write the program."* Rich Sutton's essay *The Bitter Lesson* made the historical case in 2019: over decades of AI research, general methods that scale with computation, search and learning, beat the knowledge that people built in by hand. Sutton's emphasis is on computation. Mine, in this piece, is on what the learning is fed.

Weather is the cleanest example I know. Numerical weather prediction is one of the great achievements of rule-writing: the physics of the atmosphere, in code, on some of the largest computers there are. In 2023 Google DeepMind published GraphCast, a model that learned from four decades of recorded weather and produces a ten-day forecast in under a minute. On 25 February 2025 the European Centre for Medium-Range Weather Forecasts put its own learned model, AIFS, into operation, reporting gains of up to 20% on many measures at roughly a thousandth of the energy. Nobody typed in a better equation. The model was fitted to data that already existed.

*Two ways to get a forecast*

```text
  RULES     a person understands the world
               -> writes the equations as code
               -> the processor runs them
            better result = a better understanding, typed in

  LEARNING  the world is measured, for years
               -> a model is fitted to the measurements
               -> the model is asked
            better result = better data, or more of it
```

The caveat matters. ECMWF says its learned forecast still depends on physics-based data assimilation to produce the starting conditions. The old code did not disappear; it moved to the place where rules are known and exact. I expect that pattern everywhere: rules where we have them, learning where we do not.

There is an irony in how we got here. The systems that made rule-based software cheap to write are themselves learned. A language model, which nobody programmed in the old sense, now writes most of the old kind of program. Once that is true, the rules are plumbing, and what is scarce is data about the world and the judgement to use it. I made that argument for one industry in [The Original Data Company](https://raskell.io/articles/the-original-data-company/), and put the general rule in a note: [the model goes to whoever sees the road](https://raskell.io/notes/the-model-goes-to-whoever-sees-the-road/).

One more thing before the forecasts. When I say machine learning, I mean all of it. GraphCast is a graph network. The sprayers further down use computer vision. A fraud model is often boosted trees on a table. The generative models get the attention, deservedly, but most of what I describe below does not need a chatbot.

## What I expect, and when

| What | When I expect it to be plain | What would show I am wrong |
|---|---|---|
| Physical AI: robots, and machines that sense | 2027 | learned control stays in demos; factories keep buying only programmed arms |
| Earth data: maps, farms, large physical systems | from 2027, quietly | the data stays closed, or stays unused |
| Ontologies: connecting data nobody has connected | 2027, inside companies first | models read raw data well enough that nobody bothers |
| Voice as the normal interface | around 2028 | in 2029 I still fill in web forms for most things |
| Life sciences | after that | it comes sooner, which I would be glad about |
| Content in ever finer niches | already beginning | the niches are made but never found |

### Machines that touch the world

I think the next cycle of excitement belongs to physical AI: robots first, but also every machine that senses and acts, from a sprayer to a warehouse to a building.

The base is larger than the talk about humanoids suggests. The International Federation of Robotics counted more than 600,000 industrial robots installed in 2025 and five million in operation. Those are mostly programmed arms, the rule-writing era in steel. The change I expect is that they stop being programmed and start being taught.

The sober number comes from a maker of humanoids. UBTech's Walker S2, according to a report of an interview in January, reaches 30 to 50 percent of a person's productivity, and only in specific tasks. That is where learned control is today, and it is why I say 2027 for the excitement and not for the result. Acting in the world is also the real examination for any intelligence, as I argued in [in vivo, not in vitro](https://raskell.io/notes/in-vivo-not-in-vitro/).

### The earth as a dataset

Less glamorous, and I think at least as important: geographic information, agriculture, and the other large physical systems that have been measured for decades by people who never called it AI.

In July 2025 Google DeepMind released AlphaEarth Foundations, a model that turns satellite observations into a compact description of every ten-by-ten-metre square of land, published year by year. The Overture Maps Foundation now offers open data on 2.5 billion buildings and 88 million places. John Deere reports that its See & Spray machines, which look at each plant and spray only the weeds, covered more than five million acres in 2025 and used nearly half the herbicide. That last figure is the company's own, and I would like to see it measured by someone else. But the shape is right: a camera, a model, a nozzle, and a field as the dataset.

### Ontologies, again

In May 2001, Tim Berners-Lee, James Hendler and Ora Lassila described the semantic web in *Scientific American* as "not a separate Web but an extension of the current one", in which data carries its meaning so that machines can work with it. It did not happen as they hoped. Describing data by hand was too much work for too little reward.

I think it is coming back, for a reason they could not have planned on: the reader has arrived. An agent needs to know that this customer in one system is that policyholder in another, and that a building in a map is the insured object in a contract. Those relationships are where I expect much of the value to come from, especially between sets of data that nobody has connected yet. It is what I am building towards in [IT Intelligence](https://raskell.io/articles/it-intelligence/), and why this site declares [its own ontology](https://raskell.io/ontology/). The standards are still moving too: RDF 1.2 reached Candidate Recommendation Draft at the W3C in November.

The counter-argument is strong. Models are good at reading mess, so perhaps nobody needs the tidy layer. My answer is that a model can guess a relationship, but an organisation has to be able to check it, and what can be checked has to be written down. The cost of writing it down has also collapsed, because agents can draft it. What remains for people is [the annotations](https://raskell.io/notes/the-annotations-are-the-most-valuable-records/): the places where the map is wrong.

### Voice and Conversational

I expect voice and conversation to become the normal way of dealing with software, and to replace most of the web forms, menus and wizards we click through today. It may take until 2028.

The technology is nearly there. OpenAI described the model it released in May as its first voice model with reasoning in the class of its main models. The older idea is Mark Weiser's, that the best technologies are the ones that disappear, which I wrote about in [the interface that disappears](https://raskell.io/notes/the-interface-that-disappears/). A form is the machine's language. Speech is ours.

It helps to remember why forms exist. A form is a schema printed on a page: the program cannot understand you, so you are asked to do the understanding for it, field by field, in the order its database wants. Every dropdown is a place where the software admits it does not know what you mean. A system that can listen, ask back when something is missing, and repeat what it understood before it acts takes that work off you. Reporting a lost card, moving a delivery, finding out why a bill is higher than last month: these are conversations people already have with a person on the phone when the website fails them, and the website was only ever a cheaper and worse version of that call.

This is also where the ontologies above come in. To ask back sensibly, the system has to know what a complete answer looks like, which fields belong together, and which of your words names which thing in its records. A form shows that knowledge as fields on the screen; a conversation has to carry it underneath, where nobody sees it.

Two limits are real. Listening is slower than reading: a large review of the research puts silent reading at about 238 words a minute, and nobody speaks to you that fast. So I expect people to speak and then read, not to listen to everything. And a voice needs a quiet room and some privacy, which an open office and a train do not offer. Forms will survive where what you enter has to be exact and seen, a contract, an address, a payment. I still think they become the exception.

### The gene, later

I believe the life sciences will be the largest of all these, and I do not think it will be in 2027. In [the atom, the bit, and the gene](https://raskell.io/notes/the-atom-the-bit-and-the-gene/) I called robotics and AI the bit reaching its full extent, with the gene as the wave after it. Three arguments I have made elsewhere on this site carry the case.

**We are at the transistor, not the internet.** CRISPR lets us cut and edit a sequence, but we understand only a small part of what most of it does. Physics took about fifty years from Einstein's papers of 1905 to the power plant, and computing about as long from the transistor to the web. If biology follows the same arc, medicine, ageing, food and materials are almost all still ahead.

**The genome is the oldest codebase there is, and nobody wrote down why.** Philip Ball argues in [*How Life Works*](https://raskell.io/articles/review-how-life-works/) that genes are *"not instructions, but resources"*, and that every level of life has rules of its own. That is the hard case for software from the first section, only more so: sequencing gave us the source, not the runtime. Learning from measurement is the only approach I know that works on a system like that, and it already does. AlphaFold predicted the shapes of proteins that laboratories had spent decades on, and its database now holds more than 200 million.

**Life is better engineering than ours.** By an estimate Ball reports, a cell computes within about ten times the theoretical minimum of energy; our computers use around a million times more. The most efficient machinery we know of is not ours.

What slows it down is that the experiments run in living beings. The industry association BIO measured an average of 10.5 years from the first clinical phase to approval, and a likelihood of approval of 7.9 percent, and no model shortens a five-year survival study. Some of it should be slow: an edit made in an embryo changes a person who cannot sign the form, and He Jiankui, who made the first one in 2018, [had consent forms too](https://raskell.io/notes/whose-consent/). That is work for institutions that move slowly. So the excitement will arrive after the robots, and the results after the excitement.

### The fractal (again)

The last one is about what we watch and read. I expect content to specialise to a degree we have not seen: every niche that was too small to serve gets served, and inside each niche there are smaller ones, the way a fractal shows more structure the closer you look. [Everything is a fractal](https://raskell.io/notes/everything-is-a-fractal/) is the idea I have carried longest, and I did not expect to meet it on YouTube.

The reason is cost. If one person with good tools can make a careful hour about medieval Swiss bridge carpentry, someone will, and automatic dubbing puts it in front of the forty thousand people on earth who care. YouTube says that more than twenty million videos are uploaded a day, and that in December 2025 over six million people a day watched at least ten minutes of dubbed video. I expect most of this on YouTube and other places for long content, including X and Reddit.

The evidence against is the same as it has always been. A study by Ethan Zuckerman's group found that the median YouTube video has 39 views. The tail is long, and most of it is unwatched. YouTube has also stopped paying for content it calls generic, repetitive or template-based. So the making is solved, the finding is not, and whoever does the finding holds the gate. I come back to that point in my review of the year, at the end of December.

## What is left for an engineer

If the building is routine, it is fair to ask what the people who did the building do now. My answer is that the job was always several jobs, and typing code was the one that took the most hours, not the one that mattered most. The others are still there, and they are now most of it.

- **Saying what should exist.** A specification precise enough that a machine can build from it, and tests that say what correct means. This is the skill the first section moved upstream, and it is harder than it sounds, because most people discover what they want only when they see the wrong thing.
- **Judging what came back.** Reading a change you did not write, deciding whether it does what was meant, and noticing what it does besides. That is review, and in [The Behavioural Turn](https://raskell.io/articles/the-behavioural-turn/) I argued it is shifting from reading the code to watching the behaviour.
- **Running it.** Deployments, limits, failure, the call at two in the morning. Production does not care who wrote the program.
- **Defending it.** The adversary from the first section. Every new program is new surface, and the attackers have the same tools.
- **Feeding it.** Collecting, cleaning and connecting the data that the learned systems are fitted to, and writing down where it is wrong. If the argument of this piece is right, this is the part that grows fastest.

None of these is new. What is new is the proportion. An engineer who was mostly a builder becomes mostly a specifier, a reviewer, an operator and a data person, and that puts them in competition with someone they rarely saw as a rival: the manager.

Look at the list again and at what managers have always done. They decide. They weigh risks and outcomes and reduce them by deciding with the right information. They ask, they say clearly what they want, they allocate the work and follow it up. Engineers on the whole did not want that job. Many did not like talking to people, did not know the craft of their superiors, and some disliked managers outright. I understand the feeling, though what I dislike is bad management, and I have my reasons. Some managers are very good at it, and in no other job does the difference show as much, in what a team gets done and in how people feel when they come to work. I have empathy and some admiration for the good ones: every trade has a craft to it, and theirs is a real one.

What engineers liked instead was the problem itself: thinking in abstractions, turning it to see it from another angle, conceiving a solution, building it, testing it, being a scientist on a small scale who collects just enough evidence to choose the next step. I wrote about what the manager's half feels like from the engineer's side when I [gave sixteen agents an org chart](https://raskell.io/articles/what-sixteen-ai-agents-taught-me-about-management/).

So I do not think the person who stays employed will be the pure manager or the pure engineer. It will be the one who joins the two halves: hands-on problem solving, and decisions made with the risk in view. Three more things make that person much stronger.

- **Breadth.** Economics, entrepreneurship, science, law, mathematics and physics, next to engineering. An agent goes deep on whatever you point it at. Knowing where to point it, and noticing when two fields are talking about the same thing, is still the person's job.
- **Being sociable with people and machines alike.** Asking, explaining, briefing, following up, with a colleague and with an agent, on the same day and often in the same words. The engineer who avoided meetings now has to brief all day, and the briefing is the work.
- **Taste.** People are visual beings. Models are good at producing design, but deciding what is good is still a human thing, and I expect it to stay one the longest. Much of what I see built quickly with agents shows it: the product works, and nobody challenged how it looks or how it feels to use. I always go the extra mile on the last five percent, making a thing look and feel right, and it shows, because that is the part a user notices first. It is also where my upbringing [as an artist](https://raskell.io/notes/about-art-and-skill/) still pays.

## Why I might be wrong

**People have said this before.** Fourth-generation languages, CASE tools and no-code were each going to end programming. The difference I see is that those removed typing, and this removes most of the translating from intent to program. But everyone who was wrong before also saw a difference. What happened each time is that the tools made a kind of program cheap, and demand for programs grew faster than the savings. If that repeats, solved will turn out to mean that there is more software engineering, not less, aimed at things nobody could afford to build before. I would count that as being half right.

**I see small, new projects.** What I build at home starts from nothing and has one user. That is the easiest setting there is: no history, no colleagues to agree with, no customer whose data has to survive the next release. Someone maintaining a twenty-year-old system for a hospital may read the first half of this piece and laugh, with reason. Most of the software that runs the world looks like theirs, not like mine.

**I am a software person forecasting other people's fields.** Robotics, agronomy and biology are full of people who have heard an engineer explain that their problem is really a data problem. They are usually right to be tired of it. The data in those fields is expensive to collect, slow to come back, and often owned by someone who has no reason to share it, which is what a person used to the internet's abundance underestimates. Some of what I call a forecast here is an outsider's optimism. I have tried to mark the dates as guesses.

**Solved things still need looking after.** A world with ten times as much software has ten times as much to patch, and the agents that write it also write its flaws. Bridges are solved, and every one of them still has to be inspected, every few years, for as long as it stands. Cheap construction does not make maintenance cheap; if anything it produces more to maintain, written faster than anyone reads it.

## What I am doing about it

I am learning the other side. This year I trained game engines mostly to understand what fitting a model to data feels like when it goes wrong, and it went wrong in instructive ways: an engine of mine [lost 176 Elo to one constant](https://raskell.io/articles/the-engine-plays-itself/) I had forgotten to fit.

Next I want to work with data that comes from the world and not from a game, and the first step towards it is, again, a kind of game. In January I started [RoboGym](https://github.com/raskell-io/robogym), a place to train robotic agents in simulation, in the browser, because a physical AI needs a training ground before it is trusted with anything physical. It felt like a gap. Within days, NVIDIA announced Isaac Lab-Arena at CES, an open framework for evaluating robot policies in simulation at scale, and in April Epic Games argued that Unreal Engine is becoming the platform of choice for robotics simulation. I took that as confirmation rather than competition: the idea is obvious, and the obvious ideas are the ones the large companies build first. RoboGym is still very early.

Beyond that I have nothing concrete, only a conviction. There is a great deal of data about the world that was never worth collecting, because gathering it cost more than anyone could earn from it. That arithmetic is changing. A camera with a model on it costs little, a device at the edge can decide for itself what is worth keeping, and a geographic information system can be queried by an agent instead of a specialist. I expect it to pay first in agriculture, as the sprayers above suggest. Then in urban planning, and in the large infrastructure that no single company or authority oversees, where the data exists in pieces and nobody holds the whole. To some degree in geopolitics, where much of what once took an intelligence agency to know is now visible to anyone with satellite pictures and patience. And in the books and records that sit in archives, of which Europe has more than anyone: I argued in [The Bottleneck Is Data, and Europe Is Sitting on It](https://raskell.io/articles/the-bottleneck-is-data-and-europe-is-sitting-on-it/) that this unread archive is Europe's strongest card in AI, and that playing it is a matter of coordination more than technology.

I expect this to happen without a programme, the way water finds the lowest ground. The bottlenecks on the way are chips and energy, and they are real. But data has been called the new oil for a long time, and the difference now is that everybody can see it.

The habit I am trying to build is a different first question. When I see a problem now, I ask what has been measured about it, by whom, and for how long, before I ask what the program would look like. Often the answer is that nothing has been measured, and then the interesting work is not software at all: it is a sensor, a log, a form someone has to fill in for a few years before a model has anything to learn from.

I do not think this is sad news for people who love building software. What I loved about it was never the typing. It was making something work that had not existed, and there is now more of that available, on more of the world, than at any time I can remember.

## References

- OpenAI, [Why we no longer evaluate SWE-bench Verified](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/), 23 February 2026, and [Separating signal from noise in coding evaluations](https://www.openai.com/index/separating-signal-from-noise-coding-evaluations), 8 July 2026.
- METR, [Q4 2026 capability update](https://metr.org/blog/2026-11-20-q4-2026-capability-update/), 20 November 2026; [Many SWE-bench-passing PRs would not be merged into main](https://metr.org/notes/2026-03-10-many-swe-bench-passing-prs-would-not-be-merged-into-main/), 10 March 2026; and [We are Changing our Developer Productivity Experiment Design](https://metr.org/blog/2026-02-24-uplift-update/), 24 February 2026.
- Artur Rok, [RSCode: Visual Studio Code, rebuilt in Rust](https://github.com/rokartur/rscode), README read on 14 December 2026; all figures are the project's own.
- Google Cloud, [Announcing the 2025 DORA report](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report), 23 September 2025.
- Andrej Karpathy, [Software 2.0](https://karpathy.medium.com/software-2-0-a64152b37c35), 11 November 2017 ([archived copy](https://web.archive.org/web/20181230154813/https://medium.com/@karpathy/software-2-0-a64152b37c35)).
- Rich Sutton, [The Bitter Lesson](http://www.incompleteideas.net/IncIdeas/BitterLesson.html), 13 March 2019.
- Google DeepMind, [GraphCast: AI model for faster and more accurate global weather forecasting](https://deepmind.google/blog/graphcast-ai-model-for-faster-and-more-accurate-global-weather-forecasting/), 14 November 2023.
- ECMWF, [ECMWF's AI forecasts become operational](https://www.ecmwf.int/en/about/media-centre/news/2025/ecmwfs-ai-forecasts-become-operational), 25 February 2025, and [ECMWF's ensemble AI forecasts become operational](https://www.ecmwf.int/en/about/media-centre/news/2025/ecmwfs-ensemble-ai-forecasts-become-operational), 1 July 2025.
- International Federation of Robotics, [Five million robots now operate in factories globally](https://ifr.org/ifr-press-releases/news/five-million-robots-now-operate-in-factories-globally), 24 September 2026.
- VnExpress, [Humanoid robots only half as efficient as humans, says UBTech](https://e.vnexpress.net/news/tech/tech-news/humanoid-robots-only-half-as-efficient-as-humans-says-third-largest-global-maker-ubtech-5009929.html), 26 January 2026, reporting an interview in the Financial Times.
- NVIDIA, [NVIDIA Releases New Physical AI Models as Global Partners Unveil Next-Generation Robots](https://nvidianews.nvidia.com/news/nvidia-releases-new-physical-ai-models-as-global-partners-unveil-next-generation-robots), 5 January 2026.
- Epic Games, [UE5 is becoming the platform of choice for robotics simulation](https://www.unrealengine.com/spotlights/ue5-is-becoming-the-platform-of-choice-for-robotics-simulation), April 2026, read in the [excerpt republished by Duality AI](https://www.duality.ai/blog/ue5-robotics-simulation), 8 April 2026.
- Google DeepMind, [AlphaEarth Foundations helps map our planet in unprecedented detail](https://deepmind.google/blog/alphaearth-foundations-helps-map-our-planet-in-unprecedented-detail/), 30 July 2025.
- Linux Foundation, [Overture Maps Foundation brings planetary-scale geospatial data to a new agentic AI toolkit](https://www.linuxfoundation.org/press/overture-maps-foundation-brings-planetary-scale-trusted-geospatial-data-to-new-nvidia-geonemo-agentic-ai-toolkit), 1 December 2026.
- CropLife, [John Deere customers use See & Spray technology across five million acres in 2025](https://www.croplife.com/smart-tech/john-deere-customers-use-see--spray-technology-across-five-million-acres-in-2025/), 6 November 2025. Company figures.
- Tim Berners-Lee, James Hendler and Ora Lassila, [The Semantic Web](https://www.cs.cmu.edu/~fgandon/lecture/licence_travaux_etude2002/TheSemanticWeb/), Scientific American, May 2001.
- W3C, [RDF 1.2 Concepts and Abstract Data Model](https://www.w3.org/TR/rdf12-concepts/), Candidate Recommendation Draft, 16 November 2026.
- OpenAI, [Advancing voice intelligence with new models in the API](https://openai.com/index/advancing-voice-intelligence-with-new-models-in-the-api/), 7 May 2026.
- British Psychological Society Research Digest, [Most comprehensive review to date finds the average person's reading speed is slower than thought](https://www.bps.org.uk/research-digest/most-comprehensive-review-date-finds-average-persons-reading-speed-slower), on Marc Brysbaert's 2019 review.
- [AlphaFold Protein Structure Database](https://www.alphafold.ebi.ac.uk/), EMBL-EBI and Google DeepMind, read on 3 December 2026.
- Biotechnology Innovation Organization, [clinical development success rates, 2011 to 2020](https://www.bio.org/gooddaybio-archive/nasdaqs-ceo-biopharma-diversity-and-gamestop), 17 February 2021.
- YouTube, [press page](https://blog.youtube/press/) and [The future of YouTube, 2026](https://blog.youtube/inside-youtube/the-future-of-youtube-2026/), 21 January 2026.
- Ethan Zuckerman, [How big is YouTube?](https://gwern.net/doc/www/ethanzuckerman.com/abcd4165d0a5fc8872862aff4b97f4883367c367.html), 22 December 2023, archived copy.
- TechCrunch, [YouTube clarifies policies around AI slop and upsetting videos](https://techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/), 20 July 2026.
