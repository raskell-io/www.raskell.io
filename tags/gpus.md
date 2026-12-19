---
title: "GPUs"
kind: topic
topic_kind: technology
url: https://raskell.io/tags/gpus/
graph_id: t:gpus
broader: [inference, semiconductors]
narrower: [nvidia]
source: https://raskell.io/map.json
license: https://creativecommons.org/licenses/by/4.0/
---

# GPUs

GPUs as the computer: memory shape, partitioning, and the hardware under inference.

## Broader topics

- [Inference](https://raskell.io/tags/inference.md): Running models in production: routing, cost, hardware, and inference as a metered utility.
- [Semiconductors](https://raskell.io/tags/semiconductors.md): Chips and the factories that make them: fabrication, the few companies and places that can do it, and why nations compete for them.

## Narrower topics

- [Nvidia](https://raskell.io/tags/nvidia.md): Nvidia, the company whose GPUs and software stack most AI is trained and run on: its chips, systems, and place in the industry.

## Articles

- [Shiioo, Re-imagined, and the Home AI Lab It Runs On](https://raskell.io/articles/shiioo-reimagined-and-a-home-ai-lab.md) (2026-10-30): How I re-imagined Shiioo with what 2026 taught me about agent systems, and why my local setup moves to a Mac Studio and DGX Sparks.
- [Brain Emulation, Read as an Infrastructure Problem](https://raskell.io/articles/brain-emulation-as-an-infrastructure-problem.md) (2026-06-28): An MIT thesis argues brain emulation has crossed into engineering. Read as infrastructure, the numbers describe a workload your AI cluster was not built for.
- [The Economics of Inference](https://raskell.io/articles/the-economics-of-inference.md) (2026-04-22): Inference tokens are not API calls. They are a metered resource that is consumed, generates value, and correlates with power draw. The economics of the post-AI world look less like software and more like water, electricity, and gas.
- [What Comes After the Last Programming Language](https://raskell.io/articles/what-comes-after-the-last-programming-language.md) (2026-04-19): If AI generates machine code directly, why are we still running operating systems designed for humans? The answer might be an inference-native OS.

## Projects

- [coconutOS](https://github.com/coconut-os/coconutOS): A hard shell for AI inference. A Rust microkernel that makes GPU isolation a kernel primitive: every model runs in its own shard with its own page tables, VRAM partition and capabi…

## Reading

- [Situational Awareness](https://raskell.io/reading/#situational-awareness) (Leopold Aschenbrenner, backlog): An essay series arguing that AGI may arrive by 2027 and set off a national-security race for superintelligence.
- [The Thinking Machine](https://raskell.io/reading/#the-thinking-machine) (Stephen Witt, next): Jensen Huang and how Nvidia bet the company on the chips that made modern AI possible.
- [From Worm to Human: Scaling Brain Emulation](https://raskell.io/reading/#from-worm-to-human) (Isaak Freeman, read): A thesis that treats brain emulation as an engineering programme, and whose numbers read like a capacity plan.
