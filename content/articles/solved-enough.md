+++
title = "Solved Enough"
date = 2026-12-16
draft = true
description = "In 2026 I came to think that software engineering is largely solved. What I mean by that, where the interesting work goes next, and how I could be wrong."

[taxonomies]
tags = ["ai-engineering", "machine-learning", "forecasting", "interfaces", "life-sciences", "fractals", "robotics"]

[extra]
author = "Raffael"
in_short = [
  "Sometime in 2026 I stopped asking whether a piece of software could be built; I think software engineering is now solved enough that attention moves to what it is applied to.",
  "The benchmarks do not prove this, and some evidence points the other way; it is a judgement from a year of building, and I say where it stops holding.",
  "The next innovations will come less from people writing rules for a processor and more from learning on data about the world, with every kind of machine learning and not only generative models.",
  "I expect physical AI first, with robots, maps and farms; ontologies that connect data nobody has connected; voice as the normal interface by about 2028; and the life sciences later.",
  "Content will split into ever finer niches, like a fractal, and the hard part there will be finding things, as it already is.",
]
+++

For most of my career, the first question about any idea was whether we could build it. Did we have the people, would it take a year, would it hold up in production. Sometime this year I noticed that I had stopped asking. The question I ask now is whether the thing should exist and what it should know about the world.

> **TODO (Raffael):** is there a moment when you noticed this? A project where the building was simply not the hard part any more (Kishi? the radar? something at work, told without detail?). One true example belongs here.

I have come to a conclusion that sounds bigger than I mean it: software engineering is largely solved. This piece is about what I mean, why I believe it against some good evidence, and where I think the interesting work goes from here.

## What I mean by solved

Bridge building is solved. People still build bridges, it still takes skill, and now and then one fails. But whether a river of a given width can be crossed is no longer an open question. The questions that remain are where the bridge should go, who pays for it, and what it does to the town on the other side.

That is the sense I mean. Given a clear description of what a program should do, getting a working program has become a matter of routine, cost and patience. I wrote in [Almost Irrelevant](/articles/almost-irrelevant/) that even the choice of language matters much less than it did, and in [The Behavioural Turn](/articles/the-behavioural-turn/) that we increasingly judge software by what it does and less by reading how it does it. Both are symptoms of the same thing.

The measurements do not settle it, and it would be dishonest to pretend they do.

| Points towards solved | Points away from it |
|---|---|
| On SWE-bench Pro, public scores rose from 23.3% to 80.3% in about eight months (OpenAI, July 2026) | The same post says about 30% of those tasks are broken, and OpenAI stopped reporting SWE-bench Verified in February because it is contaminated |
| METR estimated in November that the length of task an agent can complete doubles roughly every 3.6 months | METR found in March that roughly half of the pull requests that pass the benchmark's tests would not be merged by the maintainers |
| In METR's developer study, the measured slowdown of 2025 turned into a speedup in early 2026 | METR calls that newer data an unreliable signal, and the 2025 DORA report found that AI use goes with lower delivery stability |

So the benchmarks show fast progress on tests that are themselves wearing out. My claim rests on something less tidy: a year in which I, one person with a day job, built a reverse proxy, three game engines, a compiler front end, a language app and a fantasy console, and in which the software was never what stopped me. That is an anecdote, and I hold it as one. But I notice that the people I talk to who build things report the same, and that the arguments I hear against it are mostly about the last ten percent.

Where it does not hold: against an adversary, in systems where a mistake costs lives, and in old, large codebases nobody understands any more. Those remain hard, and I expect them to stay hard for some years. Solved enough is not the same as finished.

## The rule-writing era

For seventy years, software meant this: a person understands a piece of the world, turns that understanding into rules, and the rules are mapped onto a processor. We called the rules business logic. A bank's interest calculation, a routing table and a tax form are all of this kind, and it works wherever people know the rules.

Where people did not know the rules, we wrote heuristics, which are guesses in the shape of rules. A great deal of engineering effort went there.

The other way has been described for a while. Andrej Karpathy argued in 2017, under the name Software 2.0, that for a large share of real problems it is easier to collect the data than to write the program. Rich Sutton's essay *The Bitter Lesson* made the historical case in 2019: over decades of AI research, general methods that scale with computation, search and learning, beat the knowledge that people built in by hand. Sutton's emphasis is on computation. Mine, in this piece, is on what the learning is fed.

> **TODO:** the Karpathy wording comes from a search result, since the essay itself could not be fetched. Check it against the original before publishing.

Weather is the cleanest example I know. Numerical weather prediction is one of the great achievements of rule-writing: the physics of the atmosphere, in code, on some of the largest computers there are. In 2023 Google DeepMind published GraphCast, a model that learned from four decades of recorded weather and produces a ten-day forecast in under a minute. On 25 February 2025 the European Centre for Medium-Range Weather Forecasts put its own learned model, AIFS, into operation, reporting gains of up to 20% on many measures at roughly a thousandth of the energy. Nobody typed in a better equation. The model was fitted to data that already existed.

