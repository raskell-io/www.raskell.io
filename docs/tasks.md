# Tasks

Every task runs as `mise run <task>`. Tasks are files in `.mise/tasks/` (Python with the standard library, or
shell) or entries in `mise.toml`. The header of each file is its full documentation; this page says when to reach
for which. `mise tasks` lists them all.

## Every day

| Task | What it does |
|---|---|
| `serve` | Starts the Zola development server. With drafts and a fixed port: `mise exec zola@0.23.6 -- zola serve --drafts --port 1111` |
| `build` | Builds the site into `public/` |
| `check` | Checks the site without building. Without external links: `mise exec zola@0.23.6 -- zola check --skip-external-links` |
| `publish <slug>` | Publishes a draft article or note. Alone it runs CI's checks on the last commit plus this one file and shows the change; with `--yes` it also commits, pushes, and waits until the page is live. `--date today` sets the date. It refuses a date in the future, a TODO, and commits that were not pushed |
| `tags-check` | Validates the registers: topics, the reading log, categories (and their pages and labels in each language), reviews, datasets, photos, drawn figures, translations of the vocabulary; it also notes a self-portrait page not updated for a year. Run it before every commit that touches content; CI runs it first and fails on an error |

## Starting a piece

| Task | What it does |
|---|---|
| `new <slug>` | Writes an empty `content/articles/<slug>.md`. Add `draft = true` yourself |
| `review <work-id> [slug]` | Writes a draft review of a work in `data/reading.toml`, with its topics and the questions a review answers |

## Pictures

| Task | What it does | Needs |
|---|---|---|
| `hero <slug> <picture>` | Makes an article's hero from one picture: crops to 3:1, adds the badge, writes the PNG, the AVIF, and the on-page cover, and sets `image`, `cover`, and `hero` in the front matter | ImageMagick 7 |
| `post-image <file>` | Draws a tier list or a chart on two axes from its data file as a PNG for a post: `--size x` (1200x675), `square` (1080x1080), `portrait` (1080x1350, the default) or `linkedin` (1200x1500), `--theme light\|dark`, `--out <path>`. Writes `social-images/<name>-<size>.png` (gitignored), at twice the density, or lower when the file would pass about 1 MB. Look at the PNG before attaching it | Chrome or Chromium |
| `photo <picture> <name>` | Prepares a photo for an article: crops to 2:1 (`--ratio`), scales to 1600 px (`--width`), tones it in the theme's tritone (`--no-grade` keeps the colour), strips the metadata, writes `static/<name>.avif`, and prints the `<figure>` and the `[[photos]]` block | ImageMagick 7 |
| `image-sizes` | Writes the smaller copies of covers, review cards, and gallery photos that pages offer to small screens, `static/small/<width>/`, and their list `data/image-sizes.json`; both committed. `hero`, `covers`, and `reading-covers` run it; run it by hand after a new gallery photo or review card. `tags-check` fails when a copy is out of date | ImageMagick 7 |
| `covers [slug ...]` | Crops the on-page cover out of an older 960x300 hero. Skips articles with `hero = "bleed"` | ImageMagick 7 |
| `reading-covers [id]` | Fetches book covers from Open Library into `static/covers/reading/`. Run locally and commit; CI does not fetch | ImageMagick, network |
| `chart-art <file>` | Fills a cover chart's data file from Wikipedia and Wikidata: artwork and makers. Check every result by hand | network |
| `brand-kit` | Writes the media kit in `static/brand/` from the mark, the wordmark font, the favicon, the mascot, and the portrait | ImageMagick, `fonttools`, `brotli` |
| `clearing-font` | Cuts the tanuki clearing's pixel font (Fusion Pixel, OFL) to the characters the clearing shows in English, Chinese, and Korean: the strings in `static/mascot/*.js` and its shortcode, and their labels in config.toml. Run it after changing text in the clearing and commit `static/fonts/fusion-pixel-clearing.woff2` | `fonttools`, `brotli` |

## Generated before the build

CI runs these before `zola build`. Run them locally to see their output; what they write is gitignored.

