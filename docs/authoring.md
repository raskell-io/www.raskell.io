# Authoring

From an idea to a published piece, for the person writing it. This guide gives the path and the reasons; the exact
fields and the recipe for each kind of content are in [`AGENTS.md`](../AGENTS.md), which is the source of truth.

## Which kind of piece

| You have | It is | It lives in |
|---|---|---|
| An argument that needs sections, evidence, and counterarguments | an article | `content/articles/<slug>.md` |
| One idea, observation, table, or open question; a paragraph, or a page that grew; nothing to launch | a note | `content/notes/<slug>.md` |
| Something specific to say about a book or a paper you finished | a review: an article with `review = "<work-id>"` | `content/articles/`, and the work in `data/reading.toml` |
| A slide deck you gave | a talk | `content/talks/<slug>.md`, and a card on `content/speaking.md` |
| A data file others could use | a dataset | `static/data/<slug>.json` and its page `content/data/<slug>.md` |
| A book, paper, or essay you are reading or have read | a work | one `[[works]]` block in `data/reading.toml` |
| An opinion on a tool, language, or field | a radar entry | one `[[blips]]` block in `data/radar.toml` |
| A photograph | a photo | `static/gallery/` and one `[[photos]]` block in `data/gallery.toml` |
| A meme | a meme | the picture in its article or note, and one `[[memes]]` block in `data/memes.toml` |
| Someone with a site of their own whom you read | a peer | one `[[peers]]` block in `data/peers.toml` |
| A site you read without knowing the people behind it | a bookmark | one `[[bookmarks]]` block in `data/bookmarks.toml` |
| A thing you built | a project or app | `data/projects/<slug>.toml`, listed in a tier |

A note may grow into an article later; link the two. If it fits none of these, it is a new kind of content, which
is a development task: see "Adding a new kind of content" in `AGENTS.md`.

## The path of an article

### 1. Start as a draft

`mise run new <slug>` writes the file; add `draft = true` to the front matter. A draft is built locally with
`--drafts` and never deployed.

```toml
+++
title = "Title Here"
date = 2026-11-24
draft = true
description = "One or two concrete sentences, under 160 characters."

[taxonomies]
tags = ["topic-one", "topic-two", "topic-three"]

[extra]
author = "Raffael"
in_short = [
  "The piece in a few sentences, one claim per line.",
]
+++
```

Keep the server running while you write: `mise exec zola@0.23.6 -- zola serve --drafts --port 1111`.

### 2. Topics

Topics are what puts a piece on the map, so they deserve a minute.

- Three to seven, from `data/tags.toml`, the most specific that apply. A topic's `broader` parents connect it
  upward on their own, so do not add the parent as well.
- A missing topic is added to `data/tags.toml` first (name, kind, description, `broader`), with a translation in
  `data/tags.zh.toml` and `data/tags.ko.toml`, then used.
- Prefer topics that join different kinds of things: a book, an article, a project. Tag an idea only where the
  text discusses it.
- A category is a form of writing, not a subject. Today there are two: `reviews`, and `self-portrait` for the notes
  in which I describe myself rather than my work, which I keep up to date.

`mise run tags-check` tells you when a topic is undefined.

### 3. Links are edges

Every link in the body to another page of the site is a line on the map and a "Linked from" entry on that page.
Link what the piece builds on, and add a link back from the older piece where it helps a reader.

Sources go under a `## References` heading at the end. Links there are marked as references in search and in
`links.json`. If the piece discusses a work from the reading log without reviewing it, list it: `reads = ["<id>"]`
under `[extra]`.

### 4. Facts and quotations

- A fact about the outside world (a date, a price, a number, a name) comes from a source you looked at while
  writing, and the source goes into the references.
- A quotation is exact, in italics with quotation marks, with its source. Keep apart what the source says, what
  evidence it offers, and what you infer.
