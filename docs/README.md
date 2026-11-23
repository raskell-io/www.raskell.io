# Documentation

Guides for the people who work on raskell.io: the author, and anyone changing how the site is built. Each guide
covers one subject from start to finish and links to the file that holds the rules.

| Guide | For | What it covers |
|---|---|---|
| [authoring.md](authoring.md) | the author | From an idea to a published piece: which kind of content, the front matter, topics, pictures, checking, publishing, announcing |
| [development.md](development.md) | a developer | Setting up, running the site, the layout of the repository, the theme, the build and deploy pipeline, the machine-readable files, the MCP server |
| [tasks.md](tasks.md) | both | Every `mise run` task: what it does, when to run it, what it needs |
| [social.md](social.md) | the author | Posting to X and LinkedIn: setup, workflow, costs, open work |

## How this relates to the other files

- [`AGENTS.md`](../AGENTS.md) is the contract: where each kind of content is registered, every place it flows
  to, and the recipes. When a guide and `AGENTS.md` disagree, `AGENTS.md` is right and the guide needs fixing.
- `.claude/skills/` holds the order of work for an agent: `curate` (content), `images` (pictures), `social`
  (posts). The guides here say the same things for a person.
- The header of each file in `.mise/tasks/` documents that task in full. `tasks.md` is the overview.
- `themes/seijaku/README.md` documents the theme.

A guide belongs here when it explains one workflow or one part of the system to a person. A rule that content must
follow belongs in `AGENTS.md`; a detail of one task belongs in that task's header.