| Task | Writes |
|---|---|
| `security-txt` | `static/.well-known/security.txt`, with an expiry one year ahead |
| `llms` | `static/llms.txt`, `static/llms-full.txt`, a Markdown copy of every article, note, talk, and dataset page, `static/reading.json`, `static/gallery.json`, `static/memes.json`, `static/radar.json` (once the radar is published), and the per-language llms files. `-- --drafts` includes drafts locally |
| `topic-pages` | One topic page per topic for each translated language, `content/taxonomy-tags-<slug>.<lang>.md`. Run it after changing `data/tags.toml` or its translations |

## Generated after the build

These read `public/`, so they need a build first.

| Task | Writes | Needs |
|---|---|---|
| `map-layout` | The map's layout, run once in headless Chrome and stored in `public/map/index.html`, so the page opens settled; needs Chrome (`CHROME` to name it) | |
| `map-thumbs` | The 96 px copy of each gallery photo that its dot on the map shows, `static/gallery/thumbs/<id>.avif`; committed | `[<id> ...] [--force]` |
| `page-data` | Moves the map's graph and the search index out of their pages into `map/graph.json` and `search/index.json`, which readers download once, and takes the portraits and their hidden cards out of the feeds; run last of the data steps | |
| `map-json` | `public/map.json`, `public/tags.json`, `public/tags.skos.jsonld`, and the topic Markdown copies | |
| `garden-json` | `public/garden.json` and `public/links.json`, from the search page's index | |
| `og [path ...]` | A 1200x630 social card for every page, or only for the paths given (`articles/<slug>`), in `public/og/`. With `OG_CACHE=<dir>` it only draws cards that changed | Chrome or Chromium (`CHROME` to name its path) |
| `indexnow [since-commit]` | Tells IndexNow which pages changed. CI runs it after a deploy; there is rarely a reason to run it by hand | network |

## Speed

| Task | What it does | Needs |
|---|---|---|
| `lighthouse` | Audits seven pages of the live site with Lighthouse, phone and desktop, three runs each, saves the numbers in `reports/lighthouse/<date>-<time>.json` (committed), and compares them with the audit before. `--note "..."` says what changed; `--quick /search/` looks at one page without saving | Node, Chrome, network |
| `lighthouse-compare` | Compares the last two audits; `--first` takes the oldest and the newest, two names take those, `--history /search/` lists one page over time | |
| `cache-check` | Checks that every file `static/_headers` lets browsers keep for a year is linked with a version (`?h=` or `?v=`) in `public/`; `--live` also checks the headers raskell.io sends | a build; network for `--live` |

## Social posts

| Task | What it does |
|---|---|
| `social-check [file ...]` | Checks the drafts for X, Bluesky, and LinkedIn in the context repository (and any in the repository root): lengths, writing and aura rules, links, approval stamps |
| `x-post <slug>` | Shows what an X draft would post and what it costs; with `--yes` it posts. See [social.md](social.md) |
| `bsky-post <slug>` | Shows what a Bluesky draft would post; with `--yes` it posts (images, quotes, link cards, threads) |
| `social-approve <x\|bluesky> <slug> [--at TIME]` | Stamps a draft the author approved and moves it to the queue; `--back` takes it out again |
| `social-queue` | Lists the queue; with `--yes` posts what is due (the hourly workflow in the context repository runs it) |
| `social-metrics` | Appends the numbers of recent posts to the context repository's `analytics/social-metrics.csv`; Bluesky free, `--x --yes` for X |
| `social-launches` | Recent articles, notes, talks, and datasets, and the channels each went out on; `--json` for the launch workflow |

## Older tasks

These date from the first version of the site, before the seijaku theme. They are not part of CI, and some no
longer work. Do not rely on them without reading them first.

| Task | State |
|---|---|
| `setup` | Calls `download-fonts`, which no longer exists, so it stops there |
| `assets`, `dev-build`, `convert-images`, `create-branding`, `install-tools` | The old asset pipeline: converted pictures from `static/src/` to AVIF and built the favicon from the mascot. Superseded by `hero`, `covers`, and `brand-kit` |
| `clean` | Removes `public/`, and also **every `.avif` under `static/`**. Those files are committed heroes, covers, and photos now, so this task deletes real content from the working tree. `git checkout -- static` brings them back; `rm -rf public` is the safe way to clean |

## The order that matters

The same order CI uses, for a full local build:

```sh
mise run tags-check
mise run security-txt
mise run llms
mise run topic-pages
mise exec zola@0.23.6 -- zola build
mise run map-layout
mise run map-json
mise run garden-json
mise run page-data
mise run og
```
