# Social posts: X, LinkedIn, Bluesky, Hacker News

How raskell.io gets from an idea or a published page to a post on each channel: what exists, how it was set up, how
to use it, what it costs, and what is still open. First written on 2026-11-23 for X and LinkedIn; widened on
2026-12-12 to four channels, a queue, and workflows.

The short version: every post starts from a **take** (an idea with its evidence on the site), is **drafted** for one
channel in the private context repository, **checked** by a task, **read and approved** by Raffael, and only then
**posted**: on X and Bluesky by a command or by the hourly queue, on LinkedIn and Hacker News by hand. The same text
never goes to two channels. The strategy behind it (audiences, voice per channel, guardrails) is
`social-strategy.md` in the context repository.

## Where things stand

| Piece | State |
|---|---|
| Drafting per channel | the skills `social` (the pipeline), `x`, `linkedin`, `bluesky`, `hn` |
| Checking drafts | `mise run social-check`: lengths, the writing rules, the aura rules for X and Bluesky, links, approval stamps |
| Posting to X | `mise run x-post`. First real post on 2026-11-24 |
| Posting to Bluesky | `mise run bsky-post`; tested against a mock server, no real post yet |
| Approval and a queue | `mise run social-approve` stamps a draft and queues it; `mise run social-queue` and an hourly workflow post what is due |
| Numbers | `mise run social-metrics`, weekly workflow; Bluesky free, X optional |
| Launch issues | `mise run social-launches`, daily workflow that opens an issue per new article, review, talk, dataset |
| Morning brief | a weekday workflow that writes three news items with sources and suggested takes; off until switched on |
| Pictures for posts | `mise run post-image` renders a tier list or quadrant as a PNG |
| Posting to LinkedIn, submitting to Hacker News | by hand, on purpose |
| Replies, likes, follows, direct messages, votes | never automated, on purpose |

## The pieces

| File | What it is |
|---|---|
| `.claude/skills/social/`, `x/`, `linkedin/`, `bluesky/`, `hn/` | How an agent works: the pipeline, and the voice and formats of each channel |
| `.mise/tasks/social-check` | Checks drafts; also the shared code the other tasks load. Its header documents the draft format |
| `.mise/tasks/x-post`, `bsky-post` | Post an approved draft. Their headers document the options and the endpoints |
| `.mise/tasks/social-approve`, `social-queue` | Stamp an approved draft and queue it; post what is due |
| `.mise/tasks/social-metrics`, `social-launches` | The numbers; recent pages and where they went out |
| `.mise/tasks/post-image` | A tier list or quadrant from a data file, as a PNG for a post |
| `tests/social_e2e.py` | End-to-end test against mock servers; `.github/workflows/social-tools.yml` runs it |
| `data/social.toml` | The public log of what was posted, every channel; committed |
| context: `takes.md` | The takes bank |
| context: `x/`, `bluesky/` | `drafts/`, `queue/`, `posted/` per channel |
| context: `linkedin/` | Briefs, records, comment guardrails (as before) |
| context: `hn/` | The checklist and the log of submissions |
| context: `analytics/social-metrics.csv` | The weekly numbers |
| context: `.github/workflows/` | `social-check`, `social-queue`, `social-metrics`, `social-launches`, `morning-brief` |

The context repository is `raskell-io/context`, private, checked out beside this one (`../context`); the tasks find
it there, or wherever `SOCIAL_DIR` points. Drafts in this repository's root (`x-<slug>.md`, `linkedin-<slug>.md`)
still work and stay gitignored.

## Posting, step by step

1. **A take.** A line in `takes.md`: the claim, its receipt, the pillar.
2. **Draft** for one channel, in `<channel>/drafts/<slug>.md` (the skills write three variants for X). A post about
   a page waits until the page is published and deployed.
3. **Check.** `mise run social-check` lists every draft and queued file with lengths, errors, and notes.
4. **Dry run.** `mise run x-post <slug>` or `mise run bsky-post <slug>` prints each post, what it embeds, and the
   cost. It posts nothing.
5. **Approve.** Raffael reads it. Edit and run the dry run again until it is right.
6. **Post**, one of two ways:
   - at once: `mise run x-post <slug> --yes` or `mise run bsky-post <slug> --yes`, with the credentials from the
     secret store for that one command;
   - queued: `mise run social-approve <x|bluesky> <slug> [--at 2026-12-15T09:00]`, then commit and push the context
     repository. The hourly workflow posts it once its time has passed.
7. **Afterwards.** The task records the post in `data/social.toml` and moves the draft to `<channel>/posted/`.
   Update the take in `takes.md`; commit the log here (the queue commits it itself).

### A draft

```
+++
page = "articles/almost-irrelevant"      # leave out for a native take
image = "almost-irrelevant.png"          # beside the draft, or a path in either repository
alt = "What the picture shows, for someone who cannot see it."
take = "language-almost-irrelevant"
+++

The first post.

---

The second post, if it is a thread.
```

