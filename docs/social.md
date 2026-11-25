# Social posts: X and LinkedIn

How raskell.io gets from a published page to a post on X or LinkedIn: what exists, how it was set up, how to use
it, what it costs, and what is still open. Written on 2026-11-23, the day it was built.

The short version: a post is **drafted** into a file in the repository root, **checked** by a task, **read and
approved** by Raffael, and only then **posted**. On X the posting is one command. On LinkedIn it is still copy and
paste.

## Where things stand

| Piece | State |
|---|---|
| Drafting for X and LinkedIn | works, through the `social` skill |
| Checking drafts | works, `mise run social-check` |
| Posting to X | works. First real post on 2026-11-24: a five-post thread with a picture, alt text, and a link, for the article "I Stopped Consuming" |
| Posting to LinkedIn | by hand; an API route is described in the issues, not built |
| Scheduling, a queue | not built |
| Replies, likes, follows, direct messages | never automated, on purpose |

## The pieces

| File | What it is |
|---|---|
| `.claude/skills/social/SKILL.md` | How an agent drafts, checks, and posts: the voice, the formats, the order of work, and the rule that nothing goes out before the author approves the wording |
| `.mise/tasks/social-check` | Checks every draft in the repository root. Its header documents the draft format |
| `.mise/tasks/x-post` | Posts an approved X draft through the X API. Its header documents the options and the endpoints |
| `x-<slug>.md`, `linkedin-<slug>.md` | The drafts, in the repository root. Gitignored; deleted after posting |
| `data/social.toml` | The log of what was posted to X; committed |
| `AGENTS.md`, "A social post" | The same workflow as a recipe, for any agent or person |

## Posting to X, step by step

1. **Publish the page first.** Remove `draft = true`, commit, push, and wait for the deploy.
2. **Draft.** Ask for an X post about the page (the `social` skill), or write `x-<slug>.md` by hand.
3. **Check.** `mise run social-check` lists every draft with its lengths, errors, and notes.
4. **Dry run.** `mise run x-post <slug>` prints each post with its length, the image and its alt text, and the
   cost. It posts nothing.
5. **Approve.** Read the output. Edit the draft and run step 4 again until it is right.
6. **Post.** `mise run x-post <slug> --yes`, with the four credentials in the environment (see "Credentials").
   The task uploads the image, sets its alt text, creates the first post, and chains the rest as replies.
7. **Afterwards.** Look at the thread on the profile, delete the draft, and commit `data/social.toml`.

### An X draft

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

- `page` is the path of the page on the site.
- `image` is a PNG, JPEG, GIF, or WebP in the repository, at most 5 MB. X does not take AVIF, so an article uses
  its hero PNG, `static/<slug>.png`. `alt` is required with an image. Every X post should carry a picture; the
  check notes a draft without one. A 3:1 hero is shown whole on the post's own page.
- Posts are separated by a line holding only `---`. Each has at most 280 characters, and a link counts as 23.
- What is written is what is posted. The task adds nothing, so the link is written where it should appear: at
  the end of a single post, or in the last post of a thread.
- `<!-- comments -->` are dropped.

### What the check enforces

Errors, which stop a post:

- an em or en dash, a filler word from `AGENTS.md`, "Archipelag" without ".io";
- a link to a page of this site that does not exist;
- on X: a missing `page`, an empty post, a post over 280 characters, a hashtag, an image that is missing, in the
  wrong format, over 5 MB, or without alt text;
- on LinkedIn: a post over 3000 characters.

Notes, which do not: a linked page that is still a draft, an X draft that never links its page, an X draft
without a picture.

Contractions are allowed in posts. The site is written without them; the posts follow the looser, spoken voice of
the LinkedIn posts that came before this tooling.

### What `x-post` refuses

- a draft that fails the check, run strictly: a linked page that is still a draft is an error here;
- a link to a page of the site that does not answer yet, so nothing goes out between a push and the end of the
  deploy;
- a draft that `data/social.toml` says was posted already, unless `--again` is given;
- any run without `--yes`.

If a thread breaks off halfway, the task records what went out and prints the command that continues it from the
next post (`--from N --reply-to <post id>`). Do not start again from the top.

## Credentials

The task signs its requests with OAuth 1.0a and reads four values from the environment:

| Variable | What it is, in the X Developer Console |
|---|---|
| `X_API_KEY` | the app's Consumer Key |
| `X_API_SECRET` | the app's Consumer Secret |
| `X_ACCESS_TOKEN` | the Access Token for the account |
| `X_ACCESS_SECRET` | the Access Token Secret |

These tokens do not expire, so there is no refresh step. They are kept in a secret store and supplied for the one
command that posts; they are never written to a file, printed, or committed, and the task writes nothing but the
log.

## One-time setup, as it was done on 2026-11-23

