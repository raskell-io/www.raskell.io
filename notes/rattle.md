---
title: "Rattle: proofs for when models write the code"
url: https://raskell.io/notes/rattle/
author: Raffael Schneider
date: 2026-12-19
revisions:
  - date: 2026-12-19
    note: "Written two days after the release."
description: "Anthropic released Rattle, a Rust-like language whose programs are proved correct down to the x86 bytes. A bet I recognise, taken much further."
tags: [anthropic, programming-languages, formal-methods, compilers, rust, ai-engineering]
---

# Rattle: proofs for when models write the code

On 17 December 2026 Anthropic published [Rattle](https://github.com/anthropics/rattle), a Rust-like, dependently typed
language. Its public history is one commit, "Initial release", by [Sujay Jayakar](https://github.com/antsujay). The README calls
it a research preview, not maintained and not open to contributions.

## What it is

A Rattle function carries `requires` and `ensures` contracts, written in AnTT, a proof assistant that ships in the same
repository. The README's example is a vector accessor without a bounds check, because every caller has to prove the index is in
range:

```rattle
#[total]
pub fn at(&self, index: usize) -> &T
    requires { index < length self.now }
    ensures { specs.IsAt self.now index result.now }
{
    unsafe { &*self.buffer.as_ptr().add(index) }
}
```

The proofs do not stop at the source. The compiler's intermediate representation has a formal semantics, and each backend has
to prove that it preserves it, down to an x86 Linux executable, checked against a formal model of the processor and the kernel.
The demos are large for a first release: a verified zlib that the README puts at about 1.5 times the speed of libdeflate, a
verified ray tracer, nearly all of Lean's Mathlib translated into AnTT, and the x86 model booting Linux.

The reason is stated plainly: the authors see formal verification as a critical technology for writing software *"when LLMs
write most code"*, and designed Rattle so that smarter models can take on more of the proofs.

![Code drawn like an iceberg. Above the line, a short readable function: what you review, the diff on your screen. Below it, four levels of ever less readable code: what you skim, the tests it wrote; what you scroll past, the packages it pulled in; what nobody opens, the generated files; what actually runs, the machine code. At the bottom: Who checks the rest?](https://raskell.io/rattle-code-below-the-surface.avif)

*What a person reviews, and what lies below it. Rattle's proofs are an attempt to check code all the way down to the machine code. The code in the picture is invented.*

## What it does not claim

The README is careful, and the limits are worth keeping next to the demos. The step from Rattle source to the intermediate
representation is trusted, not proved. The proofs end at a model of x86 and Linux, whose match with the real machine is tested.
AnTT itself is unverified and has known holes. Only x86-64 Linux is supported, and there is no package registry.

## Why I care

I bet on the same idea from the Haskell side. In
[The Last Programming Language Might Not Be for Humans](https://raskell.io/articles/what-programming-languages-become-when-ai-writes-the-code/)
I argued that when models write the code, a language has to be explicit enough for a machine to check, and
[bhc](https://arcanist.sh/bhc/), the compiler in [Arcanist](https://arcanist.sh), is built to check everything it can.
[The Spec the Agent Does Not Write](https://raskell.io/articles/the-spec-the-agent-does-not-write/) is about the other half: the
specification a person still owes.

Rattle takes that bet much further than I have, to proofs about the bytes the processor runs. The difference is the starting
point. Rattle asks for a new language and a proof for every contract; Arcanist keeps the Haskell people already write and checks
what its types can carry. One open question in Rattle's README is close to home: how to manage packages, with no registry yet.
Arcanist's registry exists to record what has been verified, so that nobody, human or model, verifies the same thing twice.

## References

- Anthropic, [Rattle](https://github.com/anthropics/rattle), GitHub repository, README, 17 December 2026. Apache 2.0; the code
  example above is from it.
