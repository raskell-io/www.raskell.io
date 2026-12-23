+++
title = "Programming languages are languages"
date = 2026-12-11
description = "Python and Ruby wrote code for people, Haskell and Elixir said more with less, and a terminal full of monospaced symbols has always looked beautiful to me."

[taxonomies]
tags = ["programming-languages", "haskell", "elixir", "constructed-languages", "semiotics", "linguistics"]

[extra]
author = "Raffael"
reads = ["elixir-in-action", "crafting-interpreters"]
people = ["Yukihiro Matsumoto", "José Valim"]
+++

Programming languages borrowed their whole vocabulary from linguistics: syntax, semantics, grammar, parsing, idioms, dialects. That is not a coincidence. A programming language is a natural language's strict sibling, a set of signs with rules so exact that a machine can follow them. This note continues [Language as a lens](@/notes/language-as-a-lens.md), from the side I work in every day. Which languages I use now, and why, is in [What I use](@/notes/what-i-use.md#languages); here I am after what drew me to them.

## Python and Ruby: code for people {#python-and-ruby}

Python came first. Guido van Rossum began it in the late 1980s, and its design rules, the Zen of Python, read like a style guide for prose: *"Beautiful is better than ugly."* and, a few lines further down, *"Readability counts."* Python was the first language that looked to me like something a person might say.

Ruby came next, and {{ <person name="Yukihiro Matsumoto" /> }}, who released it in 1995, put the same idea more radically. In a 2003 interview with Bill Venners, he said:

{% <quote source="Yukihiro Matsumoto, in Bill Venners, *The Philosophy of Ruby*, 2003"> %}
Often people, especially computer engineers, focus on the machines. They think, "By doing this, the machine will run faster. By doing this, the machine will run more effectively. By doing this, the machine will something something something." They are focusing on machines. But in fact we need to focus on humans, on how humans care about doing programming or operating the application of the machines. We are the masters. They are the slaves.
{% </quote> %}

Venners answered *"For the time being anyway"*, and Matsumoto agreed: *"until the age of Terminator."* I find the whole exchange visionary. In 2003 it was a design principle for a scripting language. Today I write instructions for [agents](@/articles/what-an-agent-actually-is.md) in plain English, and the machine is finally expected to meet people in their own language rather than the other way round. Matsumoto asked for that twenty years before it was possible.

## Haskell and Elixir: saying more with less {#haskell-and-elixir}

Then came the functional languages, Haskell first and Elixir later, and with them a different kind of beauty: expressiveness. A Haskell program says what something is rather than how to compute it, and types read like sentences about the program. [All beginning is Haskell](@/articles/all-beginning-is-haskell.md) is where that story is told. Elixir, {{ <person name="José Valim" /> }}'s language on the Erlang virtual machine, brought the same clarity to systems that run for years and keep talking to each other. Both can say a lot in a line. Counting the words in a sentence, in each:

```haskell
wordCount :: String -> Int
wordCount = length . words
```

```elixir
"the limits of my language"
|> String.split()
|> Enum.count()
```

The first composes two functions into a new one, and its type signature is a short, exact sentence: a string goes in, a whole number comes out. The second reads like a recipe, each line handing its result to the next with the pipe. Neither tells the machine where to put anything. They describe meaning and let the machine work out the rest.

## The terminal as a field of signs {#terminal}

Somewhere along the way I fell for how code looks. A terminal in a monospaced typeface is a grid: every character takes the same width, and code becomes a field of signs in rows and columns. Its symbols are pure convention in Peirce's sense, signs that mean what they mean only because a language says so: `->` for a function from one type to another, `|>` for a pipe, `::` for "has the type", `=>` and `<-` and `λ`. To someone who does not read them they are noise. To someone who does, a screen of them is as legible as a page of prose, and to my eye more beautiful.

I think that is semiotics working on me. The same pleasure is behind my love of scripts like Hangul and of calligraphy, which get notes of their own.

## Between the two: constructed languages {#constructed-languages}

Constructed languages sit exactly between natural and formal languages, which is why I have always liked them. L. L. Zamenhof published Esperanto in 1887 as *the International Language*, meant to be a universal second language: a language for people, with the regular grammar of a designed one. Sonja Lang went the other way with Toki Pona, first drafted online in 2001 and completed in a book in 2014, a language with a deliberately tiny vocabulary, created with the stated purpose of simplifying her thoughts and communication. Esperanto is a language designed to be learned easily; Toki Pona one designed to make you think simply. Both are what programming language designers do, applied to people.

Robert Nystrom's *Crafting Interpreters*, which I read in 2024, builds one small language twice, once as a tree-walking interpreter and once as a bytecode virtual machine, and it made the point concrete for me: a language is a designed artefact, and its design decides what is easy to say.

## The gap is closing {#the-gap}

For most of computing's history there were two kinds of language: the natural ones people speak, and the formal ones machines follow. Programmers were the translators. With language models, the gap is closing from both sides: natural language is becoming a way to program, and programming languages are becoming something models read and write fluently. I wrote about where that leads in [What comes after the last programming language](@/articles/what-comes-after-the-last-programming-language.md). I still love the formal ones, for the same reason I love scripts and conlangs. They show what a language can be when someone designs it on purpose.

## References

- Tim Peters, [PEP 20, The Zen of Python](https://peps.python.org/pep-0020/); Wikipedia, [Python](https://en.wikipedia.org/wiki/Python_(programming_language)), on Guido van Rossum beginning it in the late 1980s.
- Bill Venners, [The Philosophy of Ruby: A Conversation with Yukihiro Matsumoto, Part I](https://www.artima.com/intv/ruby4.html), Artima, 29 September 2003; Wikipedia, [Ruby](https://en.wikipedia.org/wiki/Ruby_(programming_language)), released in 1995.
- Wikipedia, [Elixir](https://en.wikipedia.org/wiki/Elixir_(programming_language)), created by José Valim, running on the Erlang virtual machine.
- Wikipedia, [Esperanto](https://en.wikipedia.org/wiki/Esperanto) (L. L. Zamenhof, 1887) and [Toki Pona](https://en.wikipedia.org/wiki/Toki_Pona) (Sonja Lang; drafts online in 2001, the complete book in 2014).
- Robert Nystrom, [Crafting Interpreters](https://craftinginterpreters.com/).
- Portrait from Wikimedia Commons, cropped and toned: [Yukihiro Matsumoto](https://commons.wikimedia.org/wiki/File:Yukihiro_Matsumoto_(2018).jpg) (Christopher Adams, CC BY 2.0).
