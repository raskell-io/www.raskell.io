---
title: "The charts AI Twitter ranks itself with"
url: https://raskell.io/notes/the-charts-ai-twitter-ranks-itself-with/
author: Raffael Schneider
date: 2026-12-12
description: "Aura charts and tier lists put the AI scene on invented scales. Why they travel, what they really measure, and what benchmarks share with them."
tags: [internet-culture, attention-economy, legibility, metrics, evaluation, forecasting]
---

# The charts AI Twitter ranks itself with

The same anonymous account that posted the [Model 8 rumour](https://raskell.io/notes/the-model-8-rumour-and-ai-2027/) has a second line of work, and it is more interesting than the rumour. Every few days it posts a chart of the AI scene: a square with two crossing axes and dozens of faces placed on it, or a tier list with coloured rows. The bio reads *"anti ai lobby / china shill / big hater"*. Three from the first week of December:

| Date | Chart | Axes or tiers | Views |
|---|---|---|---|
| 1 December | [IQ vs Aura of AI People](https://x.com/dummerspast39/status/2127801690388603003), sixty people | IQ from 110 to 160; aura from *"Cooked"* through *"NPC"* to *"Him"* | 442,400 |
| 3 December | [AI Twitter: Output vs Insufferability](https://x.com/dummerspast39/status/2128547718591365389) | Output from *"Pure Slop"* to *"Carrying AI"*; insufferability from *"Saint"* to *"Blocked"* | 19,100 |
| 6 December | [AI Biology Breakthroughs Ranked](https://x.com/dummerspast39/status/2129706969053458816), twenty-three breakthroughs | Six tiers, from *"IT'S OVER"* down to *"Lex Fridman episode"* | 19,000 |

The view counts are what X showed on 12 December. I am not reproducing the two charts of people: they put real faces on invented scales, and the joke does not need my help to travel.

## Why they travel

The format is older than AI Twitter. It is the political compass meme and the tier list, two shapes the internet has used for years to sort anything from philosophers to sandwiches. What makes it work on the AI scene is that the scene is small enough for everyone in it to look for themselves, and for their friends and their rivals. A chart of sixty people has sixty reasons to be shared, and every one of them comes with an argument in the replies. The account knows this. Under the second chart it wrote *"half of the right side already blocked me"*, which is also an invitation to check who.

The other half of the trick is the axis. *"IQ"* runs in numbered steps from 110 to 160, as if someone had measured it. Nobody did. The numbers are there because a numbered axis looks like data, and a chart that looks like data gets read as a claim, even by people who know it is a joke. It is the shape of measurement around the content of a group chat.

## What the tier list measures

The biology tier list hooked me, and it took me a while to see why. Under it the account wrote *"I genuinely believe we'll see all of these in our lifetime."* So it is a list of forecasts, twenty-three of them, from ending aging to regrowing teeth. But none has a date, so none can ever be wrong, and the tiers do not rank them by how likely they are, or by how much good they would do.

Look at what ends up where. Curing all cancers, curing HIV, ending antibiotic resistance and eradicating malaria are in the tier called *"Front page for a week"*. Removing the need for sleep and cloning humans are a tier above, in *"Humanity 2.0"*. Ending aging and uploading your mind are at the top, in *"IT'S OVER"*. Malaria killed about 610,000 people in 2024, by the WHO's estimate; needing sleep kills nobody. The scale is not impact. It is how loudly the timeline would react, and on that scale a cure for malaria is a news cycle while not needing sleep is a new species.

That is why I find the list more honest than it means to be. It is an accurate map of what the AI scene finds exciting, drawn by someone who claims to hate it.

## What benchmarks have in common with it

It would be easy to stop at "the charts are silly". The uncomfortable part is how much they share with the charts the field takes seriously. A benchmark measures something real and narrow: how many of a fixed set of problems a model solves under fixed conditions. That is a long way from an invented IQ axis. But by the time a benchmark reaches the timeline, it is usually a bar chart with the lab's model on top, cropped from a launch post, without the method, the variance, or the problems the model was tuned on. It is read the way the aura chart is read: who is up, who is down, whose side won the week.

That is the legibility problem. A single axis makes a field readable from a distance, and the price is everything the axis leaves out. When the axis becomes the goal, the measure stops measuring, which is Goodhart's law and the reason labs keep inventing new benchmarks. When I wrote about scoring agents in [Evaluation Closes the Loop](https://raskell.io/articles/evaluation-closes-the-loop/), the point was the same in miniature: a score is only worth the cases behind it, and a passing case that breaks should fail the build, not disappear into an average.

## What I would do with the format

The format is good. A square with two axes is one of the best ways to show a disagreement, and a tier list with years on it is a scoreboard you can come back to. Two changes make it honest: rank claims instead of people, and put a year on every forecast so it can be scored when the year comes. Here is mine, about the kinds of AI claim that crossed my timeline this month:

**Kinds of AI claim, by reach and by how checkable they are**

My placements, from what I see on X in December 2026. Opinion, not measurement.

Across: Checkable, from Take my word to Primary source. Up: Reach, from A few hundred to Millions.

| Point | Checkable | Reach | Comment |
|---|---|---|---|
| [Anonymous rumour](/notes/the-model-8-rumour-and-ai-2027/) | Take my word | 0.9 | The Model 8 rumour: 2.3 million views in a day, built on a report one link away. |
| Aura chart of people | Take my word | 0.45 | Invented scales, real faces. |
| Tier list of breakthroughs | Vibes | 0.15 | Forecasts without a year, so they can never be wrong. |
| Demo video | Vibes | 0.62 | Shows that it ran once. |
| Leaderboard screenshot | Half shown | 0.35 | A real number without its method. |
| Launch thread | Half shown | -0.16 | The lab's own claims, usually with a link to the details. |
| Forecast with a year | Half shown | -0.55 | Checkable later, which is why few people write them. |
| Model card | Sourced | -0.42 | Sourced, long, rarely read past the benchmark table. |
| [Lab risk report](https://www.anthropic.com/dec-2026-aird-risk-update) | Primary source | -0.68 | The primary source, with its uncertainty stated. |
| Post-mortem | Sourced | -0.82 | What actually happened, read by the people who needed it. |
| Paper with code | Primary source | -0.28 | As checkable as it gets, if you run it. |

As data: https://raskell.io/data/ai-claims-reach-vs-checkable.json

The top left is where the Model 8 rumour lives, and the bottom right is where the report it grew out of lives. Most of what I would want people to read sits low and to the right; most of what gets read sits high and to the left. The placements are mine and they are opinion, which is what a chart like this should say on its face.

## References

- Three posts by an anonymous account on X: [1 December 2026](https://x.com/dummerspast39/status/2127801690388603003), [3 December 2026](https://x.com/dummerspast39/status/2128547718591365389), [6 December 2026](https://x.com/dummerspast39/status/2129706969053458816); views as shown on 12 December 2026.
- World Health Organization, [New tools saved a million lives from malaria last year](https://www.who.int/news/item/04-12-2025-new-tools-saved-a-million-lives-from-malaria-last-year-but-progress-under-threat-as-drug-resistance-rises), 4 December 2025, on the World malaria report 2025: an estimated 610,000 deaths in 2024.
- The data behind the chart in this note: [ai-claims-reach-vs-checkable.json](https://raskell.io/data/ai-claims-reach-vs-checkable.json).
