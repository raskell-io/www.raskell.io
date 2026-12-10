---
name: social
description: Draft, check, and post what raskell.io says on X and LinkedIn. Use when the user asks for an X post, a thread, a tweet, or a LinkedIn post about an article, review, note, talk, dataset, book, chart, or photo on the site, asks to announce or promote something that was published, asks what could be posted next, or asks to post, publish, or schedule a draft.
---

# Social posts for raskell.io

A post is drafted into a file in the repository root, checked, read by Raffael, and only then posted. Drafts are
never committed (`.gitignore` covers `x-*.md` and `linkedin-*.md`); what went out is recorded in
`data/social.toml`. `docs/social.md` is the guide for people: setup, costs, and what to do when a post fails.

| Step | X | LinkedIn |
|---|---|---|
| Draft | `x-<slug>.md` | `linkedin-<slug>.md` |
| Check | `mise run social-check` | `mise run social-check` |
| Post | `mise run x-post <slug>`, then `--yes` | copied by hand, for now |

## 1. Read before writing

- Read the page itself, all of it: the post says what the page argues, not what its title promises. Take the
  `description` and `in_short` as a map, then find the one sentence, number, table row, or quotation that
  carries the piece.
- Read two or three of the drafts already in the repository root for voice.
- The page must be published before its post goes out. A draft for an unpublished page is fine; the check notes
  it and `x-post` refuses it, as it refuses a link to a page the deploy has not put online yet.
- A quotation is exact and names its source. A claim about what a book or a person says is checked against the
  page, which was checked against the source.

## 2. Voice

The site is written; the posts are spoken. They are Raffael talking to people he knows.

- First person, concrete, a little dry. Contractions are fine here, unlike on the site.
- Open with the thing itself: a question the page answers, a surprising fact from it, or what he did. Never
  "New post", "I am excited", "Thrilled to share".
- Say something the reader can use without clicking. The link is for those who want the rest.
- Where it comes naturally, add what the page left out: a feeling, a doubt, what happened afterwards.
- No em or en dashes, no filler ("delve", "leverage", "unlock", "robust", "synergy", "transformative",
  "paradigm"), "Archipelag.io" in full, no engagement bait ("Thoughts?", "Agree?"), nothing partisan or activist.
- Never the same text on both channels. Write each for its place.

## 3. An X draft

```
+++
page = "articles/almost-irrelevant"
image = "static/almost-irrelevant.png"
alt = "What the picture shows, for someone who cannot see it."
+++

The first post.

---

The second post, if it is a thread.
```

- Every X post goes out with a picture; the check notes a draft that has none. Check that the subject of a
  wide hero sits in the middle, in case the timeline crops its sides.
- `page` is the path on the site. `image` is a PNG, JPEG, GIF, or WebP in the repository, at most
  5 MB (X does not take AVIF). For an article use the hero PNG, `static/<slug>.png`; for a review, the review
  card or the work's cover. `alt` is required with an image.
- One post for a note, a reading take, a photo, a chart entry. A thread of three to five for an article, one idea
  per post, each readable alone. Posts are separated by a line holding only `---`.
- 280 characters a post; a link counts as 23. Lists work as short lines, since there is no Markdown.
- No hashtags.
- What is written is what is posted, so write the link where it should appear: at the end of a single post, in
  the last post of a thread. A post with a link costs about thirteen times one without, so link once.
- Mention an account (`@name`) only when the page is about their work and the handle was checked.

## 4. A LinkedIn draft

Plain text, no front matter needed; up to 3000 characters, most land between 1300 and 2000.

- A hook from Raffael's own angle, two to four short paragraphs or a few bullets with what stayed with him, the
  link on its own line near the end.
- Names of people and companies as plain text; Raffael turns them into mentions when he pastes the post.
- A last line of hashtags, as the existing drafts have. Keep it short.

## 5. Check, show, post

1. `mise run social-check` (or with a file). Fix every error.
2. `mise run x-post <slug>` prints each post with its length, the image, and the cost. Show that output to
   Raffael, or the draft itself, and wait for him to approve the wording.
3. Only when he says so: `mise run x-post <slug> --yes`, with `X_API_KEY`, `X_API_SECRET`, `X_ACCESS_TOKEN` and
   `X_ACCESS_SECRET` supplied from the secret store for that one command. Never print, store, or commit them.
   An earlier approval does not cover a later draft, and an edited draft is shown again.
4. If a thread breaks off, the task prints the command that continues it. Do not start it again from the top.
5. Delete the draft after it is posted, and commit `data/social.toml` with the next commit.

Replies, likes, follows, and direct messages are never automated, and nothing is posted by driving the X or
LinkedIn sites in a browser: both forbid it.

## 6. What else is worth posting

Not only new articles. When asked what could go out next, look at what `data/social.toml` does not list yet:

- a note: its one idea;
- a work in `data/reading.toml`: the `take` and the rating, with the cover;
- a review: one exact quotation with its chapter, and the verdict;
- an entry of a cover chart, with its artwork and its `note`;
- a photo from `data/gallery.toml`, with its caption and place;
- one finding from a dataset, with the figure;
- an older article whose argument still holds.
