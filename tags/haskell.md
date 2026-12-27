---
title: "Haskell"
kind: topic
topic_kind: technology
url: https://raskell.io/tags/haskell/
graph_id: t:haskell
broader: [programming-languages]
narrower: [arcanist]
source: https://raskell.io/map.json
license: https://creativecommons.org/licenses/by/4.0/
---

# Haskell

The language that shaped how I think about types, effects, and correctness.

## Broader topics

- [Programming languages](https://raskell.io/tags/programming-languages.md): Languages, type systems, compilers, and how executable intent gets written down.

## Narrower topics

- [Arcanist](https://raskell.io/tags/arcanist.md): Haskell tooling for code that agents write: the hx package manager, the bhc compiler, and a registry that records what has been verified, at arcanist.sh.

## Articles

- [Haskell, Lean and the Missing Rappen](https://raskell.io/articles/haskell-lean-and-the-missing-rappen.md) (2026-12-28): One small program in Haskell and in Lean: what each compiler catches, what neither can, and why I still bet on Haskell now that models write proofs.
- [Almost Irrelevant: Choosing a Language When Agents Write the Code](https://raskell.io/articles/almost-irrelevant.md) (2026-11-19): When agents write most of the code, the language matters less than it did, but not nothing. What Rust, Go, Elixir and Haskell still buy you.
- [The Proof You Only Have to Write Once](https://raskell.io/articles/the-proof-you-only-have-to-write-once.md) (2026-06-19): Generation is cheap, so verification is the bottleneck — and we throw the verification away every time. What if a proof, once written, could be named, shared, and vouched for? A content-addressed commons for verified Haskell, and the move I left for after the semantic-artifact trilogy.
- [The Field Exists Now](https://raskell.io/articles/the-field-exists-now.md) (2026-05-22): Alasdair Allan's agentlanguages.dev catalogue turns AI-oriented programming languages from a loose set of experiments into a field with camps, disagreements, and testable claims.
- [Source Code Is the New Assembly](https://raskell.io/articles/semantic-artifacts-and-meaning-engines.md) (2026-05-07): Closing the trilogy. The artifact you author is no longer source code. It is a typed, verifiable object that carries meaning. Code becomes a lowering target.
- [Why We Built a Haskell Package Manager in Rust](https://raskell.io/articles/why-we-built-a-haskell-package-manager-in-rust.md) (2026-04-13): hx is a fast, opinionated Haskell toolchain built in Rust, following the playbook astral.sh used to modernize Python.
- [The Last Programming Language Might Not Be for Humans](https://raskell.io/articles/what-programming-languages-become-when-ai-writes-the-code.md) (2026-04-11): Three futures for programming languages as AI becomes the primary author of code, and why I bet on Haskell.
- [All beginning is Haskell: what the language teaches you](https://raskell.io/articles/all-beginning-is-haskell.md) (2023-03-06): Haskell is a purely functional language built on lambda calculus and type theory. What it teaches: types as design, explicit effects, programs as pipelines.

## Notes

- [Unison, a language from the future](https://raskell.io/notes/unison.md) (2026-12-11): Unison names every definition by the hash of its syntax tree. I liked the scale and ambition of that idea when I tried it, and I still do.
- [Programming languages are languages](https://raskell.io/notes/programming-languages-are-languages.md) (2026-12-11): Python and Ruby wrote code for people, Haskell and Elixir said more with less, and a terminal full of monospaced symbols has always looked beautiful to me.
- [The H in raskell](https://raskell.io/notes/the-h-in-raskell.md) (2026-12-07): Why Haskell is in the name of this site: the ideas I took from it, why they matter more now that agents write code, and the tools I am building for it.
- [Harness types in the compiler](https://raskell.io/notes/harness-types-in-the-compiler.md) (2026-11-20): NVIDIA's NOOA makes an agent a Python object with typed contracts. A language that enforces types could make the harness a compiler primitive. An open question.

## Projects

- [Arcanist](https://arcanist.sh): Haskell tooling for the age of AI-authored code. hx is a fast package and project manager written in Rust, and bhc is a compiler built to check everything it can. With a registry t…
- [bhc](https://arcanist.sh/bhc/): The Basel Haskell Compiler, a clean-slate compiler for the Haskell you already write. Written in Rust, it compiles to native code through LLVM and to WebAssembly, with a runtime pr…
- [hx](https://arcanist.sh/hx/): The Haskell toolchain in one fast binary. hx installs GHC and Cabal, builds, tests, formats and lints your code, pins every dependency by hash, and publishes your packages. Written…