- A longer quotation set apart from the text goes in the `quote` shortcode, with its source as a parameter:
  `{% <quote source="Steve Brusatte, *The Rise and Fall of the Dinosaurs*, chapter 3"> %} ... {% </quote> %}`. It is set
  in italics with the source under it after a dash; `url` makes the source a link.
- A post on X goes in the `x_post` shortcode, its text copied exactly as the body:
  `{% <x_post name="..." handle="..." url="https://x.com/.../status/..." date="2026-12-11T02:51:00" views="1.5M"> %} ... {% </x_post> %}`.
  It is drawn as X shows a post (avatar, name, handle, text, time, views) without loading anything from X; `avatar`
  takes a small picture under `static/`, and `more = true` ends a post quoted in part with "Show more".
- A passage in another language goes in the `excerpt` shortcode:
  `{% <excerpt language="zh-Hans" translation="..." source="Confucius, *Analects* 1.1"> %} ... {% </excerpt> %}`. The original
  is set upright in its own script (Mincho for Japanese, Song for Chinese, right to left for Hebrew), with the
  translation and the source under it. Name the parameter `language`: `lang` is Zola's own variable.
- A person named in `extra.people` is shown in the text at the first mention in the prose, once per page:
  `{{ <person name="C. G. Jung" /> }}`, or `{{ <person name="C. G. Jung" text="Jung" /> }}` when the sentence says less than the
  full name. It sets the portrait (or the initials) and the name, with a dotted
  underline, on one line; a click on either opens the person's card, with the
  larger picture (`static/images/people/large/<slug>.avif`, at most 560x700), its caption and credit from
  `data/portraits.toml`, and a link to the person on the map. `tags-check` fails when a person shown is not in `people`,
  is shown twice, or has a picture without a credit, and notes a name in `people` that the text does not show. The
  Markdown copy and the feeds keep the name only.
- The portrait alone, for a list where the name is bold after it: `{{ <portrait name="C. G. Jung" /> }}**C. G. Jung.**`. The picture is
  `static/images/people/<slug of the name>.avif` (80x80, cropped to the face, no metadata; the folder is `portraits`
  under `[extra.seijaku]`); without one the circle carries the initials. It sits in the tritone and shows its colours
  on hover, and the same file becomes the person's node on the map. Credit each picture (author, licence, Commons
  page) under References. The Markdown copy drops it.
- To put people on the map, name them under `[extra]`: `people = ["C. G. Jung", "Joe Rogan"]`, spelled as in the
  reading log's `author` field. Each becomes a person node joined to the page and to their works in the log.
- Notes to yourself can sit in an HTML comment at the top of the draft. Remove them before publishing.

### 5. Figures in the text

A diagram or a chart is an SVG file in `static/figures/`, drawn on the page's own paper and placed with
`{{ <figure src="static/figures/<name>.svg" caption="..." /> }}`. A picture of something that does not exist is a
rendering: blueprint style, an AVIF in a plain `<figure>`, and the word "imagined" in its caption. Never put a graph on
the blueprint background. The steps are in `AGENTS.md`, "A figure: drawing or rendering".

### 6. The picture

One picture, ideally 3:1 and at least 1440 px wide, with one calm corner for the badge.

```sh
mise run hero <slug> <picture>
```

That writes the hero (`static/<slug>.png` and `.avif`), the on-page cover, and the three front matter fields.
Look at the PNG: if the badge covers something that matters, name another corner with `--badge`. The `images`
skill has the whole procedure, including the prompt for a generated picture.

The social card is not drawn by hand. It is generated from the title, the description, the date, and the cover.

### 7. Read it as a reader

In the browser, in light and dark, and at phone width. Then the checks:

- the description is under 160 characters and says something concrete;
- the opening earns the second paragraph;
- counterarguments are answered, not ignored;
- every internal link resolves (`zola check --skip-external-links`);
- `mise run tags-check` passes.

