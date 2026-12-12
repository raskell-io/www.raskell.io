---
title: "Isolation"
kind: topic
topic_kind: concept
url: https://raskell.io/tags/isolation/
graph_id: t:isolation
broader: [applied-security, reliability]
narrower: [agent-factory]
source: https://raskell.io/map.json
license: https://creativecommons.org/licenses/by/4.0/
---

# Isolation

Keeping work apart so that one failure or one untrusted program cannot reach the rest: sandboxes, processes, and failure domains.

## Broader topics

- [Applied security](https://raskell.io/tags/applied-security.md): Security under production pressure: adversarial input, signal versus noise, and controls that operators can live with.
- [Reliability](https://raskell.io/tags/reliability.md): Failure modes, operability, and keeping systems up when the inputs and the dependencies misbehave.

## Narrower topics

- [Agent factory](https://raskell.io/tags/agent-factory.md): A fleet of coding agents, each on a short-lived sandbox for one task, working in the same tickets and pull requests as the employees and run like a remote team.

## Articles

- [Your Agent Wants Root](https://raskell.io/articles/your-agent-wants-root.md) (2026-06-05): An agent with a shell tool is arbitrary code execution with a friendly face. A short tour of why Docker alone is not enough, what Firecracker, gVisor, and Kata actually solve, and a hardened sandbox you can wrap the post-one agent in today. Part two of The Agent Platform Handbook.
- [What Comes After the Last Programming Language](https://raskell.io/articles/what-comes-after-the-last-programming-language.md) (2026-04-19): If AI generates machine code directly, why are we still running operating systems designed for humans? The answer might be an inference-native OS.
- [What Zentinel Is Really Optimizing For](https://raskell.io/articles/what-zentinel-is-really-optimizing-for.md) (2026-03-22): Every major proxy was a product of its time. Zentinel is built for this one: safety, operability, and the operator's ability to sleep.
- [Archipelag.io Is in Open Beta: Here's Why I Built It](https://raskell.io/articles/archipelag-io-distributed-compute-from-mining-rigs-to-open-beta.md) (2026-03-13): From watching Ethereum miners in 2016 to building a decentralized compute network in open beta. Architecture, conviction, and the long road.

## Notes

- [Agents are their own principals](https://raskell.io/notes/agents-are-their-own-principals.md) (2026-10-25): On-behalf-of is already outdated. An agent needs its own identity, entitlements, budget and audit trail, like an employee, plus a human sponsor.

## Projects

- [Archipelag.io](https://archipelag.io): Decentralized AI compute: AI jobs run on a network of community-operated GPU hosts. Jobs prefer nearby hosts and a preferred region, and every job records where it ran; strict regi…
- [Zentinel](https://zentinelproxy.io): Security-first reverse proxy built to guard the free web. Rust on Cloudflare's Pingora, explicit configuration over hidden defaults, and WAF, auth and other policy in isolated agen…
- [coconutOS](https://github.com/coconut-os/coconutOS): A hard shell for AI inference. A Rust microkernel that makes GPU isolation a kernel primitive: every model runs in its own shard with its own page tables, VRAM partition and capabi…
