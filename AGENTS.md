# AGENTS.md: curating raskell.io

raskell.io is Raffael Schneider's site and digital garden: articles, reviews, notes, talks, datasets, a
reading log, projects, and a topic vocabulary, all connected on one map and in one search index, and published
again for machines (llms.txt, Markdown copies, JSON files, JSON-LD, WebMCP). This file is the contract
for adding content so that it reaches every one of those places. It applies to any agent (Claude Code,
Codex, Cursor, and others) and to people.

The short version: **content is registered once, in a source file; everything else is generated.**
Never edit a generated file by hand. If a new piece of content does not show up somewhere it should,
the fix is in the source file or in the generator, not in the output.

## Stack, in one paragraph

Zola 0.23.6, pinned in `mise.toml` (`mise exec zola@0.23.6 -- zola ...`). Pages are templates since 0.23: shortcodes are
Tera components (`{{ <name a="x" /> }}`, `{% <name a="x"> %} ... {% </name> %}`), and Tera syntax shown as text goes
in `{% raw %}`. The theme is seijaku, a git submodule in `themes/seijaku` (standalone repo
`raskell-io/seijaku`). Anything another site could use belongs in the theme; raskell-specific things stay
here (`templates/partials/head_extra.html`, `templates/partials/body_end.html`, `sass/site.scss`,
`static/`, `.mise/tasks/`). Hosting is the Cloudflare Pages project `raskell-io`: CI
(`.github/workflows/deploy.yml`) builds the site and pushes it to the `gh-pages` branch, and Pages publishes that
branch as it is (no build on Cloudflare).

## Registers: where content lives

Every kind of content has exactly one source of truth.

| Kind | Register | Required | Notes |
|---|---|---|---|
| Article | `content/articles/<slug>.md` | title, date, description (under 160 chars), `tags` | `extra.image` (hero), `extra.cover`, and `extra.hero`, all three written by `mise run hero <slug> <picture>`, optional |
| Review | an article (or note) with `extra.review = "<work-id>"` and `categories = ["reviews"]` | the work in `data/reading.toml` with `status = "read"`, `finished`, `rating` | `mise run review <work-id>` scaffolds it; a hand-made review card goes in `extra.og_image` (`static/review-<id>.png`, 1200x630) with an AVIF copy beside it, which the post lists and the home page cards show |
| Note | `content/notes/<slug>.md` | title, date, description, `tags` | no image, cover, series, or social launch; a paragraph, or a page that grew; `[[extra.revisions]]` (date, note) and `updated` when it changes |
| Talk | `content/talks/<slug>.md` with `template = "slide-deck.html"` | title, date, description, `extra.event`, `extra.venue`, `extra.event_url` | slides are HTML sections; assets in `static/talks/<slug>/`; add a card to `content/speaking.md` |
| Dataset | `content/data/<slug>.md` beside its file `static/data/<slug>.json` | title, date, description (under 160 chars), `tags`, `extra.file` (`"data/<slug>.json"`, a path under `static/`), `extra.licence` | `extra.licence_url`, `extra.sources = [{ title, author, publisher, year, isbn, url }]`, `extra.reads`, `extra.counts` (top-level arrays to count), `updated` when the data changes; served at `/data/<slug>/` and `/data/<slug>.json`; listed on `/data/` |
| Work (book, novel, paper, report, article, essay, journal) | `data/reading.toml`, one `[[works]]` block | id, title, author, kind, status | dates are months, `"YYYY-MM"`; `rating` 1 to 10 (half steps allowed) when reviewed; cover via `mise run reading-covers <id>` |
| Photo | `data/gallery.toml`, one `[[photos]]` block, beside its file under `static/` (new ones in `static/gallery/`) | id, file, width, height, alt, caption, taken, topics | `place` (a city or a region, written by hand), `page` (the page it illustrates), `work` (a work it shows), `graded = true` when the file already carries the tritone; AVIF, at most 2400 px wide, no EXIF or XMP (`tags-check` rejects a file that still has any) |
| Meme | `data/memes.toml`, one `[[memes]]` block | id, file, page, by (raskell, found), date, alt | every meme on the site: an article hero that is one (`hero = true`, the file under `covers/`) or a `meme` in the text, which `tags-check` rejects when it is not listed; `kind` (film, tv, game, painting, web), `from`, `with`; fields at the top of the file |
| Radar entry | `data/radar.toml`, one `[[blips]]` block | id, name, sector, ring, fits, security, topics, moves, reviewed; `take` (the opinion) is optional; evidence for rely-on and let-go | fields at the top of the file; rings rest on personal projects and public sources, never on what an employer runs; `disclosure` for a conflict of interest; at most fifteen per sector |
| Peer | `data/peers.toml`, one `[[peers]]` block | id, name, url, kind (garden, blog, site), topics | someone with a site of their own whom I read; `note` (one line on why I read them), `feed`, `xfn` (the XFN relation; friend, acquaintance, colleague, or met also makes them `knows` in the JSON-LD), `since`, `draft`; fields at the top of the file; ask the person before the entry goes public |
| Bookmark | `data/bookmarks.toml`, one `[[bookmarks]]` block | id, name, url, kind (garden, blog, site), topics | a site I read without knowing the people behind it; the fields of a peer except `xfn`, plus `icon` (its own icon, saved under `static/images/bookmarks/`); nobody to ask first; listed on `/bookmarks/` |
| Project or app | `data/projects/<slug>.toml` | title, description, status, links, topics | listed by adding the slug to a tier in `content/projects/_index.md` or `content/apps/_index.md`; `schema_type` (default SoftwareApplication; VideoGame, Book, ResearchProject, Project) and `app_category` (default DeveloperApplication) set its JSON-LD; `entity_id` is the `@id` the project's own site uses for itself in its JSON-LD, added to `sameAs` |
| Topic | `data/tags.toml` | name, kind (domain, concept, technology, site), description | `broader` links it into the graph; define it before using it; translate it in `data/tags.<code>.toml`. A concept's description is a definition first. A concept with a history is a term: `origin` (coined, sharpened, adopted), `first_used`, `credit`, `credit_year`, `credit_title`, `credit_url`, `aliases`, and `page` (the page that explains it), documented at the top of the file |
| Category | `config.toml`, `extra.seijaku.categories_descriptions` | a one-line description | a form of writing, not a subject: `reviews`, `self-portrait`, `unbuilt` |
| Series | `taxonomies.series` on each part, `extra.seijaku.series_descriptions` in config | | only for real multi-part reading orders |

