# Development

How the site is put together and how to work on it. For adding content, read [authoring.md](authoring.md); for
the rules content must follow, [`AGENTS.md`](../AGENTS.md).

## Setting up

You need [mise](https://mise.jdx.dev/), git, and Python 3 (the tasks use only the standard library).

```sh
git clone --recurse-submodules <this repository>
cd www.raskell.io
mise install                                             # Zola 0.23.6, pinned in mise.toml
mise exec zola@0.23.6 -- zola serve --drafts --port 1111
```

The site is then at http://127.0.0.1:1111 and reloads on every change.

- **Always run Zola through mise.** The site needs Zola 0.23.6 (Tera 2); older versions cannot read its templates or its shortcode calls.
- **The theme is a submodule.** Without `--recurse-submodules`, run `git submodule update --init`.
- **Optional tools**, each needed by a few tasks only: ImageMagick 7 (`magick`) for pictures, Chrome or Chromium
  for social cards, `fonttools` and `brotli` for the media kit, Node with `npx wrangler` for the MCP server.
  [tasks.md](tasks.md) says which task needs which.
- `mise run setup` is from the first version of the site and no longer works. It is not needed.

## The layout

| Path | What it holds |
|---|---|
| `config.toml` | Zola's configuration and the theme's: navigation, social links, languages and interface translations, category and series descriptions |
| `content/` | The pages: `articles/`, `notes/`, `talks/`, `data/` (dataset pages), `projects/`, `apps/`, and the single pages. Translations sit beside their source as `<name>.<lang>.md` |
| `data/` | The registers that are not pages: `tags.toml` (the topic vocabulary) and its translations, `reading.toml`, `gallery.toml`, `memes.toml`, `projects/<slug>.toml`, and `social.toml` once something was posted |
| `static/` | Files served as they are: pictures, covers, data files, fonts, scripts, the discovery files (`robots.txt`, `ai.txt`, `.well-known/`) |
| `templates/` | What is specific to this site: `partials/head_extra.html` (JSON-LD, meta tags), `partials/body_end.html`, `slide-deck.html` for talks, and the shortcodes |
| `sass/site.scss` | Styles specific to this site |
| `themes/seijaku/` | The theme, a git submodule: every other template, style, and script |
| `og/card.html` | The layout of the generated social cards |
| `.mise/tasks/` | The tasks. See [tasks.md](tasks.md) |
| `workers/mcp/` | The MCP server, a Cloudflare Worker |
| `.github/workflows/deploy.yml` | The build and deploy pipeline |
| `reports/lighthouse/` | One file per Lighthouse audit of the live site, to compare over time |
| `docs/` | These guides |
| `.claude/skills/` | The order of work for agents: `curate`, `images`, `social`, `lighthouse` |
| `public/` | The build output. Gitignored |

## Site or theme

The theme, [seijaku](https://github.com/raskell-io/seijaku), is its own repository and is meant to be usable by
other sites. The rule: anything a second site could use goes in the theme; anything specific to raskell.io stays
here.

A change to the theme is two commits in a fixed order, because CI checks the submodule out from GitHub:

1. Commit in `themes/seijaku` and push it.
2. Fast-forward the standalone checkout of the theme, if you keep one beside this repository.
3. Commit the new submodule pointer here and push.

Pushing this repository first leaves it pointing at a theme commit GitHub does not have, and the build fails.

## One source, many outputs

Content is registered once, in a content file or a data file, and everything else is generated. Never edit a
generated file; if something is missing from an output, the fix is in the source or in the generator.

| Output | Made by | When |
|---|---|---|
| Pages, lists, topic and category pages, feeds, the sitemap | Zola | the build |
| `llms.txt`, `llms-full.txt`, Markdown copies, `reading.json`, `gallery.json`, `memes.json` | `mise run llms` | before the build |
| Topic pages in the translated languages | `mise run topic-pages` | before the build |
| `security.txt` | `mise run security-txt` | before the build |
| The map's positions, stored in `public/map/index.html` | `mise run map-layout` | after the build |
| `map.json`, `tags.json`, `tags.skos.jsonld`, topic Markdown copies | `mise run map-json` | after the build |
| `map/graph.json` and `search/index.json` (in every language), moved out of their pages | `mise run page-data` | last, after garden-json |
| `garden.json`, `links.json` | `mise run garden-json` | after the build |
| Social cards, `og/<path>.png` | `mise run og` | after the build |
| JSON-LD on every page | `templates/partials/head_extra.html` | the build |

The table of sinks in `AGENTS.md` is the complete list, with what feeds each one. A new kind of content has to be
taught to every sink; `AGENTS.md` lists the touch points under "Adding a new kind of content".

Generated files are gitignored. Committed by hand, because CI does not make them: hero pictures and covers in
`static/` and `static/covers/`, book covers in `static/covers/reading/`, the media kit in `static/brand/`, chart
artwork in `static/images/charts/`.

## Build and deploy

`.github/workflows/deploy.yml` runs on every push to `main`, on pull requests (build only), once a month on a
schedule (so dated files such as `security.txt` never go stale), and by hand.

```
tags-check → security-txt → llms → topic-pages → zola build → map-layout → map-json → garden-json → page-data → og → deploy → IndexNow
```

- `tags-check` comes first and fails the run on an undefined topic, a broken reading-log entry, or an undescribed
  category. Run it locally before pushing.
- Social cards are cached between runs by fingerprint, so only changed cards are drawn.
- The deploy step pushes `public/` to the `gh-pages` branch, on `main` only. IndexNow is told which pages changed,
  on a push only.

**Hosting.** The Cloudflare Pages project `raskell-io`, on raskell.io and www.raskell.io. It is connected to this
repository with `gh-pages` as its production branch, no build command, and the output at the root, so Cloudflare
publishes what CI built without building anything itself; preview deployments are off. A push to `main` is live a
few minutes after CI finishes; the project's deployments are listed with
`npx wrangler pages deployment list --project-name raskell-io`. Until November 2026 the site was served by GitHub Pages, and for a few days after by a Cloudflare
Worker deployed by hand.

**Cache headers.** `static/_headers` holds the header rules that Pages applies: files that pages always link with a
version (`?h=` from `get_url(cachebust=true)`, `?v=` for fonts) may be kept for a year. Everything else static gets
four hours from the zone's Browser Cache TTL, set in Cloudflare, and HTML is revalidated every time. `mise run
cache-check` finds a page that links such a file without its version, which would leave readers with an old copy.

**Remotes.** `origin` has two push URLs, GitHub and Codeberg, so one `git push` updates both. Only GitHub builds.

## Checking a change

A successful build is not the check. Look at the result.

```sh
mise run tags-check
mise run llms && mise run topic-pages
mise exec zola@0.23.6 -- zola build                     # --drafts to include drafts
mise run map-json && mise run garden-json
mise exec zola@0.23.6 -- zola check --skip-external-links
```

Then open the page in light and dark and at phone width, find it on `/map/`, search for it on `/search/`, and
read its line in `static/llms.txt`. For anything visual, take screenshots with headless Chrome rather than trusting
the markup. On a translated page, no link should leave its language except to writing that exists in English only.

## For machines

The site publishes itself a second time for agents and answer engines. These surfaces are part of the product,
and a change to content kinds or data files has to reach them.

| Surface | Where |
|---|---|
| `llms.txt`, `llms-full.txt`, Markdown copies at `<url>.md` | generated by `mise run llms` |
| `map.json`, `garden.json`, `links.json`, `reading.json`, `gallery.json`, `memes.json`, `tags.json` | generated; schemas and descriptions in `static/` and the task headers |
| JSON-LD | `templates/partials/head_extra.html`; talks in `templates/slide-deck.html` |
| Discovery files | hand-maintained in `static/`: `robots.txt`, `ai.txt`, `.well-known/api-catalog`, `.well-known/auth.md`, the MCP server card |
| WebMCP tools for agents in the browser | `static/js/webmcp.js` |
| The MCP server, `https://mcp.raskell.io/mcp` | `workers/mcp/` |

### The MCP server

A read-only, stateless Cloudflare Worker with no bindings and no secrets. It reads the published files of the
site (`map.json`, `tags.json`, `garden.json`, `reading.json`, `llms.txt`, the Markdown copies), so it follows every
deploy without being redeployed. It is not part of CI.

```sh
cd workers/mcp
npx wrangler dev --var DATA_ORIGIN:http://127.0.0.1:8000   # against a local build served from public/
npx wrangler deploy                                        # when src/index.js changed
```

Its `search` and `fetch` tools have the shape that ChatGPT connectors and deep research expect; keep those two
schemas as they are.

## Translations

English is the source, at `/`; Simplified Chinese and Korean live under `/zh/` and `/ko/`. The navigation pages
exist in all three; most writing is English only. Interface strings are in `config.toml` under
`[extra.seijaku.i18n.<lang>.labels]`, topic names in `data/tags.<lang>.toml`, project descriptions in each
project file. The "Translations" section of `AGENTS.md` has the rules.

## Committing

- Commit and push only when the author asks.
- The theme first, then this repository.
- Drafts in the repository root (`linkedin-*.md`, `x-*.md`, `hero-prompt-*.md`) are never committed.
- Development secrets never go into the repository, a commit message, or CI logs. The only task that needs any is
  `x-post`, which reads them from the environment.