1. **Profile.** The account `@raskelll` existed and was already linked from the site (`twitter_handle` and the
   `social` list in `config.toml`, which feed the footer, `sameAs`, and the `twitter:` meta tags). The bio and the
   header picture were brought up to date; name, portrait, location, and link stayed.
2. **Developer account.** Created at console.x.com under the name "raskell.io", with a use-case description that
   says what the tooling does: posts and threads written and approved by hand, to the author's own account, a few
   times a week; no reading of other people's data; no automated replies, likes, follows, or direct messages.
   X holds the account to that description, so change it there before changing what the tooling does.
3. **App.** X creates one with the account. Under "User authentication settings": app permissions
   **Read and write**, type **Web app, automated app or bot**, and the site as callback and website URL (the form
   requires both; the task uses neither).
4. **Tokens.** On the app's "Keys & Tokens" tab, under "OAuth 1.0a keys": the Consumer Key and Secret, and an
   Access Token and Secret generated **after** the permission change. A token generated before it stays read-only.
5. **Credits.** The account is pay-per-use and starts at zero. 25 dollars of credits were added.

To redo it on another machine or after revoking the tokens, repeat step 4 and store the four values again.

## What it costs

Prices from X's pricing page on 2026-11-23, per request. They change; the Developer Console has the current ones.

| Request | Price |
|---|---|
| A post | $0.015 |
| A post that contains a link | $0.200 |
| Alt text for an image | $0.005 |

A five-post thread with a picture and one link is about $0.27. A single post with a link is $0.20. Linking once
per thread is the cheap habit. The dry run prints the cost of every draft.

## LinkedIn, for now

`linkedin-<slug>.md` is plain text: a hook, a few short paragraphs or bullets, the link near the end, a short line
of hashtags. `mise run social-check` checks it. Raffael pastes it into LinkedIn and turns the names of people and
companies into mentions there.

Posting through LinkedIn's API looks possible for a personal profile (the "Share on LinkedIn" product, scope
`w_member_social`), but the facts come from third-party guides and are not confirmed against LinkedIn's own
documentation: whether the scope needs a review, whether a self-made app gets refresh tokens (access tokens are
said to last 60 days), and whether mentions work. Issue #15 settles those before anything is built. A Premium
subscription plays no part; API access comes from a developer app.

## What is not automated, and why

- **Approval.** A person reads every post before it goes out. `x-post` is not part of CI.
- **Conversation.** Replies, likes, follows, and direct messages stay manual. X restricts automated replies, and
  the developer account's use-case description excludes them.
- **The browser.** Nothing is posted by driving x.com or linkedin.com in a browser. Both forbid it. The profile
  update in the setup was a one-off edit in the logged-in browser, not posting.

## When something goes wrong

| What happens | Likely cause |
|---|---|
| `Not posted: ... is still a draft` | the page still has `draft = true` |
| `Not posted: ... does not answer yet` | the deploy has not finished; wait and run it again |
| `Not posted: X_API_KEY ... not in the environment` | the credentials were not supplied for this command |
| `/2/tweets answered 401` | a wrong or revoked key or token |
| `/2/tweets answered 403` | the access token is read-only (generated before the permission change), or the text duplicates a recent post |
| `/2/tweets answered 402` or a message about credits | the credit balance is empty |
| `/2/media/upload` fails | the image; nothing has been posted at that point, so fix it and run again |
| The thread broke off | run the continuation command the task printed |

The causes for the status codes are expectations, not observations: the first real post went through without an
error, so none of the failures above has been seen yet.

## Open work

| Issue | What |
|---|---|
| #7 | X account: what is left is checking how a shared page looks, and closing the issue |
| #8, #9, #10 | The skill, the check, and the posting task: built and used for the first real post |
| #11 | Drafts from notes, the reading log, charts, photos, and datasets |
| #12 | A queue and scheduled posting |
| #13 | `mise run linkedin-post` |
| #14 | Linking posts back to pages, and looking at what gets read |
| #15 | LinkedIn developer app, sign-in, token renewal; the facts to confirm first |
| #16 | LinkedIn mentions of people and companies |
| #17 | LinkedIn formats beyond the article link |
| #18 | LinkedIn numbers and links back to pages |

## Sources

Checked on 2026-11-23 on docs.x.com: [Create Post](https://docs.x.com/x-api/posts/create-post),
[Upload media](https://docs.x.com/x-api/media/upload-media),
[Create media metadata](https://docs.x.com/x-api/media/create-media-metadata),
[Pricing](https://docs.x.com/x-api/getting-started/pricing),
[OAuth 1.0a: authorizing a request](https://docs.x.com/fundamentals/authentication/oauth-1-0a/authorizing-a-request),
and [X's automation rules](https://help.x.com/en/rules-and-policies/x-automation). The signing code is tested
against the worked example in X's OAuth documentation. The figure of 23 characters for a link is X's long-standing
rule and was not on the pages read that day.
