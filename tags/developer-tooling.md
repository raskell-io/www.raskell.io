---
title: "Developer tooling"
kind: topic
topic_kind: concept
url: https://raskell.io/tags/developer-tooling/
graph_id: t:developer-tooling
broader: [platform-automation]
narrower: [agent-experience, arcanist, rewrite-threshold, technology-radar]
source: https://raskell.io/map.json
license: https://creativecommons.org/licenses/by/4.0/
---

# Developer tooling

Package managers, build tools, CLIs, and the daily toolchain an engineer actually touches.

## Broader topics

- [Platform automation](https://raskell.io/tags/platform-automation.md): Self-service, guardrails, deployment, and the tooling that keeps operating software sustainable.

## Narrower topics

- [Agent experience](https://raskell.io/tags/agent-experience.md): How much an agent has to guess to do the right thing in a system: its tools, errors, docs and sources of context.
- [Arcanist](https://raskell.io/tags/arcanist.md): Haskell tooling for code that agents write: the hx package manager, the bhc compiler, and a registry that records what has been verified, at arcanist.sh.
- [Rewrite threshold](https://raskell.io/tags/rewrite-threshold.md): The point at which rewriting a tool costs less than living with its premises; coding agents have pushed it down, so choosing an ecosystem now commits you to its premises more than to its code.
- [Technology radar](https://raskell.io/tags/technology-radar.md): A dated map of tools, languages, and techniques, each placed in a ring that says how ready it is and how far its author would trust it.

## Articles

- [Hire the Harness, Write the Job](https://raskell.io/articles/hire-the-harness-write-the-job.md) (2026-12-10): Coding agents have become general runtimes for work. A platform should rent the loop from one and build what the harness cannot: the record, the rules, the capacity.
- [The Solo Stack: Elixir and Phoenix When the Site Has to Do Things](https://raskell.io/articles/the-solo-stack-elixir-and-phoenix.md) (2026-11-19): When a project outgrows the static web and there is still only one of me: Elixir, Phoenix and the BEAM doing the heavy lifting.
- [Traffic Replay as a Security Primitive](https://raskell.io/articles/traffic-replay-as-a-security-primitive.md) (2026-04-27): WAF tuning is a guessing game because you cannot reproduce the traffic that triggered the rule. Deterministic replay changes that.
- [Why We Built a Haskell Package Manager in Rust](https://raskell.io/articles/why-we-built-a-haskell-package-manager-in-rust.md) (2026-04-13): hx is a fast, opinionated Haskell toolchain built in Rust, following the playbook astral.sh used to modernize Python.
- [How I Work These Days](https://raskell.io/articles/how-i-work-these-days.md) (2026-03-15): From Kaggle in 2020 to coding agents in late 2025. The shift that changed how I build and why my routine finally feels right.
- [Mise ate my Makefile](https://raskell.io/articles/mise-ate-my-makefile.md) (2025-12-14): Mise replaced Make, asdf, and a pile of shell scripts with a single TOML file per project. Here is why it stuck.
- [All beginning is Haskell: what the language teaches you](https://raskell.io/articles/all-beginning-is-haskell.md) (2023-03-06): Haskell is a purely functional language built on lambda calculus and type theory. What it teaches: types as design, explicit effects, programs as pipelines.

## Notes

- [Full stack, in eight layers](https://raskell.io/notes/full-stack-in-eight-layers.md) (2026-12-24): A chart on LinkedIn stacks the AI era on top of the old web stack, eight layers high. I agree with the layers, and add my own tools to each.
- [What I use](https://raskell.io/notes/what-i-use.md) (2026-12-10): From a shelf of ThinkPads and a Debian CD to a Mac I never leave the house without: the machines, editors, keyboards, and languages I use.
- [Lindy for software](https://raskell.io/notes/lindy-for-software.md) (2026-11-21): For things that do not age, time is the only judge that cannot be fooled. A rule for choosing software: bet on what has already lasted.
- [Testing DeltaDB](https://raskell.io/notes/testing-deltadb.md) (2026-11-20): Where DeltaDB can be tried today, what to keep out of it, and the one question a first test should answer: is review faster with the conversation attached?

## Projects

- [Arcanist](https://arcanist.sh): Haskell tooling for the age of AI-authored code. hx is a fast package and project manager written in Rust, and bhc is a compiler built to check everything it can. With a registry t…
- [Sango](https://sango.raskell.io): Edge diagnostics for the modern web. An operator-grade CLI that performs comprehensive endpoint analysis in a single command. TLS inspection, HTTP protocol detection (HTTP/1.1, HTT…
- [Ushio](https://github.com/raskell-io/ushio): Deterministic edge traffic replay for understanding WAF and proxy behavior. Capture traffic as HAR files, rewrite URLs for staging/production comparison, mutate headers, strip cook…
- [Vela](https://vela.raskell.io): No-downtime app deployment on bare metal. One binary. No containers. A self-hosted PaaS alternative to Heroku, Fly.io, Coolify, and Kamal. Built in Rust with zero-downtime deploys …
- [WASM-AD](https://wasmad.raskell.io): A fantasy console standard with 32-bit handheld hardware: tile layers, sprites, palettes, and save RAM, memory-mapped inside the cartridge. A cartridge is a single WebAssembly modu…
- [hx](https://arcanist.sh/hx/): The Haskell toolchain in one fast binary. hx installs GHC and Cabal, builds, tests, formats and lints your code, pins every dependency by hash, and publishes your packages. Written…
