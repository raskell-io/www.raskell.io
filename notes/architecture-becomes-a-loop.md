---
title: "Architecture becomes a loop"
url: https://raskell.io/notes/architecture-becomes-a-loop/
author: Raffael Schneider
date: 2026-10-25
description: "Enterprise architecture used to be a quarterly document. With agents it is a loop: context, proposal, risk gate, change, and context again."
tags: [enterprise-architecture, agents, ai-platforms, platform-automation, risk, legibility]
---

# Architecture becomes a loop

Enterprise architecture, as I have practised it in large companies, is a document discipline. Someone draws the target landscape, someone reviews the solution design against it, and the two meet a few times a year. The documents are mostly right and mostly late, and the gap between them and the systems that actually run is where the interesting failures live. Ross, Weill and Robertson's *Enterprise Architecture as Strategy*, the standard text of that discipline, is on my reading list for exactly that reason.

The way I now think it should work in a company with agents is a loop with five parts. A [context warehouse](https://raskell.io/notes/the-enterprise-context-warehouse/) holds what the company knows about itself, in formats a model reads natively, including [the network it runs on](https://raskell.io/notes/the-warehouse-knows-the-network/) and organised by [a taxonomy agents can read](https://raskell.io/notes/a-taxonomy-agents-can-read/). Agents, in the sense of [What an Agent Actually Is](https://raskell.io/articles/what-an-agent-actually-is/), a goal, a model, context, tools and a loop, read it and propose: a solution design, a change to the portfolio, an extension to the landscape. [A risk gate](https://raskell.io/notes/design-time-risk-with-a-threshold/) scores the proposal at design time and either approves it or escalates it to a human architect. [An agent factory](https://raskell.io/notes/the-agent-factory/) carries the approved change out alongside employees, with the agents acting as [principals of their own](https://raskell.io/notes/agents-are-their-own-principals/). And the change lands back in the warehouse, so the next proposal starts from the new state.

None of the five parts is exotic on its own. The loop is the idea, and [the thing that stops it](https://raskell.io/notes/the-bottleneck-is-read-access/) is not technical.
