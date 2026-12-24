---
title: "Reliability"
kind: topic
topic_kind: domain
url: https://raskell.io/tags/reliability/
graph_id: t:reliability
narrower: [determinism, isolation, observability, risk]
source: https://raskell.io/map.json
license: https://creativecommons.org/licenses/by/4.0/
---

# Reliability

Failure modes, operability, and keeping systems up when the inputs and the dependencies misbehave.

## Narrower topics

- [Determinism](https://raskell.io/tags/determinism.md): Machines and institutions that do the same thing every time, what that sameness is worth, and where it breaks against an open world.
- [Isolation](https://raskell.io/tags/isolation.md): Keeping work apart so that one failure or one untrusted program cannot reach the rest: sandboxes, processes, and failure domains.
- [Observability](https://raskell.io/tags/observability.md): Seeing what a running system does: traces, metering, glass-box infrastructure, and what not to log.
- [Risk](https://raskell.io/tags/risk.md): Uncertainty, fragility, and systems that fail in ways nobody planned for, from markets to theme parks to production.

## Articles

- [Always Has Been: Multi-Agent Systems Run on Patterns We Already Had](https://raskell.io/articles/your-agents-are-a-cluster.md) (2026-12-08): Talks and books now sell multi-agent design as a new discipline. Its failures, its patterns, and its orchestration layers are decades old.
- [The Run Outlives the Process](https://raskell.io/articles/the-run-outlives-the-process.md) (2026-12-03): Processes die mid-run. This part journals every model response and tool result, so a run resumes after a crash, and waits a week for an approval, without repeating anything.
- [The Model Is a Dependency](https://raskell.io/articles/the-model-is-a-dependency.md) (2026-07-09): Every layer of the harness has existed to put the right tokens in front of one hardcoded model string. This post pulls that string out and makes the model a dependency: why you route a cheap model for easy turns and a strong one for hard turns, what a fallback looks like when a provider is down, and why 'models are commodities' is a claim about your architecture before it is a claim about the market. Part seven of The Agent Platform Handbook.
- [Traffic Replay as a Security Primitive](https://raskell.io/articles/traffic-replay-as-a-security-primitive.md) (2026-04-27): WAF tuning is a guessing game because you cannot reproduce the traffic that triggered the rule. Deterministic replay changes that.
- [CRDTs in Practice: What the Papers Do Not Tell You](https://raskell.io/articles/crdts-in-practice-what-the-papers-dont-tell-you.md) (2026-04-16): The guarantees of CRDTs hold. What building Conflux taught me about the rest: clock drift, semantic conflicts, garbage, and schema change.

## Notes

- [Paper is air-gapped](https://raskell.io/notes/paper-is-air-gapped.md) (2026-12-24): Xerox jumped 42 percent because companies print their critical records again. It reads like a joke, and I think they have a point.

## Projects

- [Aqueduct](https://github.com/raskell-io/aqueduct): A durable execution engine in Rust, built for the procedures agents write and people approve. Every step is journaled before it counts, so a run survives crashes, restarts and week…
- [Sango](https://sango.raskell.io): Edge diagnostics for the modern web. An operator-grade CLI that performs comprehensive endpoint analysis in a single command. TLS inspection, HTTP protocol detection (HTTP/1.1, HTT…

## Reading

- [Airframe](https://raskell.io/reading/#airframe) (Michael Crichton, backlog): An incident investigation in a complex system, where the popular explanation arrives before the evidence.
- [The Phoenix Project](https://raskell.io/reading/#the-phoenix-project) (Gene Kim, Kevin Behr, and George Spafford, read): A novel about an IT manager saving a failing project, and the DevOps ideas he learns along the way.
- [Elixir in Action](https://raskell.io/reading/#elixir-in-action) (Saša Jurić, read): Elixir and the BEAM for building concurrent, fault-tolerant systems with processes, supervisors, and OTP.
- [Site Reliability Engineering](https://raskell.io/reading/#site-reliability-engineering) (Betsy Beyer, Chris Jones, Jennifer Petoff, and Niall Richard Murphy, read): How Google runs production: error budgets, service level objectives, toil, on-call, and postmortems.
