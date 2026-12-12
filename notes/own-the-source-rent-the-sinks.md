---
title: "Own the source, rent the sinks"
url: https://raskell.io/notes/own-the-source-rent-the-sinks/
author: Raffael Schneider
date: 2026-12-11
updated: 2026-12-12
description: "My second brain has a private side and a public one. Six planes, from where context is born to where it echoes, and why vetted beats rendered."
tags: [own-the-source-rent-the-sinks, data-sovereignty, provenance, open-web, agent-protocols, legibility, digital-garden]
---

# Own the source, rent the sinks

I read Tiago Forte's *Building a Second Brain* in 2022 and knew I wanted one of my own. Then I found the digital garden communities, people who put their second brain, or a tended part of it, on the web as a public face. Mike Caulfield's essay *The Garden and the Stream* (2015) gave that movement its picture: the stream is the feed, always new and soon gone, and the garden is the web as topology, pages that link and grow. [This site is becoming a map](https://raskell.io/articles/this-site-is-becoming-a-map/) was my first step in that direction, and [Context is king](https://raskell.io/articles/context-is-king/) described the private brain my agents work from.

What I think has changed since then is the reader. More and more people will meet my work without visiting raskell.io at all: they will ask an assistant, and the assistant will answer from whatever it can find about me. A browser rendering HTML, CSS, and JavaScript is still one way in, but it is no longer the main one. What matters more than how a page looks is whether the content behind it is authoritative and vetted, so that the answer someone gets about me is the one I would give.

## Source and sinks {#source-and-sinks}

The contract that runs this site already uses the words I need. Every kind of content has one register, a source file where it is written down once, and many sinks it flows to: the page, the map, the search index, the feeds, the machine copies. Nothing in a sink is edited by hand.

I now think of my whole web presence that way. Social media is not where my context lives. It is a sink, where context is pushed and laid on top of someone else's platform, rented space under someone else's rules. The source is in my hands: plain files in a repository I own, published from there. I still have to get better at pushing raskell.io onto every feed, but whatever goes out is a copy, and every copy points home.

The idea is older than my name for it. The IndieWeb calls the practice POSSE, publish on your own site and syndicate elsewhere, which Tantek Çelik described in 2010 and named in 2012. And three months before this note, Nishar Diwan put the slogan almost in my words: *"own the source and rent the convenience."* Sinks is my word for the second half, borrowed from the contract that runs this site.

## Six planes {#planes}

Networking has a vocabulary for this kind of split. In a router, the control plane is the part that configures the data plane, and the data plane is the part that processes the traffic. In 2003, David Clark and colleagues proposed a third, a *knowledge plane* for the Internet, a layer that would know what the network is for and reason about it. I find the planes useful for a person's web presence too, with two of my own added at the edges:

*Where my context lives and how it travels*

```text
  plane       holds                                 on raskell.io
  ──────────  ────────────────────────────────────  ──────────────────────────────────
  private     the notes my agents and I work from   the brain, read and edited in Kurumi
      │
      ▼  only what passes
  control     what may cross, in what shape         registers, the contract, checks, CI
      │
      ▼
  data        the published record                  static pages, Markdown copies, JSON
      │
      ├──▶ knowledge   what it means                topics, JSON-LD, SKOS, the map
      │
      ├──▶ access      how machines ask             llms.txt, MCP, WebMCP, search
      │
      ▼
  echo        copies, never the source              social posts, other people's agents
```

**The private plane** is where context is born. It holds my notes, decisions, lessons, and open questions, in plain Markdown, and I read and correct it in [Kurumi](https://kurumi.raskell.io), which I built for exactly that: a viewer and a way to talk to the second brain. Nothing on this plane is published, and most of it never will be. Its job is to be true, not presentable.

**The control plane** decides what crosses into public, and in what shape. On raskell.io that is the registers, one source file per thing; the contract that says where each kind of content goes; the checks that refuse an undefined topic, a review without a rating, or a photo that still carries its GPS position; and the CI run that builds everything in a fixed order. This is where vetting happens. A fact about the outside world needs a source before it goes in, and the source goes on the page.

**The data plane** is the published record itself: static files built by Zola and served from a CDN, with no code running per request, as in my [blueprint for the static web](https://raskell.io/articles/a-blueprint-for-the-static-web/). Every article and note exists as HTML for people and as Markdown for machines, next to JSON files for the map, the search index, and the reading log.

**The knowledge plane** says what the record means. The topics, each with a definition and broader topics, published as a SKOS vocabulary; the JSON-LD that tells a crawler which page is a review of which book; and [the map](https://raskell.io/map/), where every link has a type: reviews, discusses, names, links to. A page tells you what I wrote. The knowledge plane tells a machine what it is about and how it connects.

**The access plane** is how machines ask. The site's [llms.txt](https://raskell.io/llms.txt) is the entry point that Jeremy Howard proposed in September 2024. An MCP server, on the protocol Anthropic announced in November 2024, lets an agent search the site, read a page, or walk the map without scraping anything, and WebMCP offers the same tools to an agent inside the browser. This is the [legibility ladder](https://raskell.io/articles/agent-experience/#the-legibility-ladder) applied to a person instead of a product.

**The echo plane** is everything downstream: a post on X or LinkedIn, a link in a newsletter, and an assistant answering someone's question about me. I do not control it, and it drifts. What I can do is make the echo cheap to trace back: each post links to its page, `data/social.toml` records what went where, and every answer an agent gives from the access plane can cite a URL I own.

Running through all six is provenance. Every record says where it came from and when it last changed; the brain marks what I confirmed apart from what an agent inferred; the site carries a licence, a security contact, and a PGP key. That is what I mean by vetted. I considered calling it a seventh plane, but it is not a layer you pass through. It is a property every layer has to keep.

## Vetted beats rendered {#vetted}

When the web was mostly read in browsers, the rendered page was the product, and design was how you earned trust. When the reader is an assistant assembling an answer from a dozen sources, design is invisible. What earns trust is a source that is consistent, current, signed, and easy to cite. If I do not publish a clean record about myself, a model will still say something about me, guessed from whatever it scraped. As I argued in [The web was the training set](https://raskell.io/articles/the-web-was-the-training-set/), the open web already fed the models once. I would rather feed them on purpose, from a source I keep.

My bet, and it is only a bet, is that most knowledge workers will end up doing something like this: a private layer of context, a vetted public layer, and machine-readable access to both, with social media demoted to distribution. The counterargument is real. The platforms could own this instead, with an assistant that remembers you inside one product and answers about you from its own store. That would be more convenient, and it is the trap [Context is king](https://raskell.io/articles/context-is-king/#every-person-a-context-layer) describes: a store you cannot read, move, or correct. Companies are facing the same choice at a larger scale, which I wrote about as [the enterprise context warehouse](https://raskell.io/notes/the-enterprise-context-warehouse/).

## What I have not solved {#open}

Promotion is the weak part. The source is in good shape, but the echo plane still needs me to write each post by hand, and the feeds reward posting there, not linking away. The path from private to public is the other: a note that is ready should move from Kurumi to the garden without copying, and keep its links. Both are on my list. The principle is settled: own the source, rent the sinks, and make every sink point home.

## References

- Tiago Forte, *Building a Second Brain* (2022).
- Mike Caulfield, [The Garden and the Stream: A Technopastoral](https://hapgood.us/2015/10/17/the-garden-and-the-stream-a-technopastoral/) (2015); Maggie Appleton, [A Brief History & Ethos of the Digital Garden](https://maggieappleton.com/garden-history).
- Wikipedia, [Control plane](https://en.wikipedia.org/wiki/Control_plane): the control plane configures the data plane, which processes the requests.
- David D. Clark, Craig Partridge, J. Christopher Ramming, and John T. Wroclawski, [A knowledge plane for the Internet](https://doi.org/10.1145/863955.863957), SIGCOMM 2003.
- IndieWeb, [POSSE](https://indieweb.org/POSSE): Publish (on your) Own Site, Syndicate Elsewhere; described by Tantek Çelik in 2010, named in 2012.
- Nishar Diwan, [Own the Source, Rent the Convenience](https://theindividualchef.com/writing/own-the-source-rent-the-convenience), 4 September 2026.
- Jeremy Howard, [The /llms.txt file](https://llmstxt.org/), published 3 September 2024.
- Wikipedia, [Model Context Protocol](https://en.wikipedia.org/wiki/Model_Context_Protocol): announced by Anthropic in November 2024.
