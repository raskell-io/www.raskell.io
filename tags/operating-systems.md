---
title: "Operating systems"
kind: topic
topic_kind: domain
url: https://raskell.io/tags/operating-systems/
graph_id: t:operating-systems
narrower: [linux, openbsd]
source: https://raskell.io/map.json
license: https://creativecommons.org/licenses/by/4.0/
---

# Operating systems

Kernels, virtualisation, and the layer between hardware and everything else, from BSD to inference-native designs.

## Narrower topics

- [Linux](https://raskell.io/tags/linux.md): Linux distributions and system administration, Void Linux in particular.
- [OpenBSD](https://raskell.io/tags/openbsd.md): OpenBSD and the BSD approach to correctness and simplicity.

## Articles

- [What Comes After the Last Programming Language](https://raskell.io/articles/what-comes-after-the-last-programming-language.md) (2026-04-19): If AI generates machine code directly, why are we still running operating systems designed for humans? The answer might be an inference-native OS.
- [Freeing disk space on Void Linux: cache, orphans, kernels](https://raskell.io/articles/disk-space-void-linux-maintenance.md) (2024-05-01): Three commands took my Void Linux root partition from 85 to 33 percent full: xbps-remove -O for the cache, -o for orphans, and vkpurge for old kernels.
- [My OpenBSD journey: Getting it virtualized with libvirt (1)](https://raskell.io/articles/my-openbsd-journey-getting-it-virtualized-with-libvirt-1.md) (2023-02-06): A step-by-step guide to running OpenBSD in a libvirt virtual machine on Void Linux, without needing VirtualBox or VMWare. Part 1 of my OpenBSD journey.

## Projects

- [coconutOS](https://github.com/coconut-os/coconutOS): A hard shell for AI inference. A Rust microkernel that makes GPU isolation a kernel primitive: every model runs in its own shard with its own page tables, VRAM partition and capabi…
