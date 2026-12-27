---
title: "Formal methods"
kind: topic
topic_kind: concept
url: https://raskell.io/tags/formal-methods/
graph_id: t:formal-methods
broader: [programming-languages]
narrower: [lean, type-systems]
source: https://raskell.io/map.json
license: https://creativecommons.org/licenses/by/4.0/
---

# Formal methods

Proofs, verification, and types as specifications, especially once machines write the code.

## Broader topics

- [Programming languages](https://raskell.io/tags/programming-languages.md): Languages, type systems, compilers, and how executable intent gets written down.

## Narrower topics

- [Lean](https://raskell.io/tags/lean.md): A functional programming language and proof assistant with a small trusted kernel: statements are types, proofs are programs, and a specification can be checked.
- [Type systems](https://raskell.io/tags/type-systems.md): Types as a cheap, mechanical proof that code does what it says, and why they matter more once machines write the code.

## Articles

- [Haskell, Lean and the Missing Rappen](https://raskell.io/articles/haskell-lean-and-the-missing-rappen.md) (2026-12-28): One small program in Haskell and in Lean: what each compiler catches, what neither can, and why I still bet on Haskell now that models write proofs.
- [The Spec the Agent Does Not Write](https://raskell.io/articles/the-spec-the-agent-does-not-write.md) (2026-12-02): Two lunches with the founders of mynatix, a Basel compiler startup, on why compilers matter again when agents write the code: for speed, and for proof.
- [The Proof You Only Have to Write Once](https://raskell.io/articles/the-proof-you-only-have-to-write-once.md) (2026-06-19): Generation is cheap, so verification is the bottleneck — and we throw the verification away every time. What if a proof, once written, could be named, shared, and vouched for? A content-addressed commons for verified Haskell, and the move I left for after the semantic-artifact trilogy.
- [The Field Exists Now](https://raskell.io/articles/the-field-exists-now.md) (2026-05-22): Alasdair Allan's agentlanguages.dev catalogue turns AI-oriented programming languages from a loose set of experiments into a field with camps, disagreements, and testable claims.
- [Source Code Is the New Assembly](https://raskell.io/articles/semantic-artifacts-and-meaning-engines.md) (2026-05-07): Closing the trilogy. The artifact you author is no longer source code. It is a typed, verifiable object that carries meaning. Code becomes a lowering target.
- [The Last Programming Language Might Not Be for Humans](https://raskell.io/articles/what-programming-languages-become-when-ai-writes-the-code.md) (2026-04-11): Three futures for programming languages as AI becomes the primary author of code, and why I bet on Haskell.

## Notes

- [Rattle: proofs for when models write the code](https://raskell.io/notes/rattle.md) (2026-12-19): Anthropic released Rattle, a Rust-like language whose programs are proved correct down to the x86 bytes. A bet I recognise, taken much further.
- [Trust is earned by sameness](https://raskell.io/notes/trust-is-earned-by-sameness.md) (2026-11-12): Banks, procedures and compilers are trusted for sameness: consistency over time, integrity throughout. When machines write the procedures, it has to be shown.

## Projects

- [bhc](https://arcanist.sh/bhc/): The Basel Haskell Compiler, a clean-slate compiler for the Haskell you already write. Written in Rust, it compiles to native code through LLVM and to WebAssembly, with a runtime pr…

## Reading

- [Gödel, Escher, Bach](https://raskell.io/reading/#godel-escher-bach) (Douglas R. Hofstadter, backlog): How meaning and a self can arise from meaningless symbols, through Gödel's incompleteness, Escher's drawings, and Bach's fugues.
