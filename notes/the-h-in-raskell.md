---
title: "The H in raskell"
url: https://raskell.io/notes/the-h-in-raskell/
author: Raffael Schneider
date: 2026-12-07
description: "Why Haskell is in the name of this site: the ideas I took from it, why they matter more now that agents write code, and the tools I am building for it."
tags: [haskell, programming-languages, type-systems, bhc, meta]
---

# The H in raskell

The name of this site is rascal × Haskell × Raffael. The rascal is [the tanuki](https://raskell.io/mascot/), and Raffael is me. This note is about the middle word.

I came to Haskell through mathematics. Someone told me there was a programming language built on lambda calculus and type theory, where the mathematics is the structure and not the decoration, and I wanted to see it. Haskell was not the first language I learned. It was the first one that changed how I think about all the others, and I write far more Rust than Haskell today. The long version is [All beginning is Haskell](https://raskell.io/articles/all-beginning-is-haskell/).

Three ideas from it go into everything I build:

- **Make illegal states unrepresentable.** If a closed account cannot receive interest, the type of the account should make the mistake impossible to write, so nobody has to remember the rule.
- **Put effects in the signature.** A function that can fail, or that talks to the outside world, says so in its type. Rust's `Result` is the same lesson.
- **Think in transformations.** A program is a composition of steps from one shape of data to another, and a lot of state is a fold over a stream of events.

These ideas have become more useful since agents started writing most of the code. A model writes plausible code in seconds, and plausible code is often wrong, so the scarce work has moved from writing code to knowing that it is correct. A compiler that checks the types is a reviewer that never tires. [Almost Irrelevant](https://raskell.io/articles/almost-irrelevant/) makes that argument in full.

So I build for it. [hx](https://arcanist.sh/hx/) is a toolchain for Haskell, written in Rust, so that starting a Haskell project is as quick as starting a Rust one. [bhc](https://arcanist.sh/bhc/), the Basel Haskell Compiler, is a new compiler for the same language, also in Rust, with a runtime you choose per build. It is at version 0.2 and compiles all 221 modules of Pandoc. Both live at [arcanist.sh](https://arcanist.sh/).
