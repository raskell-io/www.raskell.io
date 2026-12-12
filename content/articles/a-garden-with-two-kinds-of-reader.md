+++
title = "A Garden With Two Kinds of Reader"   # working title
date = 2026-12-29
description = "In October this site started becoming a map. Two months later it is a garden, tended for people and for the agents that read on their behalf."
draft = true

[taxonomies]
tags = ["digital-garden", "meta", "external-memory", "legibility", "provenance", "open-web"]

[extra]
author = "Raffael"
+++

<!--
Draft outline, written 2026-12-12. Mid tier (2,000 to 3,000 words). The sequel to
"This Site Is Becoming a Map" (2026-10-15): that piece said where the site was going, this one says what it became
and what it cost. Keep the definition in the note (notes/digital-garden) and the architecture in
"Own the source, rent the sinks"; link both, repeat neither.
Before publishing: a hero (mise run hero), the TODOs below, a de-slop pass, X and LinkedIn drafts.
-->

In October I wrote that [this site is becoming a map](@/articles/this-site-is-becoming-a-map.md), and closed with a list of what I wanted next: short notes beside the articles, pages that grow, the sources that shaped me, a path from private to public, and a garden agents can read. I also wrote that a garden is not designed up front. Two months later most of that list exists, and it did not turn out the way I designed it.

The numbers first, because they are the easiest part to check. When that post went up, the map held 32 articles and no notes. Today the site has 65 articles, 104 notes, 179 works in the [reading log](@/reading.md), 216 topics, a [lexicon](@/lexicon.md), a gallery, a radar, and two datasets.

> **TODO:** counted on 12 December; recount the day before publishing.

The change was not one moment. It was a thought that burned slowly through the summer and the autumn. I noticed how little of the internet I actually read: a handful of places, each curated, each looked after by someone who cares about it and owns it. That care is what makes a site worth visiting, and it is the only thing that does. And I noticed what I wanted from my own site: to read it myself, through my agents and assistants, and for other people to read it that way too.

## The launch decides, not the length {#stream-and-garden}

<!-- The decision that made everything else simpler. -->

- Caulfield's two faces, in one line, linked to the [Digital garden](@/notes/digital-garden.md) note for the history.
- The rule I ended up with: an article is what gets launched (a hero, posts on X and LinkedIn); everything else goes up quietly. A 2,000-word note is still a note.
- Why length was the wrong test: it made me sit on short things until they were "big enough", and it made long notes feel like failed articles.
- What changed in practice: notes went from zero to over a hundred in two months, and most of them would never have been written as articles.
- The counterargument: a quiet page is a page nobody finds. Answered in the last section, not here.

## Three layers, after one mistake {#layers}

<!-- The technical artifact: a small table. -->

- The mistake: "self-portrait" started as a topic, and grouped pages by how they were written rather than what they discuss.
- The fix: kind, category, topic, each answering one question.

| Layer | Answers | Examples | Drives |
|---|---|---|---|
| Kind | What shape is it? | article, note, talk, dataset | template, URL, feed, icon, schema.org type |
| Category | What form of writing? | reviews, self-portrait | a page and a feed per form |
| Topic | What is it about? | legibility, external memory | the map, search, the paths between pages |

- The rule that falls out: a form never becomes a topic. `tags-check` cannot catch drift in meaning, so this one stays a habit.

## The second reader {#agents}

<!-- One section, not the argument of Own the source again. Link it. -->

- October's list ended with "readable by agents" as item five. It turned out to be the reason for the other four.
- The short version of [Own the source, rent the sinks](@/notes/own-the-source-rent-the-sinks.md): an assistant will say something about me either way; I would rather it answer from a source I keep.
- What an agent needs from a garden, concretely: a definition that stands alone, a date that says how current a page is, a source for every fact. Show it with one page: the topic page, its Markdown copy, and `define_term` answering for the same term.
- What it asks of the writing: sourced facts and my opinions kept apart in the prose, so a sentence lifted out cannot turn a thought into a claim. Example: how a review separates what the author argues from what I infer.
- The lexicon as the clearest case: each term says whether I coined it, sharpened it, or adopted it, after a search for earlier uses. Of nineteen terms, fifteen turned out to be sharpened, three coined, one adopted. None of that bothered me: I had arrived at most of those ideas on my own, without knowing that someone else had named them first, and ideas happen in parallel. The search does not take a word away from me; it tells me whom to credit.

## Formats that carry the meaning {#formats}

