---
title: "Rust"
kind: topic
topic_kind: technology
url: https://raskell.io/tags/rust/
graph_id: t:rust
broader: [programming-languages]
narrower: [pingora]
source: https://raskell.io/map.json
license: https://creativecommons.org/licenses/by/4.0/
---

# Rust

The systems language most of the projects here are written in.

## Broader topics

- [Programming languages](https://raskell.io/tags/programming-languages.md): Languages, type systems, compilers, and how executable intent gets written down.

## Narrower topics

- [Pingora](https://raskell.io/tags/pingora.md): Cloudflare's Rust framework for building proxies, the base of Zentinel.

## Articles

- [Almost Irrelevant: Choosing a Language When Agents Write the Code](https://raskell.io/articles/almost-irrelevant.md) (2026-11-19): When agents write most of the code, the language matters less than it did, but not nothing. What Rust, Go, Elixir and Haskell still buy you.
- [Three Parts and No Brain](https://raskell.io/articles/three-parts-and-no-brain.md) (2026-11-05): What a chess program is made of, and how far a hand-written one gets against the computer opponent on lichess, before any learning starts.
- [Shiioo, Re-imagined, and the Home AI Lab It Runs On](https://raskell.io/articles/shiioo-reimagined-and-a-home-ai-lab.md) (2026-10-30): How I re-imagined Shiioo with what 2026 taught me about agent systems, and why my local setup moves to a Mac Studio and DGX Sparks.
- [The Engine Plays Itself](https://raskell.io/articles/the-engine-plays-itself.md) (2026-10-28): Self-play as reinforcement learning: the engine makes its own training data, a network learns to predict the outcome, and one unfitted constant cost 176 Elo.
- [An Evaluation You Can Learn](https://raskell.io/articles/an-evaluation-you-can-learn.md) (2026-10-27): NNUE from scratch: a piece-square table with a hidden layer, updated two rows at a time, quantised to integers, fast enough for a million calls a second.
- [After PHP Gate: A Blueprint for the Static Web](https://raskell.io/articles/a-blueprint-for-the-static-web.md) (2026-10-26): Last week's PHP flaws reached every PHP installation serving web requests. My blueprint for sites and apps that run no code per request at all.
- [Learning to Play](https://raskell.io/articles/learning-to-play.md) (2026-10-25): A chess prodigy's handbook, three old games and one laptop: rebuilding the ideas behind game-playing AI in Rust for a browser on my phone, and measuring them.
- [CRDTs in Practice: What the Papers Do Not Tell You](https://raskell.io/articles/crdts-in-practice-what-the-papers-dont-tell-you.md) (2026-04-16): The guarantees of CRDTs hold. What building Conflux taught me about the rest: clock drift, semantic conflicts, garbage, and schema change.
- [Why We Built a Haskell Package Manager in Rust](https://raskell.io/articles/why-we-built-a-haskell-package-manager-in-rust.md) (2026-04-13): hx is a fast, opinionated Haskell toolchain built in Rust, following the playbook astral.sh used to modernize Python.
- [What Zentinel Is Really Optimizing For](https://raskell.io/articles/what-zentinel-is-really-optimizing-for.md) (2026-03-22): Every major proxy was a product of its time. Zentinel is built for this one: safety, operability, and the operator's ability to sleep.
- [How I Work These Days](https://raskell.io/articles/how-i-work-these-days.md) (2026-03-15): From Kaggle in 2020 to coding agents in late 2025. The shift that changed how I build and why my routine finally feels right.
- [Archipelag.io Is in Open Beta: Here's Why I Built It](https://raskell.io/articles/archipelag-io-distributed-compute-from-mining-rigs-to-open-beta.md) (2026-03-13): From watching Ethereum miners in 2016 to building a decentralized compute network in open beta. Architecture, conviction, and the long road.
- [How AI Makes Bare Metal Viable Again](https://raskell.io/articles/how-ai-makes-bare-metal-viable-again.md) (2026-03-08): I migrated two production apps from Kubernetes to a single Hetzner box. The missing piece was not the hardware.
- [Edge Systems Are the New Backend](https://raskell.io/articles/edge-systems-are-the-new-backend.md) (2026-02-11): Auth, policy, and business logic are migrating to the edge. The traditional backend is becoming a persistence layer.
- [Mise ate my Makefile](https://raskell.io/articles/mise-ate-my-makefile.md) (2025-12-14): Mise replaced Make, asdf, and a pile of shell scripts with a single TOML file per project. Here is why it stuck.

## Notes

- [Rattle: proofs for when models write the code](https://raskell.io/notes/rattle.md) (2026-12-19): Anthropic released Rattle, a Rust-like language whose programs are proved correct down to the x86 bytes. A bet I recognise, taken much further.

## Projects

- [Aqueduct](https://github.com/raskell-io/aqueduct): A durable execution engine in Rust, built for the procedures agents write and people approve. Every step is journaled before it counts, so a run survives crashes, restarts and week…
- [Arcanist](https://arcanist.sh): Haskell tooling for the age of AI-authored code. hx is a fast package and project manager written in Rust, and bhc is a compiler built to check everything it can. With a registry t…
- [Awesomeify](https://github.com/raskell-io/awesomeify): Index GitHub repos and generate static awesome-list sites.
- [Conflux](https://github.com/raskell-io/conflux): Schema-aware config state coordination. Multiple writers, deterministic merge, git milestones. A CRDT document engine with pluggable storage backends (SQLite, PostgreSQL, DynamoDB)…
- [Cyanea](https://cyanea.bio): Bioinformatics notebooks that actually re-run. Write, run, and share analyses that execute in your browser on WebAssembly, with nothing to install. Every notebook, dataset, and out…
- [Hotaru](https://hotaru.raskell.io): Simulated neuron cultures on a 60-electrode array play Pong in your browser, as in the DishBrain experiment. Feedback for hits and misses alone did not make them better. Input that…
- [Humankind](https://humankind.plus): Human continuity platform for preserving presence across generations. Humankind helps people build a living archive of voice, stories, memories, values, and relational warmth so th…
- [Kishi](https://kishi.raskell.io): Chess, shogi and Go against engines written in Rust and compiled to WebAssembly. They play in the browser on your own device, offline, from novice to full strength, on a quiet boar…
- [Paw & Claw](https://pawandclaw.raskell.io): A turn-based strategy game in the spirit of Advance Wars, fought by woodland armies. Raccoons, badgers, lions, red pandas, and moles fight over every thicket and creek. Built in Ru…
- [Rainbow River](https://rainbowriver.raskell.io): A fishing game in the style of the 32-bit handhelds, inspired by The Legend of the River King. Walk the river, read the water, and fill a fish log of hand-drawn species. Written in…
- [Sango](https://sango.raskell.io): Edge diagnostics for the modern web. An operator-grade CLI that performs comprehensive endpoint analysis in a single command. TLS inspection, HTTP protocol detection (HTTP/1.1, HTT…
- [Shiioo](https://shiioo.raskell.io): A virtual company of AI agents on your Mac, run from your phone. Claude Code, Codex and local models work in their own branches; a rules file decides what they may do alone, the re…
- [Terrarium](https://terrarium.raskell.io): A societal simulation engine where LLM-powered agents form emergent civilizations. Each agent has a personality, needs, memories, and beliefs that can be wrong. You set the rules o…
- [Ushio](https://github.com/raskell-io/ushio): Deterministic edge traffic replay for understanding WAF and proxy behavior. Capture traffic as HAR files, rewrite URLs for staging/production comparison, mutate headers, strip cook…
- [Vela](https://vela.raskell.io): No-downtime app deployment on bare metal. One binary. No containers. A self-hosted PaaS alternative to Heroku, Fly.io, Coolify, and Kamal. Built in Rust with zero-downtime deploys …
- [WASM-AD](https://wasmad.raskell.io): A fantasy console standard with 32-bit handheld hardware: tile layers, sprites, palettes, and save RAM, memory-mapped inside the cartridge. A cartridge is a single WebAssembly modu…
- [Zentinel](https://zentinelproxy.io): Security-first reverse proxy built to guard the free web. Rust on Cloudflare's Pingora, explicit configuration over hidden defaults, and WAF, auth and other policy in isolated agen…
- [broodwar.live](https://broodwar.live): The community platform for StarCraft: Brood War competitive play, a basketball-reference.com for Brood War. Profiles for 150 pro players in English and Korean, build orders for eve…
- [coconutOS](https://github.com/coconut-os/coconutOS): A hard shell for AI inference. A Rust microkernel that makes GPU isolation a kernel primitive: every model runs in its own shard with its own page tables, VRAM partition and capabi…
- [hx](https://arcanist.sh/hx/): The Haskell toolchain in one fast binary. hx installs GHC and Cabal, builds, tests, formats and lints your code, pins every dependency by hash, and publishes your packages. Written…
- [robogym](https://github.com/raskell-io/robogym): Rust/Bevy PWA for training robotic agents. Democratizing robotics through browser-based simulation.

## Reading

- [Programming WebAssembly with Rust](https://raskell.io/reading/#programming-webassembly-with-rust) (Kevin Hoffman, read): WebAssembly from the raw text format up to Rust modules that run in the browser and beyond it.
- [Rust Web Programming](https://raskell.io/reading/#rust-web-programming) (Maxwell Flitton, read): Building web applications and services in Rust, from routing and databases to authentication and deployment.
- [Programming Rust](https://raskell.io/reading/#programming-rust) (Jim Blandy, Jason Orendorff, and Leonora F. S. Tindall, read): Rust for systems programmers: ownership, borrowing, traits, concurrency, and unsafe code, explained in depth.
