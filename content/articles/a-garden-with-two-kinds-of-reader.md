+++
title = "A Garden With Two Kinds of Reader"   # working title
date = 2026-12-29
description = "In October this site started becoming a map. Now it is a garden for people and for AI agents. What changed, and what the evidence says."
draft = true

[taxonomies]
tags = ["digital-garden", "meta", "external-memory", "legibility", "provenance", "open-web"]

[extra]
hero = "bleed"
cover = "covers/a-garden-with-two-kinds-of-reader.avif"
image = "a-garden-with-two-kinds-of-reader.avif"
author = "Raffael"
+++

<!--
Draft, written out in full on 2026-12-24 from the outline of 2026-12-12. The sequel to "This Site Is Becoming a Map".
Before publishing: the three TODOs, recount the numbers (build of 2026-12-24), X and LinkedIn drafts.
-->

In October I wrote that [this site is becoming a map](@/articles/this-site-is-becoming-a-map.md). The post ended with a list of what I wanted next: short notes beside the articles, pages that grow, the sources that shaped me, a path from private to public, and a garden that agents can read.

Two months later, most of that exists. This is a report on how it went, including the parts where the evidence is against me.

| | 15 October | 24 December |
|---|---|---|
| Articles | 32 | 71 |
| Notes | 0 | 131 |
| Topics | 20 | 234 |
| Books and other works on the map | 0 | 186 |
| Connections on the map | 266 | 3,980 |

The idea grew slowly over the summer and the autumn. I noticed how little of the internet I actually read: a handful of sites, each looked after by one person who cares about it. I also noticed what I wanted from my own site. I want to read it myself, through my agents, and I want other people to be able to read it that way too.

## Articles are launched, notes are not {#stream-and-garden}

Mike Caulfield described two ways to use the web in 2015, the garden and the stream. A stream is a feed: posts in order of time, each one an argument made to whoever is looking right now. A garden is a set of pages that link to each other and get revised. *"Whereas the garden is integrative, the Stream is self-assertive."* The [Digital garden](@/notes/digital-garden.md) note has the longer history.

A site can be both, but then you need a rule for what goes where. My first rule was length. Long pieces were articles, short ones were notes. That broke quickly, because some notes grew to 2,000 words and more, and they were still notes.

The rule I use now is the launch. An article gets a picture and posts on X and LinkedIn. A note goes online and nobody is told. I can write one in an evening, correct it the next day, and add to it a month later.

The numbers show the difference. The median article here has about 3,700 words, and the median note about 400. Most of those notes would never have become articles.

I am not the first to be unhappy with the blog post as a format. Gwern Branwen, whose site has been growing since 2010, wrote that *"most blog posts are the triumph of the hare over the tortoise,"* read by a few people on a weekday and never again. His answer was to write pages that improve over the years. I want both, so I kept the articles and put the notes beside them.

## What the map shows now {#map}

In October the map showed me four things about my writing. I asked it the same questions again.

**The centre moved.** In October most of the graph hung off platform automation and AI engineering. Today the largest topic by far is agents, with 58 articles and notes. Platform automation has six. Part of that is bookkeeping, because I retagged everything with narrower topics two days after the October post. Most of it is what I have been writing about.

**Zentinel is still the project with the most connections.** Fifteen articles mention it now, up from eleven.

**Some gaps closed.** In October, three of my projects had never been mentioned in an article. Terrarium now appears in six pieces, Manabi in five, and Paw & Claw in two.

**There are new gaps.** 31 of the 131 notes are not linked from the text of any other page. You can find them through their topics or the search, but no sentence leads to them. Maggie Appleton lists *"Topography over Timelines"* as the first pattern of a digital garden, and by that standard almost a quarter of my notes do not belong to it yet.

The most useful topics turned out to be the ones that connect different kinds of things. [Basel](/tags/basel/) joins notes, articles, a talk, projects, books, and photos. [External memory](/tags/external-memory/) joins notes about agents to *The Name of the Rose*, which is a novel about a library.

## Kinds, forms, and subjects {#layers}

In December I added "self-portrait" as a topic, for the pages about myself. It was a mistake, and I took it out two days later. Pages about my hardware, my favourite films, and the city I live in have the same form. They have no subject in common.

So I separated three things that I had been mixing:

| Layer | Question | Examples | What it controls |
|---|---|---|---|
| Kind | What shape is it? | article, note, talk, dataset | template, address, feed |
| Category | What form of writing is it? | review, self-portrait | one page and one feed per form |
| Topic | What is it about? | legibility, Basel | the map, the search, related pages |

