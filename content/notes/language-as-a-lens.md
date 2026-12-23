+++
title = "Language as a lens"
date = 2026-12-11
description = "Language has always been how I understand the world: Wittgenstein's limits, Everett's tool, Jung's symbols, semiotics, and now language models."

[taxonomies]
tags = ["language", "linguistics", "semiotics", "philosophy", "psychology", "machine-learning"]

[extra]
author = "Raffael"
reads = ["language-the-cultural-tool", "man-and-his-symbols"]
people = ["Ludwig Wittgenstein", "Daniel Everett", "C. G. Jung"]
+++

I speak a few languages, [unevenly](@/notes/seven-languages-unevenly.md), and I enjoy learning more. But language has mattered to me for a deeper reason than conversation. Whenever I have tried to understand something, a person, a culture, a machine, I have ended up looking at the language it uses: what it can say, what it cannot, and what its signs stand for. Three thinkers gave me the lenses, and one field ties them together. This is the first of a few notes on that cluster; [the people who shaped how I think](@/notes/people-who-shaped-how-i-think.md) are the background.

## Wittgenstein: the limits {#wittgenstein}

The *Tractatus Logico-Philosophicus* tries to say exactly how language can describe the world. Its core is what came to be called the picture theory: a sentence that means something shares a logical form with the fact it depicts, the way a map shares a shape with its territory. I understood little of the book when I first read about it, but one proposition stayed with me for good:

{% <excerpt language="de" translation="The limits of my language mean the limits of my world." source="Ludwig Wittgenstein, *Tractatus Logico-Philosophicus*, 5.6"> %}
Die Grenzen meiner Sprache bedeuten die Grenzen meiner Welt.
{% </excerpt> %}

I read it as a practical warning as much as a philosophical claim. What I cannot put into words, I cannot reason about well, share with anyone, or hand to a machine. And the attempt itself, to formalise language until it says exactly what can be said, struck me as noble long before I wrote code. Every programming language is a small, strict version of that attempt.

## Everett: a tool {#everett}

{{ <person name="Daniel Everett" /> }} spent decades among the Pirahã of the Amazon, and in *Language: The Cultural Tool* (2012), which I read the year it came out, he argues against the view that language is innate, a universal grammar we are born with. Language is, as Wikipedia sums up his argument, *"like the bow and arrow, a tool to solve a common human problem, the need to communicate efficiently and effectively."* A culture shapes its language, and the language carries the culture.

His fieldwork is contested: his 2005 article on Pirahã grammar caused a controversy in linguistics, and I am in no position to judge the grammar. What I took from the book is broader, and it is my reading rather than his thesis: if language is a tool, then it is the tool that makes the other tools possible. Instructions, contracts, recipes, laws, and mathematics are all language put to work, and every step of what we call progress needed a way to say it, keep it, and pass it on. Writing, which I will come back to in a note on scripts, made that memory outlast the people who had it.

## Jung: symbols {#jung}

{{ <person name="C. G. Jung" /> }} looked at signs from the other side, from below. For him the unconscious speaks in symbols, in dreams above all, and a symbol is not a code with one correct decoding but an image that points at something not yet fully known. *Man and His Symbols* (1964), which I read in 2010, explains his ideas for a wide readership of non-specialists, with four of its five parts written by his associates. It taught me to look at the images that keep returning in myths and in religions, and to take them seriously without taking them literally.

So where {{ <person name="Ludwig Wittgenstein" text="Wittgenstein" /> }} asks what language can state, and Everett what it is for, Jung asks what it carries without meaning to. I do not have to choose between them: all three are true at once.

## Semiotics: the thread {#semiotics}

Semiotics is the study of signs, and it gave me the vocabulary to hold the three together. Charles Sanders Peirce sorted signs into three kinds. An icon resembles what it stands for, like a portrait or a diagram. An index has a direct physical link to it, like smoke as a sign of fire. A symbol stands for its object by convention alone, which is true of most words.

