@AGENTS.md

## For Claude Code

- The curation contract above is the source of truth for adding content; keep it current when a register
  or sink changes. Local, uncommitted context lives in `.claude/CLAUDE.md` and `.claude/rules/` (voice,
  editorial position, publishing workflow) and `.claude/PROMPT_NEW_ARTICLE.md` (drafting prompt); read
  them before writing prose for the site when they are present.
- The `curate` skill (`.claude/skills/curate/`) walks through adding or changing content end to end:
  register, validate, generate, look at every sink, commit in the right order.
- The `images` skill (`.claude/skills/images/`) covers every picture that goes on the site: article heroes
  (`mise run hero`), review cards, photos in articles and in the gallery, covers, and the media kit.
- The `chatgpt-image` skill (`.claude/skills/chatgpt-image/`) generates a hero, review card, or post picture in ChatGPT
  through the Chrome extension, with an existing hero uploaded as the style reference; it lists the site's aesthetics.
- The `social` skill (`.claude/skills/social/`) is the pipeline behind every channel (takes, drafts in the private
  context repository, approval, the queue, the log, the numbers); `x`, `linkedin`, `bluesky`, and `hn` hold each
  channel's voice and formats. Tasks: `social-check`, `x-post`, `bsky-post`, `social-approve`, `social-queue`,
  `social-metrics`, `social-launches`. Nothing is posted or queued before the author has read the draft and said so.
- The `lighthouse` skill (`.claude/skills/lighthouse/`) measures the live site and compares it with earlier audits in
  `reports/lighthouse/`, and covers the cache headers. Tasks: `lighthouse`, `lighthouse-compare`, `cache-check`.
- `docs/` holds the guides for people (authoring, development, tasks, social). They follow `AGENTS.md`; when a
  register, a sink, a task, or the pipeline changes, update the guide that describes it.
- Verify visually before reporting done: screenshots with headless Chrome via playwright-core in the
  session scratchpad (light, dark, and phone width), not just a successful build.
- Facts about the outside world (release dates, prices, quotations) come from a source checked in the
  session, and the source goes into the page.
