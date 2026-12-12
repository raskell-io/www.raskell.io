---
title: "Determinism"
kind: topic
topic_kind: concept
url: https://raskell.io/tags/determinism/
graph_id: t:determinism
broader: [reliability, philosophy]
narrower: [meta-factory]
source: https://raskell.io/map.json
license: https://creativecommons.org/licenses/by/4.0/
---

# Determinism

Machines and institutions that do the same thing every time, what that sameness is worth, and where it breaks against an open world.

## Broader topics

- [Reliability](https://raskell.io/tags/reliability.md): Failure modes, operability, and keeping systems up when the inputs and the dependencies misbehave.
- [Philosophy](https://raskell.io/tags/philosophy.md): Questions about knowledge, mind, morality, and belief, from how science knows things to the novels that argue with God.

## Narrower topics

- [Meta-factory](https://raskell.io/tags/meta-factory.md): A loop in which agents explore, write down what works as a workflow, a deterministic engine runs it, and agents repair or retire it when the world changes: exploration hardening into procedure, at every scale.

## Articles

- [Always Has Been: Multi-Agent Systems Run on Patterns We Already Had](https://raskell.io/articles/your-agents-are-a-cluster.md) (2026-12-08): Talks and books now sell multi-agent design as a new discipline. Its failures, its patterns, and its orchestration layers are decades old.
- [The Original Data Company](https://raskell.io/articles/the-original-data-company.md) (2026-11-01): Insurers say they are not tech companies. Yet an insurer sells a prediction wrapped in a promise, and has since a 1693 life table: the original data company.
- [The River and the Canal](https://raskell.io/articles/the-river-and-the-canal.md) (2026-10-31): Agents explore the rugged world; workflows are what exploration leaves behind. Chess, StarCraft, a factory under the sea, and why I build an engine.
- [Source Code Is the New Assembly](https://raskell.io/articles/semantic-artifacts-and-meaning-engines.md) (2026-05-07): Closing the trilogy. The artifact you author is no longer source code. It is a typed, verifiable object that carries meaning. Code becomes a lowering target.
- [Traffic Replay as a Security Primitive](https://raskell.io/articles/traffic-replay-as-a-security-primitive.md) (2026-04-27): WAF tuning is a guessing game because you cannot reproduce the traffic that triggered the rule. Deterministic replay changes that.
- [CRDTs in Practice: What the Papers Do Not Tell You](https://raskell.io/articles/crdts-in-practice-what-the-papers-dont-tell-you.md) (2026-04-16): The guarantees of CRDTs hold. What building Conflux taught me about the rest: clock drift, semantic conflicts, garbage, and schema change.
- [Why We Built a Haskell Package Manager in Rust](https://raskell.io/articles/why-we-built-a-haskell-package-manager-in-rust.md) (2026-04-13): hx is a fast, opinionated Haskell toolchain built in Rust, following the playbook astral.sh used to modernize Python.

## Notes

- [Trust is earned by sameness](https://raskell.io/notes/trust-is-earned-by-sameness.md) (2026-11-12): Banks, procedures and compilers are trusted for sameness: consistency over time, integrity throughout. When machines write the procedures, it has to be shown.
- [Every layer moves the uncertainty](https://raskell.io/notes/every-layer-moves-the-uncertainty.md) (2026-11-11): Each new layer in computing makes one thing predictable and pushes the uncertainty somewhere else. The useful question about a new layer is where it went.
- [Determinism is what intelligence leaves behind](https://raskell.io/notes/determinism-is-what-intelligence-leaves-behind.md) (2026-11-10): Agents explore; procedures keep what the exploring found. The useful question is never agent or workflow, but when a path has been found often enough to keep.
- [Technology is formalised trust](https://raskell.io/notes/technology-is-formalised-trust.md) (2026-11-08): Strip away the hardware and technology is the formalisation of trust into procedure. By that definition, every bank and insurer has always been a tech company.
- [The job is choosing when to be deterministic](https://raskell.io/notes/the-job-is-choosing-when-to-be-deterministic.md) (2026-10-26): Prompt engineering, context engineering, harness engineering: three names in three years for one job, moving context assembly from model calls into code.

## Projects

- [Aqueduct](https://github.com/raskell-io/aqueduct): A durable execution engine in Rust, built for the procedures agents write and people approve. Every step is journaled before it counts, so a run survives crashes, restarts and week…