Seen this way, Wittgenstein worked on the symbols and the rules that join them, Everett on the conventions a culture builds, and Jung on images that hover between icon and symbol, meaning more than any convention assigns them. The same lens works far outside philosophy. A programming language is symbols all the way down, and a terminal full of monospaced code is one of the most beautiful fields of signs I know; that is the next note. Chinese characters began as pictures and became conventions, and Hangul was designed from scratch; that is the note after.

## Language models: language, again {#language-models}

All of this stopped being only a way of thinking for me when language models arrived. In 2017, the paper *Attention Is All You Need* introduced the transformer, and in June 2018 OpenAI published GPT-1, the first generative pre-trained transformer. A GPT model is pre-trained to do one thing: predict the next token in a sequence, given the tokens before it. Trained on a vast share of everything people have written, that one skill turned out to hold an astonishing amount of what people know.

I think this is a turning point in human history of the same kind as writing, and at its core it is a revolution in processing natural language. Everett's tool has turned around: for the first time, the tool can use language back. Wittgenstein's limits apply to it with a vengeance, because a model's world is, at least at first, exactly its language, and [the web was the training set](@/articles/the-web-was-the-training-set.md). And Jung would have recognised something in it too: a model trained on everything we wrote is an archive of the images and phrases people keep returning to, a statistical echo of our shared symbols. That last thought is mine, not his.

It is not an abstract interest. It shapes my work, which is now building platforms for [agents](@/articles/what-an-agent-actually-is.md) that act on instructions written in plain language, and it shapes how I and the people around me live: how we search, learn, write, decide, and talk to each other, often with a model somewhere in the conversation. Language was always how people coordinated. Now it is also how we coordinate with machines, and how they coordinate with each other.

## Where the world ends {#closing}

The point I keep coming back to is simple: to understand something, find its signs, ask how they mean, and notice where its language runs out. That is where its world does too, for people, and now for machines.

The thread goes on in four more notes: [Programming languages are languages](@/notes/programming-languages-are-languages.md), [Scripts](@/notes/scripts.md), [Typefaces I build with](@/notes/typefaces-i-build-with.md), and [Unison, a language from the future](@/notes/unison.md).

## References

- Ludwig Wittgenstein, *Tractatus Logico-Philosophicus* (1921), 5.6, German original and the Ogden translation as given on Wikiquote, [Ludwig Wittgenstein](https://en.wikiquote.org/wiki/Ludwig_Wittgenstein); Wikipedia, [Tractatus Logico-Philosophicus](https://en.wikipedia.org/wiki/Tractatus_Logico-Philosophicus) on the picture theory.
- Daniel L. Everett, *Language: The Cultural Tool* (Pantheon, 2012); Wikipedia, [Daniel Everett](https://en.wikipedia.org/wiki/Daniel_Everett), for the summary quoted above and the controversy around his 2005 article in *Current Anthropology*.
- C. G. Jung and others, *Man and His Symbols* (1964); Wikipedia, [Man and His Symbols](https://en.wikipedia.org/wiki/Man_and_His_Symbols).
- Ashish Vaswani and others, [Attention Is All You Need](https://arxiv.org/abs/1706.03762) (2017); Wikipedia, [Generative pre-trained transformer](https://en.wikipedia.org/wiki/Generative_pre-trained_transformer), on GPT-1 (June 2018) and next-token prediction.
- Wikipedia, [Semiotics](https://en.wikipedia.org/wiki/Semiotics), on Peirce's icons, indices, and symbols.
- Portraits from Wikimedia Commons, cropped and toned: [Ludwig Wittgenstein](https://commons.wikimedia.org/wiki/File:Ludwig_Wittgenstein_1929.jpg) (Moritz Nähr, public domain), [C. G. Jung](https://commons.wikimedia.org/wiki/File:ETH-BIB-Jung,_Carl_Gustav_(1875-1961)-Portrait-Portr_14163_(cropped).tif) (Unknown author, ETH Library Zurich, public domain mark).
