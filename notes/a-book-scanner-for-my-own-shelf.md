---
title: "A book scanner for my own shelf"
url: https://raskell.io/notes/a-book-scanner-for-my-own-shelf/
author: Raffael Schneider
date: 2026-12-24
revisions:
  - date: 2026-12-24
    note: "First version: the design, before anything is built."
description: "I buy my books on paper, and my AI agents cannot read them. How I would scan them at home and add them to my second brain as context."
tags: [context-engineering, external-memory, augmentation, data-sovereignty, self-hosting]
categories: [unbuilt]
---

# A book scanner for my own shelf

I always buy books as hard copies. I prefer reading a physical book to reading an e-book on a reader, or even worse, a PDF on a tablet. And I do not only read them. I think about what they say, I quote them, and I look things up in them again.

Much of that thinking now happens together with AI agents, in my [second brain and this digital garden](https://raskell.io/notes/own-the-source-rent-the-sinks/). The agents can read my notes, but not the books the notes are about. I own the text, only on paper. A model may know a famous book from its training, but not reliably, and it does not know which edition I have.

So I would like to keep buying and reading paper, and scan the books so that my agents have them as context too. The agents should preferably run on my own hardware. It is the opposite direction of [Paper is air-gapped](https://raskell.io/notes/paper-is-air-gapped/), where I wrote about printing things out.

I have not built any of this. It is the design I would start with.

## What the agents would do with it {#agents}

- **Find a passage.** I remember an argument but not the book or the page. The agent finds it and gives me the page number.
- **Compare books.** What do two authors on my shelf say about the same question, and where do they disagree?
- **Check me.** When I write that a book says something, the agent looks up whether it does.
- **Bring up what I forgot.** While I work on a design or an article, it points to a chapter I read years ago.

The reading stays with me and the paper book. The agent helps me find and connect what is in it.

## Why not a flatbed {#flatbed}

On a flatbed scanner you press the book flat, face down, and lift it again for every page. That is slow and hard on the spine, and the text near the fold comes out curved and dark. You can also cut off the spine and feed the pages through a document scanner, which works well but destroys the book.

The [DIY Book Scanner](https://www.diybookscanner.org/) community, started by Daniel Reetz, has a design that leaves the book intact.

![A book lies open at a right angle in a V-shaped cradle. A V of glass presses into it from above and flattens both pages. Two cameras above look through the glass, each straight at the page on the opposite side.](https://raskell.io/figures/book-scanner.svg)

*The scanner from the end of the book. The book never opens past a right angle, and the glass flattens both pages at once. Each camera sees the page across from it. My drawing, after the principle of the Archivist.*

The book lies in a V-shaped cradle and a V of glass flattens the pages. Two cameras photograph both pages at once. You turn the pages by hand. The makers of the [Archivist](https://www.diybookscanner.org/archivist/), one of these designs, say a skilled operator manages about 1,000 pages an hour.

There are also machines that turn the pages. Dany Qumsiyeh, an engineer at Google Books, [published one in 2012](https://hackaday.com/2012/11/16/google-books-team-open-sources-their-book-scanner/): the book slides over a sheet metal structure with two image sensors, and a vacuum cleaner turns the page. The parts came to about 1,500 dollars, and 1,000 pages took [about 90 minutes](https://gizmodo.com/open-source-book-scanner-uses-a-household-vacuum-to-tur-5960114). For one shelf I would turn the pages myself.

## Is a phone good enough? {#resolution}

The resolution is enough. With 12 megapixels (4000 by 3000) and a page that fills the picture, you get:

| Page | Along the short side | Along the long side |
|---|---|---|
| A5, a normal book | 515 dpi | 484 dpi |
| A4, a large one | 363 dpi | 342 dpi |

These are calculated values, and a real lens gives less. The usual target for OCR is 300 dpi, so there is some margin. I would spend the effort on even light without reflections in the glass, a fixed mount, and a foot pedal for the shutter.

## From pictures to text {#text}

1. **Photograph** the pages in order, and keep the originals.
2. **Clean** them with [ScanTailor Advanced](https://github.com/ScanTailor-Advanced/scantailor-advanced): split, straighten, crop, and even out the paper.
3. **Read** them with [OCRmyPDF](https://github.com/ocrmypdf/OCRmyPDF). It runs Tesseract and puts the text as an invisible layer under the page image.

```sh
img2pdf clean/*.tif -o book.pdf
ocrmypdf -l deu+eng --output-type pdfa --sidecar book.txt book.pdf book-searchable.pdf
```

The sidecar file holds the plain text, which is what the agents need. I have not tried this on a book yet. For old German books, Tesseract has [a model for Fraktur](https://github.com/tesseract-ocr/tessdata_best/tree/main/script).

## From text to context {#context}

A whole shelf does not fit into a context window, and it does not have to. I would keep one folder per book:

```text
books/
  <author>-<title>/
    book.pdf        the page images with the text layer
    pages/0212.md   the text, one file per page
    about.md        title, edition, year, language, my own notes
```

One file per page means that every passage an agent finds comes with its page number, so I can check it. The agent gets a search over this folder as [a tool it can call](https://raskell.io/articles/retrieval-is-a-tool-not-a-layer/), and reads the pages it needs. I would start with plain text search, and add embeddings if that misses too much.

I would run the OCR, the search, and the model on a machine at home. The Mac Studio I [have on order](https://raskell.io/notes/what-i-use/) is meant for this kind of work. Then no scan has to be uploaded anywhere, and neither do my notes or the questions I ask. A larger hosted model will probably reason better about what it reads, so I would have to find out how much I lose.

## OCR mistakes {#mistakes}

An agent takes the text as it is, so OCR errors matter more than they would for a human reader. When Tesseract fails, you often get garbage, such as *rn* instead of *m*. Vision-language models can read pages too, and I expect them to be better at tables, footnotes, and bad paper. But when one of them cannot read a word, it may fill in a different word that makes sense in the sentence, and the agent has no way to notice.

I would run both and check the places where they differ against the page image. Before I quote a book, I would look at the page anyway.

## What would probably go wrong {#wrong}

- **Dirty glass.** Dust and fingerprints show up on every page until somebody notices.
- **Skipped pages.** Two pages stick together. A script should check the page numbers after each session.
- **Time.** A book of 400 pages means turning 200 pages, and I expect the cleaning up in ScanTailor to take longer than the photographs.
- **Weak answers.** The agent finds the right page and still summarises it badly, or quotes a sentence without the chapter around it.

The scans are for me and my own agents, not for publishing. Swiss law allows use *"im persönlichen Bereich"*, in the personal sphere ([article 19 of the Copyright Act, quoted in BGE 140 III 616](https://servat.unibe.ch/dfr/bge/c3140616.html)). I am not a lawyer, and other countries have other rules.

Before building anything I would try it with a phone on a stand, a sheet of glass, a lamp, and one chapter of a book I know well. Then I would ask an agent questions about it that I can answer myself.

## References

- DIY Book Scanner, [What is a book scanner?](https://www.diybookscanner.org/) and [the Archivist](https://www.diybookscanner.org/archivist/), on the cradle, the glass, and the 1,000 pages an hour.
- Hackaday, [Google Books team open sources their book scanner](https://hackaday.com/2012/11/16/google-books-team-open-sources-their-book-scanner/), and Gizmodo, [Open Source Book Scanner Uses a Household Vacuum To Turn the Page](https://gizmodo.com/open-source-book-scanner-uses-a-household-vacuum-to-tur-5960114), on the linear scanner.
- [OCRmyPDF](https://github.com/ocrmypdf/OCRmyPDF), and the [Tesseract models by script](https://github.com/tesseract-ocr/tessdata_best/tree/main/script).
- Swiss Federal Supreme Court, [BGE 140 III 616](https://servat.unibe.ch/dfr/bge/c3140616.html), which quotes article 19 of the Copyright Act.
