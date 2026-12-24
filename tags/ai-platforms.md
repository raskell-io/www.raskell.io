---
title: "AI platforms"
kind: topic
topic_kind: domain
url: https://raskell.io/tags/ai-platforms/
graph_id: t:ai-platforms
narrower: [agents, inference]
source: https://raskell.io/map.json
license: https://creativecommons.org/licenses/by/4.0/
---

# AI platforms

The shared foundation an organisation builds AI on: model gateways, agent runtimes, governance, observability, and the operating model around them.

## Narrower topics

- [Agents](https://raskell.io/tags/agents.md): LLM agents as software: the loop, tools, context, memory, sandboxes, and the platform underneath them.
- [Inference](https://raskell.io/tags/inference.md): Running models in production: routing, cost, hardware, and inference as a metered utility.

## Articles

- [Hire the Harness, Write the Job](https://raskell.io/articles/hire-the-harness-write-the-job.md) (2026-12-10): Coding agents have become general runtimes for work. A platform should rent the loop from one and build what the harness cannot: the record, the rules, the capacity.
- [Always Has Been: Multi-Agent Systems Run on Patterns We Already Had](https://raskell.io/articles/your-agents-are-a-cluster.md) (2026-12-08): Talks and books now sell multi-agent design as a new discipline. Its failures, its patterns, and its orchestration layers are decades old.
- [The Run Outlives the Process](https://raskell.io/articles/the-run-outlives-the-process.md) (2026-12-03): Processes die mid-run. This part journals every model response and tool result, so a run resumes after a crash, and waits a week for an approval, without repeating anything.
- [The Enterprise Stack: Next.js, Go and Temporal for Platforms Many Teams Share](https://raskell.io/articles/the-enterprise-stack-nextjs-go-and-temporal.md) (2026-11-19): How I would build an enterprise platform many teams share: Next.js in front, a Go API and CLI, and Temporal running the connectors.
- [Evaluation Closes the Loop](https://raskell.io/articles/evaluation-closes-the-loop.md) (2026-11-12): A trace shows what an agent did, not whether it was right. This part scores the agent against known cases and fails the build when a passing case breaks.
- [Observability Is Not Logging](https://raskell.io/articles/observability-is-not-logging.md) (2026-10-20): A cost total says nothing about how a run went. This part turns each agent run into a trace: which turn escalated, which tool failed, where the money went.
- [The Bill Is Part of the Loop](https://raskell.io/articles/the-bill-is-part-of-the-loop.md) (2026-07-18): Every model response already carries its own bill in the usage field, and the loop throws it away. This post reads that field, prices it against a table, and turns cost into a value the loop can see per turn and act on: a metering decorator that needs no loop change, a running ledger, prompt-cache accounting that moves the number the most, and a budget that degrades before it stops. Part eight of The Agent Platform Handbook.
- [The Model Is a Dependency](https://raskell.io/articles/the-model-is-a-dependency.md) (2026-07-09): Every layer of the harness has existed to put the right tokens in front of one hardcoded model string. This post pulls that string out and makes the model a dependency: why you route a cheap model for easy turns and a strong one for hard turns, what a fallback looks like when a provider is down, and why 'models are commodities' is a claim about your architecture before it is a claim about the market. Part seven of The Agent Platform Handbook.
- [What an Agent Actually Is](https://raskell.io/articles/what-an-agent-actually-is.md) (2026-06-02): AI agent is the most overloaded word in the industry. This is the anatomy, the lineage, and a working implementation in roughly two hundred lines of TypeScript on Bun. Part one of The Agent Platform Handbook.

## Notes

- [Full stack, in eight layers](https://raskell.io/notes/full-stack-in-eight-layers.md) (2026-12-24): A chart on LinkedIn stacks the AI era on top of the old web stack, eight layers high. I agree with the layers, and add my own tools to each.
- [Twelve roles, three teams](https://raskell.io/notes/twelve-roles-three-teams.md) (2026-12-18): A Gartner chart folds twelve software roles into three teams for the agentic age. What merges with what, and the one role left without an arrow.
- [The job is choosing when to be deterministic](https://raskell.io/notes/the-job-is-choosing-when-to-be-deterministic.md) (2026-10-26): Prompt engineering, context engineering, harness engineering: three names in three years for one job, moving context assembly from model calls into code.
- [The agent factory](https://raskell.io/notes/the-agent-factory.md) (2026-10-25): Coding agents on short-lived microVMs, orchestrated like a remote team and working in the same tickets and pull requests as employees. The new work style.
- [Architecture becomes a loop](https://raskell.io/notes/architecture-becomes-a-loop.md) (2026-10-25): Enterprise architecture used to be a quarterly document. With agents it is a loop: context, proposal, risk gate, change, and context again.
- [Agents are their own principals](https://raskell.io/notes/agents-are-their-own-principals.md) (2026-10-25): On-behalf-of is already outdated. An agent needs its own identity, entitlements, budget and audit trail, like an employee, plus a human sponsor.
- [A model gateway is a reverse proxy](https://raskell.io/notes/a-model-gateway-is-a-reverse-proxy.md) (2026-10-17): Routing, fallback, metering, and policy for model calls are the problems edge proxies solved for HTTP. The vocabulary carries over almost unchanged.

## Projects

- [Shiioo](https://shiioo.raskell.io): A virtual company of AI agents on your Mac, run from your phone. Claude Code, Codex and local models work in their own branches; a rules file decides what they may do alone, the re…

## Reading

- [AI Engineering](https://raskell.io/reading/#ai-engineering) (Chip Huyen, backlog): Building applications on foundation models: evaluation, prompting, retrieval, agents, fine-tuning, and serving.
