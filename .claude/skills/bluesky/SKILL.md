---
name: bluesky
description: Write and post raskell.io's Bluesky posts for developers and the open web - craft, open tooling, build logs, links to real write-ups. Use when the user asks for a Bluesky post, a skeet, or a thread on Bluesky, or asks to post or schedule something there. Load the social skill too for the shared pipeline.
---

# Bluesky

The audience is developers and the open web: open source, the indie web, Rust and Haskell people. They reward
earnestness, craft, open tooling, and links to real write-ups. They punish growth hacking and X-style dunking.

## Formats

- Build logs: what was built, what broke, what it taught; with a picture of the real thing.
- Notes and articles: one sentence of substance, then the link. A link to the draft's `page` gets a link card with
  the page's title, description, and social card, made by `bsky-post`.
- The site's machinery: seijaku, the map, the MCP server, llms.txt, the datasets.
- Tools and languages, reviews with their verdict.
- Quote posts: `quote = "https://bsky.app/profile/<handle>/post/<id>"` in the front matter.

## Voice

Warmer and more earnest than X; craft over edge. Links are welcome. Hashtags are allowed but rarely needed. The aura
rules from X apply here too as errors (no announcement voice, no teaching formats, no growth emoji). No em or en
dashes, no filler words.

## Limits

300 graphemes and 3,000 bytes a post; a thread is posts separated by a line holding only `---`. One image per draft
(`image` and `alt`), up to 2 MB, PNG, JPEG, GIF, or WebP. `lang` defaults to "en". (Lexicons in
github.com/bluesky-social/bsky, read 2026-12-12.)

```
+++
page = "articles/hire-the-harness-write-the-job"
take = "harness-is-the-employee"
+++

Rewrote my agent platform at half the size. The decision record says why: harnesses are the primary employees.
Write-up, with the parts I got wrong: https://raskell.io/articles/hire-the-harness-write-the-job/
```

## Posting

`mise run bsky-post <slug>` (dry run), then after Raffael's yes either

```
secret run BSKY_APP_PASSWORD=bluesky-app-password -- mise run bsky-post <slug> --yes
```

with `BSKY_HANDLE` set (or `bluesky_handle` in config.toml), or `mise run social-approve bluesky <slug> --at <time>`
for the hourly queue. Bluesky does not charge for posting. Three to five posts a week, mostly adaptations of the
week's takes, never copies of the X text.
