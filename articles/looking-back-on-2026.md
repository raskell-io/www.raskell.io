---
title: "Looking back on 2026"
url: https://raskell.io/articles/looking-back-on-2026/
author: Raffael Schneider
date: 2026-12-30
description: "I check last year's bet on small sites and open protocols, then say what I expect of 2027: platforms, ownership, robots, work, and what I will do about it."
tags: [meta, open-web, agents, forecasting, future-of-work, entrepreneurship, robotics]
---

# Looking back on 2026

## In short

A year ago I bet that AI would loosen the hold of the platforms. Machines do read small sites now, but the assistants have become a gate of their own. Software engineering is largely solved, so what is scarce moves to data about the world, to ownership, and to physical things. My own year: two new positions at work and a specialisation in agentic AI, two talks, and 10,197 public commits, more than a third of them on Zentinel. I expect software sold by the seat to lose its hold, slowly: share prices fell hard in 2026 while revenue kept growing. I expect the few companies that make the frontier models to stay important, and physical AI to get its moment in 2027, with more excitement than results. People whose work is exposed, engineers included, should widen what they can do and add something physical to it. I am looking at small ventures outside AI and deep tech myself, where AI does the parts that used to need a team.

I am writing this in a café on Jeju, the volcanic island off the south coast of Korea, and by the time it is published I should be in Hong Kong for New Year's Eve. The reef that last year's piece was about lies between the two, a little out of the way: Okinawa is some 800 kilometres south of my table, across the East China Sea.

