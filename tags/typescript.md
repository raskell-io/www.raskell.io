---
title: "TypeScript"
kind: topic
topic_kind: technology
url: https://raskell.io/tags/typescript/
graph_id: t:typescript
broader: [programming-languages]
source: https://raskell.io/map.json
license: https://creativecommons.org/licenses/by/4.0/
---

# TypeScript

TypeScript on Bun, the language of the Agent Platform Handbook code.

## Broader topics

- [Programming languages](https://raskell.io/tags/programming-languages.md): Languages, type systems, compilers, and how executable intent gets written down.

## Articles

- [The Run Outlives the Process](https://raskell.io/articles/the-run-outlives-the-process.md) (2026-12-03): Processes die mid-run. This part journals every model response and tool result, so a run resumes after a crash, and waits a week for an approval, without repeating anything.
- [The Enterprise Stack: Next.js, Go and Temporal for Platforms Many Teams Share](https://raskell.io/articles/the-enterprise-stack-nextjs-go-and-temporal.md) (2026-11-19): How I would build an enterprise platform many teams share: Next.js in front, a Go API and CLI, and Temporal running the connectors.
- [Evaluation Closes the Loop](https://raskell.io/articles/evaluation-closes-the-loop.md) (2026-11-12): A trace shows what an agent did, not whether it was right. This part scores the agent against known cases and fails the build when a passing case breaks.
- [Observability Is Not Logging](https://raskell.io/articles/observability-is-not-logging.md) (2026-10-20): A cost total says nothing about how a run went. This part turns each agent run into a trace: which turn escalated, which tool failed, where the money went.
- [The Bill Is Part of the Loop](https://raskell.io/articles/the-bill-is-part-of-the-loop.md) (2026-07-18): Every model response already carries its own bill in the usage field, and the loop throws it away. This post reads that field, prices it against a table, and turns cost into a value the loop can see per turn and act on: a metering decorator that needs no loop change, a running ledger, prompt-cache accounting that moves the number the most, and a budget that degrades before it stops. Part eight of The Agent Platform Handbook.
- [The Model Is a Dependency](https://raskell.io/articles/the-model-is-a-dependency.md) (2026-07-09): Every layer of the harness has existed to put the right tokens in front of one hardcoded model string. This post pulls that string out and makes the model a dependency: why you route a cheap model for easy turns and a strong one for hard turns, what a fallback looks like when a provider is down, and why 'models are commodities' is a claim about your architecture before it is a claim about the market. Part seven of The Agent Platform Handbook.
- [Memory Is a Write Path](https://raskell.io/articles/memory-is-a-write-path.md) (2026-06-23): Retrieval reads context the project authored. Memory is the agent writing context for its own future sessions, and the write is the part that is dangerous. Why session memory comes free from the transcript, why cross-session memory needs a separate write surface, and how to let an agent remember without letting it corrupt its own ground truth. Part six of The Agent Platform Handbook.
- [Retrieval Is a Tool, Not a Layer](https://raskell.io/articles/retrieval-is-a-tool-not-a-layer.md) (2026-06-17): Loading the whole .AGENTS/ directory on every turn does not scale. The fix is not a retrieval layer bolted to the side of the agent. It is a search tool in the registry the agent already has. BM25 over project docs, no vector store, and an honest account of when embeddings start to earn their keep. Part five of The Agent Platform Handbook.
- [Context Is the Product](https://raskell.io/articles/context-is-the-product.md) (2026-06-13): Models are commodities. Context is not. The sources of context an agent draws on, why retrieval alone is not enough, and a minimal .AGENTS/ convention that loads context from disk into the same harness we have been building. Part four of The Agent Platform Handbook.
- [Tools: How Agents Actually Do Things](https://raskell.io/articles/tools-how-agents-actually-do-things.md) (2026-06-09): Function calling is the API between language and action, but the engineering is in the registry. A working four-tool registry in TypeScript on Bun, schema design that survives model drift, parallel tool calls, and the failure modes nobody mentions in the demo. Part three of The Agent Platform Handbook.
- [What an Agent Actually Is](https://raskell.io/articles/what-an-agent-actually-is.md) (2026-06-02): AI agent is the most overloaded word in the industry. This is the anatomy, the lineage, and a working implementation in roughly two hundred lines of TypeScript on Bun. Part one of The Agent Platform Handbook.

## Projects

- [Chronicle of Earth](https://chronicle-of-earth.github.io/): An evidence-linked historical atlas, starting with 1900–2026: choose a place and a date, see what changed, and inspect the evidence behind every assertion. Control, territorial cla…
- [Kurumi](https://kurumi.raskell.io): A local-first, AI-native second brain. Capture notes, links, and meetings, then find them again through wikilinks, backlinks, a graph view, and full-text search. Everything works o…
- [Manabi](https://manabi.raskell.io): A reading-first language-learning app for Chinese, Japanese, Korean, and Hebrew. It trains recognition, pronunciation, listening, context, and recall separately, with spaced repeti…