- Posts are separated by a line holding only `---`. What is written is what is posted; the tasks add nothing.
- X: 280 characters a post, a link counts as 23; PNG, JPEG, GIF, or WebP up to 5 MB; no hashtags. Quote posts end
  with the quoted post's URL (the API's `quote_tweet_id` needs an Enterprise plan).
  A link to an outside page goes only in the last post, a reply of its own, never in the first post or the middle
  of a thread: X, like LinkedIn, shows posts with outside links to fewer people (`social-check` errors otherwise).
- Bluesky: 300 graphemes and 3,000 bytes a post; one image up to 2 MB; `quote = "<bsky.app post URL>"` quotes a
  post; a post that links the draft's `page` gets a link card with the page's social card.
- LinkedIn: a brief with the post in its first ```text block, or plain text; up to 3,000 characters, no links. The
  link goes in the first comment, a second ```text block in the brief.
- `<!-- comments -->` are dropped. `at` and `approved` are written by `social-approve`.

### The approval stamp and the queue

`social-approve` runs the strict check, writes `approved`, a hash of the file without its `at`, `approved`,
`posted`, and `url` lines, and moves the draft to the queue. `social-queue` posts a queued file only when its `at`
has passed (or it has none) and the hash still matches, so a file edited after approval stays in the queue and the
run reports it. At most three posts a channel go out per run. A file is moved to `posted/` and committed before the
site log is committed, so a failure in between cannot post it twice; the log also refuses a draft it has seen.

### What the check enforces

Errors, which stop a post:

- every channel: an em or en dash, a filler word from `AGENTS.md`, "Archipelag" without ".io", engagement bait at
  the end of a post, a link to a page of this site that does not exist (a draft page too, when posting), an `at`
  without an offset, a queued file without a valid stamp;
- X and Bluesky, the aura rules: an announcement voice ("excited to share"), teaching formats ("key takeaways",
  "cheat sheet"), tour-guide phrases ("here's why"), drumrolls, networking talk, thread announcements, and the
  emoji of the growth playbook; words inside quotation marks do not count;
- X: an empty post, over 280 characters, a hashtag, a `quote` field, an image that is missing, in the wrong format,
  over 5 MB, or without alt text;
- Bluesky: over 300 graphemes or 3,000 bytes, an image over 2 MB or without alt text, a `quote` that is not a
  bsky.app post URL;
- LinkedIn: over 3,000 characters, a link in the post.

Notes, which do not stop it: a page that is still a draft, a launch that never links its page, an X draft without a
picture, LinkedIn vocabulary or a credential or brainrot used straight on X, a link in the first post of a native
take, a LinkedIn first line over 200 characters, hashtags in a LinkedIn body.

Contractions are allowed in posts. The site is written without them; the posts are spoken.

### What the posting tasks refuse

- a draft that fails the check, run strictly;
- a link to a page of the site that does not answer yet, so nothing goes out between a push and the end of the
  deploy;
- a draft that `data/social.toml` says was posted already, unless `--again` is given;
- any run without `--yes`.

If an X thread breaks off halfway, `x-post` records what went out and prints the command that continues it
(`--from N --reply-to <post id>`). If a Bluesky thread breaks off, the log records what went out; post the rest by
hand as replies.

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

Bluesky: `BSKY_HANDLE` (or `bluesky_handle` in `config.toml`) and `BSKY_APP_PASSWORD`, an app password made in
Bluesky under Settings, Privacy and security, App passwords (not the account password). It can be revoked there at
any time. Stored as `bluesky-app-password`.

The workflows in the context repository read the same values from its secrets: `X_API_KEY`, `X_API_SECRET`,
`X_ACCESS_TOKEN`, `X_ACCESS_SECRET`, `BSKY_APP_PASSWORD`, plus `SITE_PUSH_TOKEN` (a fine-grained GitHub token with
Contents read and write on `raskell-io/www.raskell.io` only, so the queue can commit the log) and, for the morning
brief, `CLAUDE_CODE_OAUTH_TOKEN` (from `claude setup-token`). Repository variables: `BSKY_HANDLE`, `X_METRICS`
("true" to fetch X numbers), `MORNING_BRIEF` ("true" to switch the brief on). Raffael sets them from the secret
store without the values passing through anyone, for example
`secret pipe x-api-key -- gh secret set X_API_KEY -R raskell-io/context`.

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

### Bluesky, and the workflows (2026-12-12)

1. **Account.** A Bluesky account for raskell.io, ideally with the domain as its handle (Bluesky verifies a domain
   handle with a DNS TXT record or a file under `/.well-known/`). Then an app password, stored as
   `bluesky-app-password`.
2. **Context repository secrets and variables**, as listed under "Credentials".
3. **Switch on what is wanted:** the queue, launches, and the check run as soon as the files are pushed; the metrics
   run for Bluesky without anything else; `X_METRICS` and `MORNING_BRIEF` switch on the rest.

GitHub Actions minutes: the context repository is private, so its runs count against the account's minutes. The
queue runs sixteen times a day and stops after the checkout when nothing is queued, about 500 minutes a month; the
other workflows add a few dozen.

