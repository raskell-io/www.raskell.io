---
title: "Context engineering"
kind: topic
topic_kind: concept
url: https://raskell.io/tags/context-engineering/
graph_id: t:context-engineering
broader: [agents]
narrower: [data-fusion, enterprise-context-platform, enterprise-context-warehouse, external-memory, personal-context-layer]
source: https://raskell.io/map.json
license: https://creativecommons.org/licenses/by/4.0/
---

# Context engineering

Deciding what a model sees: pinned context, retrieval, memory, and the conventions that keep them honest.

## Broader topics

- [Agents](https://raskell.io/tags/agents.md): LLM agents as software: the loop, tools, context, memory, sandboxes, and the platform underneath them.

## Narrower topics

- [Data fusion](https://raskell.io/tags/data-fusion.md): Giving data from many sources one shared meaning, one customer, one revenue figure, and the question of which layer should do that work.
- [Enterprise context platform](https://raskell.io/tags/enterprise-context-platform.md): The platform that provides IT intelligence: it ingests every source of IT knowledge, scores each record for trust, resolves the records into one ontology with provenance, and serves the result to people and agents.
- [Enterprise context warehouse](https://raskell.io/tags/enterprise-context-warehouse.md): A read-mostly export of a company's systems of record into formats a model reads natively, Markdown, JSON and diagrams as text, with provenance on every record: a second brain for the company that agents read instead of searching.
- [External memory](https://raskell.io/tags/external-memory.md): Notes, links, and stores that remember for us: second brains, the web as a shared memory, and what agents write down for their next session.
- [Personal context layer](https://raskell.io/tags/personal-context-layer.md): An owned store, in open formats, of who a person is and what they are building, which every agent session starts from: the model is rented, so the context should be owned.

## Articles

- [The Spec the Agent Does Not Write](https://raskell.io/articles/the-spec-the-agent-does-not-write.md) (2026-12-02): Two lunches with the founders of mynatix, a Basel compiler startup, on why compilers matter again when agents write the code: for speed, and for proof.
- [Agent Experience: The Third Reader of Everything You Build](https://raskell.io/articles/agent-experience.md) (2026-11-26): UX serves the people who use a system and DX the people who build it. Agents now do both, and how much they have to guess has become a design concern.
- [Building IT Intelligence: A Reference Implementation in One Repository](https://raskell.io/articles/building-it-intelligence.md) (2026-11-16): How to build an Enterprise Context Platform from open source parts: ontology, connectors, workflows, store, API, MCP and UI, in one repository you can run.
- [After PHP Gate: A Blueprint for the Static Web](https://raskell.io/articles/a-blueprint-for-the-static-web.md) (2026-10-26): Last week's PHP flaws reached every PHP installation serving web requests. My blueprint for sites and apps that run no code per request at all.
- [Memory Is a Write Path](https://raskell.io/articles/memory-is-a-write-path.md) (2026-06-23): Retrieval reads context the project authored. Memory is the agent writing context for its own future sessions, and the write is the part that is dangerous. Why session memory comes free from the transcript, why cross-session memory needs a separate write surface, and how to let an agent remember without letting it corrupt its own ground truth. Part six of The Agent Platform Handbook.
- [Retrieval Is a Tool, Not a Layer](https://raskell.io/articles/retrieval-is-a-tool-not-a-layer.md) (2026-06-17): Loading the whole .AGENTS/ directory on every turn does not scale. The fix is not a retrieval layer bolted to the side of the agent. It is a search tool in the registry the agent already has. BM25 over project docs, no vector store, and an honest account of when embeddings start to earn their keep. Part five of The Agent Platform Handbook.
- [Context Is the Product](https://raskell.io/articles/context-is-the-product.md) (2026-06-13): Models are commodities. Context is not. The sources of context an agent draws on, why retrieval alone is not enough, and a minimal .AGENTS/ convention that loads context from disk into the same harness we have been building. Part four of The Agent Platform Handbook.

## Notes

- [A book scanner for my own shelf](https://raskell.io/notes/a-book-scanner-for-my-own-shelf.md) (2026-12-24): My AI agents have not read the books on my shelf. How I would scan them at home, and give the text to agents that run on my own hardware.
- [Data fusion belongs in the store](https://raskell.io/notes/data-fusion-belongs-in-the-store.md) (2026-11-20): An agent that joins five MCP servers by itself carries the integration burden on every call. The store could do that work once, for every agent.
- [Memory that dreams](https://raskell.io/notes/memory-that-dreams.md) (2026-11-15): A colleague showed me that agent memory should dream before Anthropic published on it. Replay the day, and check the notes against what happened.
- [Context is cheaper than exploration](https://raskell.io/notes/context-is-cheaper-than-exploration.md) (2026-11-03): An agent without context explores, and every agent pays for the same exploration again. Computing a fact once for every agent is a cache for a company.
- [The job is choosing when to be deterministic](https://raskell.io/notes/the-job-is-choosing-when-to-be-deterministic.md) (2026-10-26): Prompt engineering, context engineering, harness engineering: three names in three years for one job, moving context assembly from model calls into code.
- [Strategic forgetting](https://raskell.io/notes/strategic-forgetting.md) (2026-10-26): Breunig's prediction for the context problem of 2027: memories that accumulate for months stop helping. Old facts are not deleted, they are contradicted.
- [Context inertia, and the cure is forgetting](https://raskell.io/notes/context-inertia-and-the-cure-is-forgetting.md) (2026-10-26): Long-running agents fixate on a subtask and will not let go. The fix is the oldest tool in the box: clear the context and keep the work.
- [The warehouse knows the network](https://raskell.io/notes/the-warehouse-knows-the-network.md) (2026-10-25): The warehouse needs runtime truth as well: every service, domain and endpoint, the API registry, and the public documentation of the stack it runs.
- [Alert triage is a context problem](https://raskell.io/notes/alert-triage-is-a-context-problem.md) (2026-10-17): An LLM does not make a noisy WAF quieter. Giving it the context an operator would look up first does.
