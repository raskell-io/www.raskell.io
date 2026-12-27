---
title: "Rent on intelligence"
url: https://raskell.io/notes/rent-on-intelligence/
author: Raffael Schneider
date: 2026-12-27
description: "I wrote that AI will become a utility, and then worried that its owners will take the gains. Henry George's idea of rent helps me see when each is true."
tags: [inference-as-a-utility, economics, land, sovereignty, agents]
---

# Rent on intelligence

In a bookshop on Jeju I came across *AGI Economy* by Jeon Ho-gyeom (전호겸), which came out in Korean this autumn. The subtitle translates roughly to "The age of subscribed intelligence and the reshaping of wealth and power".

{% graded_figure(src="rent-on-intelligence-bookshop.avif", alt="My hand holding the Korean paperback AGI Economy by Jeon Ho-gyeom in a bookshop: a pale cover with the letters AGI in silver and a grid that sinks into a funnel, above a black band with the Korean title", narrow=true) %}*AGI Economy*, found in a bookshop on Jeju.{% end %}

I have not read it. According to the Korean press, Jeon describes an economy in which the ability to solve problems is sold and billed like any other service. Intelligence joins land, labour and capital as a factor of production, and people are divided into those who own it and those who subscribe to it.

That last part stayed with me, because it does not fit something I wrote in October.

## Two things I have said {#two-claims}

In [The window before the utility](https://raskell.io/notes/the-window-before-the-utility/) I argued that AI will become as ordinary as electricity, available to everyone on the same terms. If that is right, whoever uses it keeps most of what it brings.

This week, with the book in my hand, I asked the opposite question on LinkedIn. Suppose an agent makes your organisation ten times more productive. How much of that will you still have in five years, once the provider has worked out what it is worth to you?

These cannot both be the whole story, so I went back to somebody who spent a book on the question of who ends up with the gains from progress.

## What Henry George called rent {#rent}

I wrote about Henry George in [Tenants of the Earth](https://raskell.io/notes/tenants-of-the-earth/). In *Progress and Poverty* he explains what a landowner can charge. It does not depend on how good the land is. It depends on how much better it is than land you could have for nothing. Even very rich land, he writes, *"will yield no rent and have no value so long as there is other land as good to be had without cost."* Once the good free land is gone, the owner can charge for the difference. *"Rent, in short, is the price of monopoly."*

A model is not land. George is speaking of things *"which human exertion can neither produce nor increase"*, and a model is produced, at great expense, by people who can expect to be paid for it. I believe that what you make is yours, so a high price alone does not bother me.

Parts of it do look more like land. The models learned from [a web that other people wrote](https://raskell.io/articles/the-web-was-the-training-set/), and very few companies can make the chips they run on.

## The free land {#open-weights}

George's comparison still works. To know what a provider can charge you, look at the best model you could have without them.

Today that is an open-weight model, one you can download and run yourself. Epoch AI, which measures this, found in May that the best open models had been about four months behind the best closed ones since January, on its own index. While that holds, a provider can charge for four months of advantage and not for intelligence as such.

It is free only in George's sense. You still pay for the machine, the electricity and the work. And an open model exists because a company decided to release it. No company has to release the next one.

## What leaving costs {#leaving}

The second thing a provider can charge for is the trouble of leaving. Here is an example with numbers I made up:

| | Francs a month |
|---|---|
| What an agent on the best closed model saves you | 1,000 |
| What the same agent on an open model would save you | 900 |
| So the better model is worth, on top of the open one | 100 |
| Moving would cost 2,400 once, spread over a year | 200 |
| The most the provider can add before you should leave | 300 |

Two thirds of that has nothing to do with how good the model is. It comes from prompts, tools and tests that were written for one provider and work badly with another. In [The Model Is a Dependency](https://raskell.io/articles/the-model-is-a-dependency/) I put an interface between the agent and the model, and found that prompts still do not move easily from one family of models to the next.

This is the part a company can do something about. It can keep its tests, its data and its agents' memory in its own hands, and try a second model often enough to know what a move would cost.

## Where that leaves me {#where}

I think the October note was right about ordinary intelligence and too simple about the rest. The kind of work an open model can do will get cheap for everybody. The newest models, and the customers who cannot leave, are where rent will be collected.

I could be wrong in either direction. If open models catch up and stay there, the question goes away. If the gap grows from months to years, or the companies that release them stop, then Jeon's division into owners and subscribers describes where we are going, and I would worry a good deal more.

## References

- Jeon Ho-gyeom (전호겸), *AGI Economy* (AGI경제: 지능이 구독되는 시대, 부와 권력의 재편), Publion, 2026. Not read; described after the reports in [Aju Business Daily](https://news.nate.com/view/20261127n14420), 27 November 2026, and [The Scoop](https://m.news.nate.com/view/20261217n34850), 17 December 2026, both in Korean.
- Henry George, *Progress and Poverty* (1879), book III, chapter 2, ["Rent and the Law of Rent"](https://standardebooks.org/ebooks/henry-george/progress-and-poverty/text/chapter-3-2).
- Jack Edwards and Luke Emberson, Epoch AI, [Open models lag state-of-the-art closed models by 4 months](https://epoch.ai/data-insights/open-closed-eci-gap), 29 May 2026.