{% diagram(title="Two ways to get a forecast") %}
  RULES     a person understands the world
               -> writes the equations as code
               -> the processor runs them
            better result = a better understanding, typed in

  LEARNING  the world is measured, for years
               -> a model is fitted to the measurements
               -> the model is asked
            better result = better data, or more of it
{% end %}

The caveat matters. ECMWF says its learned forecast still depends on physics-based data assimilation to produce the starting conditions. The old code did not disappear; it moved to the place where rules are known and exact. I expect that pattern everywhere: rules where we have them, learning where we do not.

There is an irony in how we got here. The systems that made rule-based software cheap to write are themselves learned. A language model, which nobody programmed in the old sense, now writes most of the old kind of program. Once that is true, the rules are plumbing, and what is scarce is data about the world and the judgement to use it. I made that argument for one industry in [The Original Data Company](/articles/the-original-data-company/), and put the general rule in a note: [the model goes to whoever sees the road](/notes/the-model-goes-to-whoever-sees-the-road/).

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

The sober number comes from a maker of humanoids. UBTech's Walker S2, according to a report of an interview in January, reaches 30 to 50 percent of a person's productivity, and only in specific tasks. That is where learned control is today, and it is why I say 2027 for the excitement and not for the result. Acting in the world is also the real examination for any intelligence, as I argued in [in vivo, not in vitro](/notes/in-vivo-not-in-vitro/).

### The earth as a dataset

Less glamorous, and I think at least as important: geographic information, agriculture, and the other large physical systems that have been measured for decades by people who never called it AI.

In July 2025 Google DeepMind released AlphaEarth Foundations, a model that turns satellite observations into a compact description of every ten-by-ten-metre square of land, published year by year. The Overture Maps Foundation now offers open data on 2.5 billion buildings and 88 million places. John Deere reports that its See & Spray machines, which look at each plant and spray only the weeds, covered more than five million acres in 2025 and used nearly half the herbicide. That last figure is the company's own, and I would like to see it measured by someone else. But the shape is right: a camera, a model, a nozzle, and a field as the dataset.

### Ontologies, again

In May 2001, Tim Berners-Lee, James Hendler and Ora Lassila described the semantic web in *Scientific American* as "not a separate Web but an extension of the current one", in which data carries its meaning so that machines can work with it. It did not happen as they hoped. Describing data by hand was too much work for too little reward.

I think it is coming back, for a reason they could not have planned on: the reader has arrived. An agent needs to know that this customer in one system is that policyholder in another, and that a building in a map is the insured object in a contract. Those relationships are where I expect much of the value to come from, especially between sets of data that nobody has connected yet. It is what I am building towards in [IT Intelligence](/articles/it-intelligence/), and why this site declares [its own ontology](/ontology/). The standards are still moving too: RDF 1.2 reached Candidate Recommendation Draft at the W3C in November.

The counter-argument is strong. Models are good at reading mess, so perhaps nobody needs the tidy layer. My answer is that a model can guess a relationship, but an organisation has to be able to check it, and what can be checked has to be written down. The cost of writing it down has also collapsed, because agents can draft it. What remains for people is [the annotations](/notes/the-annotations-are-the-most-valuable-records/): the places where the map is wrong.

### Voice

I expect voice and conversation to become the normal way of dealing with software, and to replace most of the web forms, menus and wizards we click through today. It may take until 2028.

The technology is nearly there. OpenAI described the model it released in May as its first voice model with reasoning in the class of its main models. The older idea is Mark Weiser's, that the best technologies are the ones that disappear, which I wrote about in [the interface that disappears](/notes/the-interface-that-disappears/). A form is the machine's language. Speech is ours.

Two limits are real. Listening is slower than reading: a large review of the research puts silent reading at about 238 words a minute, and nobody speaks to you that fast. So I expect people to speak and then read, not to listen to everything. And a voice needs a quiet room and some privacy, which an open office and a train do not offer. Forms will survive where what you enter has to be exact and seen, a contract, an address, a payment. I still think they become the exception.

### The gene, later

I believe the life sciences will be the largest of all these, and I do not think it will be in 2027. In [the atom, the bit, and the gene](/notes/the-atom-the-bit-and-the-gene/) I called robotics and AI the bit reaching its full extent, with the gene as the wave after it.

The tools are ready in a way they have never been: the AlphaFold database holds predicted structures for more than 200 million proteins. What slows the field is that its experiments run in living beings. The industry association BIO measured an average of 10.5 years from the first clinical phase to approval, and a likelihood of approval of 7.9 percent. No model shortens a pregnancy or a five-year survival study. So the excitement will arrive after the robots, and the results after the excitement.

