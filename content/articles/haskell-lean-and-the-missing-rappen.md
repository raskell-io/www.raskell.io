+++
title = "Haskell, Lean and the Missing Rappen"
date = 2026-12-28
draft = true
description = "One small program in Haskell and in Lean: what each compiler catches, what neither can, and why I still bet on Haskell now that models write proofs."

[taxonomies]
tags = ["haskell", "lean", "bhc", "formal-methods", "type-systems", "ai-engineering"]

[extra]
hero = "bleed"
cover = "covers/haskell-lean-and-the-missing-rappen.avif"
image = "haskell-lean-and-the-missing-rappen.avif"
author = "Raffael"
in_short = [
  "I wrote the same small program, splitting a restaurant bill, in Haskell and in Lean. The obvious version loses a Rappen, and the Haskell compiler has no objection. In Lean it cannot be proved.",
  "The theorem that the shares add up is also true when one guest pays for everyone. Saying what I meant took three theorems, and experts have the same trouble: an audit found 80 of 161 reference specifications in a Lean benchmark arguably wrong.",
  "Proofs are getting cheap to write. They still have to be kept up while the code changes, and they stop at the edge of what was specified.",
  "There are three good arguments against my bet on Haskell: cheap proofs, slow builds, and models that wrote worse Haskell than Java in the comparison I found.",
  "I stay, because types check the whole of a program and most of a program has no theorem worth stating. For the few functions that do, I want a Lean specification beside the Haskell.",
]
+++

Three people have dinner in Basel and the bill is 100 francs. An agent writes the function that splits it, in Rappen, the hundredth part of a franc:

```haskell
split :: Int -> Int -> [Int]
split total n = replicate n (total `div` n)
```

It compiles without a warning. Everybody pays 33.33, the restaurant receives 99.99, and one Rappen is gone.

