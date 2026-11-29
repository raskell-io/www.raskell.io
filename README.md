# raskell.io

The source of [raskell.io](https://raskell.io), Raffael Schneider's site and digital garden: articles, reviews,
notes, talks, datasets, a reading log, projects, and a topic vocabulary, connected on one map and in one search
index, and published again for machines (llms.txt, Markdown copies, JSON files, JSON-LD, an MCP server).

Built with [Zola](https://www.getzola.org/) 0.22.1 and the [seijaku](https://github.com/raskell-io/seijaku) theme,
run through [mise](https://mise.jdx.dev/), hosted on Cloudflare (a Worker with static assets).

## Quick start

```sh
git clone --recurse-submodules https://github.com/raskell-io/www.raskell.io.git
cd www.raskell.io
mise install
mise exec zola@0.22.1 -- zola serve --drafts --port 1111
```

Then open http://127.0.0.1:1111. Always run Zola through mise: the site needs 0.22.1, and a newer Zola is not
compatible.

## Documentation

| Read | For |
|---|---|
| [AGENTS.md](AGENTS.md) | The contract for content: where each kind is registered, every place it flows to, the recipes, the writing rules. For agents and people |
| [docs/authoring.md](docs/authoring.md) | Writing and publishing a piece, from idea to announcement |
| [docs/development.md](docs/development.md) | The layout, the theme, the build and deploy pipeline, the machine-readable files |
| [docs/tasks.md](docs/tasks.md) | Every `mise run` task |
| [docs/social.md](docs/social.md) | Posting to X and LinkedIn |

## Licence

Writing is CC BY 4.0, code is MIT, images and marks are excluded. See [the licence page](https://raskell.io/license/)
and [LICENSE](LICENSE).
