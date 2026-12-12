---
name: linkedin
description: Write raskell.io's LinkedIn posts for enterprise readers - architects, platform and engineering leaders - with a clear point of view and no hype. Use when the user asks for a LinkedIn post, a LinkedIn version of an article or take, a carousel, or a LinkedIn comment. Load the social skill too for the shared pipeline.
---

# LinkedIn

The audience is enterprise: architects, platform and engineering leaders, people near the CTO, recruiters. They
reward a clear point of view on what works in real organisations, and things they can forward to a colleague. They
punish hype ("AI changes everything"), humblebrags, and vague transformation talk.

## Before drafting

- The context repository keeps the LinkedIn machinery: briefs in `linkedin/drafts/<slug>.md` (the post is the
  first ```text block), records in `linkedin/posts/`, comment guardrails in `linkedin/comment-guardrails.md`, and the
  scripts `scripts/new-linkedin-draft`, `scripts/linkedin-from-post`, `scripts/new-linkedin-post-record`.
- Search `linkedin/posts/index.md` and `linkedin/posts/records/` for earlier claims and phrases, so a post does not
  repeat one.
- Start from a take in `takes.md`, never from the X text: the same idea, written again for this audience.

## Formats

| Format | Shape |
|---|---|
| Governance read | What a lab announcement or report means for an enterprise AI team: what it says, what it does not, what to do on Monday |
| Enterprise translation | "Developers call it context. Enterprises call it access control, auditability, and risk ownership." |
| Contrarian but grounded | A claim against the common view, with the evidence from something built |
| Decision table | When to choose what, as short lines |
| Carousel | A PDF made from a site chart or table (`mise run post-image ... --size linkedin`) |
| Launch | Per article, written for this audience, not shortened from X |

## Shape and voice

- The first line stands alone; it is what shows before "see more". Under 200 characters.
- Short paragraphs, 800 to 1,500 characters in all (3,000 at most).
- Calm and professional; polemical in substance, not in tone. Corporate vocabulary is understood here, but used
  for what it means, not as decoration.
- No URL in the post. Links go in the first comment, which Raffael adds right after posting: LinkedIn shows posts
  with an outside link to fewer people. The post says where to look ("link in the first comment") only if it needs
  to; the brief holds the comment as a second ```text block, the page URL and nothing more, or one short line and the
  URL. At most three hashtags on the last line.
- No em or en dashes, no filler words, no engagement bait ("Thoughts?", "Agree?").
- Names of people and companies as plain text; Raffael turns them into mentions when he pastes.
- Views are his own: no employer data, projects, or suppliers.

## Check and post

`mise run social-check <file>` checks the length, the writing rules, the first line, and the hashtags. Raffael pastes
the post into LinkedIn himself, then the link comment; afterwards `scripts/new-linkedin-post-record` and `linkedin/posts/index.md`, and the
take's line in `takes.md`. Tuesday and Thursday mornings, Swiss time, are the usual slots.
