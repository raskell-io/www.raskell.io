---
title: "Local-first"
kind: topic
topic_kind: concept
url: https://raskell.io/tags/local-first/
graph_id: t:local-first
broader: [distributed-systems]
source: https://raskell.io/map.json
license: https://creativecommons.org/licenses/by/4.0/
---

# Local-first

Software that keeps data on your devices and syncs through CRDTs, with the network as an optimisation.

## Broader topics

- [Distributed systems](https://raskell.io/tags/distributed-systems.md): Replication, coordination, and consistency across machines that fail independently.

## Articles

- [Context Is King: The Layer That Makes a Model Yours](https://raskell.io/articles/context-is-king.md) (2026-12-01): Models are general; context makes them yours. Why every person will have a context layer, and what I learned building one for my own agents.
- [I Stopped Consuming](https://raskell.io/articles/i-stopped-consuming.md) (2026-11-24): I stopped renting my entertainment and started building it: games, a language app, a chess app, ambient music. What it costs, and why it feels like play.
- [Shiioo, Re-imagined, and the Home AI Lab It Runs On](https://raskell.io/articles/shiioo-reimagined-and-a-home-ai-lab.md) (2026-10-30): How I re-imagined Shiioo with what 2026 taught me about agent systems, and why my local setup moves to a Mac Studio and DGX Sparks.
- [CRDTs in Practice: What the Papers Do Not Tell You](https://raskell.io/articles/crdts-in-practice-what-the-papers-dont-tell-you.md) (2026-04-16): The guarantees of CRDTs hold. What building Conflux taught me about the rest: clock drift, semantic conflicts, garbage, and schema change.
- [Edge Systems Are the New Backend](https://raskell.io/articles/edge-systems-are-the-new-backend.md) (2026-02-11): Auth, policy, and business logic are migrating to the edge. The traditional backend is becoming a persistence layer.

## Notes

- [The tanuki in the corner](https://raskell.io/notes/the-tanuki-in-the-corner.md) (2026-12-16): How the raskell tanuki went from a favicon to a companion that knows every page here and helps you find your way, with no model inside, yet.
- [An agent's own data pod](https://raskell.io/notes/an-agents-own-data-pod.md) (2026-10-26): If an agent is a principal of its own, it needs its own data as well as its own identity: what it learned, what it was told, what it may keep.

## Projects

- [Conflux](https://github.com/raskell-io/conflux): Schema-aware config state coordination. Multiple writers, deterministic merge, git milestones. A CRDT document engine with pluggable storage backends (SQLite, PostgreSQL, DynamoDB)…
- [Kurumi](https://kurumi.raskell.io): A local-first, AI-native second brain. Capture notes, links, and meetings, then find them again through wikilinks, backlinks, a graph view, and full-text search. Everything works o…
- [Manabi](https://manabi.raskell.io): A reading-first language-learning app for Chinese, Japanese, Korean, and Hebrew. It trains recognition, pronunciation, listening, context, and recall separately, with spaced repeti…
