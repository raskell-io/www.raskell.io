---
title: "Seijaku"
url: https://raskell.io/notes/seijaku/
author: Raffael Schneider
date: 2026-12-16
revisions:
  - date: 2026-12-16
    note: "Written: the word, the grade, and what calm asks of a website."
description: "Why this site is called calm in Japanese, why every picture here wears the same three colours, and why its own colours come back only when you ask."
tags: [aesthetics, design, digital-garden, attention-economy, typography]
---

# Seijaku

The theme this site runs on is called **seijaku** (静寂), the Japanese word for stillness and silence: the quiet of a temple garden, where little moves and everything is placed on purpose. I gave it that name when I redesigned the site in September 2026, and it has since become the one rule I check every page against. This note is about the word, and about the one thing on the site that practises it most visibly: the colours of its pictures.

## The word {#word}

*Seijaku* is the last of the seven qualities that the philosopher Shin'ichi Hisamatsu found in Zen art, in his book *Zen and the Fine Arts*: asymmetry, simplicity, austere sublimity, naturalness, subtle profundity, freedom from convention, and tranquility. Hisamatsu saw them as seven sides of one thing rather than a checklist, and *seijaku*, tranquility or silence, is the one I would keep if I could keep only one. It is not emptiness. A temple garden is full of things; it is quiet because none of them is shouting.

A website is the opposite by default. Everything on a page competes for the same few seconds: a banner, a pop-up, an autoplaying video, a number that goes up when you look at it. The [attention economy](https://raskell.io/tags/attention-economy/) pays for that, and most of the web is built to its rules. I wanted one place that is built to the other rule.

## The grade {#grade}

The most visible way the site keeps quiet is that every picture on it wears the same colours. Photos, paintings, book covers, screenshots and pixel art all go through one tritone, a grade in four tones of the site's own palette, from green-black through sea teal and champagne to pearl.  (palette: #0B1412, #3D7578, #EBD6A3, #FAF5E8)

A tritone keeps each picture's light and shade and replaces its colours. That is why it works on pictures that have nothing else in common: a photo from a ferry, a painted landscape, a pixel-art post office. In the grade they read as one series, the way the prints in a book read as one series because they came off the same press. Hover over one, or focus it with the keyboard, and it shows its own colours again.

{% graded_figure(src="gallery/rsac-2026-bay-ferry.avif, shanshui-paradise-tea.avif, pixel-guild-post-office.avif", alt="The stern of a ferry on San Francisco Bay, a flag in the wind, the wake running back toward a green island | A painted landscape at dusk: tea terraces with workers and small white robots below a white stone and glass tea house, misty peaks behind | A pixel-art post office at night in the snow, robots sorting letters and an old postmaster stamping a ledger", grid=true) %}Three pictures with nothing in common: a photo from a ferry on San Francisco Bay, a painting in the [Shanshui Paradise](https://raskell.io/notes/shanshui-paradise/) look, and one in the [Pixel Guild](https://raskell.io/notes/pixel-guild/) look. Each shows its own colours when you hover over it or focus it.{% end %}

I like what that says about colour. On most sites, colour is the loudest thing on the page, and everyone uses it to win your eye. Here it is something you ask for, one picture at a time. Nothing is taken away: the colours are all still there, a hover away. They are just not the first thing.

## The rest of the quiet {#rest}

The grade is the part you can see. The rest is in the theme's principles, and most of it is about leaving things out:

- **Large type and generous space.** Few things on a page, and room around each of them.
- **One palette.** Champagne, pearl, and ice over green-black, in light and in dark.
- **Slow motion, and none when asked.** What moves, moves slowly, and it stops for readers who set their system to reduce motion.
- **Nothing watching.** No analytics, no embeds, no fonts or scripts from anyone else's servers. A quiet page is also one that is not reporting on you.
- **Connections over chronology.** The site does not push the newest thing at you; it shows how things connect, on [the map](https://raskell.io/map/), and lets you wander. That is what a [digital garden](https://raskell.io/notes/digital-garden/) is for.

None of this is minimalism for its own sake. The pages are long, and some are dense. Calm is not having little to say. It is saying it without raising your voice.

## References

- Wikipedia, [Japanese aesthetics](https://en.wikipedia.org/wiki/Japanese_aesthetics), on the seven characteristics of Zen art in Shin'ichi Hisamatsu's *Zen and the Fine Arts* (Kodansha International, 1971).
- The seijaku theme, [README](https://github.com/raskell-io/seijaku), with its seven principles; the grade is the SVG filter in its `partials/grade_filter.html`.
- The ferry photo is mine, from the week of RSAC 2026; the two paintings were generated with ChatGPT on 16 December 2026.
