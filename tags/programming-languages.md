---
title: "Programming languages"
kind: topic
topic_kind: domain
url: https://raskell.io/tags/programming-languages/
graph_id: t:programming-languages
broader: [linguistics]
narrower: [abstraction, compilers, constructed-languages, content-addressing, elixir, formal-methods, golang, haskell, rust, type-systems, typescript]
source: https://raskell.io/map.json
license: https://creativecommons.org/licenses/by/4.0/
---

# Programming languages

Languages, type systems, compilers, and how executable intent gets written down.

## Broader topics

- [Linguistics](https://raskell.io/tags/linguistics.md): How human language works: grammar, meaning and culture, how languages differ and change, and what the languages we write for machines borrow from them.

## Narrower topics

- [Abstraction](https://raskell.io/tags/abstraction.md): Layers that let people stop thinking about the layer below, from assembly and programming languages to orchestrators and agents, and how each new layer becomes the ground for the next.
- [Compilers](https://raskell.io/tags/compilers.md): Turning programs into other programs: parsers, interpreters, type checkers, and code generation.
- [Constructed languages](https://raskell.io/tags/constructed-languages.md): Languages designed on purpose rather than grown, from Esperanto and Toki Pona to the formal languages of logic and code, and what their design says about language itself.
- [Content addressing](https://raskell.io/tags/content-addressing.md): Naming a thing by a hash of what it is rather than by where it lives: Git objects, Unison definitions, and a commons of code that is verified once.
- [Elixir](https://raskell.io/tags/elixir.md): Elixir, Phoenix, and the BEAM for the long-running, fault-tolerant parts.
- [Formal methods](https://raskell.io/tags/formal-methods.md): Proofs, verification, and types as specifications, especially once machines write the code.
- [Go](https://raskell.io/tags/golang.md): Go, the plain and readable language for services that many teams share.
- [Haskell](https://raskell.io/tags/haskell.md): The language that shaped how I think about types, effects, and correctness.
- [Rust](https://raskell.io/tags/rust.md): The systems language most of the projects here are written in.
- [Type systems](https://raskell.io/tags/type-systems.md): Types as a cheap, mechanical proof that code does what it says, and why they matter more once machines write the code.
- [TypeScript](https://raskell.io/tags/typescript.md): TypeScript on Bun, the language of the Agent Platform Handbook code.

## Articles

- [Almost Irrelevant: Choosing a Language When Agents Write the Code](https://raskell.io/articles/almost-irrelevant.md) (2026-11-19): When agents write most of the code, the language matters less than it did, but not nothing. What Rust, Go, Elixir and Haskell still buy you.
- [The Proof You Only Have to Write Once](https://raskell.io/articles/the-proof-you-only-have-to-write-once.md) (2026-06-19): Generation is cheap, so verification is the bottleneck — and we throw the verification away every time. What if a proof, once written, could be named, shared, and vouched for? A content-addressed commons for verified Haskell, and the move I left for after the semantic-artifact trilogy.
- [The Field Exists Now](https://raskell.io/articles/the-field-exists-now.md) (2026-05-22): Alasdair Allan's agentlanguages.dev catalogue turns AI-oriented programming languages from a loose set of experiments into a field with camps, disagreements, and testable claims.
- [What Comes After the Last Programming Language](https://raskell.io/articles/what-comes-after-the-last-programming-language.md) (2026-04-19): If AI generates machine code directly, why are we still running operating systems designed for humans? The answer might be an inference-native OS.
- [Why We Built a Haskell Package Manager in Rust](https://raskell.io/articles/why-we-built-a-haskell-package-manager-in-rust.md) (2026-04-13): hx is a fast, opinionated Haskell toolchain built in Rust, following the playbook astral.sh used to modernize Python.
- [The Last Programming Language Might Not Be for Humans](https://raskell.io/articles/what-programming-languages-become-when-ai-writes-the-code.md) (2026-04-11): Three futures for programming languages as AI becomes the primary author of code, and why I bet on Haskell.
- [All beginning is Haskell: what the language teaches you](https://raskell.io/articles/all-beginning-is-haskell.md) (2023-03-06): Haskell is a purely functional language built on lambda calculus and type theory. What it teaches: types as design, explicit effects, programs as pipelines.

## Notes

- [Rattle: proofs for when models write the code](https://raskell.io/notes/rattle.md) (2026-12-19): Anthropic released Rattle, a Rust-like language whose programs are proved correct down to the x86 bytes. A bet I recognise, taken much further.
- [Unison, a language from the future](https://raskell.io/notes/unison.md) (2026-12-11): Unison names every definition by the hash of its syntax tree. I liked the scale and ambition of that idea when I tried it, and I still do.
- [Programming languages are languages](https://raskell.io/notes/programming-languages-are-languages.md) (2026-12-11): Python and Ruby wrote code for people, Haskell and Elixir said more with less, and a terminal full of monospaced symbols has always looked beautiful to me.
- [What I use](https://raskell.io/notes/what-i-use.md) (2026-12-10): From a shelf of ThinkPads and a Debian CD to a Mac I never leave the house without: the machines, editors, keyboards, and languages I use.
- [The H in raskell](https://raskell.io/notes/the-h-in-raskell.md) (2026-12-07): Why Haskell is in the name of this site: the ideas I took from it, why they matter more now that agents write code, and the tools I am building for it.

## Projects

- [Arcanist](https://arcanist.sh): Haskell tooling for the age of AI-authored code. hx is a fast package and project manager written in Rust, and bhc is a compiler built to check everything it can. With a registry t…
- [Refrakt](https://refrakt.raskell.io): A convention-first web framework for Gleam. Productive like Phoenix, explicit like Gleam, composable with Wisp and Lustre. Full-stack code generation, CRUD scaffolding, and a batte…
- [bhc](https://arcanist.sh/bhc/): The Basel Haskell Compiler, a clean-slate compiler for the Haskell you already write. Written in Rust, it compiles to native code through LLVM and to WebAssembly, with a runtime pr…
- [hx](https://arcanist.sh/hx/): The Haskell toolchain in one fast binary. hx installs GHC and Cabal, builds, tests, formats and lints your code, pins every dependency by hash, and publishes your packages. Written…

## Reading

- [Structure and Interpretation of Computer Programs](https://raskell.io/reading/#structure-and-interpretation-of-computer-programs) (Harold Abelson and Gerald Jay Sussman, with Julie Sussman, backlog): MIT's introduction to programming through Scheme: abstraction with procedures and data, state, streams, and interpreters and compilers written in the language they interpret.
- [Programming Rust](https://raskell.io/reading/#programming-rust) (Jim Blandy, Jason Orendorff, and Leonora F. S. Tindall, read): Rust for systems programmers: ownership, borrowing, traits, concurrency, and unsafe code, explained in depth.
