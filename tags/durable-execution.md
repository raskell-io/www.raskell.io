---
title: "Durable execution"
kind: topic
topic_kind: technology
url: https://raskell.io/tags/durable-execution/
graph_id: t:durable-execution
broader: [distributed-systems, platform-automation]
source: https://raskell.io/map.json
license: https://creativecommons.org/licenses/by/4.0/
---

# Durable execution

Workflow engines that keep long-running processes alive through crashes and deployments, with a journal of every step: Temporal, Restate and their kin.

## Broader topics

- [Distributed systems](https://raskell.io/tags/distributed-systems.md): Replication, coordination, and consistency across machines that fail independently.
- [Platform automation](https://raskell.io/tags/platform-automation.md): Self-service, guardrails, deployment, and the tooling that keeps operating software sustainable.

## Articles

- [Always Has Been: Multi-Agent Systems Run on Patterns We Already Had](https://raskell.io/articles/your-agents-are-a-cluster.md) (2026-12-08): Talks and books now sell multi-agent design as a new discipline. Its failures, its patterns, and its orchestration layers are decades old.
- [The Run Outlives the Process](https://raskell.io/articles/the-run-outlives-the-process.md) (2026-12-03): Processes die mid-run. This part journals every model response and tool result, so a run resumes after a crash, and waits a week for an approval, without repeating anything.
- [The Enterprise Stack: Next.js, Go and Temporal for Platforms Many Teams Share](https://raskell.io/articles/the-enterprise-stack-nextjs-go-and-temporal.md) (2026-11-19): How I would build an enterprise platform many teams share: Next.js in front, a Go API and CLI, and Temporal running the connectors.
- [Building IT Intelligence: A Reference Implementation in One Repository](https://raskell.io/articles/building-it-intelligence.md) (2026-11-16): How to build an Enterprise Context Platform from open source parts: ontology, connectors, workflows, store, API, MCP and UI, in one repository you can run.
- [The River and the Canal](https://raskell.io/articles/the-river-and-the-canal.md) (2026-10-31): Agents explore the rugged world; workflows are what exploration leaves behind. Chess, StarCraft, a factory under the sea, and why I build an engine.
- [What an Agent Actually Is](https://raskell.io/articles/what-an-agent-actually-is.md) (2026-06-02): AI agent is the most overloaded word in the industry. This is the anatomy, the lineage, and a working implementation in roughly two hundred lines of TypeScript on Bun. Part one of The Agent Platform Handbook.

## Notes

- [Determinism is what intelligence leaves behind](https://raskell.io/notes/determinism-is-what-intelligence-leaves-behind.md) (2026-11-10): Agents explore; procedures keep what the exploring found. The useful question is never agent or workflow, but when a path has been found often enough to keep.

## Projects

- [Aqueduct](https://github.com/raskell-io/aqueduct): A durable execution engine in Rust, built for the procedures agents write and people approve. Every step is journaled before it counts, so a run survives crashes, restarts and week…