The brand page (`content/brand.md` and its translations) is the media kit: its files live in `static/brand/` and are
written by `mise run brand-kit` from the mark (`static/images/raskell-mark.svg`), the wordmark font, the favicon,
the mascot, and the portrait. Run the task and commit the files when one of those changes; the palette and the
typefaces on the page are listed by hand in `templates/shortcodes/brand_palette.html` and `brand_type.html`, so
update them when the theme's tokens or fonts change.

Hand-curated places that are not generated: the homepage "Currently hacking on" list
(`content/_index.md`, `[[extra.now]]`; the `reading = true` block fills itself from the reading log: a "Reading now"
row above that heading, and a line under the buttons of the hero),
the reading tracks on `content/start-here.md`, the talk cards on `content/speaking.md`, the project
order inside tiers, `featured = true` for homepage project cards, and on the map the people added by hand (`map_nodes` and `map_links` in
config.toml: the author, found also as Raskell, and the tanuki) and the pictures on category nodes (`categories_images`).

## Sinks: where content goes

Once registered, content reaches all of these without further work, unless the table says otherwise.

| Sink | Built by | What feeds it |
|---|---|---|
| Pages, section lists, topic pages, category pages, series pages | Zola | content files, taxonomies |
| `/reading/` (shelves, covers, ratings, review links) | theme `reading.html` | `data/reading.toml`, reviews |
| `/gallery/` (the stream, filters by topic, place, and year), the photo strip on topic pages, `/gallery.json` | theme `gallery.html` and `partials/photo_strip.html`; `mise run llms` writes the JSON file | `data/gallery.toml` |
| `/memes/` (the wall, with filters by maker, place, source, cast, topic, and year), `/memes.json`, Memes in search and llms.txt | theme `memes.html` and `partials/garden_data.html`; `mise run llms` writes the JSON file | `data/memes.toml` |
| `/peers/` and `/bookmarks/`, `/peers.opml` and `/bookmarks.opml`, Peers and Bookmarks in llms.txt, person nodes on the map, `knows` on the Person in the JSON-LD | theme `peers.html` and `partials/graph_data.html`; `mise run llms` writes the OPML file; `head_extra.html` | `data/peers.toml` and `data/bookmarks.toml`, once `content/peers.md` and `content/bookmarks.md` are published (entries with `draft = true` stay out) |
| `/radar/` (the technology radar), `/radar.json`, MCP `list_radar`, `get_blip`, `radar_changes` | theme `radar.html`; `mise run llms` writes the JSON file | `data/radar.toml` |
| The map `/map/` and `/map.json` | theme `partials/graph_data.html` (links as `[subject, object, relation]`); `mise run map-layout` after the build stores the positions in the page, so it opens settled; `mise run map-json` after that (version 2, schema in `static/map.schema.json`) | `graph_sections` (articles, notes, talks, data), topics and `broader`, series, categories, works and their authors (a node for anyone with two or more works in `data/reading.toml`, or named by a page in `extra.people`), projects, photos (to their topics, the page they illustrate, and the work they show), every in-text link between pages |
| `/tags.json`, `/tags.skos.jsonld`, topic Markdown copies `/tags/<slug>.md` | `mise run map-json` after the build, from the same graph | `data/tags.toml` and its translations (SKOS labels), everything filed under each topic; for terms `term` in tags.json, and skos:altLabel, skos:historyNote, dct:creator, dct:created, rdfs:isDefinedBy in SKOS |
| The lexicon `/lexicon/` (and `/zh/lexicon/`, `/ko/lexicon/`), the history on each term's topic page, the map links `defined_in` and `first_used_in`, Lexicon in llms.txt, MCP and WebMCP `define_term` | theme `lexicon.html` and `partials/term_origin.html`; `mise run llms`; `mise run map-json` | the term fields of `data/tags.toml`; the labels in config |
| MCP server `https://mcp.raskell.io/mcp` | Cloudflare Worker `raskell-mcp` in `workers/mcp/` (`npx wrangler deploy` there, or paste `src/index.js` into the dashboard editor; not part of CI). Tools include `search` and `fetch` in the shape ChatGPT connectors and deep research expect; keep those two schemas as they are | reads the published map.json, tags.json, topic Markdown, garden.json, reading.json, llms.txt, and Markdown copies, so it follows every deploy without redeploying; set `mcp_url` under `[extra.seijaku]` once it is live |
| Search `/search/`, the `/` dialog, `/garden.json`, `/links.json` | theme `partials/garden_data.html` and `static/seijaku-search.js`; `mise run garden-json` after the build | pages (datasets with their file and licence), works, projects, photos, topics, every external link in page bodies (links under a `## References` heading are marked as references) |
| `/llms.txt`, `/llms-full.txt`, Markdown copies (`<url>.md` for articles, notes, talks, dataset pages), `/reading.json` | `mise run llms` before the build | content front matter and bodies, `data/reading.toml`, `data/tags.toml`, project tiers |
| Feeds | Zola | `/rss.xml`, `/atom.xml`, `/articles/rss.xml`, `/notes/rss.xml`, `/talks/rss.xml`, `/categories/reviews/rss.xml`, plus one per topic and series |
| Social cards `og/<path>.png` | `mise run og` after the build, template `og/card.html` | page title, description, date, cover; reviews get the book cover and rating |
| JSON-LD | `templates/partials/head_extra.html` (talks: `templates/slide-deck.html`) | BlogPosting and Review (itemReviewed, reviewRating), DefinedTerm topics, every project as an entity on /projects/ and /apps/ (with the author, its site and repository), the reading log as an ItemList, the gallery as an ImageGallery of ImageObjects, Datasets for the data files (map, search, and one per dataset page, with `isBasedOn` its sources and a DataDownload), a DataCatalog on `/data/`, a SearchAction |
| Discovery files | static, hand-maintained; `sitemap_files` in config.toml lists the machine files at the end of sitemap.xml | `static/robots.txt`, `static/ai.txt`, `static/.well-known/api-catalog`, `static/.well-known/auth.md`, `static/.well-known/mcp/server-card.json` (and the same as `mcp.json`), `static/pgp.asc` (the OpenPGP key that `security.txt` names under `Encryption` and the About page shows; export it again from Proton when the key changes) |
| WebMCP tools for in-browser agents | `static/js/webmcp.js` | reads llms.txt, the Markdown copies, map.json, garden.json (`list_datasets` too), reading.json |
| Installable apps | `static/site.webmanifest` (the site: shortcuts to search, the map, reading, and the clearing; screenshots in `static/screenshots/`; a share target that searches what is shared), and `static/mascot/clearing.webmanifest` with `.zh` and `.ko` copies (the clearing as its own full-screen app, icons `static/mascot/icon-*.png`), chosen per page in `head_extra.html` | by hand; take new screenshots when the home page or the clearing changes a lot |
| Offline reading and instant search, on readers' devices | theme `static/seijaku-sw.js`, registered by `seijaku-offline.js` (`offline = true` under `[extra.seijaku]`) | every page read (the last 50), the search page's index, the full-text index, and the map page's graph, refreshed in the background; the clearing at `/mascot/` keeps its own worker (`static/clearing-sw.js`) |
| Sitemap, IndexNow ping | Zola; CI on push | every page |