<!-- The technical core of the piece, and the second artifact. Keep it concrete: real excerpts from the build, not
schema theory. "Own the source" names the knowledge plane; this section shows what is in it. -->

A person reading a page gets its meaning from the layout: the title is big, the date sits under it, the stars mean a
rating. An agent gets none of that. It gets whatever the page states in a form it can parse, and a garden that only
states things in prose leaves the agent to guess. So every register here is published again in formats that say what a
thing is, not only what it looks like. None of them are new, and that is the point of choosing them.

| Format | What it says | Who reads it |
|---|---|---|
| HTML | the page, for a person | browsers |
| Markdown copy (`<url>.md`) | the same text, without the chrome | agents, scrapers, me |
| JSON-LD (schema.org) | what kind of thing a page is, and about what | search engines, assistants |
| SKOS (`/tags.skos.jsonld`) | what each topic means and how topics relate | anything that speaks RDF |
| `map.json`, `garden.json` | every node and typed edge; every page and link | my own tools, anyone's |
| `llms.txt` | where to start | language models |
| MCP, WebMCP | the same, as tools an agent can call | agents |

**JSON-LD** answers the question a crawler asks first: what is this? A review here is not just a page with a book in
it. It states itself as both a `BlogPosting` and a `Review`, names the `Book` it reviews and its author, gives a
`reviewRating`, points to its Markdown copy, and says who wrote it with an `@id` that every other page shares:

```json
{
  "@type": ["BlogPosting", "Review"],
  "@id": "https://raskell.io/articles/review-infinite-jest/#article",
  "author": { "@id": "https://raskell.io/#person" },
  "datePublished": "2026-12-08T00:00:00+00:00",
  "dateModified": "2026-12-08T00:00:00+00:00",
  "encoding": { "encodingFormat": "text/markdown",
                "contentUrl": "https://raskell.io/articles/review-infinite-jest.md" },
  "itemReviewed": { "@type": "Book", "name": "Infinite Jest", "datePublished": "1996",
                    "author": { "@type": "Person", "name": "David Foster Wallace" } },
  "reviewRating": { "@type": "Rating", "ratingValue": 9.5, "bestRating": 10, "worstRating": 1 }
}
```

<!-- Excerpts trimmed by hand from the build (the review page and /tags.skos.jsonld; the SKOS one keeps only the English definition); check them against the live files before publishing. -->

That `@id` for the person is the quiet hinge of the whole site. Projects on their own domains name the same `@id` as
their author, so a machine can join a proxy, a reading log, and a review into one person without guessing from a name.

**SKOS** does the same for ideas. The Simple Knowledge Organization System is a W3C Recommendation from 18 August 2009,
*"a common data model for sharing and linking knowledge organization systems via the Web,"* written for thesauri,
taxonomies, classification schemes, and subject heading systems. A garden's topics are exactly such a system, only
small and personal. In SKOS each topic is a `skos:Concept` in a `skos:ConceptScheme`; it has one `skos:prefLabel` per
language, a `skos:definition`, `skos:broader` and `skos:narrower` links, and for terms a `skos:historyNote`. This is
the concept for this article's own subject, as the build writes it:

```json
{
  "@id": "https://raskell.io/tags/digital-garden/",
  "@type": "skos:Concept",
  "skos:prefLabel": [{ "@value": "Digital garden", "@language": "en" },
                     { "@value": "数字花园", "@language": "zh-Hans" },
                     { "@value": "디지털 가든", "@language": "ko" }],
  "skos:definition": [{ "@value": "A personal website tended like a garden rather than published like a stream: ...",
                        "@language": "en" }],
  "skos:historyNote": { "@value": "A term from Mark Bernstein (1998), ... used on raskell.io as they meant it. ...",
                        "@language": "en" },
  "rdfs:isDefinedBy": { "@id": "https://raskell.io/notes/digital-garden/" },
  "skos:broader": [{ "@id": "https://raskell.io/tags/knowledge-management/" },
                   { "@id": "https://raskell.io/tags/hypertext/" },
                   { "@id": "https://raskell.io/tags/open-web/" }]
}
```

- Why SKOS and not only schema.org's `DefinedTerm`: the site publishes both. `DefinedTerm` is what search engines read
  on a topic page; SKOS is what a library, a thesaurus tool, or another garden can merge with its own vocabulary. The
  hierarchy (`broader`) and the history (`historyNote`, `dct:creator`, `dct:created`) have no good home in schema.org.
