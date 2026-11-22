---
title: "Agent harness"
kind: topic
topic_kind: concept
url: https://raskell.io/tags/agent-harness/
graph_id: t:agent-harness
broader: [agents, type-systems]
source: https://raskell.io/map.json
license: https://creativecommons.org/licenses/by/4.0/
---

# Agent harness

The software around a model that turns it into an agent: the loop, the action surface, typed contracts, state, and how much of it is ordinary code.

## Broader topics

- [Agents](https://raskell.io/tags/agents.md): LLM agents as software: the loop, tools, context, memory, sandboxes, and the platform underneath them.
- [Type systems](https://raskell.io/tags/type-systems.md): Types as a cheap, mechanical proof that code does what it says, and why they matter more once machines write the code.

## Articles

- [Your Agents Are a Cluster](https://raskell.io/articles/your-agents-are-a-cluster.md) (2026-12-15): Multi-agent systems fail the way distributed systems fail: stale context, split decisions, false reports. The fixes are decades old.
- [The Constraint Moves: A Day at Agentic Engineering Days Zurich](https://raskell.io/articles/agentic-engineering-days-zurich-2026.md) (2026-11-20): Seven talks at Agentic Engineering Days Zurich 2026, and the thread through them: agents do not remove a constraint, they move it somewhere else.

## Notes

- [Rationality is avoidance of ruin](https://raskell.io/notes/rationality-is-avoidance-of-ruin.md) (2026-11-21): One hundred people at a casino are not one person a hundred times. For agents, it means reversible actions can run free and irreversible ones need a gate.
- [Board games already solved agent coordination](https://raskell.io/notes/board-games-already-solved-agent-coordination.md) (2026-11-21): Turn structures from German-style board games, read as agent architectures: role selection, worker placement, auctions, deck-building, automa.
- [Plan, then let go](https://raskell.io/notes/plan-then-execute.md) (2026-11-20): Wargames call it WEGO, agent builders call it plan-then-execute: commit to the whole plan, lock it in, then watch it run without touching it.
- [Harness types in the compiler](https://raskell.io/notes/harness-types-in-the-compiler.md) (2026-11-20): NVIDIA's NOOA makes an agent a Python object with typed contracts. A language that enforces types could make the harness a compiler primitive. An open question.