CI order matters: `tags-check`, `security-txt`, `llms`, `topic-pages`, `zola build`, `map-layout`, `map-json`, `garden-json`, `page-data`, `og`,
deploy, IndexNow.

## Topics are for discovery

Three layers, each answering one question. A kind (article, note, talk, dataset) is the shape: template, URL, feed,
icon, schema.org type. A category (`reviews`, `self-portrait`) is the form of writing. A topic is the subject. None
of them is decided by length, and a form never becomes a topic: a topic that would join pages by how they are written
rather than by what they discuss belongs in categories.

The map is meant to make connections visible that nobody drew by hand, so topics come in two kinds:
subjects (machine learning, history) and ideas that cut across them (augmentation, hubris, the commons,
external memory, legibility). Ideas are what make the map interesting.

- Prefer a topic that joins different kinds of things: a book, an article, a project, a talk. A topic only
  one item uses is a leaf; give it `broader` parents so it still connects.
- Use `broader` to bridge fields on purpose: Legibility sits under Observability and Metrics, Risk under
  Reliability, Intelligence under both Machine learning and Neuroscience.
- Tag an idea only where the work or page actually discusses it; check the text first.
- For a new book, ask what it is about beyond its subject: which tension, method, institution, or failure
  mode does it share with something already on the site?

## Recipes

### A new article
1. Write `content/articles/<slug>.md` with `draft = true` (`mise run new <slug>` scaffolds one).
2. Tag it with 3 to 7 topics from `data/tags.toml`, the most specific that apply. If a topic is missing,
   add it to `data/tags.toml` first (name, kind, description, broader).
3. Link related articles and notes in the text: every in-body link is an edge on the map and a "Linked
   from" entry on the other page. Put sources under a `## References` heading so they are marked as
   references in links.json and search.
4. If the article discusses a work from the reading log without reviewing it, add `reads = ["<id>"]`
   under `[extra]`.
   If it is about people, name them in `people = ["Name", ...]` under `[extra]`, spelled as in the reading log's
   `author` field: each becomes a person node on the map, joined to the page ("names") and to their works ("by").
5. Hero image: pick an art style from `.claude/skills/images/styles.md` when the draft is outlined (one preset per series).
   The hero is also the article's thumbnail in post lists and on the home page cards: `mise run hero <slug> <picture>` takes one picture (3:1, at least 1440 px wide; anything else is
   cropped to 3:1 around `--focus`) and writes `static/<slug>.png` and `.avif` at 1440x480 with the raskell badge
   in a corner, the on-page cover `static/covers/<slug>.avif` without the badge, and `image`, `cover`, and
   `hero = "bleed"` in the front matter of the article and its translations. The badge goes where it suits the
   picture: `--badge auto` (the default) takes the corner with the least detail and prints its ranking;
   `--badge top-right|top-left|bottom-right|bottom-left` names one, `none` leaves it off. `--caption "One line."`
   adds a caption box at the bottom. Look at the PNG before committing. Heroes made before November 2026 are a
   picture on a white 960x300 canvas; `mise run covers <slug>` crops those and skips the new ones.
6. Remove the `draft` line to publish.

### A new review
1. Make sure the work is in `data/reading.toml`; set `status = "read"`, `finished = "YYYY-MM"` (or `"YYYY"` when only the year is known), and
   `rating = N` (1 to 10). Fetch its cover with `mise run reading-covers <id>` and check it is the right
   edition; pin a wrong match with `isbn` or `cover_id`, or skip with `cover_id = "none"`.
2. `mise run review <id> [slug]` writes a draft with `review = "<id>"`, `categories = ["reviews"]`, the
   work's topics, and the questions a review here answers.
3. Quote the work exactly and sparingly, with chapter references; keep apart what the author argues,
   what evidence the work offers, and what the reviewer infers.
4. Everything else follows: the "Review of" and "Rating" rows, the book cover in the header, the Reviews
   category and feed, the review social card, the review link on /reading/, the map edge, Review JSON-LD,
   and `review_of` and `rating` in the Markdown copy.

### A new note
`content/notes/<slug>.md` with title, date, description, tags. Most notes are a few lines, a table, some links; a note
may also grow into a page with sections. What makes a piece an article is not its length but its launch: an article
gets a hero, and posts on X and LinkedIn; a note goes up quietly. A note may later become an article; link the two.