A script checks on every build that each topic has a definition and that each category is described. It cannot check whether I still use a topic for what the definition says. I have to read the topic pages for that.

## The second reader {#agents}

In October, "readable by agents" was the last item on my list. It turned out to be the reason for much of the rest.

There are two reasons to think that agents matter as readers. Cloudflare reports that in 2026, *"60% of requests for HTML content on Cloudflare's network came from bots."* That counts every kind of bot, not only assistants working for a person, and human traffic grew as well. The second reason is what people do when they get an answer without visiting a page. Pew Research looked at the browsing of 900 adults in the United States in March 2025. When Google showed an AI summary, they clicked on a normal search result in 8% of visits, compared with 15% without one. They clicked on a source inside the summary in 1%.

So a growing share of people will read about my work without reading my site. I would like what they read to be correct. [Own the source, rent the sinks](@/notes/own-the-source-rent-the-sinks.md) makes that argument in full.

For the writing, this means three habits:

- **A page should make sense on its own.** An agent often gets one page or one paragraph, without the navigation around it. The first lines have to say what the thing is.
- **It should say how old it is.** Articles have a date. Pages that change have a second date and a list of revisions.
- **Facts and opinions should be easy to tell apart.** If a sentence is lifted out of its paragraph, my guess should not read like a finding.

Here is what an agent gets when it asks this site's MCP server what I mean by a digital garden (shortened):

```json
{
  "name": "Digital garden",
  "definition": "A personal website tended like a garden rather than published like a stream: ...",
  "term": {
    "origin": "adopted",
    "credit": "Mark Bernstein",
    "credit_title": "Hypertext Gardens: Delightful Vistas",
    "credit_year": 1998,
    "page": "https://raskell.io/notes/digital-garden/"
  }
}
```

The `origin` field comes from the [lexicon](@/lexicon.md). Before a term goes in, I search for earlier uses. Of the 21 terms there today, I coined five, adopted one, and sharpened fifteen, which means that somebody else had used the phrase for a similar idea before me. That did not bother me. I had arrived at most of those ideas on my own, and people have the same ideas in parallel. The search tells me whom to credit.

> **TODO (Raffael):** has an assistant ever told you, or somebody else, something about you or this site, right or wrong? One real example belongs here. If there is none, this box goes.

## What the evidence says about the formats {#formats}

Every page here is also published as Markdown. The site has an `llms.txt` file, JSON-LD on every page, the topics as a SKOS vocabulary, the map as JSON, and an MCP server. I built all of that because it seemed right. For this article I looked up whether any of it works.

**`llms.txt` is mostly not read.** Ahrefs looked at 137,000 domains in May 2026. 28% of them had the file, and 97% of those files were not requested once in that month. Google says that its search does not use them. Among the named AI tools that did fetch the file, OpenAI's crawler came first and Claude Code, a coding agent, second.

**JSON-LD does not get you quoted more often.** Ahrefs also followed 1,885 pages that added it and compared them with 4,000 similar pages that did not. AI citations barely changed: no clear effect in ChatGPT and Google's AI Mode, and a small decline in Google's AI Overviews. All of those pages were already cited often, so the study does not say what happens to a small site like this one.

**Links and context on the page do help.** Volpini and colleagues tested several ways of giving the same content to an AI system. JSON-LD alone brought *"only modest improvements"*. Pages rewritten for agents, with instructions, navigation, and links between the entities, improved accuracy by almost 30%. The authors work for WordLift, a company that sells this kind of structured data, so they are not neutral. They did publish their data.

So I would not tell anyone to add these files to be found by ChatGPT. I keep them for three other reasons.

The first is that my own agents use them. When I write a new article, an agent searches the site, reads the Markdown copies, and finds what I have already said about the subject. That works today and does not depend on what any crawler does.

The second is that they cost me little. All of them are generated from the same source files on every build. If I had to maintain a single one by hand, it would be wrong within a month.

The third is that they are open formats, which other people's tools can read. SKOS is the best example. It is a W3C standard from 2009 for thesauri and library classifications, described as *"a common data model for sharing and linking knowledge organization systems via the Web."* It can say that a topic in my vocabulary means the same as a topic in someone else's. I do not publish such links yet. If a few gardens did, an agent could walk from one to the next by subject, without a search engine in between. That is the part I am most curious about.

## Pages that promise to be current {#self-portrait}

An article is true as of its date. If I change my mind, the old article can stay as it is. A page about [what I use](@/notes/what-i-use.md) or [where I feel at home](@/notes/where-i-feel-at-home.md) is different, because people and agents will read it as a description of me today. There are sixteen of these self-portrait notes now.

