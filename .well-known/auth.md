# Auth.md

raskell.io needs no authentication. Every page, feed, and machine-readable file is public: there is
no account, no API key, no registration, and no rate limit to negotiate.

- MCP server: https://mcp.raskell.io/mcp (Streamable HTTP, read-only, no authentication, no OAuth); card at
  https://raskell.io/.well-known/mcp/server-card.json
- Index for agents: https://raskell.io/llms.txt
- Everything in one file: https://raskell.io/llms-full.txt
- Each article, note, talk, and dataset page as Markdown: the page URL with `.md` instead of the trailing slash,
  e.g. https://raskell.io/articles/the-model-is-a-dependency.md
- In Chinese and Korean: https://raskell.io/zh/llms.txt and https://raskell.io/ko/llms.txt, with llms-full.txt
  beside each; translated articles as Markdown too, e.g. https://raskell.io/zh/articles/the-river-and-the-canal.md
- The site graph: https://raskell.io/map.json (schema: https://raskell.io/map.schema.json)
- The topics: https://raskell.io/tags.json, as SKOS https://raskell.io/tags.skos.jsonld, each as Markdown at
  https://raskell.io/tags/<slug>.md
- The lexicon, terms with their history (coined here, sharpened here, or adopted, with credits and first uses):
  https://raskell.io/lexicon/, as data in tags.json (`term`); the MCP tool define_term looks one up
- The search index (articles, reviews, talks, books, projects, topics, cited links): https://raskell.io/garden.json
- Every cited source: https://raskell.io/links.json; the reading log: https://raskell.io/reading.json; the gallery: https://raskell.io/gallery.json;
  the memes: https://raskell.io/memes.json;
  the technology radar: https://raskell.io/radar.json
- Datasets: https://raskell.io/data/; each one is a JSON file at https://raskell.io/data/<slug>.json beside its
  page, e.g. https://raskell.io/data/ai-people.json
- Search as a URL: https://raskell.io/search/?q=...&type=link

A 401 or 403 from this site is a fault, not a policy.

Licence: writing CC BY 4.0, code samples MIT (https://raskell.io/license/). Reuse and train freely;
attribute as: Raffael Schneider, "Title", raskell.io, date, URL. Images, logos, and quoted third-party
material are excluded.