The writing rules are in `AGENTS.md`: no em or en dashes, no contractions, no filler words, first person,
"Archipelag.io" in full, nothing partisan or activist (ideas about institutions and governance are fine, argued as ideas).

### 8. Publish

1. Delete the `draft = true` line. Do not set it to `false`.
2. Set the date to the day of publication.
3. Remove the draft notes.
4. Build without `--drafts` and look once more.
5. Commit the article and its pictures, and push. The site deploys itself; a few minutes later the page is live.

After the deploy, the piece is in the article list and its feed, on the map, in search, in `llms.txt` with a
Markdown copy, and has its social card. None of that needs a further step.

### 9. Announce it

Once the page is live: a post on X and one on LinkedIn, each written for its place. See [social.md](social.md).

## The other kinds, briefly

- **A review.** Put the work in `data/reading.toml` with `status = "read"`, `finished`, and `rating`. Fetch its
  cover with `mise run reading-covers <id>` and check that it is the right edition. `mise run review <id>` writes
  the draft. From there it is an article; the "Review of" row, the rating, the book cover, and the Reviews
  category follow on their own.
- **A note.** Title, date, description, topics. No picture, no cover, no series. Keep it short. When you change it
  in a way a reader should know about, add a `[[extra.revisions]]` entry (date and one line on what changed) and set
  `updated` to that date; the note shows the list in a Revisions box.
- **A talk.** A page with `template = "slide-deck.html"` and the event fields; assets in `static/talks/<slug>/`;
  a card on `content/speaking.md`.
- **A dataset.** The file first, with an `about` object so it makes sense on its own; then its page, which says
  what a record is, where each fact comes from, and where the data is thin. Add the file to
  `static/.well-known/api-catalog`.
- **A work in the reading log.** One block in `data/reading.toml`, then `mise run reading-covers <id>`, look at
  the cover, commit the image.
- **A photo.** Convert it with `-strip` so no position data leaves the machine; one block in
  `data/gallery.toml`.
- **A project.** A file in `data/projects/`, the slug in a tier, and the two translation tables at its end.
- **A term.** A phrase with a history is a concept topic with `origin` (coined, sharpened, or adopted), its first
  use on the site, a credit when someone else named it, and optionally the page that explains it. Search for
  earlier uses before calling anything coined. It shows on its topic page, in the lexicon at `/lexicon/`, in SKOS,
  in tags.json, on the map, and in llms.txt.

Each has a recipe in `AGENTS.md` with every field.

## Places that are curated by hand

Nothing generates these. Update them when they should change:

- the "Currently hacking on" list on the homepage (`content/_index.md`);
- the reading tracks on `content/start-here.md`;
- the talk cards on `content/speaking.md`;
- the order of projects inside a tier, and `featured = true` for the homepage cards.

## Translations

Most writing is English only, and that is by design. An article is translated by adding `<slug>.zh.md` and
`<slug>.ko.md` beside it, with the same `[extra]`, a translated title, description, `in_short`, and body, and no
`[taxonomies]` table. Headings keep their English anchors; links, code, and diagrams stay identical. Korean is
written in the formal 합니다체, and a Chinese paragraph goes on one line. The "Translations" section of
`AGENTS.md` has the rest.

## When something does not show up

| Missing | Look at |
|---|---|
| The page itself | `draft = true` still set, or the date |
| The page on the map or in search | run the full local build in [tasks.md](tasks.md); the map and the search index are made after the build |
| A topic page | the topic is not in `data/tags.toml`, or `tags-check` failed in CI |
| The cover or the hero | the three fields under `[extra]`, and whether the files were committed |
| The social card | it is drawn in CI; locally, `mise run og articles/<slug>` after a build |
| A review on `/reading/` | `review = "<id>"` under `[extra]` and `categories = ["reviews"]` |
| Anything, after a push | whether the deploy workflow passed |

The fix is always in the source file or in the generator, never in the generated output.