I have been around this ocean a good deal in 2026. In spring I stood on the far side of it. After RSAC in San Francisco some of us drove down the coast, through Big Sur, and I remember looking out at the Pacific and thinking that the reef was somewhere over there, ten thousand kilometres away, doing what reefs do. In late summer I went back to it. Now I am north of it, and the water still connects the two. The Kuroshio, the great warm current that runs past Okinawa, sends [a branch up towards Korea](https://www.frontiersin.org/articles/10.3389/fmars.2023.1156121/full), and part of that water turns around Jeju. There is [coral here too](https://www.koreascience.kr/article/JAKO202207957606167.pdf), a hardy kind that grows in carpets on the shallow rock.

In [Looking back on 2025](https://raskell.io/articles/looking-back-on-2025/) I said that the web was meant to be a reef and had become a fish farm, that AI might be the fever that breaks the infection, and that I was betting on many small nodes connected by open protocols. A bet deserves to be looked up afterwards. So I begin with the check, claim by claim, and go on to what I expect of the next year and what I intend to do about it.

## The bet, a year later

| What I wrote a year ago | What I can say now |
|---|---|
| Agents will find and surface small sites directly | I built for it, and it works on the sites I run; I cannot show that it sends many people |
| The middleman's leverage will evaporate | Too simple. There is a new middleman, and I pay it every month |
| Provenance, accuracy and usefulness will be what counts | Still my conviction, and how I now work; not yet how the web works |
| Static at the origin, adapted at the edge, no surveillance | Static and without surveillance, yes; I did not need the edge for personalisation at all |
| The tools I am building will be part of it | Some of them. See below |

The first row is the one I know most about. This site can be read by a machine as easily as by a person. Every article has a Markdown copy, the connections between everything are [one graph](https://raskell.io/articles/this-site-is-becoming-a-map/) and one JSON file, there is an MCP server, and since this month there is a [technology radar](https://raskell.io/radar/) an agent can question. None of it needed a platform's permission, and it is still a folder of static files. The argument for building the rest of the web that way is in [A Blueprint for the Static Web](https://raskell.io/articles/a-blueprint-for-the-static-web/), and what it means to design for that kind of reader in [Agent Experience](https://raskell.io/articles/agent-experience/).

The second row is where I was wrong, or early in a way that looks the same. I imagined that if assistants did the discovering, the gatekeepers would lose their gate. What I left out is that an assistant is a gate. This year almost everything I made went through models from a small number of companies. I wrote that [the model is a dependency](https://raskell.io/articles/the-model-is-a-dependency/) and that tokens are [a metered utility](https://raskell.io/articles/the-economics-of-inference/), and I wrote, in October, about how [the web became the training set](https://raskell.io/articles/the-web-was-the-training-set/) in the first place. The reef fed the thing that may replace the fish farm, and whether that thing is a reef is open. My own hedge is modest: open formats, local models where they are good enough, and a Mac Studio at home.

## Three seasons

**Spring** was for building and travelling. In March, Milan Duric and I [spoke at RSAC](https://raskell.io/articles/notes-from-rsac-2026/), my first time there as a speaker. At home I was deep in what I called [conquest mode](https://raskell.io/articles/how-i-work-these-days/), turning a backlog of years into things that exist. The [handbook](https://raskell.io/series/the-agent-platform-handbook/) on building an agent platform started in June, in a month with nine articles and [a talk in Basel](https://raskell.io/talks/iat-13-basel/).

**Late summer** was for being away. Between 18 July and 15 October nothing appeared here, and part of the reason is simple: I was travelling. I spent two weeks on [Corfu](https://raskell.io/notes/where-i-feel-at-home/) with my aunt, and went straight on to East Asia for three more, to Hong Kong and, again, to Okinawa. There were retreats, some time offline, and room to think about other things.

I have come to believe that switching off for short periods is part of being able to focus at all. It is when I reflect, and when I dream. The agents I work with need something like it, too. Every now and then Claude has to compact its context before it can go on, and at night my notes [dream](https://raskell.io/articles/context-is-king/), which is what I call the pass that sorts what the day left behind. Mine took five weeks and had better beaches.

**Autumn** was everything at once. The site was redesigned around a map. I began writing notes, short ones, which turned out to be the form I had been missing. Kishi, Rainbow River, Hotaru and WASM-AD appeared within a few weeks of one another. I went to Zurich for the [Agentic Engineering Days](https://raskell.io/articles/agentic-engineering-days-zurich-2026/) and had two lunches in Basel about [specifications and compilers](https://raskell.io/articles/the-spec-the-agent-does-not-write/) that I am still thinking about.

The count, for the record:

| On this site in 2026 | |
|---|---|
| Articles | 70, counting this one, of which 11 belong to the handbook |
| Notes | 136, all since October |
| Articles in January, August and September | none |
| Articles in November | 17 |

Seventeen articles in a month is too many, and I know how it was possible. Agents helped with the research, the checking and the building, and I rewrote until it sounded like me. I have tried to be strict about sources because of it. If a machine makes it cheap to say things, the obligation to say only what holds goes up.

## What I did not do

I named three edge tools last year as my part of the bet: Zentinel, Sango and Ushio. Zentinel became real and has users. Sango and Ushio have had 21 commits between them this year. I could tell a story about priorities, and it would be partly true. The plainer account is that other things delighted me more.

I was also going to be someone who builds infrastructure for the open web, with emphasis. Instead I built a fishing game. I trained chess engines. I simulated neurons that [would not learn](https://hotaru.raskell.io) until I changed what they were told. In [I Stopped Consuming](https://raskell.io/articles/i-stopped-consuming/) I tried to explain why, and the short version is that making things turned out to be how I play.

Looking at it now, I do not think it is a detour from the reef. A reef is not made of infrastructure. It is made of a great many creatures going about their own business. A small web needs people who put odd, finished things on it because they felt like it, and I had become a little too interested in the water.

## Where the year went

That was the year as I remember it. There is also a record, so I counted the public commits of my GitHub account, [raffaelschneider](https://github.com/raffaelschneider), up to 27 December: 10,197 of them, in a little over 150 repositories.

![A calendar with one square for each day from 1 January to 27 December 2026; the darker the square, the more contributions. January and February are dense, spring is thin, August is busy again, 20 September to 7 October is empty, and from mid-October to Christmas almost every day is dark. The busiest day is 1 January with 294 contributions.](https://raskell.io/figures/commits-2026-days.svg)

*My public contributions on GitHub in 2026, one square per day, up to 27 December. Commits make up most of them; pull requests and issues count too.*

The busiest day was the first of January, with 294 contributions. Christmas Eve came third. The longest gap ran from 20 September to 7 October, eighteen days, and it is the only one longer than ten. I wrote above that nothing appeared here between July and October, and that is true of this site. The keyboard was less quiet: about 1,400 contributions fall into those three months, and in August and September nine commits out of ten went to the proxy and the Haskell tools.

![A bar chart of public commits by area. Zentinel 3,843, Haskell tools 2,137, This site 1,411, Games and simulations 515, Archipelag.io 467, Die Zukunft 293, Bioinformatics 239, Everything else 1,272.](https://raskell.io/figures/commits-2026-areas.svg)

*The same commits by area. Haskell tools are the compiler BHC and the toolchain hx; this site includes its theme.*

The second picture corrects me. More than a third of all commits went to Zentinel and the agents, documentation and sites around it. The infrastructure I accused myself of neglecting was the largest thing I did, and the games that I remember as the heart of the year are five percent. What I neglected were its two siblings. I suspect the games take up more room in memory because they were new, and because maintenance leaves nothing to show anyone.

The Haskell tools come second with a fifth. This site is third, and four fifths of that is since October. "Everything else" holds some forty repositories, with the note-taking app Kurumi as the largest.

Commits are a poor measure of effort, and a worse one now that agents write many of them. Of 869 commits I looked up in Zentinel's main repository, 264 were releases, version bumps and updates of dependencies. A week of thinking can end in one commit, and an agent can make thirty in an afternoon. The count also leaves out private repositories and everything I do at work. Tokens would be the better measure of where my attention went, and I did not keep a ledger of them by project. That is something to fix in 2027.

## Four projects

A count of commits does not say what came of them. These are the four I would want to be asked about.

**[Archipelag.io](https://archipelag.io)** grew the most. When it [entered open beta](https://raskell.io/articles/archipelag-io-distributed-compute-from-mining-rigs-to-open-beta/) on 13 March, it was a network on which people lend their computers to run AI models for others, and the chat offered a few Mistral and Llama models. In April [an iPhone answered a prompt](https://archipelag.io/news/your-phone-is-an-island/) typed in somebody else's browser. Since October the models on the network can [use tools](https://archipelag.io/news/models-that-use-tools/). In December the catalogue reached [159 models](https://archipelag.io/news/every-model-on-one-page/), and [33 signed tools](https://archipelag.io/news/tools-for-real-files/) for images, audio, video and documents run next to them. The software for the hosts went through 36 releases between March and Christmas. I set out to share graphics cards, and it is becoming a general network for computing. It is still a free beta, paid in credits that are worth nothing, and what it needs now is more people who use it and more who host.

**[Cyanea](https://cyanea.bio)** did not exist a year ago. It is a place for analyses in biology that can be run again: notebooks, data and results are kept as versions, and the computing happens in the browser. Underneath is a set of 18 Rust libraries, from sequence alignment to protein structures, with more than 3,700 tests. Most of it was written in February. It is in public alpha, and I am not a biologist, so the judgement I am waiting for is that of people who are.

**[Arcanist](https://arcanist.sh)** is my attempt to give Haskell the tools I wanted it to have. It began in January with hx, one fast program that replaces half a dozen. A day later came BHC, a new Haskell compiler written in Rust. The yardstick for BHC is Pandoc, some 60,000 lines of Haskell that people rely on every day. It now [compiles all 221 of its modules](https://arcanist.sh/bhc/status/), and Pandoc's Markdown reader and HTML writer run from end to end. It does not free memory yet, so nobody should put a server on it. I would not have started a compiler alone before this year.

In December the idea behind it got support from a place I had not expected. Anthropic released [Rattle](https://raskell.io/notes/rattle/), a language made for a time *"when LLMs write most code"*, in which programs are proved correct down to the machine code. [Its repository](https://github.com/anthropics/rattle) makes heavy use of Lean, a functional language like Haskell: a model of the processor is written in it, and nearly all of Lean's mathematical library was translated and checked. I had bet on Haskell [for the same reason](https://raskell.io/articles/what-programming-languages-become-when-ai-writes-the-code/): when models write the code, the language has to let a machine check it. I take Rattle as confirmation that this was the right bet. It goes further than I do, to full proofs where I rely on types, and why I still stay with Haskell is in [Haskell, Lean and the Missing Rappen](https://raskell.io/articles/haskell-lean-and-the-missing-rappen/).

**[Die Zukunft](https://die-zukunft.ch)** is the one that is not software. I started it in May, as a way of thinking in public about what institutions should look like when AI and robots do much of the work. Its site exists in four languages and was rewritten in November. Why somebody who does not vote would do this is in [A party and no vote](https://raskell.io/notes/a-party-and-no-vote/). It taught me that a text about how people should live together is harder to finish than a compiler, because no test tells you when it passes.

## At work

I changed position twice this year. In January I was a platform engineer, working on web delivery and security at the edge. In June I became an enterprise solution architect for AI platforms and agentic AI, responsible for the whole group from within its steering and architecture division. Then came a reorganisation in October, and since 1 November I have worked as a more independent solutions architect from inside the division that does data and AI. Each was a step up, and the first took me into the field I had been working towards in my evenings.

I see myself now as an [Applied AI Architect](https://raskell.io/about/). I design AI solutions, promote them and argue for them across all the market units, and I try to bring them together in one strategy that scales in three directions: in width, across the units; in depth, as the solutions become more sophisticated; and over time, as AI and its frontier move on.

The most important thing I can say about my work is that it does not end with the day job. I have a night job too, on my own projects, and in 2026 both were about applied AI. I build with agents, run them, pay for them and clean up after them, and the next morning I advise others on how to do it. I live what I preach.

I believe this combination is what qualifies me, and I do not know many people who have it. What I learned from running agents on my own projects, where a mistake costs only me, is a good part of what I bring to a place where mistakes cost others. In the other direction, work taught me what my own projects never would: who has to agree, who answers for it, and how long a sound decision takes. An architect who no longer builds has to trust what the vendors say. I can go home and try it.

I also got out more. I spoke twice, at [RSAC in San Francisco](https://raskell.io/articles/notes-from-rsac-2026/) and at [IT's ABOUT TECH in Basel](https://raskell.io/talks/iat-13-basel/), and I went to others to listen, the Agentic Engineering Days in Zurich among them. A talk makes me find out whether I understand something, and the conversations in the foyer tell me what everyone else is stuck on.

## What I read

This was also a year of books, and most of it happened at the end. My [reading log](https://raskell.io/reading/) counts thirteen finished works in 2026: ten books, two reports and a paper. Eight of the books came after the beginning of October. The log is not complete, but no year in it has more, and only 2025 has as many.

The spree began with AI. I went from [Sebastian Mallaby on DeepMind](https://raskell.io/articles/win-everything-control-no-one/) to [Karen Hao on OpenAI](https://raskell.io/articles/review-empire-of-ai/), and from there to Max Bennett's [history of intelligence](https://raskell.io/articles/review-a-brief-history-of-intelligence/), which starts with worms. Then it wandered off, to [gene editing](https://raskell.io/articles/review-the-code-breaker/), the ocean and [the dinosaurs](https://raskell.io/articles/review-the-rise-and-fall-of-the-dinosaurs/), and it ended with the novel of a friend. Since late October I have also published ten reviews, some of them of books I had read earlier. Writing one shows me how much of a book I had only nodded at.

I want to keep this habit in 2027. Agents summarise for me all day, and a book is where I still follow one argument for a week and find out for myself where it stops holding. Robert Greene's *The Law of the Sublime* is open now. Nick Bostrom's *Deep Utopia* and Stephen Witt's *The Thinking Machine* are next.

## What changed

The conclusion of this year that I expect to last longest is about my own trade. Somewhere in 2026 I stopped doubting that a given piece of software could be built. I now think software engineering is largely solved: dependable enough that the interesting questions move to what it is applied to. The argument, with the evidence against it, is in [Solved Enough](https://raskell.io/articles/solved-enough/).

The change in my own days is in [After the Backlog](https://raskell.io/articles/after-the-backlog/). I look after agents for most of the day, at work and at home, and for the first time I do not feel behind on my own ideas.

Put together, the two raise a question I did not have a year ago. If building software is no longer the hard part, what is worth owning, what is worth learning, and what should I do with my own time and money? The rest of this piece is my attempt at an answer.

## What I expect of 2027

These are opinions. The right-hand column is there so that I can be held to them next December.

| What I expect | What would show I am wrong |
|---|---|
| Software sold by the seat loses its hold on customers | the large vendors grow in 2027 as fast as in 2026, at the same prices per seat |
| The few makers of frontier models stay important and drive the pace | open models that people run themselves take over most of the serious work |
| Ownership and product engineering count for more than writing code | companies go back to hiring mainly for coding skill |
| Physical AI gets its moment | robots with learned skills are still mostly in demonstrations at the end of the year |
| Mixed skills hold up better than a single one | specialists in exposed jobs do as well as everyone else |

### Software by the seat

Much of business software is a database, a set of forms and a price per person who logs in. Agents press on all three. They can write a simple version of the tool, they can use it without the forms, and if one person does the work of several, fewer people log in.

Buyers have started to act on this. In McKinsey's survey on the state of AI, taken in May and June, 32 percent of respondents said their organisation had decided against buying at least one software product or feature because it could build the thing with coding agents ([summary](https://www.digitalapplied.com/blog/a-third-of-companies-skipped-buying-software-and-built-it)). Investors have acted faster. By 23 December, ServiceNow had lost 49 percent of its share price over the year, Salesforce 41 percent and Workday 23 percent ([Stocktwits](https://www.tradingview.com/news/stocktwits:6f5bc96f1094b:0-cybersecurity-cloud-software-shine-in-a-mixed-2026-for-saas/)).

The businesses themselves tell a calmer story. In its third quarter, ServiceNow's subscription revenue [grew by 21 percent](https://finance.yahoo.com/technology/articles/servicenow-reports-third-quarter-2026-201000609.html). Salesforce's revenue [grew by 13 percent](https://finance.yahoo.com/markets/stocks/articles/salesforce-delivers-record-third-quarter-210100057.html), part of it from a company it had bought. The main fund of American software shares was down only 2 percent for the year, and several security companies more than doubled. Nobody seems to want to build their own firewall over a weekend.

So I do not expect a collapse. Large companies change systems slowly, and a vendor also sells audits, support and somebody to call. What I expect is that the price per seat becomes hard to defend, and that the vendors who only stand between a customer and the customer's own data lose first. That is the part of last year's bet I would make again.

### The few who make the models

The same year that weakened one kind of platform made another one stronger. Anthropic reported revenue at a yearly rate of 81 billion dollars at the end of October, while OpenAI was [reported to be flat](https://www.fool.com/investing/2026/12/11/openai-s-annualized-revenue-just-went-flat-here-s-what-it-means-for-anthropic-s-usd1-5-trillion-valuation/) at about 50 billion. The two count sales through partners differently, so the figures do not compare exactly. Google's parent plans to invest between 195 and 205 billion dollars this year and [significantly more in 2027](https://www.fool.com/earnings/call-transcripts/2026/10/29/alphabet-googl-q3-2026-earnings-call-transcript/). SpaceX [bought xAI](https://en.wikipedia.org/wiki/SpaceXAI), the maker of Grok, in February, which puts rockets, satellites and a frontier model under one roof.

I expect these four to remain important and to set the pace. The sums keep almost everyone else out, and what they learn at the frontier reaches the rest of us a year or two later in smaller and cheaper models. I argued in [who carries progress](https://raskell.io/notes/who-carries-progress/) that this is how it usually goes: people with money at risk push something forward, and the knowledge leaks.

It also sits badly with my reef. I am betting against one group of gatekeepers while paying another, and Anthropic is one I pay. OpenAI's flat autumn shows that a lead can stall, which is some comfort, because four rivals are better than one. When that rivalry protects the customer and when it does not is the subject of [Rent on intelligence](https://raskell.io/notes/rent-on-intelligence/). My practical answer is to keep what I own in open formats, so that the model stays the part I can replace.

### Owning the outcome

If a program is cheap to make, having made one proves little. What a customer still pays for is that somebody will be there next year and will answer for it when it fails. Nassim Taleb's phrase for that is skin in the game, and in my [review of the book](https://raskell.io/articles/review-skin-in-the-game/) I called ownership the thing that is left when code is cheap. [An agent has nothing to lose](https://raskell.io/notes/the-perfect-employee-has-nothing-to-lose/), so whoever runs it carries all of the risk.

For engineers this favours a role that used to sit between departments: the product engineer, who talks to the people with the problem, decides what is worth building, has it built, and stays with it afterwards. I expect fewer teams in which one person writes the ticket, a second one the code and a third one the apology.

Some of this can be seen in the job advertisements. In the United States, postings for software developers [rose by almost 15 percent](https://www.cnbc.com/2026/10/11/ai-software-developer-jobs.html) from February 2025 to this autumn, while postings overall fell. Of the increase between May 2025 and May 2026, 71 percent were senior roles. My reading is that companies are paying for judgement. The figures would also fit a simpler explanation, that hiring is recovering from a deep fall, and postings are still about 27 percent below their level before the pandemic.

### Machines that touch the world

I wrote in [Solved Enough](https://raskell.io/articles/solved-enough/) that I expect 2027 to be the year of physical AI, for the excitement more than for the result. The numbers I have read since then support both halves of that sentence.

About 60,000 humanoid robots will have shipped in 2026, more than three times as many as the year before, by the count of Smart Analytics Global. In the same December report the firm [cut its forecast for 2027](https://www.humanoidmegahub.com/news/2027-and-2028-humanoid-robot-forecasts) by a third, to 88,300, and gave the limits of today's models as one of the reasons. According to a Financial Times report, [fewer than one in five](https://i10x.ai/news/china-humanoid-robot-bubble-50000-shipments-real-world-deployment-2026) of the robots shipped in China work in a factory or a warehouse. Many of the others dance on stages or stand in laboratories.

The most careful survey I found is by [Epoch AI](https://epoch.ai/blog/where-autonomy-works-evaluating-robot-capabilities-in-2026). Robots that move through the world, delivering food or carrying goods, are in commercial use. Robots that handle things mostly are not, except for simple tasks in controlled places. Siemens shows where the edge is: at its electronics factory in Erlangen it is [developing a robot](https://thenextweb.com/news/siemens-ai-unpacking-robot-production-planner-sps-2026) that unpacks cartons it has not been programmed for, and it has not said when it will be ready.

A moment does not need the problem to be solved. ChatGPT had its moment while it was still wrong about a great deal. I expect something similar for machines in 2027: one or two things that ordinary people see working, followed by a lot of money and a lot of disappointment. The humanoids will get the pictures. I am more interested in the small, dull machines, a camera and a valve in a greenhouse, because those are within reach of one person.

### A wider portfolio of skills

The best evidence I know on AI and jobs comes from the payroll records of millions of American workers. The [Stanford study](https://digitaleconomy.stanford.edu/publications/canaries-in-the-coal-mine/), now updated to June 2026, finds no general loss of jobs. It does find that people aged 22 to 25 in exposed occupations are 19 percent behind where they would be had they kept pace with their peers in less exposed ones, mostly because they are not hired in the first place. Experienced workers show no such gap. Where AI mainly complements people, employment is flat or rising.

Switzerland looks different and no easier. In this year's [skills shortage index](https://www.adeccogroup.com/-/media/project/adecco-group/switzerland/swiss-skills-shortage/2026/medienmitteilung_skills_shortage_2026.pdf) from Adecco and the University of Zurich, only two of 32 occupational groups are still short of people: health specialists, and site and production managers. In [all three IT groups](https://www.netzwoche.ch/news/2026-11-30/schweizer-it-arbeitsmarkt-bleibt-unter-druck) there are more people looking than there are openings.

My advice to computer scientists, and to anyone who works mainly at a screen, is to treat skills like a portfolio and stop holding a single position. I would add something physical to it. Food, drink, a roof, heating, a day outdoors: these sit low on the pyramid of needs that carries Abraham Maslow's name (he [never drew it as a pyramid](https://www.scientificamerican.com/blog/beautiful-minds/who-created-maslows-iconic-pyramid)). People needed them before there was software, and by the rule I use [for software itself](https://raskell.io/notes/lindy-for-software/), what has lasted long will probably last longer. A meal also cannot be copied at no cost, which is exactly what happened to code.

There are two objections, and I take both seriously. The first is that the trades are no guaranteed refuge. Electricians were on the Swiss shortage list last year, and this year they are merely in balance, although German-speaking Switzerland still lacks them. If many office workers have the same idea at once, wages there will feel it. The second is that a trade takes years, and somebody who has read about sourdough is not a baker. I wrote about that kind of knowledge in [What a recipe leaves out](https://raskell.io/notes/what-a-recipe-leaves-out/).

That is why I say widen and not switch. An engineer who understands a kitchen, a workshop or a field can see problems there that neither the cook nor the programmer sees alone.

## What I am doing about it

I would rather not give advice that I do not follow. My income, my skills and most of my projects depend on the same thing, which is that AI goes well and that I stay useful to it. If that one assumption fails, everything fails together. So I am looking at ventures outside AI and deep tech, as a way of spreading what I own and what I can do. This is my own reasoning about my own situation, and no recommendation for anybody's savings.

What makes it more than a daydream is that AI is most useful to me in businesses that have nothing to do with AI. A small company needs ten competences on its first day, and a friend of mine argues that [ordinary people can now get them by the hour](https://raskell.io/notes/citizen-entrepreneurs/). These are the directions I am thinking about.

**A place to drink something.** I have [designed a tea house](https://raskell.io/notes/a-tea-house-composed-like-a-perfume/) on paper, and a bar would interest me as much. Planning, purchasing, bookkeeping and the menu in four languages are work an agent can prepare. The tea, the room and the person behind the counter are the reason anyone comes.

**Growing something unusual.** [Wasabi in the Jura](https://raskell.io/notes/wasabi-in-switzerland/) is the example I have worked out furthest, also on paper. A niche crop on a small plot was never worth an engineer's time. What it needs is modest: sensors for water, temperature and light, a few valves, a camera, and software that notices when something is wrong.

**The electronics for it.** Making a small circuit board used to require a specialist and a large order. Design tools have moved: in December 2025 the company Quilter reported that its software had laid out a Linux computer with 843 parts, which [started on the first attempt](https://venturebeat.com/technology/quilters-ai-just-designed-an-843-part-linux-computer-that-booted-on-the), with an engineer supervising. That is the maker's own showcase, and a board for a greenhouse is far simpler. Manufacturing has moved further. At JLCPCB in China, the [setup fee](https://jlcpcb.com/help/article/pcb-assembly-price) for simple assembly is 8.18 dollars and a machine-soldered joint costs 0.16 cents, before the board, the parts and the shipping. At those prices a board made for a single greenhouse makes sense.

**Buying from anywhere.** Finding a supplier used to depend on whom you knew and which languages you spoke. When eBay introduced machine translation in 2014, American exports on the platform to Spanish-speaking Latin America [rose by 17.5 percent](https://www.nber.org/papers/w24917), and that was with the translation of a decade ago. An agent can now write to twenty factories in Chinese, compare the offers and follow up at night. I think language and culture largely stop being barriers, and that availability and price decide. What stays is trust: whether the second delivery is as good as the sample, and who answers for it if it is not. I would still want to visit.

**And more of this year.** None of this replaces what I do now. I want to go deeper into applied AI, take on more responsibility for it, speak more often and sit in more audiences. Archipelag.io should find its hosts, Cyanea its first biologists, and BHC a program that somebody uses in earnest. The ventures above are there so that this is not the only thing I have.

### What would probably go wrong

Swiss figures on new companies are sobering. Of those founded in 2018, 50.7 percent were still active five years later. In hospitality it was [38 percent](https://www.bfs.admin.ch/bfs/de/home/statistiken/industrie-dienstleistungen/unternehmen-beschaeftigte/unternehmensdemografie/ueberlebensraten.html), the lowest of all sectors. AI can lower the cost of the office. It does not lower the rent, and it does not make it stop raining on a terrace.

Farming with technology has its own graveyard. AeroFarms went into bankruptcy, Infarm laid off more than half its people, and [high energy costs](https://www.ift.org/food-technology-magazine/hard-times-for-indoor-agriculture) were part of the reason in an industry that grew mostly salad under lamps. The lesson I take is to begin with a crop that is scarce and a place where it wants to grow, and to add the electronics afterwards.

And if AI makes all of this easier for me, it does so for everyone else. The tools will be no advantage, so the place, the taste and the patience to stay with it will have to be.

So the rule I set myself comes from [the same book by Taleb](https://raskell.io/notes/rationality-is-avoidance-of-ruin/): nothing whose failure I could not recover from. That means small, one at a time, and tested before anything is signed. A first season with a few dozen plants, or a stall for a weekend, would teach me more than another plan.

## The bet for 2027

I keep last year's bet, with a correction. A reef can be dammed by whoever owns the current, and four companies now own a good part of it. That makes open formats, open data and models that run at home more important than I said a year ago.

I add a second one. As software gets cheaper, more of what is worth having will be found in things that cannot be copied: a place, a harvest, a machine that does one useful job, a name that people trust. I think a person with a trade in one hand and a few agents in the other can build such a thing without asking a platform for permission. That is the reef again, this time on land.

Next December I will go through the table above line by line. By then I would like to have at least one thing to report that somebody could eat, drink or hold.

Last year I got my sense of what a healthy system looks like from floating above one. It was diverse, it was connected, and no part of it was in a hurry. I had two of the three this year. I know which one to work on.

Happy new year, from Hong Kong.