A note is tended, so it may say how it grew: a `[[extra.revisions]]` block per revision that counts, with `date` and a
one-line `note` (the first entry is usually the note going up). The note shows them in a Revisions box, newest first, and
its Markdown copy carries them; set `updated` to the newest date (`tags-check` fails when the two disagree). Articles
take the same field, for a correction or a section added after the launch.

A page in which I describe myself rather than my work (what I use, where I feel at home, the people who shaped me,
the GOAT charts) is a note in the `self-portrait` category: `categories = ["self-portrait"]` under `[taxonomies]`,
topics for what it is about, and `updated` when it changes, since these pages are kept up to date.

A design for something that does not exist (a shop, a place, a product) is a note in the `unbuilt` category:
`categories = ["unbuilt"]`. It says near the top that the thing is not built, keeps true history apart from invention,
marks what has not been tried, and says what would probably go wrong.

### A new talk
1. `content/talks/<slug>.md` with `template = "slide-deck.html"`, `date`, `description`, and under
   `[extra]`: `event`, `event_url`, `venue`, `event_date_human`. Assets go in `static/talks/<slug>/`.
2. Add a card for it to `content/speaking.md`.
3. It reaches /talks/, its feed, the map, search, llms.txt, and gets a Markdown copy of its slides.

### A new dataset
1. Put the file in `static/data/<slug>.json`. Give it a top-level `about` object (title, description, url, page,
   author, licence, licence_url, updated, and a short description of the fields), so it still makes sense when it
   travels without its page.
2. Write `content/data/<slug>.md` (start with `draft = true`): title, date, description, tags, and under `[extra]`
   `file = "data/<slug>.json"`, `licence`, `licence_url`, `sources`, and `reads` when it draws on the reading log.
   The body says what a record is, what the fields mean, where each fact comes from, how it was compiled, and
   where it is thin. Embed a figure with a shortcode if there is one; the Markdown copy turns it into a line that
   points to the file.
3. Link it from the writing that uses it, and link that writing back: both are edges on the map.
4. `mise run tags-check` checks the fields, that the file exists, the topics, and the reads. Add the file to
   `static/.well-known/api-catalog` (one `service-desc` entry per data file).
