+++
title = "Unison, a language from the future"
date = 2026-12-11
description = "Unison names every definition by the hash of its syntax tree. I liked the scale and ambition of that idea when I tried it, and I still do."

[taxonomies]
tags = ["content-addressing", "programming-languages", "haskell", "distributed-systems"]

[extra]
author = "Raffael"
people = ["Paul Chiusano", "Rúnar Bjarnason", "Arya Irani"]
+++

Unison calls itself *"a friendly programming language from the future"*. In [What I use](@/notes/what-i-use.md#languages) I wrote that Unison deserves a note of its own. Of all the languages I have tried, it is the one whose idea stayed with me longest.

## The big idea {#the-big-idea}

In Unison, every definition is identified by a hash of its syntax tree. The code is content-addressed: the name you give a function is only a label, and the function itself is the hash. The Unison documentation puts it like this:

{% <quote source="Unison documentation, *The big idea*"> %}
Each Unison definition has a unique and deterministic address (its hash) in this vast immutable address space. Names are like pointers to addresses in this space. We can change what address a name points to, but the contents of each address are forever unchanging.
{% </quote> %}

Everything else follows from that one decision. Code is not kept in text files but in a database, and text is only how you read and edit it. A definition that never changes never has to be built again, so there are no builds. Renaming a function changes a pointer, not the code, so it breaks nothing. Two libraries that each need a different version of a dependency do not collide, because they refer to different hashes, not the same name. And code can be sent to another machine and run there, since the hash says exactly what it is, which is what Unison Cloud is built on.

## Why it caught me {#why}

What caught me was the sheer scale and ambition of it. Most new languages improve on an old one. Unison asked what programming would look like if code were never stored as text at all, and then rebuilt the toolchain, the package manager, and the deployment model around the answer. It felt new, and it was hard to understand, which for me is part of the pleasure: an idea that challenges you is one that is still teaching you something.

It also reads like home. The notation is close to Haskell's, with type signatures on their own line and functions defined by equations. What is new is in the braces, where Unison writes the effects a function may have, its *abilities*:

```unison
helloWorld : '{IO, Exception} ()
helloWorld _ = printLine "Hello World"
```

The type says that this program needs to do input and output and may throw an exception, and nothing else. It is the same discipline Haskell asks of you, written more plainly.

## Still the idea I return to {#still}

The hype around Unison has faded; the idea has not, at least for me. It runs through two of my articles. [Semantic artifacts and meaning engines](@/articles/semantic-artifacts-and-meaning-engines.md) takes from it the lesson that identity should come from the artifact itself and not from a file name, and [The proof you only have to write once](@/articles/the-proof-you-only-have-to-write-once.md) starts where Unison stops: its hash knows the structure of a definition but not what has been proved about it.

And the idea may matter more now than when it was new. An agent that writes code needs to know exactly which definition it is looking at, and a hash cannot drift the way a name or a file can. Unison has had an MCP server for coding agents since August 2025, and it reached version 1.0 in November 2025, seven years after {{ <person name="Paul Chiusano" /> }}, {{ <person name="Rúnar Bjarnason" /> }}, and {{ <person name="Arya Irani" /> }} founded Unison Computing, a public benefit corporation, to build it. I am glad they kept going.

## References

- Unison, [The big idea](https://www.unison-lang.org/docs/the-big-idea/), on content-addressed definitions and what follows from them; the [home page](https://www.unison-lang.org/), on storing code in a database, builds, renames, and the `helloWorld` example; [Abilities](https://www.unison-lang.org/docs/fundamentals/abilities/), Unison's algebraic effects.
- Unison, [Announcing Unison 1.0](https://www.unison-lang.org/unison-1-0/), with the timeline: the company founded in February 2018, the first alpha in August 2019, the MCP server in August 2025, and 1.0 in November 2025; [About us](https://www.unison-lang.org/about-us/), on the founders.
