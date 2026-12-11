---
title: "Distributed systems"
kind: topic
topic_kind: domain
url: https://raskell.io/tags/distributed-systems/
graph_id: t:distributed-systems
narrower: [decentralisation, durable-execution, local-first, networking]
source: https://raskell.io/map.json
license: https://creativecommons.org/licenses/by/4.0/
---

# Distributed systems

Replication, coordination, and consistency across machines that fail independently.

## Narrower topics

- [Decentralisation](https://raskell.io/tags/decentralisation.md): Many small nodes and no central operator: the web's original shape, and the alternative to platforms that own the users and the data.
- [Durable execution](https://raskell.io/tags/durable-execution.md): Workflow engines that keep long-running processes alive through crashes and deployments, with a journal of every step: Temporal, Restate and their kin.
- [Local-first](https://raskell.io/tags/local-first.md): Software that keeps data on your devices and syncs through CRDTs, with the network as an optimisation.
- [Networking](https://raskell.io/tags/networking.md): How machines talk: packets, protocols, sockets, and the networks from ARPANET to the web that carry them.

## Articles

- [Always Has Been: Multi-Agent Systems Run on Patterns We Already Had](https://raskell.io/articles/your-agents-are-a-cluster.md) (2026-12-08): Talks and books now sell multi-agent design as a new discipline. Its failures, its patterns, and its orchestration layers are decades old.
- [The Solo Stack: Elixir and Phoenix When the Site Has to Do Things](https://raskell.io/articles/the-solo-stack-elixir-and-phoenix.md) (2026-11-19): When a project outgrows the static web and there is still only one of me: Elixir, Phoenix and the BEAM doing the heavy lifting.
- [Brain Emulation, Read as an Infrastructure Problem](https://raskell.io/articles/brain-emulation-as-an-infrastructure-problem.md) (2026-06-28): An MIT thesis argues brain emulation has crossed into engineering. Read as infrastructure, the numbers describe a workload your AI cluster was not built for.
- [CRDTs in Practice: What the Papers Do Not Tell You](https://raskell.io/articles/crdts-in-practice-what-the-papers-dont-tell-you.md) (2026-04-16): The guarantees of CRDTs hold. What building Conflux taught me about the rest: clock drift, semantic conflicts, garbage, and schema change.
- [Archipelag.io Is in Open Beta: Here's Why I Built It](https://raskell.io/articles/archipelag-io-distributed-compute-from-mining-rigs-to-open-beta.md) (2026-03-13): From watching Ethereum miners in 2016 to building a decentralized compute network in open beta. Architecture, conviction, and the long road.
- [Edge Systems Are the New Backend](https://raskell.io/articles/edge-systems-are-the-new-backend.md) (2026-02-11): Auth, policy, and business logic are migrating to the edge. The traditional backend is becoming a persistence layer.

## Notes

- [Unison, a language from the future](https://raskell.io/notes/unison.md) (2026-12-11): Unison names every definition by the hash of its syntax tree. I liked the scale and ambition of that idea when I tried it, and I still do.

## Projects

- [Aqueduct](https://github.com/raskell-io/aqueduct): A durable execution engine in Rust, built for the procedures agents write and people approve. Every step is journaled before it counts, so a run survives crashes, restarts and week…
- [Archipelag.io](https://archipelag.io): Decentralized AI compute: AI jobs run on a network of community-operated GPU hosts. Jobs prefer nearby hosts and a preferred region, and every job records where it ran; strict regi…
- [Conflux](https://github.com/raskell-io/conflux): Schema-aware config state coordination. Multiple writers, deterministic merge, git milestones. A CRDT document engine with pluggable storage backends (SQLite, PostgreSQL, DynamoDB)…
- [Kurumi](https://kurumi.raskell.io): A local-first, AI-native second brain. Capture notes, links, and meetings, then find them again through wikilinks, backlinks, a graph view, and full-text search. Everything works o…

## Reading

- [Elixir in Action](https://raskell.io/reading/#elixir-in-action) (Saša Jurić, read): Elixir and the BEAM for building concurrent, fault-tolerant systems with processes, supervisors, and OTP.
- [Site Reliability Engineering](https://raskell.io/reading/#site-reliability-engineering) (Betsy Beyer, Chris Jones, Jennifer Petoff, and Niall Richard Murphy, read): How Google runs production: error budgets, service level objectives, toil, on-call, and postmortems.
- [From Worm to Human: Scaling Brain Emulation](https://raskell.io/reading/#from-worm-to-human) (Isaak Freeman, read): A thesis that treats brain emulation as an engineering programme, and whose numbers read like a capacity plan.
