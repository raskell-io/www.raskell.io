---
name: x
description: Write and post raskell.io's X posts for the AI scene, in a voice that builds standing rather than reading as LinkedIn. Use when the user asks for an X post, a tweet, a thread, a source check of a viral claim, a reply idea, or a quote post, or asks to post or schedule something on X. Load the social skill too for the shared pipeline (takes, approval, queue).
---

# X

The audience is AI builders: agent and AI engineers, people around the labs, tool makers. They reward being early,
insider detail, deadpan wit, and real artifacts. They punish the LinkedIn voice, teaching formats, credentials,
links in every post, and text that sounds like a model wrote it, which includes first drafts from this agent.

## The seat

The builder who read the source: an Applied AI Architect in Basel who builds agent platforms, reads the primary document while
the timeline guesses, and says dryly what is true. The edge goes to claims, products, hype, rumours, and benchmark
theatre. Never to a person.

## Formats

| Format | Shape |
|---|---|
| Source check | The viral claim's URL at the end (X shows it as a quote), the primary source, one dry line. Within a day or two of the claim, or not at all |
| Builder receipt | A number and a self-own: "Wrote 44,000 lines of Rust in January so agents had a place to work. Deleted half of it in October. The harness was the employee all along." |
| One-liner thesis | A take from `takes.md`, said the way he would at a bar to another builder |
| Chart | A tier list or two-axis chart of claims, tools, or predictions, rendered with `mise run post-image`, scored later |
| Launch thread | For an article: the take and the picture in the first post, one idea per post, the link in the last |

## Voice

- One or two sentences. No explanation of the joke, no question at the end.
- Sentences start with a capital letter, and "I" is upper case. The all-lowercase style is common in the AI scene and
  is not Raffael's voice; `social-check` rejects it.
- Specific: a number, a name of a tool, a date, a line from a primary source.
- Contractions are fine. No hashtags. No em or en dashes. No filler words.
- Brainrot words (aura, mogger, cooked, unc, NPC) are quoted, never spoken.
- Corporate vocabulary (operating model, guardrails, auditability, stakeholders, at scale) belongs on LinkedIn.
- No credentials ("as an AI architect", "RSAC speaker"); the work speaks.

`social-check` enforces the hard rules as errors (announcement voice, teaching formats, tour-guide phrases, drumrolls,
networking talk, growth-playbook emoji, engagement bait) and notes the soft ones (corporate words, credentials,
brainrot used straight, a link in the first post of a native take).

## Drafting

- Write three variants from dry to sharp. Raffael picks one and says it in his own words; edit only by cutting.
- A native take has no `page`; a launch has `page = "articles/<slug>"`.
- Pictures: real artifacts (a terminal, a diff, a chart, a table, a screenshot of a primary document), PNG, JPEG,
  GIF, or WebP under 5 MB, always with `alt`. The raskell badge belongs on article heroes only, not on native takes.
  Other people's charts are quoted with a link and faces pixelated.
- Links go in a comment, as on LinkedIn: X shows posts with an outside link to fewer people. A link to an outside
  page appears only in the last post, a reply of its own (in a native take the second post, in a launch thread the
  last), never in the first post or the middle of a thread. `social-check` makes anything else an error.
- Links cost too: a post with a link is $0.20, one without $0.015 (pay-per-use, 2026-11-23).
- Quote posts: the API's `quote_tweet_id` needs an Enterprise plan (docs.x.com, 2026-12-12). End the text with the
  quoted post's URL instead.
- Mention an account only when the post is about their work and the handle was checked (`x/accounts.md` in the
  context repository).

```
+++
take = "harness-is-the-employee"
image = "harness-diff.png"
alt = "What the picture shows, for someone who cannot see it."
+++

Wrote 44,000 lines of Rust in January so agents had a place to work. Deleted half of it in October.

---

The decision record, if you want the long version: https://raskell.io/articles/hire-the-harness-write-the-job/
```

## Posting

`mise run x-post <slug>` (dry run, with the cost), then after Raffael's yes either `mise run x-post <slug> --yes`
with the four credentials from the secret store for that one command:

```
secret run X_API_KEY=x-api-key X_API_SECRET=x-api-secret X_ACCESS_TOKEN=x-access-token X_ACCESS_SECRET=x-access-secret -- mise run x-post <slug> --yes
```

or `mise run social-approve x <slug> --at <time>` for the hourly queue. If a thread breaks off, run the command the
task prints; never start again from the top.

## Replies

Replies grow a small account faster than posts, and they stay manual: X restricts automated replies. When asked, find
posts from the last hours in `x/accounts.md` where there is something concrete to add (a number, a counterexample,
something built) and suggest a reply; Raffael writes and sends it himself.