5. It reaches `/data/` (record counts from the file's top-level arrays), the map as a dataset node, search under
   Data, llms.txt (page and file URL), its Markdown copy at `/data/<slug>.md`, Dataset JSON-LD, the DataCatalog,
   and WebMCP `list_datasets`. Remove the `draft` line to publish; the file itself is served from the start.

### A cover chart (a GOAT list)
A chart of covers, such as the games on `/notes/goat-games/`, is one data file and one line in a note.
1. Write `static/data/<chart>.json`: `title`, `kind` (`"game"` or `"film"`), `columns` (`[{ "key", "label" }]`, the
   facts the overlay shows, in order), `table` (the keys the table under the chart shows), and `rows`, a list of
   rows of entries. An entry has `title`, `cover` (a small image for the grid, 121x162, under
   `static/images/charts/<chart>/`), `url` (its English Wikipedia article), one field per column, and optionally
   `note`, a line of your own that the overlay shows.
2. `mise run chart-art static/data/<chart>.json` fetches the larger artwork for the overlay and who made each entry
   (developer and publisher for games, director for films) from Wikipedia and Wikidata. It keeps what is already
   there, so correct a field by hand and it stays. Wikidata is only a first guess for the makers: check each against
   the article's infobox. Wikipedia throttles image downloads, so a long chart may need a second run for the entries
   it could not fetch. Look at every piece of artwork, and commit the files.
   Wikipedia's images are small; for sharper box art in the edition the reader knew, the task's header names better
   sources (libretro-thumbnails by console and region, Internet Archive box scans, Steam library artwork). Record
   where each came from in `art_source` and the edition in `edition`, and rebuild the small cover from the artwork.
3. Put `{{ <cover_chart data="static/data/<chart>.json" /> }}` on a line of its own in the note. It draws the chart
   and the table; a click on a cover opens the overlay, and `#<chart>-<title-slug>` links to an entry. The Markdown
   copy of the note carries the table. Say in the note where the facts come from.

### A tier list or a chart on two axes
A tier list (rows of tiles under coloured labels) or a chart on two axes (points on two crossing axes) is one data
file and one line in a page.
1. Write `static/data/<chart>.json`. A tier list: `title`, optionally `subtitle`, and `tiers`, each
   `{ "label", "color" (optional), "tiles" }`; a tile is `{ "title", "image", "url", "year", "status", "note" }`, all
   but the title optional, and `status` is `open`, `hit`, `miss`, or `partial`, so a list of forecasts can be scored
   when the year comes. A chart on two axes: `title`, optionally `subtitle`, `x` and `y`, each
   `{ "label", "low", "high", "ticks" (optional) }`, and `points`, each `{ "label", "x", "y", "url", "note", "image" }`
   with `x` and `y` from -1 to 1. The formats are in the theme's `docs/shortcodes.md`.
2. Put `{{ <tier_list data="static/data/<chart>.json" /> }}` or `{{ <quadrant data="static/data/<chart>.json" /> }}` on a
   line of its own. It draws the chart without JavaScript and the same entries in a table under it;
   `#<chart>-<title-slug>` links to an entry. The Markdown copy carries the table and a link to the file. Say in the
   page where the placements come from and that they are opinion.
3. The page does not move labels apart: when two collide, move a point a little or shorten a label, and look at the
   page at phone width.
4. For a post: `mise run post-image static/data/<chart>.json --size x` (or `square`, `portrait`, `linkedin`, and
   `--theme dark`) writes `social-images/<chart>-<size>.png`, which is gitignored. Look at the PNG before attaching it.
5. When a forecast comes due, change its `status`, and set `updated` on the page that shows it.

### A figure: drawing or rendering
The background says what kind of picture it is, so do not mix them.

| Kind | Answers | Look | How |
|---|---|---|---|
| Diagram | How does it work? | the page's paper and ink | an SVG in `static/figures/`, placed with `figure` |
| Chart | How much, or how does it change? | the same, with axes | the same; the caption names the source, or says that it is an illustration and not a measurement |
| Rendering | What would it look like? | blueprint, the same in light and dark | an AVIF in a plain `<figure>`; the caption says "imagined" |

1. Copy `themes/seijaku/docs/figure-starter.svg` to `static/figures/<name>.svg` and draw with its classes. The classes
   and the rules are in the theme's `docs/shortcodes.md`. No colours, no font sizes: the stylesheet has them.
2. `mark` (amber) is for the one thing the reader should notice.
3. Put `{{ <figure src="static/figures/<name>.svg" caption="..." /> }}` on a line of its own, with no straight quotation
   marks inside the caption. The Markdown copy links the file, with its `<desc>` as the description.
4. `mise run tags-check` rejects a drawing with its own colours, an unknown class, or no description.
5. Look at it in light, dark, and at phone width. A box diagram that text can draw stays a `diagram`.
6. Renderings: the `blueprint` preset in `.claude/skills/images/styles.md`. In a long note, put them near the end, after
   the explanation they reward.

### Type specimens
`{{ <type_specimens data="static/data/typefaces.json" /> }}` on a line of its own sets each typeface in itself, with its
designer, where it is used, and its licence (on `/notes/typefaces-i-build-with/`). A face is one entry in `faces`; one the site does not
load already gets a `file`, a small cut under `static/fonts/specimens/` (one weight, basic Latin, made with the fontTools
instancer and subsetter, never of a font whose licence reserves its name) and a line in `LICENSES.md` there. Write
`family` with single quotes, since it goes into a `style` attribute. A face without `family` is listed but not set. The
Markdown copy turns the file into a table.

### A new work in the reading log
Add a `[[works]]` block to `data/reading.toml` (fields documented at the top of the file), run
`mise run reading-covers <id>`, look at the cover, and commit the image in `static/covers/reading/`.
Covers are fetched once and committed; CI does not fetch them.

### A new photo
1. Export the photo and convert it. For a photo in an article: `mise run photo <picture> <slug>-<what>`, which crops
   it to 2:1 (`--ratio`), scales it to 1600 px, tones it in the theme's tritone (the `seijaku-grade` filter), strips
   the metadata, and prints the `<figure>` and the `[[photos]]` block (with `graded = true`). For a gallery photo in
   colour: `magick in.heic -auto-orient -resize '2400x>' -strip -quality 60 static/gallery/<id>.avif`.
   `-strip` removes the EXIF block, which is where a phone writes the GPS position; `tags-check` fails on a file
   that still carries metadata. A photo already used in an article is registered with its existing path, not copied.
2. Add a `[[photos]]` block to `data/gallery.toml` (fields documented at the top of the file): `width` and `height`
   from `magick identify`, `alt`, a caption, `taken` as a month, a `place` no finer than a city, and topics for what
   the picture shows. Set `page` when it illustrates an article and `work` when it shows a book from the reading log.
   Then `mise run map-thumbs <id>` writes the small copy its dot on the map shows (`static/gallery/thumbs/<id>.avif`);
   commit it with the photo. Without it the map loads the whole photo for a 20 px dot, and `tags-check` notes it.
   `mise run image-sizes` writes the smaller copies for small screens (`static/small/`, `data/image-sizes.json`); commit
   them too. `tags-check` fails without them.
3. Leave `graded` out for a photo in colour: the page lays the tritone over it. Set `graded = true` only when the
   file itself is already toned.
4. It reaches `/gallery/`, the strip on each of its topic pages, the map as a photo node, search under Photos,
   llms.txt, `/gallery.json`, and the ImageGallery JSON-LD. A new place name needs a label in each language in
   `config.toml`.

### A radar entry, or a move
1. Add a `[[blips]]` block to `data/radar.toml`, or change `ring`, append to `moves`, and set `reviewed`. Never edit
   an old move. A new entry in a full sector (fifteen) replaces another.
2. Write the `take` in the first person, and a `security` line: what it protects, exposes, and asks you to trust.
3. `mise run tags-check`, then look at `/radar/`. `edition` and `updated` change with each quarterly edition.
4. A change to the MCP tools needs a deploy of the worker; a change to the data does not.

### A new peer
1. Ask the person first, and let them read the line you write about them.
2. Add a `[[peers]]` block to `data/peers.toml` (fields at the top of the file): the address they want listed, their
   feed, what kind of site it is in their own terms, the topics they write about (from the vocabulary), one line on
   why I read them, and `xfn` for how I know them (`friend met`, `acquaintance`, `colleague`; nothing for someone I
   read but have not met). A portrait is optional: `static/images/people/<slug of the name>.avif`, 80x80, no metadata.
3. `mise run tags-check`, then look at `/peers/` and the person's node on the map.
4. It reaches `/peers/` (the link carries the XFN relation), the map as a person node joined to its topics, the
   Peers section in llms.txt, `/peers.opml`, and, with a known relation, `knows` on the Person in the JSON-LD. A
   listing is not an endorsement; the page says so.

### A new bookmark
A site I read without knowing the people behind it (a magazine, someone's blog I will not write to) is a
`[[bookmarks]]` block in `data/bookmarks.toml`: the address, the feed, the kind, the topics it writes about, and
optionally a line on why I read it, and `icon`, the site's own icon saved under `static/images/bookmarks/` (never
hotlinked), which the card shows in a round badge. No asking first, and no `xfn`, which `tags-check` rejects on a bookmark. It is
listed on `/bookmarks/` (the theme's `peers.html` with `list = "bookmarks"`), is a node on the map joined to its topics
(its card says Bookmark), has a Bookmarks section in llms.txt, and its feed goes into `/bookmarks.opml`.

### A new project or app
Add `data/projects/<slug>.toml`, then add the slug to a tier in `content/projects/_index.md` or
`content/apps/_index.md`. Topics come from the same vocabulary. `related` links projects on the map.
If the project has its own site under *.raskell.io, give it the discovery kit: real `robots.txt`,
`sitemap.xml` and `llms.txt` files (not the app's HTML fallback), a description and social card, JSON-LD
naming the author as `https://raskell.io/#person` (put that JSON-LD's own `@id` in the project file as `entity_id`), a few sentences of text readable without JavaScript, and a
quiet `rel="author"` link back to https://raskell.io/.

### A social post
The full guide, with the setup, the costs, and what to do when a post fails, is `docs/social.md`; the strategy is
`social-strategy.md` in the private context repository (`../context`). Four channels, each with its own skill and its
own piece: X (`x`), LinkedIn (`linkedin`), Bluesky (`bluesky`), Hacker News (`hn`); `social` is the shared pipeline.
The same text never goes to two channels.
1. Every post starts from a take in the context repository's `takes.md`: a claim and its receipt on the site.
2. Drafts go into the context repository, `<channel>/drafts/<slug>.md` (LinkedIn: briefs in `linkedin/drafts/`).
   A draft starts with a front matter block between `+++` lines (`page` when it is about a page, `image` and `alt`,
   `take`; Bluesky also `quote` and `lang`), then one post or a thread, posts separated by a line holding only
   `---`. Drafts in this repository's root (`x-<slug>.md`, `linkedin-<slug>.md`) still work and are never committed.
3. `mise run social-check` checks every draft: lengths (280 on X with a link as 23, 300 graphemes on Bluesky, 3000
   on LinkedIn), no em or en dashes, no filler words, "Archipelag.io" in full, no engagement bait, links to pages
   that exist, images with alt text, and on X and Bluesky the aura rules (no announcement voice, teaching formats,
   or growth-playbook emoji). Contractions are allowed in posts.
4. `mise run x-post <slug>` and `mise run bsky-post <slug>` show what would be posted. Only after the author approved
   the wording: `--yes` posts at once, or `mise run social-approve <x|bluesky> <slug> [--at TIME]` stamps it and
   queues it for the hourly workflow in the context repository. A file edited after approval is not posted.
5. What was posted is appended to `data/social.toml` (channel, page, take, date, post ids, URL) and the draft moves to
   `<channel>/posted/`; commit the log. LinkedIn and Hacker News are posted by hand. `mise run social-metrics`
   fetches the numbers; `mise run social-launches` shows which recent pages went out where.

### A new term
A term is a concept topic with a history: a word or phrase I coined, one someone else named that I use with my own
definition, or one I adopted as its author meant it.
1. Search for earlier uses of the phrase before writing anything, in the session, and open what you find. An earlier
   use of the same phrase for the same or a close idea makes the term `sharpened`, with credit to whoever named it,
   even if I arrived at it on my own. `coined` is only for a phrase nobody used that way before, as far as the search
   reaches; when in doubt, it is sharpened.
2. Define the topic in `data/tags.toml` (or add the fields to an existing concept): a description that is a
   definition, `origin`, `first_used` (the earliest published page here that names it; `tags-check` finds an earlier
   one), and for sharpened and adopted `credit`, `credit_year`, `credit_title`, `credit_url` (a page opened and read).
   `aliases` for abbreviations. Translate name and description in `data/tags.zh.toml` and `data/tags.ko.toml`.
3. Tag the first use with the topic. If the term deserves a full explanation, write a note for it, tag it, and set
   `page`. The note says where the term comes from and what the search found.
4. `mise run tags-check`, then look at `/lexicon/`, the topic page, and the term in `public/tags.json`.

### A new category
Describe it in `config.toml` under `categories_descriptions` first; `tags-check` rejects undescribed
categories. Categories are forms of writing; subjects are topics. In each translated language it needs a page,
`content/taxonomy-categories-<slug>.<code>.md` (copy the reviews one), and labels for its name (the slug title-cased,
`"Self Portrait"`) and its description; `tags-check` fails without the page and notes missing labels. When the
title-cased slug reads wrong in English, give it a label under `[extra.seijaku.i18n.en.labels]`.

## Adding a new kind of content

A new kind (say, podcasts or bookmarks) has to be taught to every sink. Touch points:

- Register: a section in `content/` or a data file in `data/`, with its fields documented at the top.
- Validation: `.mise/tasks/tags-check` (topics used, required fields, allowed values).
- Map: `graph_data.html` (node kind and edges, each edge with its relation; a new relation also goes into `RELATIONS` in `.mise/tasks/map-json` and the enum in `static/map.schema.json`), `static/seijaku-map.js` (`STYLE`, `REST`, `KIND_NAME`),
  `map.html` (legend button with the kind's icon), `sass/components/_map.scss` (legend colour).
- Search: `garden_data.html` (rows), `static/seijaku-search.js` (a chip in `CHIPS`, badge, browse order),
  `.mise/tasks/garden-json`.
- Machine copies: `.mise/tasks/llms` (llms.txt section, llms-full.txt, Markdown copies, a JSON file if
  it is data), `templates/partials/head_extra.html` (alternate links, JSON-LD).
- Discovery: `static/robots.txt`, `static/ai.txt`, `static/.well-known/api-catalog`,
  `static/.well-known/auth.md`, the MCP server card (`static/.well-known/mcp/server-card.json` and `mcp.json`),
  `sitemap_files` in config.toml, and the "For agents" list in the llms task.
- WebMCP: `static/js/webmcp.js` (search kinds, a tool if the kind deserves one, `get_current_page`), and the
  same in the MCP server, `workers/mcp/src/index.js` (search kinds, Markdown paths, a tool if needed).
- Social card: `og_card.html` and `og/card.html` if it needs its own layout.
- Icon: a Phosphor duotone `<symbol>` in the theme's `partials/kind_icons.html` and the kind in `macros/icons.html`.
- Docs: this file, the theme README for anything in the theme, and the guides in `docs/` (`authoring.md`,
  `development.md`, `tasks.md`; a new task gets a row in `tasks.md`).

## Translations

English is the source language and lives at `/`; Simplified Chinese (`zh`) and Korean (`ko`) live under
`/zh/` and `/ko/`. Every page the navigation, footer, and indexes link to exists in all three languages, so a
reader never drops back into English chrome: home, about, projects, apps, invest and the investor briefs,
speaking, start here, search, map, ontology, lexicon, reading, gallery, memes, brand, licence, privacy, and the articles, notes, talks, and data indexes.
Most of the writing (articles, reviews, notes, talks) is English only; translated lists show it in English
inside the translated page, and swap in a translation where an article has one. Topics are translated:
names, definitions, and a page per topic in every language.

- **A page:** add `<name>.<code>.md` beside the source (`content/about.zh.md`, `content/_index.ko.md`) with
  the same front matter and a translated title, description, and body. URLs keep the English names
  (`/zh/about/`); never set a translated `slug`. A source with an explicit `path` (the investor briefs,
  `path = "invest/cyanea"`) needs the language in front of it in the translation (`path = "zh/invest/cyanea"`),
  because Zola does not prefix an explicit path. Give every heading its English anchor: `## 联系 {#contact}`.
- **Links in a translation** go to the translated page when there is one: `@/reading.zh.md`,
  `/zh/license/`. Links to articles, notes, talks, and single topics stay English. Templates do this with
  `i18n::url` (an `@/` path follows its translation; a site path such as `/tags/` gets the language prefix).
- **Section indexes** (`articles/_index.zh.md`) list the English pages when the language has none of its own.
- **Topics, series, categories:** Zola builds taxonomies per language, so translations would be empty. Each
  language instead has small pages with `template = "taxonomy_index.html"`, named
  `content/taxonomy-<taxonomy>[-<term>].<code>.md` (the theme finds a page's other languages by that name):
  the indexes `/zh/tags/`, `/zh/series/`, `/zh/categories/`, and the terms `/zh/categories/reviews/` and the
  Handbook series. A new series or category linked from the navigation needs one per language.
- **Topic translations:** `data/tags.<code>.toml` holds each topic's `name` and `description` in that
  language, keyed by the slugs of `data/tags.toml`. A new topic gets an entry in each, or it shows in English
  (`tags-check` notes missing ones and rejects unknown slugs). `mise run topic-pages` writes the per-language
  topic pages (`content/taxonomy-tags-<slug>.<code>.md`, gitignored) from the vocabulary; CI runs it before the
  build, and you run it locally after changing the vocabulary or its translations.
- **Project data:** each `data/projects/<slug>.toml` ends with `[i18n.zh]` and `[i18n.ko]` tables
  (`description`, optionally `title` and `tagline`); the cards use them wherever they appear. A new
  project gets both tables, or it shows in English on the translated pages.
- **Interface text:** `config.toml`, `[extra.seijaku.i18n.<code>]` holds `tagline` and `footer_about`, and
  `[extra.seijaku.i18n.<code>.labels]` maps every English interface string to its translation, one per
  line. `{name}` marks a placeholder (`"{n} of {total}"`), and `%`-codes are date formats (`"%b %d"`). The same
  labels reach the search, map, and filter scripts as `window.SEIJAKU_I18N`. A new string in a template
  or script needs its label in each language, or it shows in English.
- **A translated article:** `<slug>.zh.md` / `<slug>.ko.md` beside the English one, with the same `[extra]`
  (author, image, cover, reads, review) and a translated title, description, `in_short`, and body, but no
  `[taxonomies]` table: the theme takes topics, series, and categories from the English page. Headings keep
  their English anchors; links, code, and diagrams stay byte-identical. It shares the English social card (until
  translated cards are switched on, below),
  gets BlogPosting JSON-LD in its language with `translationOfWork` (the original lists `workTranslation`),
  a Markdown copy at `/<code>/articles/<slug>.md`, and a place in `/<code>/llms.txt` and `/<code>/llms-full.txt`.
- **A language:** a `[languages.<code>]` block (with `build_search_index = false` and `taxonomies = []`),
  an entry in `extra.seijaku.languages` (native name, hreflang, og_locale), an `i18n` table with labels,
  the pages above, and a script set in `static/js/split-flap.js` for the homepage board.
- **For crawlers:** every page links its versions with hreflang (x-default is English), the sitemap lists
  the same alternates (theme `sitemap.xml`), and robots.txt, ai.txt, auth.md, and the api-catalog point to the
  per-language llms files. The map knows a translation by its original's path.
- **English only, by design:** untranslated writing, feeds, the full-text search index (translated pages
  search the English one), map.json, the main llms-full.txt, and, for now, social cards.
- **Translated social cards** (built, switched off): with `og_cards_translated = true` under `[extra.seijaku]`
  in config.toml, every Chinese and Korean page gets its own card, `og/<code>/<path>.png`, with its title,
  description, labels, date, and counts in its language (`partials/og_card.html` through the i18n labels; CJK font
  fallbacks and Korean word wrapping in `og/card.html`). CI then installs `fonts-noto-cjk` before drawing. To
  switch on: set the flag, check a few cards locally (`mise run og zh/articles/<slug> ko`), push, and refresh
  previews already shared (LinkedIn Post Inspector, Kakao's sharing debugger).
- **Card cache:** `mise run og` with `OG_CACHE=<dir>` draws only cards whose fingerprint (card data, cover,
  template, logo, fonts) is new; CI keeps the directory between runs.
- **Check:** after a build, no link on a `/zh/` or `/ko/` page should leave its language except to
  English-only content; a broken page in the language is a 404 for that reader.
- Translations follow the writing rules: no em or en dashes; Korean in the formal 합니다체. Chinese
  paragraphs go on one line, because a line break inside one renders as a space.

## Verify before reporting done

```sh
mise run tags-check                                   # vocabulary, reading log, categories, reviews
mise run llms                                         # llms.txt, llms-full.txt, Markdown copies, reading.json (-- --drafts to include drafts locally)
mise run topic-pages                                  # the topic pages of every translated language
mise exec zola@0.23.6 -- zola build                   # add --drafts to see drafts
mise run map-layout                                   # the map's positions, stored in public/map/index.html
mise run map-json && mise run garden-json             # the data files, from the built pages
mise run page-data                                    # the graph and the search index out of their pages, into files
mise run og articles/<slug>                           # one social card, to look at
mise exec zola@0.23.6 -- zola check --skip-external-links
mise exec zola@0.23.6 -- zola serve --drafts --port 1111
```

After a change to a template, a script, a stylesheet, or `static/_headers`, also run `mise run cache-check` on the build:
files that `static/_headers` lets browsers keep for a year must always be linked with a version, `get_url(path=...,
cachebust=true)`. To see whether the site got faster or slower, `mise run lighthouse` (the `lighthouse` skill).

Then look at the result: the page, its place on the map, a search for it, its line in `static/llms.txt`,
and its social card. Screenshots with headless Chrome (playwright-core) work well for this.

## Writing rules

- No em dashes or en dashes. No contractions ("do not", "it is"). No AI filler ("delve", "leverage",
  "unlock", "robust", "synergy", "transformative", "paradigm").
- First person, concrete, calm, slightly opinionated; not corporate, not "thought leadership".
- raskell.io is not a partisan, political, or activist site: no campaigning, no endorsing parties or candidates, no
  calls to vote, sign, or join. Ideas about institutions, governance, and society are welcome when they are argued as
  ideas, with the opinion marked as mine. Die Zukunft may be named where it belongs to the story or the argument;
  its programme lives on die-zukunft.ch.
- "Archipelag.io" in full.
- Quote sources exactly; say what is sourced and what is opinion.
- Italics are set in Computer Modern (`sass/site.scss`): use them for foreign words (`*Autorenspiele*`), titles of
  works, and in-text quotes from a source, written `*"..."*`. Not for scare quotes or words mentioned as words.
- A longer quotation set apart goes in `{% <quote source="Author, *Work*, chapter 3"> %} ... {% </quote> %}`, not in a
  Markdown `>` block (those are for notes and series lines): it is set in the same italic, with its source after a dash
  that the theme draws, so the prose itself still holds none.
- A passage in another language goes in `{% <excerpt language="ja" translation="..." source="..."> %} ... {% </excerpt> %}`:
  the original upright in its own script (Hebrew right to left), the translation and the source under it. The parameter
  is `language`, not `lang`, which Zola reserves for the page's own language.
- A post on X goes in `{% <x_post name="..." handle="..." url="..." date="YYYY-MM-DDTHH:MM:00" views="..."> %} ... {% </x_post> %}`,
  its text copied exactly: drawn as X shows it, nothing loaded from X. `verified={true}` sets the
  blue checkmark when the account has one (look); `avatar` is its profile picture, saved as `static/images/x/<handle>.avif` (120x120). `more = true` for a post quoted in part. Say in the
  prose what the post is (a rumour, a claim, an announcement); quoting it is not vouching for it.
- Pictures that should show their colours on request: `{% <graded_figure src="a.avif, b.avif" alt="A | B" grid={true}> %}caption{% </graded_figure> %}`
  (paths under `static/`; `grid` lays them out three across, each cropped to 4:3; `narrow` keeps one tall picture small, `tall` gives one with words in it more room). Each
  picture sits in a grade and shows its own colours on hover. The grade is the theme's tritone, or the page's own with
  `grade = "aqua"` under `[extra]` (`templates/partials/grades/`, one branch per grade in `body_end.html`). Colour
  swatches after a name: `{{ <palette name="Y2K" colors="#c8d0d8 #8fb3d9" /> }}`. The Markdown copy turns the figure into
  images and its caption, and writes the palette's codes out.
- A meme goes in `{{ <meme src="name.jpg" alt="The picture, and every word on it" credit="Where it is from" /> }}` (theme): a
  print taped to the page, always in its own colours, without a figure number. Leave the picture as it was found, black
  bars and JPEG noise included, and never explain the joke. `text="line|line"` adds greentext under it, only when the
  author wrote the lines. The Markdown copy carries the picture, the greentext, and the credit. List it in `data/memes.toml` too, so
  that it hangs on `/memes/`.
- A person named in `extra.people` is shown in the text at the first mention in the prose, once per page:
  `{{ <person name="C. G. Jung" /> }}`, or `{{ <person name="C. G. Jung" text="Jung" /> }}` when the sentence says less than the
  full name. It sets the portrait (or the initials) and the name, with a dotted
  underline, on one line; a click on either opens the person's card, with the
  larger picture (`static/images/people/large/<slug>.avif`, at most 560x700), its caption and credit from
  `data/portraits.toml`, and a link to the person on the map. `tags-check` fails when a person shown is not in `people`,
  is shown twice, or has a picture without a credit, and notes a name in `people` that the text does not show. The
  Markdown copy and the feeds keep the name only.
- The portrait alone, for a list where the name is bold after it: `{{ <portrait name="C. G. Jung" /> }}**C. G. Jung.**`. The picture is
  `static/images/people/<slug of the name>.avif` (80x80, cropped to the face, no metadata; the folder is `portraits`
  under `[extra.seijaku]`); without one the circle carries the initials. It sits in the tritone and shows its colours
  on hover, and the same file becomes the person's node on the map. Credit each picture (author, licence, Commons
  page) under References. The Markdown copy drops it.

## Committing

- Commit and push only when asked.
- Theme first: commit in `themes/seijaku`, push it, fast-forward the standalone checkout
  (`../seijaku`), then commit and push this repo (CI checks the submodule out from GitHub).
- This repo pushes to GitHub and Codeberg (two push URLs on `origin`).
- Never commit `linkedin-*.md` or `x-*.md` drafts in the repo root (both are gitignored).
- Generated files are gitignored: `static/llms*.txt`, `static/{articles,notes}/`, `static/talks/*.md`, `static/data/*.md`,
  `static/reading.json`, `static/gallery.json`, `static/memes.json`, `public/`. Committed by hand: covers in `static/covers/`, reading covers in
  `static/covers/reading/`, and the smaller copies of both, of review cards, and of gallery photos in `static/small/` with
  their list `data/image-sizes.json` (`mise run image-sizes`, which the cover tasks run themselves).
