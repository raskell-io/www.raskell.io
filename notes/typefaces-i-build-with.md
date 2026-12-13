---
title: "Typefaces I build with"
url: https://raskell.io/notes/typefaces-i-build-with/
author: Raffael Schneider
date: 2026-12-11
description: "The typefaces raskell.io and my projects are set in, each shown in itself: Geist, Computer Modern, IBM Plex Mono, and the rest, and why I chose them."
tags: [typography, design, calligraphy, basel]
categories: [self-portrait]
---

# Typefaces I build with

The last note on [scripts](https://raskell.io/notes/scripts/) ended with calligraphy, where the hand is part of the meaning. Type is what became of that hand once letters were cast in metal and then drawn as outlines on a screen. On the web it is the script everything is written in, and most readers never notice it, which is the point: good type disappears into the reading. I notice it anyway, and every site and project I build has meant choosing its typefaces.

This note shows the typefaces I chose, each set in itself, rather than describing them. That is the only honest way to talk about type.

## The specimens {#specimens}

| Typeface | Designer | Used in | Licence |
|---|---|---|---|
| [Geist](https://vercel.com/font) | Vercel (Andrés Briganti, Mateo Zaragoza, Guillermo Rauch, Evil Rabbit, José Rago, Facundo Santana) | [raskell.io, body text](https://raskell.io/), [Kurumi](https://kurumi.raskell.io), [Sango](https://sango.raskell.io) | OFL 1.1 |
| [Computer Modern Italic](https://en.wikipedia.org/wiki/Computer_Modern) | Donald Knuth, with Metafont; set here as Seijaku Serif, my extension of CMU Serif | [raskell.io, italics and quotations](https://raskell.io/) | OFL 1.1 (Seijaku Serif, from CMU Serif) |
| [IBM Plex Mono](https://github.com/IBM/plex) | Mike Abbink with Bold Monday, for IBM | [raskell.io, code and dates](https://raskell.io/), [Refrakt](https://refrakt.raskell.io) | OFL 1.1 |
| [Unbounded](https://fonts.google.com/specimen/Unbounded) | NaN | [raskell.io, the wordmark](https://raskell.io/brand/) | OFL 1.1 |
| [iA Writer Quattro S](https://github.com/iaolo/iA-Fonts) | Information Architects, based on IBM Plex | [Kurumi, the editor](https://kurumi.raskell.io) | OFL 1.1 |
| [Newsreader](https://github.com/productiontype/Newsreader) | Production Type | [Terrarium](https://terrarium.raskell.io), [Kurumi, an editor option](https://kurumi.raskell.io) | OFL 1.1 |
| [Inter](https://rsms.me/inter/) | Rasmus Andersson | [Refrakt](https://refrakt.raskell.io), [Shiioo](https://shiioo.raskell.io), [Hotaru](https://hotaru.raskell.io) | OFL 1.1 |
| [JetBrains Mono](https://www.jetbrains.com/lp/mono/) | JetBrains (Philipp Nurullin, Konstantin Bulenkov) | [Shiioo](https://shiioo.raskell.io), [Terrarium](https://terrarium.raskell.io), [Vela](https://vela.raskell.io), [Hotaru](https://hotaru.raskell.io) | OFL 1.1 |
| [OpenMono](https://openmono.com/) | Anomaly, built on Iosevka by Belleve Invis | not in use yet | OFL 1.1 |
| [Space Grotesk](https://floriankarsten.github.io/space-grotesk/) | Florian Karsten, from Colophon's Space Mono | [Hotaru](https://hotaru.raskell.io) | OFL 1.1 |
| [Archivo](https://github.com/Omnibus-Type/Archivo) | Omnibus-Type | [Vela](https://vela.raskell.io) | OFL 1.1 |
| [Bricolage Grotesque](https://github.com/ateliertriay/bricolage) | Mathieu Triay | [Shiioo](https://shiioo.raskell.io) | OFL 1.1 |
| [Clash Display](https://www.fontshare.com/fonts/clash-display) | Indian Type Foundry, through Fontshare | [Refrakt](https://refrakt.raskell.io) | ITF Free Font License |

As data: https://raskell.io/data/typefaces.json

The specimens are set in the real fonts. The ones this site uses anyway load with every page; the others are small cuts, one weight and the basic Latin letters, served from this site and fetched only on this page.

## What the choices have in common {#choices}

**A Swiss inheritance.** I live in Basel, and the clean sans serif I reach for first belongs to a tradition with roots here. The International Typographic Style, the Swiss style of grids, sans serif faces like Akzidenz-Grotesk and Helvetica, and flush left, ragged right text, grew out of grid-based design teaching that entered the foundational course at the Basel School of Design in 1908. Geist, the body text of this site, was made at Vercel and, in their words, draws *"inspiration from the renowned Swiss design movement."* Inter, Archivo, Space Grotesk, and Bricolage Grotesque are all grotesques of one kind or another, cousins in the same family.

**One old serif, for the human voice.** The italics on this site, which carry titles, foreign words, and every quotation, are Computer Modern. Donald Knuth created it with his own Metafont program for TeX, his typesetting system, out of a desire to achieve the *"classic style"* of books printed in metal type. It is the face of mathematics papers, and I like that a site about software quotes people in the typeface a programmer drew to make books beautiful again. Newsreader, by Production Type, made for continuous reading on screens, is the serif in Terrarium and an option in Kurumi's editor.

**Monospace, because code is a field of signs.** I wrote in [Programming languages are languages](https://raskell.io/notes/programming-languages-are-languages/#terminal) about why a screen of monospaced code looks beautiful to me. The faces that set it are IBM Plex Mono on this site and JetBrains Mono in most of my projects. Kurumi's editor is set in iA Writer Quattro, a writing face that Information Architects built on IBM Plex, so the two are relatives.

One face in the list is not in use yet. OpenMono is a build of Iosevka by Anomaly, the team behind OpenCode, under the Open Font License, and its 1.001 release came out in November 2026. It draws box lines and arrows as well as letters, so it could one day set both the code and the diagrams on this site, which today take two faces.

**Open licences.** Every face here but one is under the SIL Open Font License, so it can ship inside an open project without asking anyone. The exception is Clash Display in Refrakt, which comes from the Indian Type Foundry under its own free licence. A typeface is software, and I treat it like the rest of the stack: [own what I can](https://raskell.io/notes/own-the-source-rent-the-sinks/), and know exactly what I rent.


## References

- Wikipedia, [International Typographic Style](https://en.wikipedia.org/wiki/International_Typographic_Style), on its hallmarks and the Basel School of Design in 1908; Vercel, [Geist](https://vercel.com/font), on its Swiss inspiration.
- Wikipedia, [Computer Modern](https://en.wikipedia.org/wiki/Computer_Modern), on Knuth, Metafont, and TeX.
- [OpenMono](https://openmono.com/) and its [repository](https://github.com/anomalyco/openmono), on its build from Iosevka, its character set, and its licence.
- The designers and licences in the specimens come from each family's metadata in the [Google Fonts repository](https://github.com/google/fonts) and, for Clash Display, from [Fontshare](https://www.fontshare.com/fonts/clash-display); the list of faces is a [data file](https://raskell.io/data/typefaces.json), and the font files carry their licences in [/fonts/specimens/LICENSES.md](https://raskell.io/fonts/specimens/LICENSES.md).
