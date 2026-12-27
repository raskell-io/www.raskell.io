---
title: "Platform automation"
kind: topic
topic_kind: domain
url: https://raskell.io/tags/platform-automation/
graph_id: t:platform-automation
narrower: [developer-tooling, durable-execution, factories, kubernetes, self-hosting]
source: https://raskell.io/map.json
license: https://creativecommons.org/licenses/by/4.0/
---

# Platform automation

Self-service, guardrails, deployment, and the tooling that keeps operating software sustainable.

## Narrower topics

- [Developer tooling](https://raskell.io/tags/developer-tooling.md): Package managers, build tools, CLIs, and the daily toolchain an engineer actually touches.
- [Durable execution](https://raskell.io/tags/durable-execution.md): Workflow engines that keep long-running processes alive through crashes and deployments, with a journal of every step: Temporal, Restate and their kin.
- [Factories](https://raskell.io/tags/factories.md): Machines that make machines: the factory pattern in code, real plants, universal constructors, and purpose-built things made on demand.
- [Kubernetes](https://raskell.io/tags/kubernetes.md): Container orchestration, and the question of when you actually need it.
- [Self-hosting](https://raskell.io/tags/self-hosting.md): Running your own infrastructure, from a single bare-metal box to community-operated compute.

## Articles

- [The Enterprise Stack: Next.js, Go and Temporal for Platforms Many Teams Share](https://raskell.io/articles/the-enterprise-stack-nextjs-go-and-temporal.md) (2026-11-19): How I would build an enterprise platform many teams share: Next.js in front, a Go API and CLI, and Temporal running the connectors.
- [How AI Makes Bare Metal Viable Again](https://raskell.io/articles/how-ai-makes-bare-metal-viable-again.md) (2026-03-08): I migrated two production apps from Kubernetes to a single Hetzner box. The missing piece was not the hardware.
- [Mise ate my Makefile](https://raskell.io/articles/mise-ate-my-makefile.md) (2025-12-14): Mise replaced Make, asdf, and a pile of shell scripts with a single TOML file per project. Here is why it stuck.

## Notes

- [Phlegmatic by nature](https://raskell.io/notes/phlegmatic-by-nature.md) (2026-12-27): I am a master of procrastination, and I think that is where my instinct for automation comes from. A note on laziness as a way of working.
- [Every layer moves the uncertainty](https://raskell.io/notes/every-layer-moves-the-uncertainty.md) (2026-11-11): Each new layer in computing makes one thing predictable and pushes the uncertainty somewhere else. The useful question about a new layer is where it went.
- [Design-time risk, with a threshold](https://raskell.io/notes/design-time-risk-with-a-threshold.md) (2026-10-25): Agents propose a change, other agents score its risk at design time, and the score decides: self-approve below a threshold, escalate to an architect above it.
- [Architecture becomes a loop](https://raskell.io/notes/architecture-becomes-a-loop.md) (2026-10-25): Enterprise architecture used to be a quarterly document. With agents it is a loop: context, proposal, risk gate, change, and context again.

## Projects

- [Shiioo](https://shiioo.raskell.io): A virtual company of AI agents on your Mac, run from your phone. Claude Code, Codex and local models work in their own branches; a rules file decides what they may do alone, the re…
- [Vela](https://vela.raskell.io): No-downtime app deployment on bare metal. One binary. No containers. A self-hosted PaaS alternative to Heroku, Fly.io, Coolify, and Kamal. Built in Rust with zero-downtime deploys …

## Reading

- [Enterprise Architecture as Strategy](https://raskell.io/reading/#enterprise-architecture-as-strategy) (Jeanne W. Ross, Peter Weill, and David C. Robertson, backlog): Enterprise architecture as the foundation for execution: an operating model first, then the systems that serve it.
- [The Phoenix Project](https://raskell.io/reading/#the-phoenix-project) (Gene Kim, Kevin Behr, and George Spafford, read): A novel about an IT manager saving a failing project, and the DevOps ideas he learns along the way.
