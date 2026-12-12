---
title: "Agent experience"
kind: topic
topic_kind: concept
url: https://raskell.io/tags/agent-experience/
graph_id: t:agent-experience
broader: [agents, developer-tooling, interfaces]
narrower: [cold-start-test, legibility-ladder]
origin: sharpened
credit: "Mathias Biilmann"
aliases: ["AX"]
defined_in: https://raskell.io/articles/agent-experience/
source: https://raskell.io/map.json
license: https://creativecommons.org/licenses/by/4.0/
---

# Agent experience

How much an agent has to guess to do the right thing in a system: its tools, errors, docs and sources of context.

Named by Mathias Biilmann (2025), https://biilmann.blog/articles/introducing-ax; defined on raskell.io in Raffael Schneider's own words. First used on raskell.io in "Agent Experience: The Third Reader of Everything You Build" (2026-11-26).

Also called: AX.

Explained in full: https://raskell.io/articles/agent-experience.md

## Broader topics

- [Agents](https://raskell.io/tags/agents.md): LLM agents as software: the loop, tools, context, memory, sandboxes, and the platform underneath them.
- [Developer tooling](https://raskell.io/tags/developer-tooling.md): Package managers, build tools, CLIs, and the daily toolchain an engineer actually touches.
- [Interfaces](https://raskell.io/tags/interfaces.md): Where people meet machines, from command lines to chat and voice, and the goal of an interface so natural that it disappears.

## Narrower topics

- [Cold-start test](https://raskell.io/tags/cold-start-test.md): A test of agent experience: a fresh agent with no prior context gets a task in a system, and what is counted is how much it has to guess; the agent stays fixed and the system is what is measured.
- [Legibility ladder](https://raskell.io/tags/legibility-ladder.md): Interfaces ordered by how much an agent has to guess to use them, from compilers and schemas that leave nothing to guess down to HTML and screenshots that leave everything; errors and feedback are the rungs that matter most.

## Articles

- [Context Is King: The Layer That Makes a Model Yours](https://raskell.io/articles/context-is-king.md) (2026-12-01): Models are general; context makes them yours. Why every person will have a context layer, and what I learned building one for my own agents.
- [Agent Experience: The Third Reader of Everything You Build](https://raskell.io/articles/agent-experience.md) (2026-11-26): UX serves the people who use a system and DX the people who build it. Agents now do both, and how much they have to guess has become a design concern.
