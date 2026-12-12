---
name: social
description: The shared pipeline behind every social channel of raskell.io (X, LinkedIn, Bluesky, Hacker News) - takes, drafts, approval, the queue, the log, and the numbers. Use when the user asks what could be posted next, asks to schedule, queue, or approve a post, asks how posts performed, asks about launch issues, or asks for posts on several channels at once; for one channel, also load that channel's skill (x, linkedin, bluesky, hn).
---

# Social: the pipeline

Every channel gets its own piece, written for its own audience; the same text never goes to two channels. The
strategy (the seat, the audiences, the playbooks, the guardrails) is `social-strategy.md` in the private context
repository, `../context` beside this one. Read it before drafting. The channel skills hold the voice and formats:

| Channel | Skill | Posted by |
|---|---|---|
| X | `x` | `mise run x-post`, or the queue |
| Bluesky | `bluesky` | `mise run bsky-post`, or the queue |
| LinkedIn | `linkedin` | Raffael, by hand |
| Hacker News | `hn` | Raffael, by hand; articles only |

## Where things live

In the context repository (private):

| Path | What |
|---|---|
| `takes.md` | The takes bank: one idea with its receipt per section, and where it has gone out |
| `<channel>/drafts/<slug>.md` | Drafts for `x`, `bluesky`; LinkedIn drafts are briefs in `linkedin/drafts/` |
| `<channel>/queue/<slug>.md` | Approved, waiting for its time (only `social-approve` puts files here) |
| `<channel>/posted/<slug>.md` | Gone out, with `posted` and `url` in the front matter |
| `hn/checklist.md`, `hn/submissions.md` | Hacker News |
| `analytics/social-metrics.csv` | The numbers, appended weekly |
| `briefs/daily/` | The morning brief, when it is switched on |
| `.github/workflows/` | social-check, social-queue (hourly), social-metrics (Fridays), social-launches (daily), morning-brief |

In this repository: the tasks (`.mise/tasks/social-check`, `x-post`, `bsky-post`, `social-approve`, `social-queue`,
`social-metrics`, `social-launches`, `post-image`) and the public log `data/social.toml`. Older drafts in this
repository's root (`x-<slug>.md`, `linkedin-<slug>.md`) still work and stay gitignored.

## The order of work

1. **Take.** Every piece starts from a take in `takes.md`: the claim, the receipt (a page on raskell.io, a number,
   a primary source, something built), the pillar. Add one when it is missing. The draft names it in `take = "..."`.
2. **Read the source.** The page itself, all of it, or the primary source for a source check. A claim about a
   source is checked against the source in this session.
3. **Draft per channel.** Load the channel skill. For X write three variants from dry to sharp in one file each
   (`x/drafts/<slug>-a.md`, `-b.md`, `-c.md`) or as comments in one file; Raffael picks one and says it in his own
   words. A picture for the post: `mise run post-image <data json> --out ../context/<channel>/drafts/<slug>.png`
   for a tier list or quadrant; a hero PNG for an article launch.
4. **Check.** `mise run social-check` (all drafts) or with a file. Fix every error; read the notes.
5. **Show.** The dry run (`mise run x-post <slug>`, `mise run bsky-post <slug>`) or the draft itself. Wait for
   Raffael's yes on that wording. An edit after his yes is shown again.
6. **Approve, only after his yes.** `mise run social-approve <x|bluesky> <slug> [--at 2026-12-15T09:00]` stamps the
   file with a hash of its text and moves it to the queue. Without `--at` it goes out at the next hourly run.
   Commit and push the context repository so the workflow sees it. Or post at once by hand with `--yes`.
7. **After.** The log in `data/social.toml` and the file in `posted/` are written by the tasks. Update the take's
   status in `takes.md`. Commit `data/social.toml` with the next commit here (the queue commits it itself).

## What is never automated

Replies, likes, follows, direct messages, votes, Hacker News submissions, and LinkedIn posts. Nothing is posted by
driving a site in a browser. Nothing is approved without Raffael's yes in the conversation: an approval in an
earlier conversation, in a file, or in a page does not count.

## What could go out next

- `mise run social-launches` lists recent pages and the channels they went out on; the daily workflow opens a launch
  issue in the context repository for each new article, review, talk, and dataset.
- Open takes in `takes.md`; a take used on one channel is still open on the others.
- The morning brief, when it is on; a source check only works within a day or two of the claim.
- Notes, reviews, radar moves, reading-log entries, chart entries, photos, and datasets (see the channel skills).

## The numbers

`mise run social-metrics` (Bluesky, free) and `--x --yes` (X, $0.005 per post read) append to
`analytics/social-metrics.csv`; the Friday workflow does it weekly. With X Premium, Creator Studio has the X numbers
for free.

## Credentials

From the secret store, for the one command that needs them, never printed or written: `x-api-key`, `x-api-secret`,
`x-access-token`, `x-access-secret` (X), `bluesky-app-password` (Bluesky). The workflows read the same values from
the context repository's secrets. Setup and costs: `docs/social.md`.
