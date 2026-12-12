---
name: hn
description: Prepare a raskell.io article for Hacker News - decide whether it qualifies, pick the time, write the first comment, and log the result. Use when the user mentions Hacker News, HN, Show HN, or asks where an article could get read by engineers. Nothing is submitted by an agent.
---

# Hacker News

Sceptical senior engineers. They reward original work, numbers, admitted limits, and an author who answers in the
comments. They punish self-promotion, marketing tone, and thin posts. Submitting, commenting, and voting stay with
Raffael; nothing here is automated, and nothing is submitted by driving the site.

## What the agent does

1. Read the article and `hn/checklist.md` in the context repository, and say plainly whether it qualifies: original
   work, something a reader can check, readable without the rest of the site, nothing of his own submitted in the
   last four weeks (`hn/submissions.md`). Most articles do not, and that is fine.
2. If it qualifies: the exact title (the article's own, no editorialising), the canonical URL, the next good slot
   (Tuesday to Thursday, 14:00 to 16:00 Swiss time), and a draft of the first comment: what he would do differently,
   or the one limit the article admits. Plain, no links to more of his pages.
3. Afterwards, when he reports the result: a line in `hn/submissions.md`, and the take's line in `takes.md`.

## Never

Ask anyone to vote, post the HN link elsewhere asking for support, submit from a second account, or resubmit the same
article within a year.
