+++
title = "Looking back on 2026"
date = 2026-12-31
draft = true
description = "Last New Year's Eve I bet on reefs: small sites, open protocols, agents that find things. What a year of building showed about the bet, and about me."

[taxonomies]
tags = ["meta", "open-web", "decentralisation", "agents", "ai-engineering", "commons"]

[extra]
author = "Raffael"
in_short = [
  "A year ago, after a trip to Okinawa, I bet that AI would loosen the hold of the platforms and make small, independent sites viable again; this is the check.",
  "The part about machines reading small sites held up in my own work; the part about the middleman losing power I had too simple, because I now depend on a few model companies.",
  "The year had three parts for me: building and travelling in spring, two silent months on this site in late summer, and an autumn in which almost everything came out at once.",
  "The conclusion I expect to last is that software engineering is largely solved, which makes data about the world the scarce thing and the next gate.",
  "Edge tools, which I had named as my part of the bet, got less of my time than I promised; games, engines, notes and agents got more.",
  "For 2027 I make fewer promises about software and some about the rest of life.",
]
+++

Last year's piece was written with Okinawa still in my head. This spring I stood on the other side of the same ocean. After RSAC in San Francisco some of us drove down the coast, through Big Sur, and I remember looking out at the Pacific and thinking that the reef was somewhere over there, doing what reefs do.

> **TODO (Raffael):** the drive through Big Sur is from your RSAC article. The thought about the reef is mine. Keep it only if something like it happened, or name the place where you really thought about last year's piece.

In [Looking back on 2025](/articles/looking-back-on-2025/) I said that the web was meant to be a reef and had become a fish farm, that AI might be the fever that breaks the infection, and that I was betting on many small nodes connected by open protocols. A bet deserves to be looked up afterwards. So before anything else, here it is, claim by claim.

## The bet, a year later

| What I wrote a year ago | What I can say now |
|---|---|
| Agents will find and surface small sites directly | I built for it, and it works on the sites I run; I cannot show that it sends many people |
| The middleman's leverage will evaporate | Too simple. There is a new middleman, and I pay it every month |
| Provenance, accuracy and usefulness will be what counts | Still my conviction, and how I now work; not yet how the web works |
| Static at the origin, adapted at the edge, no surveillance | Static and without surveillance, yes; I did not need the edge for personalisation at all |
| The tools I am building will be part of it | Some of them. See below |

The first row is the one I know most about. This site can be read by a machine as easily as by a person. Every article has a Markdown copy, the connections between everything are [one graph](/articles/this-site-is-becoming-a-map/) and one JSON file, there is an MCP server, and since this month there is a [technology radar](/radar/) an agent can question. None of it needed a platform's permission, and it is still a folder of static files. The argument for building the rest of the web that way is in [A Blueprint for the Static Web](/articles/a-blueprint-for-the-static-web/), and what it means to design for that kind of reader in [Agent Experience](/articles/agent-experience/).

The second row is where I was wrong, or early in a way that looks the same. I imagined that if assistants did the discovering, the gatekeepers would lose their gate. What I left out is that an assistant is a gate. This year almost everything I made went through models from a small number of companies. I wrote that [the model is a dependency](/articles/the-model-is-a-dependency/) and that tokens are [a metered utility](/articles/the-economics-of-inference/), and I wrote, in October, about how [the web became the training set](/articles/the-web-was-the-training-set/) in the first place. The reef fed the thing that may replace the fish farm, and whether that thing is a reef is open. My own hedge is modest: open formats, local models where they are good enough, and a Mac Studio at home.

## Three seasons

**Spring** was for building and travelling. In March, Milan Duric and I [spoke at RSAC](/articles/notes-from-rsac-2026/), my first time there as a speaker. At home I was deep in what I called [conquest mode](/articles/how-i-work-these-days/), turning a backlog of years into things that exist. The [handbook](/series/the-agent-platform-handbook/) on building an agent platform started in June, in a month with nine articles and [a talk in Basel](/talks/iat-13-basel/).

**Late summer** is a hole. Between 18 July and 15 October nothing appeared here.