When I read one again, I set a new `updated` date, even if nothing had to change. A script reminds me when a page has gone a year without that. Notes can also carry a short list of revisions that I write by hand. I do not generate it from the Git history, because a commit message is written for me and a revision line is written for the reader.

Web pages also disappear. Pew found that 38% of the pages that existed in 2013 were gone ten years later. A static site in plain files should survive longer than most, but surviving is not the same as staying true. The oldest of these pages is from November, so I do not know yet whether I will keep the habit.

> **TODO (Raffael):** which of the pages about you was the hardest to write, or which one did you leave out on purpose?

## What goes public {#disclosure}

A garden about a person is also a profile of that person. In 2023, researchers at ETH Zurich gave language models the text of real Reddit profiles and asked them to guess things such as location, income, and sex. The best result was 85% correct on the first guess, for a hundredth of what the same work costs with people. Removing the obvious details from the text did not help much.

Those Reddit users had not meant to publish a profile. I am publishing one, with sixteen pages about myself, a reading log, and photos with place names. I assume that whatever can be inferred from this site will be inferred.

That is why I decide page by page. I leave out work for my employer and other people's private lives. Photos name a city or a region and nothing more precise, and the build stops if a file still contains metadata such as a GPS position. My private notes stay in a separate place, and only what I pick goes from there to here.

There is a limit to this. I can check each page, but the picture that all of them make together is harder to check.

## What it costs {#costs}

**A returning reader has no obvious place to start.** On a blog, you read from the top until you recognise something. Here a page from October may have changed yesterday. The dates and the feeds help a little.

**Nobody comes across a note by accident.** It is not posted anywhere. That is the price of being able to write it in an evening.

**The vocabulary needs work.** 29 of the 234 topics are used exactly once. Some will fill up, and some were a bad idea and should go.

**It is tempting never to finish anything.** A note can always be improved later. I still need articles, because a launch date forces me to decide what I think.

**The path from private to public is still manual.** I wanted notes to move from [Kurumi](https://kurumi.raskell.io), where I read my private ones, to this site without copying. That was the fourth item on October's list, and it is the one that is not done.

## Who it is for {#close}

The October post said that a garden is not designed up front. That turned out to be true. I had planned a map and some short notes. The lexicon, the pages about myself, and the [meme wall](/memes/) came up along the way.

If you want to start one, I would skip the formats. Write notes, link them to each other in the text, and give each subject one sentence that defines it. That is useful for a person, for an agent, and for you in a year, and everything else on this page can be generated from it later.

> **TODO (Raffael):** the last line is yours. Who do you keep this garden for?

## References

- Mike Caulfield, [The Garden and the Stream: A Technopastoral](https://hapgood.us/2015/10/17/the-garden-and-the-stream-a-technopastoral/), 17 October 2015.
- Maggie Appleton, [A Brief History & Ethos of the Digital Garden](https://maggieappleton.com/garden-history).
- Gwern Branwen, [About This Website](https://gwern.net/about), on "long content".
- Mark Bernstein, [Hypertext Gardens: Delightful Vistas](https://www.eastgate.com/garden/), Eastgate Systems, 1998.
- Cloudflare, [A year in milliseconds: 2026 Radar Year in Review](https://blog.cloudflare.com/radar-2026-year-in-review/), December 2026.
- Pew Research Center, [Google users are less likely to click on links when an AI summary appears in the results](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/), 22 July 2025.
- Louise Linehan and Xibeijia Guan, Ahrefs, [We Analyzed 137K Sites: 97% of llms.txt Files Never Get Read](https://ahrefs.com/blog/llmstxt-study/), 15 June 2026, and [We Tracked 1,885 Pages Adding Schema. AI Citations Barely Moved](https://ahrefs.com/blog/schema-ai-citations/), 11 May 2026.
- Google Search Central, [guide to optimizing for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), section "Mythbusting generative AI search".
- Andrea Volpini, Elie Raad, Beatrice Gamba, and David Riccitelli, [Structured Linked Data as a Memory Layer for Agent-Orchestrated Retrieval](https://arxiv.org/abs/2603.10700), 2026.
- Alistair Miles and Sean Bechhofer (eds.), [SKOS Simple Knowledge Organization System Reference](https://www.w3.org/TR/skos-reference/), W3C Recommendation, 18 August 2009.
- Pew Research Center, [When Online Content Disappears](https://www.pewresearch.org/data-labs/2024/05/17/when-online-content-disappears/), 17 May 2024.
- Robin Staab, Mark Vero, Mislav Balunović, and Martin Vechev, [Beyond Memorization: Violating Privacy Via Inference with Large Language Models](https://arxiv.org/abs/2310.07298), 2023.
