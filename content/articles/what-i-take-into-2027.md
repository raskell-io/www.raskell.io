+++
title = "What I Take Into 2027"
date = 2027-01-06
draft = true
description = "2027 will be super weird, says Elon Musk. Seven things I started or missed in 2026 and want to keep working on, each with a way to tell whether I did."

[taxonomies]
tags = ["forecasting", "agents", "entrepreneurship", "robotics", "self-hosting", "future-of-work", "own-the-source-rent-the-sinks"]

[extra]
hero = "bleed"
cover = "covers/what-i-take-into-2027.avif"
image = "what-i-take-into-2027.avif"
author = "Raffael"
in_short = [
  "I expect 2027 to be the year in which AI reaches into everything and nobody needs to be told about it any more.",
  "I cannot plan for a year like that, so I choose habits: things that are worth doing whichever way it turns out.",
  "Two of them lead away from the screen: spreading my skills and what I own, and getting my hands on printers and machines.",
  "Two are about thinking for myself: my own AI at home on a Mac Studio, and one nonfiction book a month, on paper.",
  "Three are about people and work: staying in touch, speaking at conferences, and letting Raskell grow into something closer to a vocation than a career.",
]
+++

Two days before Christmas, Elon Musk wrote five words about the coming year:

{% <x_post name="Elon Musk" handle="elonmusk" url="https://x.com/elonmusk/status/2135549533555662937" date="2026-12-23T02:34:00" views="8.1M" avatar="images/x/elonmusk.avif" verified={true}> %}
2027 will be super weird
{% </x_post> %}

