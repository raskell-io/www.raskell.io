---
title: "Compilers"
kind: topic
topic_kind: concept
url: https://raskell.io/tags/compilers/
graph_id: t:compilers
broader: [programming-languages]
narrower: [bhc, meaning-engine, semantic-artifact]
source: https://raskell.io/map.json
license: https://creativecommons.org/licenses/by/4.0/
---

# Compilers

Turning programs into other programs: parsers, interpreters, type checkers, and code generation.

## Broader topics

- [Programming languages](https://raskell.io/tags/programming-languages.md): Languages, type systems, compilers, and how executable intent gets written down.

## Narrower topics

- [bhc](https://raskell.io/tags/bhc.md): The Basel Haskell Compiler, a clean-slate Haskell compiler written in Rust that checks everything it can, part of Arcanist.
- [Meaning engine](https://raskell.io/tags/meaning-engine.md): What compilers and runtimes become around semantic artifacts: machines that elaborate an intent, verify it, plan and lower it to code, execute it, and explain what they did.
- [Semantic artifact](https://raskell.io/tags/semantic-artifact.md): The unit of software when machines write the code: an intent-first, typed, content-addressed definition that can be verified and explained, of which source code is only one rendering.

## Articles

- [The Spec the Agent Does Not Write](https://raskell.io/articles/the-spec-the-agent-does-not-write.md) (2026-12-02): Two lunches with the founders of mynatix, a Basel compiler startup, on why compilers matter again when agents write the code: for speed, and for proof.
- [The Proof You Only Have to Write Once](https://raskell.io/articles/the-proof-you-only-have-to-write-once.md) (2026-06-19): Generation is cheap, so verification is the bottleneck — and we throw the verification away every time. What if a proof, once written, could be named, shared, and vouched for? A content-addressed commons for verified Haskell, and the move I left for after the semantic-artifact trilogy.
- [The Field Exists Now](https://raskell.io/articles/the-field-exists-now.md) (2026-05-22): Alasdair Allan's agentlanguages.dev catalogue turns AI-oriented programming languages from a loose set of experiments into a field with camps, disagreements, and testable claims.
- [The Last Programming Language Might Not Be for Humans](https://raskell.io/articles/what-programming-languages-become-when-ai-writes-the-code.md) (2026-04-11): Three futures for programming languages as AI becomes the primary author of code, and why I bet on Haskell.
- [All beginning is Haskell: what the language teaches you](https://raskell.io/articles/all-beginning-is-haskell.md) (2023-03-06): Haskell is a purely functional language built on lambda calculus and type theory. What it teaches: types as design, explicit effects, programs as pipelines.

## Notes

- [Rattle: proofs for when models write the code](https://raskell.io/notes/rattle.md) (2026-12-19): Anthropic released Rattle, a Rust-like language whose programs are proved correct down to the x86 bytes. A bet I recognise, taken much further.
- [Harness types in the compiler](https://raskell.io/notes/harness-types-in-the-compiler.md) (2026-11-20): NVIDIA's NOOA makes an agent a Python object with typed contracts. A language that enforces types could make the harness a compiler primitive. An open question.

## Projects

- [Arcanist](https://arcanist.sh): Haskell tooling for the age of AI-authored code. hx is a fast package and project manager written in Rust, and bhc is a compiler built to check everything it can. With a registry t…

## Reading

- [Structure and Interpretation of Computer Programs](https://raskell.io/reading/#structure-and-interpretation-of-computer-programs) (Harold Abelson and Gerald Jay Sussman, with Julie Sussman, backlog): MIT's introduction to programming through Scheme: abstraction with procedures and data, state, streams, and interpreters and compilers written in the language they interpret.
- [Structure and Interpretation of Computer Programs](https://raskell.io/reading/#sicp) (Harold Abelson, Gerald Jay Sussman, and Julie Sussman, set-aside): The classic MIT course on programming as abstraction, built in Scheme, up to writing interpreters and compilers.
- [Crafting Interpreters](https://raskell.io/reading/#crafting-interpreters) (Robert Nystrom, read): Two complete interpreters for one small language, a tree-walker in Java and a bytecode virtual machine in C.
