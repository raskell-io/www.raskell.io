---
title: "Inference"
kind: topic
topic_kind: concept
url: https://raskell.io/tags/inference/
graph_id: t:inference
broader: [ai-platforms]
narrower: [gpus, inference-as-a-utility]
source: https://raskell.io/map.json
license: https://creativecommons.org/licenses/by/4.0/
---

# Inference

Running models in production: routing, cost, hardware, and inference as a metered utility.

## Broader topics

- [AI platforms](https://raskell.io/tags/ai-platforms.md): The shared foundation an organisation builds AI on: model gateways, agent runtimes, governance, observability, and the operating model around them.

## Narrower topics

- [GPUs](https://raskell.io/tags/gpus.md): GPUs as the computer: memory shape, partitioning, and the hardware under inference.
- [Inference as a utility](https://raskell.io/tags/inference-as-a-utility.md): Inference treated as a utility like electricity or water: consumed continuously, metered per unit, and backed by heavy physical infrastructure, so that its economics follow chips, energy, and supply chains more than software.

## Articles

- [Shiioo, Re-imagined, and the Home AI Lab It Runs On](https://raskell.io/articles/shiioo-reimagined-and-a-home-ai-lab.md) (2026-10-30): How I re-imagined Shiioo with what 2026 taught me about agent systems, and why my local setup moves to a Mac Studio and DGX Sparks.
- [The Model Is a Dependency](https://raskell.io/articles/the-model-is-a-dependency.md) (2026-07-09): Every layer of the harness has existed to put the right tokens in front of one hardcoded model string. This post pulls that string out and makes the model a dependency: why you route a cheap model for easy turns and a strong one for hard turns, what a fallback looks like when a provider is down, and why 'models are commodities' is a claim about your architecture before it is a claim about the market. Part seven of The Agent Platform Handbook.
- [Brain Emulation, Read as an Infrastructure Problem](https://raskell.io/articles/brain-emulation-as-an-infrastructure-problem.md) (2026-06-28): An MIT thesis argues brain emulation has crossed into engineering. Read as infrastructure, the numbers describe a workload your AI cluster was not built for.
- [The Economics of Inference](https://raskell.io/articles/the-economics-of-inference.md) (2026-04-22): Inference tokens are not API calls. They are a metered resource that is consumed, generates value, and correlates with power draw. The economics of the post-AI world look less like software and more like water, electricity, and gas.
- [What Comes After the Last Programming Language](https://raskell.io/articles/what-comes-after-the-last-programming-language.md) (2026-04-19): If AI generates machine code directly, why are we still running operating systems designed for humans? The answer might be an inference-native OS.
- [Archipelag.io Is in Open Beta: Here's Why I Built It](https://raskell.io/articles/archipelag-io-distributed-compute-from-mining-rigs-to-open-beta.md) (2026-03-13): From watching Ethereum miners in 2016 to building a decentralized compute network in open beta. Architecture, conviction, and the long road.

## Notes

- [Context is cheaper than exploration](https://raskell.io/notes/context-is-cheaper-than-exploration.md) (2026-11-03): An agent without context explores, and every agent pays for the same exploration again. Computing a fact once for every agent is a cache for a company.
- [The window before the utility](https://raskell.io/notes/the-window-before-the-utility.md) (2026-10-25): Tokens will be a metered utility and AI as ordinary as electricity. Until then, learning to use it well is an advantage that will not come around again.
- [Opus 5.5 is the best Opus since 4.5](https://raskell.io/notes/opus-5-5-is-the-best-opus-since-4-5.md) (2026-10-24): A month in, Claude Opus 5.5 feels like the next milestone after Opus 4.5: the same jump in what Claude Code can carry, now faster and cheaper per task.
- [A model gateway is a reverse proxy](https://raskell.io/notes/a-model-gateway-is-a-reverse-proxy.md) (2026-10-17): Routing, fallback, metering, and policy for model calls are the problems edge proxies solved for HTTP. The vocabulary carries over almost unchanged.

## Projects

- [Archipelag.io](https://archipelag.io): Decentralized AI compute: AI jobs run on a network of community-operated GPU hosts. Jobs prefer nearby hosts and a preferred region, and every job records where it ran; strict regi…
- [coconutOS](https://github.com/coconut-os/coconutOS): A hard shell for AI inference. A Rust microkernel that makes GPU isolation a kernel primitive: every model runs in its own shard with its own page tables, VRAM partition and capabi…

## Reading

- [Build a Large Language Model (From Scratch)](https://raskell.io/reading/#build-a-large-language-model) (Sebastian Raschka, backlog): Building a GPT-style language model step by step in PyTorch, from tokens and attention to pretraining and fine-tuning.
