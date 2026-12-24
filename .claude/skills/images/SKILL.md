---
name: images
description: Prepare any picture that goes on raskell.io. Use when the user hands over or mentions an image for the site (an article hero or banner, a generated illustration, a book review card, a photo for an article or the gallery, a cover, a logo or media kit file), asks for a hero prompt, asks to add the raskell brandmark to a picture, or asks why an image looks wrong on a page, a card, or a cover.
---

# Images on raskell.io

Every picture has one kind, one command or recipe, and one place it is registered. `AGENTS.md` holds the
recipes; this skill is the order of work and the judgement the commands cannot make.

## 1. For every picture

- Find the file the user means. They name it, or it is the newest image in `~/Downloads` or
  `~/Downloads/raskell-io.heros/`. Say which file you took. Never open the Photos library.
- Copy it into the session scratchpad and work on the copy. Look at it (Read tool) before doing anything:
  what it shows, where the subject sits, which corners are calm, whether it carries text.
- No metadata leaves the machine. A phone writes the GPS position into EXIF: check with
  `magick identify -format '%[EXIF:GPS*]' <file>` and write every output with `-strip`. `mise run hero` and
  `mise run brand-kit` strip on their own; `mise run tags-check` rejects a gallery file that still has any.
- AVIF for the page, PNG only where a card or a download needs it. At most 2400 px wide.
- Alt text says what is in the picture for someone who cannot see it. A caption is in the site's voice.
- After a new or replaced review card or gallery photo: `mise run image-sizes` writes the smaller copies that small
  screens load, and `tags-check` fails without them. The cover tasks run it themselves. Commit `static/small/` and
  `data/image-sizes.json` with the picture.
- Look at the result too, on the page it lands on, in light and dark and at phone width.

## 2. Which kind

| Kind | Made with | Lands in |
|---|---|---|
| Article hero | `mise run hero <slug> <picture>` | `static/<slug>.png`, `.avif`, `static/covers/<slug>.avif`; `image`, `cover`, `hero` in the front matter |
| Review card (book reviews) | a 1200x630 PNG the user makes, then `magick static/review-<id>.png -strip -quality 55 static/review-<id>.avif` | `static/review-<id>.png` and `.avif`, `og_image` in the review; the PNG is the social card and shows on the Start here cards, the AVIF is the review's thumbnail in post lists and its home page card (without it they fall back to the book cover) |
| Photo in an article | `mise run photo <picture> <slug>-<what>`: 2:1, 1600 px, in the tritone, stripped | `static/<slug>-<what>.avif`, a `<figure>` in the body, and a block in `data/gallery.toml` with `graded = true` |
| Diagram or chart | an SVG from the theme's `docs/figure-starter.svg`; recipe "A figure: drawing or rendering" in `AGENTS.md` | `static/figures/<name>.svg`, placed with the `figure` shortcode; never on a blueprint background |
| Rendering of an imagined thing | the `blueprint` preset in [styles.md](styles.md), then `magick in.png -strip -quality 62 out.avif` | `static/images/unbuilt/<name>.avif`, a plain `<figure>` whose caption says "imagined" |
| Gallery photo | recipe "A new photo" in `AGENTS.md` | `static/gallery/<id>.avif`, a block in `data/gallery.toml` |
| Cover of a work | `mise run reading-covers <id>` | `static/covers/reading/` |
| Logo, mark, portrait for others | `mise run brand-kit` | `static/brand/`, shown on `/brand/` |

## 3. An article hero

Start from a preset in [styles.md](styles.md): the catalog of the site's art styles, each with its reference picture,
a STYLE paragraph to paste, and the kinds of piece it suits, including the silly register (memes and games, restaged
with our own mascots). Pick the style when the draft is outlined, and add a new look there once it has worked.

1. **The prompt, when the user asks for one.** Write `hero-prompt-<slug>.md` in the repo root (never
   committed). Ask for an ultra-wide picture, aspect ratio 3:1, with the subject clear of the edges. Give the
   style, the scene read from left to right, and the composition: one corner calm (about 15% of the width and
   30% of the height) for the brandmark, and a calm strip along the bottom if there will be a caption. Either
   no text at all, or the exact words spelled out. No logos, no mascots, no borders: the task adds the mark.
2. **The picture.** 3:1 and at least 1440 px wide is ideal. Anything else is cropped to 3:1; pick `--focus` so
   the subject survives, and tell the user what was cut.
3. **Run it.** `mise run hero <slug> <picture>`. It prints how busy each corner is and puts the badge in the
   calmest one.
4. **Judge the corner.** The ranking only measures detail. Look at the PNG: the badge must not cover a face, a
   hand, or the one thing the picture is about, and it should not sit on the reader's way into the scene. If it
   does, run again with `--badge top-right|top-left|bottom-right|bottom-left`. When two corners are equally
   good, prefer top right, where the older heroes have it.
5. **Caption, only if the user wants one.** `--caption "One line."` One short sentence that is understood at a
   glance without the article. It moves to the bottom right when the badge is bottom left.
6. **Check.** The article page (the cover beside the title, toned, colour on hover), then the social card:
   `mise exec zola@0.23.6 -- zola build --drafts && mise run og articles/<slug>`.

Heroes made before November 2026 are a picture on a white 960x300 canvas, composed by hand. Leave them as
they are; `mise run covers <slug>` still crops those, and skips the new ones (`hero = "bleed"`).

## 4. A photo

- People and places, not plates of food or close-ups of slides. A photo with other people's faces is the
  user's call: ask before adding one that is not already on the site. Strangers recognisable in the background
  are worth a question too: blur them or accept them, the user decides.
- **A photo in an article gets the house treatment by default, without being asked:** cropped to 2:1, 1600 px
  wide, toned in the site's tritone, metadata stripped. That is what the photos of Agentic Engineering Days Zurich
  have, and it is one command: `mise run photo <picture> <slug>-<what>`. The tone is read from the theme's
  `seijaku-grade` filter (`themes/seijaku/templates/partials/grade_filter.html`), so it matches the covers and the
  gallery exactly. `--focus north|south` when the centre crop would cut a face (2:1 costs a 16:9 phone photo about
  a tenth of its height; say what was cut). `--ratio 2.4:1` for a wide scene, as the conference foyer has.
  `--no-grade` only when the user wants the colour kept.
- The task prints the `<figure>` with the real width and height and a `[[photos]]` block; fill in the alt text
  (what is in the picture, without naming people unless the caption does) and a caption in the site's voice.
  Captions are numbered by the page.
- Gallery photos that are not in an article: `magick in.heic -auto-orient -resize '2400x>' -strip -quality 60
  static/gallery/<id>.avif`, in colour; the gallery lays the tritone over them.
- Register it in `data/gallery.toml` (fields at the top of that file): place no finer than a city, the month,
  topics for what it shows, `page` for the article it illustrates. `graded = true` for a photo made with
  `mise run photo` (the file already carries the tritone); leave it out for one in colour. Register an article's
  photo when the article is published, not while it is a draft.

## 5. Report

Say which file was used, what was written where, which corner the brandmark took and why, and anything cut
or covered. Show the result: the local preview URL, or the path of the PNG. Commit and push only when asked;
`hero-prompt-*.md` files stay out of the commit.