- What SKOS gives a garden that tags never did: the reference says concepts can be *"mapped to concepts in other
  schemes."* `skos:exactMatch` and `skos:closeMatch` could tie my `legibility` to Wikidata's, or to another gardener's.
  I do not publish mappings yet. That is the obvious next step, and the one that would make gardens a network rather
  than islands.
- SKOS also has `skos:changeNote`, one of its seven documentation properties, for how a concept changed. It is the
  vocabulary-level version of the revisions list the notes now carry (below).

**One source, many formats.** None of these files is written by hand. Each is generated from the same registers on
every build, which is the only reason they agree with each other. A format kept by hand drifts from the page within a
month; a format generated from the source cannot. The cost is a build that does a lot (the order is in the
[contract](https://github.com/raskell-io/www.raskell.io/blob/main/AGENTS.md)), and a set of checks that refuse a
topic without a definition or a review without a rating before anything is published.

> **TODO (Raffael):** has an assistant ever answered something about you or the site from these files, correctly or
> not? One real exchange would show the point better than the excerpts.

## Pages about me {#self-portrait}

- The self-portrait notes: what I use, where I feel at home, the people who shaped how I think, the languages, the GOAT charts. Twelve of them by now.
- Why they are different: an article is true as of its date; a self-portrait page promises to be true now. A stale one misleads with my authority, which is worse than a dated post that never claimed to be current.
- The mechanism: `updated` whenever I read it again, changed or not, and a check that reminds me after a year. `dateModified` in the JSON-LD, so an agent can see the age too.
- Revisions: a date alone says that a page changed, not how. Notes now carry a short changelog I write by hand
  (`[[extra.revisions]]`, a date and a line each), shown in a Revisions box and copied into the Markdown version, so a
  reader or an agent can see how a page grew. The [Digital garden](@/notes/digital-garden.md) note has the first two
  entries. Why by hand and not the git log: a commit message is written for me, a revision line for the reader, and
  not every commit is a revision.
- Honest limit: a reminder is not a habit. I do not know yet whether I will keep it.

> **TODO (Raffael):** which self-portrait page was hardest to write, or one you left out on purpose?

## Choosing what goes public {#disclosure}

- The uncomfortable side: a garden about a person is a profile waiting to be assembled. Twelve pages about me, a reading log, photos with places, a radar of what I rely on; together they say more than any one of them.
- That is partly the point (better assembled from what I wrote than guessed), and it is a choice made page by page, not a habit.
- What I keep out, as categories rather than examples: work for an employer, other people's private lives, anything whose only purpose would be to look good. Photos carry a city at most, never a GPS position, and the build refuses a file that still has one.
- The private plane stays private; the garden is a tended selection of it, not a mirror.

## What I gave up {#costs}

<!-- The counterarguments, answered plainly. -->

- Date order. A garden has no natural "newest first", and returning readers lose their place. What replaces it: the stream for the articles, `updated` dates, the map.
- The feed as the way in. A garden does not distribute itself; people still find new things in streams. That is why articles are launched, and why the notes are not trying to be.
- Finishedness. A page that is never done can be an excuse never to finish. The articles are where I still have to finish things.
- Maintenance. Two hundred topics drift. A vocabulary needs pruning, and pruning is less fun than planting.
- What I have not solved: the path from private notes in Kurumi to the garden still goes through my hands.

## Close {#close}

- One sharp takeaway, not a summary. Candidate: the October post ended with "A blog tells you what I wrote last. The map shows what I keep coming back to." This one could end on who the garden is for: the person who walks it, and the agent that walks it for someone who never will.

> **TODO (Raffael):** your own last line. The candidate above is mine.

## References

- Mike Caulfield, [The Garden and the Stream: A Technopastoral](https://hapgood.us/2015/10/17/the-garden-and-the-stream-a-technopastoral/), 17 October 2015.
- Maggie Appleton, [A Brief History & Ethos of the Digital Garden](https://maggieappleton.com/garden-history).
- Alistair Miles and Sean Bechhofer (eds.), [SKOS Simple Knowledge Organization System Reference](https://www.w3.org/TR/skos-reference/), W3C Recommendation, 18 August 2009.
- [Schema.org](https://schema.org/): [Review](https://schema.org/Review), [BlogPosting](https://schema.org/BlogPosting), [DefinedTerm](https://schema.org/DefinedTerm).
- W3C, [JSON-LD 1.1](https://www.w3.org/TR/json-ld11/), W3C Recommendation, 16 July 2020.