## What it costs

Prices from X's pricing page on 2026-11-23, per request. They change; the Developer Console has the current ones.

| Request | Price |
|---|---|
| A post | $0.015 |
| A post that contains a link | $0.200 |
| Alt text for an image | $0.005 |

A five-post thread with a picture and one link is about $0.27. A single post with a link is $0.20. Linking once
per thread is the cheap habit. The dry run prints the cost of every draft.

Reading the numbers of posts costs $0.005 per post read (2026-12-12), so a weekly pull of thirty posts is about
$0.15; with X Premium the same numbers are in Creator Studio for free, which is why `X_METRICS` is off by default.
Bluesky charges nothing for posting or reading.

## LinkedIn, for now

A LinkedIn draft is a brief in the context repository (`linkedin/drafts/<slug>.md`, the post in its first ```text
block) or `linkedin-<slug>.md` here: a first line that stands alone, short paragraphs, a short line of hashtags, and no
link in the post. LinkedIn shows posts with an outside link to fewer people, so the URL goes in the first comment
(a second ```text block in the brief), added right after posting. `mise run social-check` checks it. Raffael pastes it into LinkedIn and turns the names of people
and companies into mentions there.

## Hacker News

Articles only, at most one submission of his own a month, submitted and answered by Raffael himself. The `hn` skill
says whether an article qualifies and drafts the first comment; `hn/checklist.md` and `hn/submissions.md` in the
context repository hold the rest.

Posting through LinkedIn's API looks possible for a personal profile (the "Share on LinkedIn" product, scope
`w_member_social`), but the facts come from third-party guides and are not confirmed against LinkedIn's own
documentation: whether the scope needs a review, whether a self-made app gets refresh tokens (access tokens are
said to last 60 days), and whether mentions work. Issue #15 settles those before anything is built. A Premium
subscription plays no part; API access comes from a developer app.

## What is not automated, and why

- **Approval.** A person reads every post before it goes out. The queue in CI posts only files stamped by
  `social-approve` after that, and only while their text matches the stamp.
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
| `changed after approval` in the queue | the file was edited after `social-approve`; show it again and approve it again |
| `queued without approval` | a file was put in `queue/` by hand; use `social-approve` |
| A queued post did not go out | its `at` has not passed (times are compared in UTC), or the workflow failed: see the run's summary |
| `createSession answered 401` (Bluesky) | a wrong or revoked app password, or the wrong handle |

The causes for the status codes are expectations, not observations: the first real post went through without an
error, so none of the failures above has been seen yet.

## Open work

| Issue | What |
|---|---|
| #7 | X account: what is left is checking how a shared page looks, and closing the issue |
| #8, #9, #10 | The skill, the check, and the posting task: built and used |
| #11 | Drafts from notes, the reading log, charts, photos, and datasets: the skills list them; charts render with `post-image` |
| #12 | A queue and scheduled posting: built (`social-approve`, `social-queue`, the hourly workflow) |
| #13 | `mise run linkedin-post` |
| #14 | Linking posts back to pages (open), and looking at what gets read (built: `social-metrics`) |
| #15 | LinkedIn developer app, sign-in, token renewal; the facts to confirm first |
| #16 | LinkedIn mentions of people and companies |
| #17 | LinkedIn formats beyond the article link: carousels from `post-image` |
| #18 | LinkedIn numbers and links back to pages |

## Sources

Bluesky: the lexicons in github.com/bluesky-social/bsky (`lexicons/app/bsky/feed/post.json`, `richtext/facet.json`,
`embed/images.json`, `embed/external.json`, `embed/record.json`, `embed/recordWithMedia.json`,
`feed/getPosts.json`) and github.com/bluesky-social/atproto (`com/atproto/server/createSession.json`,
`repo/uploadBlob.json`, `repo/createRecord.json`, `identity/resolveHandle.json`), read on 2026-12-12; the
documentation site redirected without content that day. X, 2026-12-12: [Create Post](https://docs.x.com/x-api/posts/create-post)
(quote posts need an Enterprise plan), [Get posts by IDs](https://docs.x.com/x-api/posts/get-posts-by-ids),
[Metrics](https://docs.x.com/x-api/fundamentals/metrics), [Pricing](https://docs.x.com/x-api/getting-started/pricing).
Earlier sources, for the first build:

Checked on 2026-11-23 on docs.x.com: [Create Post](https://docs.x.com/x-api/posts/create-post),
[Upload media](https://docs.x.com/x-api/media/upload-media),
[Create media metadata](https://docs.x.com/x-api/media/create-media-metadata),
[Pricing](https://docs.x.com/x-api/getting-started/pricing),
[OAuth 1.0a: authorizing a request](https://docs.x.com/fundamentals/authentication/oauth-1-0a/authorizing-a-request),
and [X's automation rules](https://help.x.com/en/rules-and-policies/x-automation). The signing code is tested
against the worked example in X's OAuth documentation. The figure of 23 characters for a link is X's long-standing
rule and was not on the pages read that day.