I have been thinking about that Rappen because of a post in my LinkedIn feed this month, which said in one line that Haskell will leapfrog Lean. I agreed in the comments. Then I wrote [Leaning In: Haskell, Lean and Who Checks the Code](https://arcanist.sh/blog/leaning-in/) for arcanist.sh, where I am building a Haskell compiler. It says what each language is for and where they meet. This article is about something smaller. I wanted to see the difference in a program I could hold in my head, and to find out whether my own bet survives it.

## The same bill in Haskell

The repair is easy. Divide, then hand the leftover Rappen out one by one:

```haskell
split :: Int -> Int -> [Int]
split total n = [ q + (if i < r then 1 else 0) | i <- [0 .. n - 1] ]
  where (q, r) = total `divMod` n
```

Now the shares are 33.34, 33.33 and 33.33. The type did not change. `Int -> Int -> [Int]` describes the version that loses money and the version that does not, and it describes this one too:

```haskell
split total n = undefined
```

GHC compiles that with all the usual warnings switched on and says nothing.

A Haskell programmer will object that nobody should write that type, and they are right. I would give Rappen a type of their own, so that nobody can pass the number of guests where the money belongs. That is one line, it costs nothing when the program runs, and it protects every function that ever touches money. But it still does not say that the shares add up.

For that, Haskell has tests. I ran both versions on 100,050 bills, every amount from 0 to 20 francs split between 1 and 50 people. The repaired one was right every time. The first one was right 9,027 times, about one in eleven, so any test worth the name would have caught it. GHC and [bhc](https://arcanist.sh/bhc/), my own compiler, agree on both numbers.

A test covers the bills I tried. For this function that is plenty, and I would ship it.

## The same bill in Lean

In [Lean](https://lean-lang.org/) the function looks almost the same:

```lean
def split (total n : Nat) : List Nat :=
  (List.range n).map fun i => total / n + if i < total % n then 1 else 0
```

The difference is what can stand next to it:

```lean
theorem split_sum (total n : Nat) (h : 0 < n) :
    (split total n).sum = total
```

For every bill and every number of guests above zero, the shares add up to the bill. This is a statement about all bills, not the ones somebody tried, and Lean accepts it only together with a proof. When I put the first version of the function under the same theorem, the proof attempt stops with *"omega could not prove the goal"*, and Lean lists what a counterexample would look like: a bill that is larger than the shares put together. That is my Rappen.

The condition `0 < n` is there because the theorem is false without it. With no guests, both languages return an empty list, and the whole bill disappears. In Haskell I would have found that out from a customer. In Lean, whoever wants to rely on the theorem has to show first that somebody is sitting at the table.

I did not write the proof. Claude did, and Lean accepted it on the first attempt ([the whole file](/code/split-the-bill.lean), if you want to check it yourself). I can read it with some effort. I do not have to, because a small program called the kernel checks it, and it does not care who the author was.

## One guest pays for everyone

Here is another function for which I have a proof that the shares add up:

```lean
def split (total n : Nat) : List Nat :=
  total :: List.replicate (n - 1) 0
```

The first guest pays 100 francs and the other two pay nothing. The sum is correct. Lean is satisfied, and it should be, since I never said that the split had to be fair.

So I add a second theorem, that no two shares differ by more than one Rappen. The two together still accept a list with a single share of 100 francs in it, for three people. It takes a third, that there are as many shares as guests, before the statement means what I meant when I said "split the bill". I got there after three attempts at a function a child can explain.

| What goes wrong | Haskell | Lean |
|---|---|---|
| A Rappen is lost | compiles; a test finds it | cannot be proved |
| The function is not written yet | `undefined` compiles without a warning | `sorry` compiles with a warning, and stays visible in every proof that uses it |
| Nobody is at the table | the bill disappears | the theorem demands at least one guest |
| One guest pays for all | compiles; a test finds it, if somebody thought of it | proved, until somebody asks for fairness |

The last row is the one that stays with me. A test and a theorem both depend on someone thinking of the question. I wrote about that after two lunches with a Basel startup that checks what agents produce against a specification based on Lean, in [The Spec the Agent Does Not Write](@/articles/the-spec-the-agent-does-not-write.md).

## Experts forget the fairness too

I assumed this was my own carelessness, until I looked at how models are tested on this kind of work.

In 2025 the picture was simple. [VERINA](https://arxiv.org/abs/2505.23135), a set of 189 programming tasks in Lean, asked models for the code, the specification and the proof. The best general model at the time got the code right in 72.6 percent of the tasks, the specification in 52.3 percent, and the proof in 4.9 percent. Proving was the hard part.

A year later it had moved. CLEVER is a similar benchmark of 161 problems, and when it was published, one of them could be solved from end to end. In May 2026 [Alessandro Sosso, Akhil Arora and Bas Spitters](https://arxiv.org/abs/2605.23772) gave the same problems to coding agents that could talk to Lean while they worked, and the best of them solved 56. The authors then read the entries one by one, and found that in 80 of the 161 the reference specification, the official statement of what the program should do, was arguably wrong.

These were specifications written by people who know Lean well, for a benchmark about specifications. If the audit is right, half of them had a guest who pays for everyone, or something like it. As proofs get easier, this is where the difficulty goes.

## What a proof costs later

The function has two lines, and its three theorems with their proofs have about twenty. That ratio is normal:

| What was proved | Code | Proof for each line of code |
|---|---|---|
| My bill, in Lean | 2 lines | about 10 |
| [Sets from Haskell's containers library](https://arxiv.org/abs/1803.06960), in Coq, 2018 | 1,202 lines | 8.5 |
| [The seL4 kernel](https://trustworthy.systems/projects/OLD/l4.verified/numbers), in Isabelle, 2009 | 7,500 lines | about 27 |

If a model writes those lines, nobody has to care how many there are. Until the code changes. The seL4 team, who prototyped their kernel in Haskell before they wrote it in C, [reported in 2009](https://trustworthy.systems/publications/nicta_full_text/1852.pdf) what a change did to their proofs. Small local ones were cheap. But one feature that touched less than 5 percent of the code cost about a year of one person's work, 17 percent of the whole original proof effort, because what it did cut across everything else.

That was before models. I do not know what the same change would cost today, and I found nobody who has measured it. It is the number I would most like to see, since agents change code all day.

## Where the proof stops

In April Kiran Gopinathan let an agent attack lean-zip, a compression library written in Lean with proofs about its core. After [105 million attempts](https://kirancodes.me/posts/log-who-watches-the-watchers.html) the verified code had not a single memory error. The program could still be crashed with a file of 156 bytes, through the part that reads the archive, about which nobody had proved anything. A second bug sat in Lean's own runtime, under all of it.

In July the kernel itself was wrong. Somebody published a proof, made with the help of AI, that the Collatz conjecture is false. It was not. The proof had found a hole in Lean's kernel, and Gopinathan reduced it to a small proof of a contradiction. The fix was [pushed within an hour of his report](https://leodemoura.github.io/blog/2026-8-1-postmortem-for-kernel-soundness-bug-14576/). Lean has independent kernels for exactly this case, but one of them had copied the same mistake, and another, in a version a week old, had a different mistake that let the proof through as well.

I do not read this as a case against Lean. Almost no software I use could survive 105 million attempts, and hardly any project explains its worst bug that openly. It tells me that a proof has an edge, and that whatever is outside it needs checking by some other means.

## The case against my bet

I bet on Haskell in [The Last Programming Language Might Not Be for Humans](@/articles/what-programming-languages-become-when-ai-writes-the-code.md). When models write the code, I argued, the language has to be one in which a compiler can check a great deal. Three arguments against that have become stronger since.

**Proofs are getting cheap.** They used to cost an expert's week, and that was a good reason to settle for types. If a model writes the proof while I drink a coffee, why stop there? Anthropic's [Rattle](@/notes/rattle.md), released on 17 December, does not: its proofs go down to the bytes the processor runs.

**Haskell is slow to build.** In July Avi Press, who serves on the board of the Haskell Foundation, wrote that his company Scarf now builds new work in Python after seven years of Haskell in production. With agents doing the writing, he says, the compiler *"has now moved from being a papercut to being the dominant cost"* of a piece of work. He does not call types worthless. He says that waiting for them has become expensive, and several agents waiting in parallel more so. Not everyone agrees: one reader answered that 330,000 lines of Haskell build in under three minutes.

**Models write worse Haskell.** A [comparison from January](https://arxiv.org/abs/2601.02060) gave the same 721 tasks to models in several languages. GPT-5, with its reasoning switched off, passed 61 percent of them in Java and 42 percent in Haskell, and 88 percent of its Haskell contained imperative patterns, a loop in functional clothes. Newer models with a compiler at hand will do better. I have not seen it measured, and I would be surprised if the gap were gone.

The second worries me most. A checker that an agent has to wait for is a checker that somebody will switch off.

## Why I stay

Most of a program has no theorem worth stating. The bill has one. The page that shows the bill, the call to the payment provider, the retry when that call fails and the log line about it do not, or none that I could write down in less time than the code. What I want to know about those parts is duller: that a missing value is handled, that something which claims to be a pure calculation does not open a network connection, that a change in one place breaks loudly in the other forty. Types tell me that about every line, and I do not have to ask.

People who write ordinary software in Lean seem to arrive at the same place. In October somebody built [a complete web application](https://leangineer.com/blog/realworld-in-lean/) in it, a small clone of Medium with a database and a login, and it passes the official tests. Since the summer Lean has had a web server in its standard library, so this is no longer a stunt. The author's own summary of what was proved about it is *"formal about types and informal about behavior."* That is a fair description of a Haskell program.

Types and tests also hold up better than their reputation. When six researchers verified those sets from the containers library, which a great deal of Haskell code depends on, they would have liked to report the bugs they found. *"There simply were none."*

Then there is the code that already exists. [Pandoc](https://pandoc.org/) is Haskell, and nobody is going to rewrite it in Lean. bhc compiles all 221 modules of its library. If checking is going to matter for software that people use, a good part of it has to reach programs that were written before anyone asked for proofs.

## Both, with a wall between them

The choice is less exclusive than the thread in my feed made it sound. Nothing in my three theorems is about Lean code in particular. They describe what a split is, and they could describe the Haskell version just as well. This is the arrangement I would like to have:

{% <diagram title="Types everywhere, theorems where it hurts"> %}
┌───────────────────────────────────────────────────┐
│ the whole program             types               │
│                               checked every build │
│   ┌───────────────────────────────────────────┐   │
│   │ what a test can reach     properties      │   │
│   │                           checked in CI   │   │
│   │   ┌───────────────────────────────────┐   │   │
│   │   │ money, permissions,   theorems    │   │   │
│   │   │ protocols             proved      │   │   │
│   │   └───────────────────────────────────┘   │   │
│   └───────────────────────────────────────────┘   │
└───────────────────────────────────────────────────┘
{% </diagram> %}

The innermost box is small, and it is where I would reach for Lean today. The hard part is the wall around it: how do you know that the Haskell function is the one the theorem talks about? I know of three ways.

- **Translate the code.** The containers proofs did this with a tool that turns Haskell into Coq. For Lean there is [hs-to-lean](https://github.com/holcombet/hs-to-lean), a master's thesis from 2025, which handles a small part of the language so far.
- **Put the property into the type.** [Liquid Haskell](https://ucsd-progsys.github.io/liquidhaskell/) adds conditions to ordinary types and has a solver check them. It is the closest thing Haskell has to the inner box, and [a study at PLDI 2025](https://pldi25.sigplan.org/details/pldi-2025-papers/93/Usability-Barriers-for-Liquid-Types) counted nine barriers that keep people from using it.
- **Run both and compare.** AWS does this for its authorisation language [Cedar](https://arxiv.org/abs/2407.01688): the Lean model and the Rust code get millions of the same inputs, and the answers have to match. That is a test again, but a very good one, and it is how I check bhc against GHC.

I would start with the third, because it works with the languages as they are. bhc offers none of the three yet. It checks types. Recording that a stronger property was proved, by whom and with what, is part of the design I described in [The Proof You Only Have to Write Once](@/articles/the-proof-you-only-have-to-write-once.md), and it exists on paper.

## What would change my mind

I would move to Lean for more than the inner box if somebody showed me two things. One is a project in which agents change the code every day and the proofs keep up without a specialist in the room. The other is that its statements stay short enough for a person to read before breakfast. The second matters more to me. When a model writes the function and the proof, the statement is the only part left that is mine, and the benchmark above suggests that it is also the part that goes wrong.

And I would lose the bet on Haskell without any help from Lean if its compilers stayed slow. That one is partly my job.

As for the dinner: 33.34, 33.33 and 33.33. All three theorems hold, and none of them says who pays the extra Rappen.

## References

- The programs ran on 23 December 2026: Haskell with GHC 9.8.4 and a development build of bhc (0.2.35), Lean 4.38.0-rc2 in the [Lean web editor](https://live.lean-lang.org/). The [Lean file](/code/split-the-bill.lean) holds the function, the three theorems and the generous guest.
- arcanist.sh, [Leaning In: Haskell, Lean and Who Checks the Code](https://arcanist.sh/blog/leaning-in/), 23 December 2026.
- Zhe Ye and others, [VERINA: Benchmarking Verifiable Code Generation](https://arxiv.org/abs/2505.23135), 2025, revised March 2026. The figures are for OpenAI o3 with one attempt per task.
- Alessandro Sosso, Akhil Arora and Bas Spitters, [Isomorphism Is Not Enough: An Agentic Audit of Verified Code Generation in Lean](https://arxiv.org/abs/2605.23772), May 2026, revised October 2026. The 56 of 161 are counted by the benchmark's own rule; on the entries the authors consider sound, the agents did far better, up to 96.2 percent.
- Joachim Breitner, Antal Spector-Zabusky, Yao Li, Christine Rizkallah, John Wiegley and Stephanie Weirich, [Ready, Set, Verify! Applying hs-to-coq to real-world Haskell code](https://arxiv.org/abs/1803.06960), 2018.
- Gerwin Klein and others, [seL4: Formal Verification of an OS Kernel](https://trustworthy.systems/publications/nicta_full_text/1852.pdf), SOSP 2009, section 5.3 on the cost of change; and the project's [numbers](https://trustworthy.systems/projects/OLD/l4.verified/numbers): 200,000 lines of proof for 7,500 verified lines of C.
- Kiran Gopinathan, [Lean proved this program was correct; then I found a bug](https://kirancodes.me/posts/log-who-watches-the-watchers.html), 13 April 2026.
- Leonardo de Moura, [Postmortem for kernel soundness bug 14576](https://leodemoura.github.io/blog/2026-8-1-postmortem-for-kernel-soundness-bug-14576/), 1 August 2026; and the Lean reference on [independent kernels](https://lean-lang.org/doc/reference/latest/External-Kernels/).
- Avi Press, [After 7 years in production, Scarf has reluctantly moved away from Haskell](https://avi.press/posts/2026-07-10-after-7-years-in-production-scarf-has-reluctantly-moved-away-from-haskell.html), 10 July 2026, and the [discussion on the Haskell Discourse](https://discourse.haskell.org/t/after-7-years-in-production-scarf-has-reluctantly-moved-away-from-haskell/14380).
- [Perish or Flourish? A Holistic Evaluation of Large Language Models for Code Generation in Functional Programming](https://arxiv.org/abs/2601.02060), January 2026: the comparison of Haskell, OCaml, Scala and Java.
- Leangineering, [I built the RealWorld app in Lean 4](https://leangineer.com/blog/realworld-in-lean/), 14 October 2026; the [Lean 4.31 release notes](https://lean-lang.org/doc/reference/latest/releases/v4.31.0/) for the web server.
- Talitha Holcombe, [Compiling Haskell into Lean](https://digitalcommons.chapman.edu/eecs_theses/3/), Chapman University, 2025.
- Catarina Gamboa and others, [Usability Barriers for Liquid Types](https://pldi25.sigplan.org/details/pldi-2025-papers/93/Usability-Barriers-for-Liquid-Types), PLDI 2025.
- Craig Disselkoen and others, [How We Built Cedar: A Verification-Guided Approach](https://arxiv.org/abs/2407.01688), 2024.
- Anthropic, [Rattle](https://github.com/anthropics/rattle), README, 17 December 2026.