### The fractal

The last one is about what we watch and read. I expect content to specialise to a degree we have not seen: every niche that was too small to serve gets served, and inside each niche there are smaller ones, the way a fractal shows more structure the closer you look. [Everything is a fractal](/notes/everything-is-a-fractal/) is the idea I have carried longest, and I did not expect to meet it on YouTube.

The reason is cost. If one person with good tools can make a careful hour about medieval Swiss bridge carpentry, someone will, and automatic dubbing puts it in front of the forty thousand people on earth who care. YouTube says that more than twenty million videos are uploaded a day, and that in December 2025 over six million people a day watched at least ten minutes of dubbed video. I expect most of this on YouTube and other places for long content, including X and Reddit.

The evidence against is the same as it has always been. A study by Ethan Zuckerman's group found that the median YouTube video has 39 views. The tail is long, and most of it is unwatched. YouTube has also stopped paying for content it calls generic, repetitive or template-based. So the making is solved, the finding is not, and whoever does the finding holds the gate. I ran into the same point in my [review of the year](/articles/looking-back-on-2026/).

## Why I might be wrong

**People have said this before.** Fourth-generation languages, CASE tools and no-code were each going to end programming. The difference I see is that those removed typing, and this removes most of the translating from intent to program. But everyone who was wrong before also saw a difference.

**I see small, new projects.** What I build at home starts from nothing and has one user. That is the easiest setting there is. Someone maintaining a twenty-year-old system for a hospital may read the first half of this piece and laugh, with reason.

**I am a software person forecasting other people's fields.** Robotics, agronomy and biology are full of people who have heard an engineer explain that their problem is really a data problem. Some of what I call a forecast here is an outsider's optimism. I have tried to mark the dates as guesses.

**Solved things still need looking after.** A world with ten times as much software has ten times as much to patch, and the agents that write it also write its flaws.

## What I am doing about it

I am learning the other side. This year I trained game engines mostly to understand what fitting a model to data feels like when it goes wrong, and it went wrong in instructive ways: an engine of mine [lost 176 Elo to one constant](/articles/the-engine-plays-itself/) I had forgotten to fit. Next I want to work with data that comes from the world and not from a game.

> **TODO (Raffael):** is that true, and do you have something concrete in mind (earth observation, a sensor at home, RoboGym)? Otherwise cut the last sentence.

I do not think this is sad news for people who love building software. What I loved about it was never the typing. It was making something work that had not existed, and there is now more of that available, on more of the world, than at any time I can remember.

## References

- OpenAI, [Why we no longer evaluate SWE-bench Verified](https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/), 23 February 2026, and [Separating signal from noise in coding evaluations](https://www.openai.com/index/separating-signal-from-noise-coding-evaluations), 8 July 2026.
- METR, [Q4 2026 capability update](https://metr.org/blog/2026-11-20-q4-2026-capability-update/), 20 November 2026; [Many SWE-bench-passing PRs would not be merged into main](https://metr.org/notes/2026-03-10-many-swe-bench-passing-prs-would-not-be-merged-into-main/), 10 March 2026; and [We are Changing our Developer Productivity Experiment Design](https://metr.org/blog/2026-02-24-uplift-update/), 24 February 2026.
- Google Cloud, [Announcing the 2025 DORA report](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report), 23 September 2025.
- Andrej Karpathy, [Software 2.0](https://karpathy.medium.com/software-2-0-a64152b37c35), 11 November 2017.
- Rich Sutton, [The Bitter Lesson](http://www.incompleteideas.net/IncIdeas/BitterLesson.html), 13 March 2019.
- Google DeepMind, [GraphCast: AI model for faster and more accurate global weather forecasting](https://deepmind.google/blog/graphcast-ai-model-for-faster-and-more-accurate-global-weather-forecasting/), 14 November 2023.
- ECMWF, [ECMWF's AI forecasts become operational](https://www.ecmwf.int/en/about/media-centre/news/2025/ecmwfs-ai-forecasts-become-operational), 25 February 2025, and [ECMWF's ensemble AI forecasts become operational](https://www.ecmwf.int/en/about/media-centre/news/2025/ecmwfs-ensemble-ai-forecasts-become-operational), 1 July 2025.
- International Federation of Robotics, [Five million robots now operate in factories globally](https://ifr.org/ifr-press-releases/news/five-million-robots-now-operate-in-factories-globally), 24 September 2026.
- VnExpress, [Humanoid robots only half as efficient as humans, says UBTech](https://e.vnexpress.net/news/tech/tech-news/humanoid-robots-only-half-as-efficient-as-humans-says-third-largest-global-maker-ubtech-5009929.html), 26 January 2026, reporting an interview in the Financial Times.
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