> **TODO (Raffael):** what happened in August and September? Holiday, work, tiredness, something you would rather keep private? One honest sentence is enough, and the piece is better for it. Leaving the gap unexplained is also fine, but then cut this block.

**Autumn** was everything at once. The site was redesigned around a map. I began writing notes, short ones, which turned out to be the form I had been missing. Kishi, Rainbow River, Hotaru and WASM-AD appeared within a few weeks of one another. I went to Zurich for the [Agentic Engineering Days](/articles/agentic-engineering-days-zurich-2026/) and had two lunches in Basel about [specifications and compilers](/articles/the-spec-the-agent-does-not-write/) that I am still thinking about.

The count, for the record:

| On this site in 2026 | |
|---|---|
| Articles | 61, of which 11 belong to the handbook |
| Notes | 108, all since October |
| Articles in January, August and September | none |
| Articles in November | 17 |

> **TODO:** recounted on 13 December (English articles dated 2026 and not drafts, notes likewise; the same method gives 57 and 82 for 3 December). Recount on the 31st: the seven December drafts, this piece included, would make it 68 articles if all of them go out.

Seventeen articles in a month is too many, and I know how it was possible. Agents helped with the research, the checking and the building, and I rewrote until it sounded like me. I have tried to be strict about sources because of it. If a machine makes it cheap to say things, the obligation to say only what holds goes up.

## What I did not do

I named three edge tools last year as my part of the bet: Zentinel, Sango and Ushio. Zentinel became real and has users. Sango and Ushio have had a handful of commits between them this year. I could tell a story about priorities, and it would be partly true. The plainer account is that other things delighted me more.

I was also going to be someone who builds infrastructure for the open web, with emphasis. Instead I built a fishing game. I trained chess engines. I simulated neurons that [would not learn](https://hotaru.raskell.io) until I changed what they were told. In [I Stopped Consuming](/articles/i-stopped-consuming/) I tried to explain why, and the short version is that making things turned out to be how I play.

Looking at it now, I do not think it is a detour from the reef. A reef is not made of infrastructure. It is made of a great many creatures going about their own business. A small web needs people who put odd, finished things on it because they felt like it, and I had become a little too interested in the water.

## Solved enough

The conclusion of this year that I expect to last longest is about my own trade. Somewhere in 2026 I stopped doubting that a given piece of software could be built. I now think software engineering is largely solved: dependable enough that the interesting questions move to what it is applied to, and to the data it is given about the world. The argument, with the evidence against it, is in [Solved Enough](/articles/solved-enough/).

It changes how I read the bet. A year ago I thought of the open web as a matter of protocols and publishing. If software is cheap, then what is scarce is data: about the earth, about bodies, about how things are connected. Whoever holds that is the next gatekeeper, and [I argued in June](/articles/the-bottleneck-is-data-and-europe-is-sitting-on-it/) that Europe is sitting on a good deal of it. A reef needs open data as much as open protocols, and I gave that too little room last year.

It also explains my own detour. I trained engines and simulated neurons this year because that is where the unsolved part is.

## What changed in me

The larger change of the year was not about the web, and I have written about it separately in [After the Backlog](/articles/after-the-backlog/). I became someone who looks after agents for most of the day, at work and at home, and for the first time I do not feel behind on my own ideas.

> **TODO (Raffael):** name one person, book or conversation from 2026 that changed your mind. From the reading log the candidates would be *The Infinity Machine* (8.5) and *Geschichte vom Rande der Stadt*, whose review is still a draft. I did not want to choose for you.

## 2027

A year ago I ended on a bet. I keep it, with the correction that a reef can be dammed by whoever owns the current, and that part needs more attention than I gave it.

My predictions for the next years are in [Solved Enough](/articles/solved-enough/), and few of them are about software: machines that work in the physical world, data about the earth, interfaces you speak to. For myself I will go on tending this site, and the agents, and the few projects that people use. I would like to build [a world or two](/articles/worlds-that-talk-back/). And I want to spend a good part of the year on things that leave no commit.

Last year I got my sense of what a healthy system looks like from floating above one. It was diverse, it was connected, and no part of it was in a hurry. I had two of the three this year. I know which one to work on.

Happy new year.