Musk makes a great many predictions, and I would not plan a year around most of them. What interests me about this one is the post he was quoting. Samuel Marks, who leads work on scalable oversight at Anthropic, had described what working there is like now: *"Most work inside Anthropic is done by an enormous fleet of interacting multi-agent systems."* One should picture thousands of humans, he wrote, *"trying to wrangle a 10x larger 'shadow company' of AI agents which work substantially faster than humans do"* ([Business Today](https://www.businesstoday.in/technology/news/story/2027-will-be-super-weird-elon-musk-reacts-to-anthropics-growing-ai-agent-workforce-575292-2026-12-23)).

The day before, the research group METR had published two long reports on the same company. One of them asked what those agents could do if they wanted to. It concluded that, *"if motivated to do so"*, they *"would plausibly have been able to seriously undermine Anthropic's internal agent oversight"* [without getting caught](https://metr.org/blog/2026-12-22-anthropic-control-assessment/). Whether they might want to was the subject of [the other report](https://metr.org/blog/2026-12-22-anthropic-alignment-assessment/), which did not rule it out for some situations. That a sober group writes such a sentence about a company whose tools I use every day is weird enough for me.

I recognise the shadow company on a small scale. Mine has one human in it, who is often the slowest member of staff.

My own expectation is plain. In 2027 AI will reach into nearly everything, and everybody will know it. Until now one could still meet people for whom it was a chatbot, or somebody else's topic. I do not think that lasts another year. What it does to us I do not know, and I distrust anyone who says they do.

A year like that cannot be planned in detail. What I can choose is what I keep doing in it. In [Looking back on 2026](/articles/looking-back-on-2026/) I checked last year's bet and made a new one. This is the practical half: seven things I started in 2026, or missed in it, and want to take with me. I picked them because they seem worth doing whether the year turns out weird or not.

## 1. Spread what I can do and what I own

The argument for this is in the [review of the year](/articles/looking-back-on-2026/), so I keep it short. My income, my skills and most of my projects lean on one assumption, that AI goes well and stays in need of people like me. I would like some of what I have to stand on something else.

For skills, that means learning one thing properly that does not happen on a screen. For what I own, it means one small venture outside AI, begun at a size I could afford to lose. I am not in a position to advise anyone else about money, and this is no advice.

None of this means doing less. I think now is the moment to build. Trying an idea has never cost so little, and nobody knows yet which ones will matter, so I do not want to put everything on one horse. Most of my time and sweat goes to the few projects I believe in. Next to them I keep trying new things, and I expect most of those to come to nothing.

## 2. Get my hands on physical AI

I have written about robots and circuit boards as somebody who reads about them. My own contribution to the field so far is [RoboGym](https://github.com/raskell-io/robogym), a robot trainer in the browser, very early, and with nothing in it that can fall off a table.

In 2027 I want to touch the thing. In the order in which I would try them:

1. **3D printing.** The shortest way from a file to an object, and the best teacher of the difference. A part that fits on the screen and not in the hand explains tolerances better than any text.
2. **A small automation.** A sensor, a valve or a motor, and a program that decides. My [book scanner](/notes/a-book-scanner-for-my-own-shelf/) comes first, since I want one anyway.
3. **Something that sells.** I would like to find out whether one person with agents can take a physical product from a drawing to a customer: design, suppliers, paperwork, support. The [citizen entrepreneur](/notes/citizen-entrepreneurs/) is a nice idea, and I would rather test it than quote it.

I expect to be bad at this for a while. In software I have forgotten what it is like to be a beginner, and an agent cannot hold the screwdriver for me.

## 3. Bring my own AI to life at home

A Mac Studio with 256 GB of memory is waiting to be set up. I described [the plan](/articles/shiioo-reimagined-and-a-home-ai-lab/) in October: it becomes the office of Shiioo, the program that hands work to my agents, and it runs local models day and night for the thinking that does not need the best model there is.

The other half is my [brain](/articles/context-is-king/), the notes my agents read before they start and tidy up at night. On a machine that is always on, the two can meet: one place that knows what I am doing, hands out the work, and asks me when it should.

```text
   phone ───▶ the orchestrator ───▶ agents, each on its own branch
                  │        ▲
         what matters      │ what happened
                  ▼        │
               the brain (plain files, mine)
                  │
                  ▼
         local models: sorting, summaries, the nightly tidy-up
```

There is a reason beyond comfort. I pay a few companies every month for most of the intelligence I use, and I do not see that changing soon. What I can do is own the memory and the rules, so that the model stays the part I can swap.

I do not know yet how well it will work. All the speeds I have published for this machine are ceilings worked out on paper. The first thing I will do is measure them, and the second is to correct the pages where I was wrong.

## 4. Read one nonfiction book a month

Last year I finished ten books, and eight of them after the beginning of October. I would like twelve in 2027, spread more evenly, all nonfiction. Novels come on top and do not count, because I do not want to read them for a target.

Is it worth the hours, now that a summary takes seconds? Some of the evidence is charming and should be handled with care. A study of 3,635 older Americans found that those who read books had [a 20 percent lower risk of dying](https://pubmed.ncbi.nlm.nih.gov/27471129/) over twelve years than those who did not, after accounting for health, wealth and education, and that books did more than newspapers or magazines. It is an observation, so it cannot show that the books were the cause.

The case for paper is a little firmer. A [review of 54 studies](https://www.uv.es/lasalgon/papers/Delgado%202018%20dont%20throw%20away%20your%20printed%20books.pdf) from 2000 to 2017 found that people understand a text slightly better on paper than on a screen. The effect was small. It grew under time pressure, it held for informational texts, and it was absent where people read only stories. Nonfiction, in other words, is the kind to buy in print, which suits me, because I do that anyway.

My own reason is simpler. A long book is the only place left where I spend a week inside somebody else's argument without being interrupted. By the third evening I notice where it stops holding, and no summary has ever told me that.

I still have to work out which twelve. This is where I stand:

| Slot | Candidates from [the pile](/reading/) |
|---|---|
| Open or next | *The Law of the Sublime* (Greene), *The Thinking Machine* (Witt), *Deep Utopia* (Bostrom) |
| How great work gets done | *The Art of Doing Science and Engineering* (Hamming), *The Dream Machine* (Waldrop) |
| Science with consequences | *The Making of the Atomic Bomb* (Rhodes), *The Eighth Day of Creation* (Judson) |
| Against my own optimism | *AI Snake Oil* (Narayanan and Kapoor), *The Alignment Problem* (Christian) |
| Institutions and power | *Seeing Like a State* (Scott), *Strategy* (Freedman) |
| Making and selling physical things | nothing yet |

That is eleven, and the empty row is the interesting one. It is the subject I say I want to learn, and there is not one book about it on my list. If you know a good one, tell me.

## 5. Stay in touch

An agent answers at once and never has a bad day, which makes it easy to stop calling people. I had more good conversations with machines in 2026 than is probably healthy, and the ones that changed my mind were still [lunches](/articles/the-spec-the-agent-does-not-write/).

So I want to be more deliberate about four circles:

- **Peers.** People who build things and will tell me when mine are wrong. A lunch or a call every other week is a number I can keep.
- **Users.** Archipelag.io needs hosts, Cyanea needs biologists, and BHC needs one program that somebody depends on. More features will not find them for me. I have to go and talk to people, and listen to what they would use it for.
- **The market.** What companies are really buying, hiring for and giving up on. That is often quite different from what is being announced.
- **The frontier.** Reading the reports themselves, trying the new models on my own work, and writing down what I would rely on. The [technology radar](/radar/) is where that goes, once a quarter.

## 6. Go to conferences, and speak at them

I spoke twice in 2026, and [RSAC](/articles/notes-from-rsac-2026/) and [IT's ABOUT TECH](/talks/iat-13-basel/) each taught me more about my subject than a month of reading, mostly in the week before, when I found out what I could not explain.

I want more of both seats, on the stage and in the audience, and the year already has some dates in it:

| When | What | My part |
|---|---|---|
| 1 to 5 February | [Basel AI Festival](https://baselaifestival.ch/), the first edition | co-host for my employer, and speaker |
| 9 to 11 March | [AMLD Intelligence Summit](https://www.appliedmldays.org/), Lausanne | not decided yet |
| 5 to 8 April | [RSAC](https://x.com/OneRSAC/status/2037560275084153303), San Francisco | I hope to go back; whether I will speak again is still open |
| 17 and 18 November | [Agentic Engineering Days](https://www.agenticdays.com/), Zurich | I would like to submit a talk once the call for papers opens |

The first one is closest to me. The Basel AI Festival is five days of talks, workshops and start-ups across the region, on life sciences, agentic AI, and security and governance. I help to organise it as a co-host on behalf of my employer, Helvetia, where two of the five days take place. I will also speak there, and more about that will follow.

## 7. Let Raskell grow

Raskell began as a pun on my name, a [rascal and a programming language](/notes/the-h-in-raskell/). For a while it was the name of a blog. By now it is on the site, the tools and the games.

I used to keep my career and my projects in two drawers. In 2026 that stopped working, because each kept making the other better. They still ask different things of me. The day job is my subject, applied AI, and there I go deep. The night job needs me to stay open-minded, so it may be a compiler one week and a game the next. German keeps two words close together here: *Beruf* is what you do for a living, and *Berufung* is what you feel called to do. I would like Raskell to be the place where the two meet, an extension of me that includes my profession and does not end with it.

In practice that is unglamorous. It means one voice in all the places I appear in, a site that is [the source](/notes/own-the-source-rent-the-sinks/) for whatever a person or an assistant wants to know about me, and finished things with that name on them. The test is whether I would still do the work if nobody saw the name.

## What I do not need to practise

All of this sounds busier than I am. I am phlegmatic by nature and a master of procrastination. Give me a comfortable spot, an ambient [soundscape](/notes/soundscapes/) and a matcha latte, or a highball later in the day, and my mind and soul drift off for as long as you let them.

It is also where much of my work comes from. Somebody who would rather be sitting down asks of every chore whether a machine could do it. So I have always tried to be super efficient at things, or at least super effective, and that drove my instinct for automation and innovation long before AI became a thing. More on that in [Phlegmatic by nature](/notes/phlegmatic-by-nature/).

It does not stop at chores. My mind wants to engineer problems away, whatever the problem is, and what it is after is comfort. I believe that humans should live in wealth, abundance and comfort. That is the standard I expect for myself, and the one I would like to help bring to everyone else: the hardship and the labour engineered away, so that people can procrastinate, be lazy, and now and then do something for its own sake, such as an art or a craft. I make the case, and the case against it, in [Comfort is the standard](/notes/comfort-is-the-standard/).

I am taking the comfortable spot into 2027 as well. It is the one thing here that gets no target, and a good part of the reason for all the others.

## How I will know

Intentions in January are cheap, so here is what I will look up in December.

| What I take with me | What should be true by the end of 2027 |
|---|---|
| Spread skills and wealth | one skill off the screen that I use, one small venture tested |
| Physical AI | one object I designed that does a job, somewhere other than on my desk |
| My own AI at home | it has run for six months, and its speeds are measured and published |
| Reading | twelve nonfiction books in the log, at least six of them not about AI |
| Staying in touch | I can name five people who changed my mind |
| Users | for each project I believe in, five conversations with people who might use it |
| Conferences | two talks given, two events attended only to listen |
| Raskell | one page I would hand to a stranger, and it is up to date |

Some of these will fail. If I had to give up all but two, I would keep the books and the lunches. They are the ones that still work when the power is out, and they are how I would notice if the year had made me weird as well.
