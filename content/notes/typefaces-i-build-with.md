+++
title = "Typefaces I build with"
date = 2026-12-11
description = "The typefaces raskell.io and my projects are set in, each shown in itself: Geist, Computer Modern, IBM Plex Mono, and the rest, and why I chose them."

[taxonomies]
tags = ["typography", "design", "calligraphy", "basel"]
categories = ["self-portrait"]

[extra]
author = "Raffael"
+++

The last note on [scripts](@/notes/scripts.md) ended with calligraphy, where the hand is part of the meaning. Type is what became of that hand once letters were cast in metal and then drawn as outlines on a screen. On the web it is the script everything is written in, and most readers never notice it, which is the point: good type disappears into the reading. I notice it anyway, and every site and project I build has meant choosing its typefaces.

This note shows the typefaces I chose, each set in itself, rather than describing them. That is the only honest way to talk about type.

## The specimens {#specimens}

{{ <type_specimens data="static/data/typefaces.json" /> }}

The specimens are set in the real fonts. The ones this site uses anyway load with every page; the others are small cuts, one weight and the basic Latin letters, served from this site and fetched only on this page.

## What the choices have in common {#choices}

**A Swiss inheritance.** I live in Basel, and the clean sans serif I reach for first belongs to a tradition with roots here. The International Typographic Style, the Swiss style of grids, sans serif faces like Akzidenz-Grotesk and Helvetica, and flush left, ragged right text, grew out of grid-based design teaching that entered the foundational course at the Basel School of Design in 1908. Geist, the body text of this site, was made at Vercel and, in their words, draws *"inspiration from the renowned Swiss design movement."* Inter, Archivo, Space Grotesk, and Bricolage Grotesque are all grotesques of one kind or another, cousins in the same family.

**One old serif, for the human voice.** The italics on this site, which carry titles, foreign words, and every quotation, are Computer Modern. Donald Knuth created it with his own Metafont program for TeX, his typesetting system, out of a desire to achieve the *"classic style"* of books printed in metal type. It is the face of mathematics papers, and I like that a site about software quotes people in the typeface a programmer drew to make books beautiful again. Newsreader, by Production Type, made for continuous reading on screens, is the serif in Terrarium and an option in Kurumi's editor.

**Monospace, because code is a field of signs.** I wrote in [Programming languages are languages](@/notes/programming-languages-are-languages.md#terminal) about why a screen of monospaced code looks beautiful to me. The faces that set it are IBM Plex Mono on this site and JetBrains Mono in most of my projects. Kurumi's editor is set in iA Writer Quattro, a writing face that Information Architects built on IBM Plex, so the two are relatives.

One face in the list is not in use yet. OpenMono is a build of Iosevka by Anomaly, the team behind OpenCode, under the Open Font License, and its 1.001 release came out in November 2026. It draws box lines and arrows as well as letters, so it could one day set both the code and the diagrams on this site, which today take two faces.

**Open licences.** Every face here but one is under the SIL Open Font License, so it can ship inside an open project without asking anyone. The exception is Clash Display in Refrakt, which comes from the Indian Type Foundry under its own free licence. A typeface is software, and I treat it like the rest of the stack: [own what I can](@/notes/own-the-source-rent-the-sinks.md), and know exactly what I rent.


## References

- Wikipedia, [International Typographic Style](https://en.wikipedia.org/wiki/International_Typographic_Style), on its hallmarks and the Basel School of Design in 1908; Vercel, [Geist](https://vercel.com/font), on its Swiss inspiration.
- Wikipedia, [Computer Modern](https://en.wikipedia.org/wiki/Computer_Modern), on Knuth, Metafont, and TeX.
- [OpenMono](https://openmono.com/) and its [repository](https://github.com/anomalyco/openmono), on its build from Iosevka, its character set, and its licence.
- The designers and licences in the specimens come from each family's metadata in the [Google Fonts repository](https://github.com/google/fonts) and, for Clash Display, from [Fontshare](https://www.fontshare.com/fonts/clash-display); the list of faces is a [data file](/data/typefaces.json), and the font files carry their licences in [/fonts/specimens/LICENSES.md](/fonts/specimens/LICENSES.md).
