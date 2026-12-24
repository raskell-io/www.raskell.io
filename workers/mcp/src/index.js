// raskell.io MCP server: a read-only Model Context Protocol server (Streamable HTTP, JSON responses, no sessions)
// over the files the site publishes after every deploy: map.json (the graph), tags.json and tags/<slug>.md (the
// topics), garden.json (the search index), reading.json, llms.txt, and the Markdown copies of pages.
// Nothing here holds state or secrets; every answer comes from those public files, cached at the edge.
// The tools mirror the in-browser WebMCP tools of static/js/webmcp.js, plus get_topic and find_path, and the search and
// fetch pair that ChatGPT connectors and deep research expect.

const PROTOCOL_VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];
const SERVER = { name: "raskell.io", title: "raskell.io: Raffael Schneider's writing, topics, projects, and reading", version: "1.2.0" };
const INSTRUCTIONS = [
  "raskell.io is the site of Raffael Schneider, an Applied AI Architect in Basel: articles, reviews, notes, talks, datasets, projects, a reading log, and a topic vocabulary, all connected in one graph.",
  "Start with search_site or list_topics (ChatGPT connectors and deep research can use search and fetch). get_topic gives a topic's definition, its broader and narrower topics, and everything filed under it; define_term gives what a term means here and where it comes from (coined, sharpened, or adopted), the lexicon of https://raskell.io/lexicon/. get_connections shows how one node links to others (each link typed: about, broader, links_to, reviews, discusses, mentions, ...). find_path explains how two ideas connect through the writing. Read any page in full with get_page_markdown.",
  "Writing is CC BY 4.0: quote it with attribution (Raffael Schneider, title, raskell.io, date, URL)."
].join(" ");

// Data -------------------------------------------------------------------------------------------------------------
function origin(env) { return (env && env.DATA_ORIGIN) || "https://raskell.io"; }
async function fetchText(env, path) {
  const url = new URL(path, origin(env)).href;
  const r = await fetch(url, { cf: { cacheTtl: 600, cacheEverything: true } });
  if (!r.ok) { throw new Error(`${url}: HTTP ${r.status}`); }
  return r.text();
}
async function fetchJson(env, path) { return JSON.parse(await fetchText(env, path)); }

function sameSite(env, u) {
  const url = new URL(u, origin(env));
  const host = url.hostname.replace(/^www\./, "");
  if (host !== "raskell.io" && url.origin !== new URL(origin(env)).origin) { throw new Error("Only raskell.io URLs"); }
  return url;
}
function markdownPath(env, u) {
  const url = sameSite(env, u);
  const m = url.pathname.match(/^\/((?:[a-z]{2}\/)?)(articles|notes|talks|data|tags)\/([^/.]+)\/?(?:\.md)?$/);
  if (!m || (m[2] === "data" && m[1]) || (m[2] === "tags" && m[1])) { return null; }
  return `/${m[1]}${m[2]}/${m[3]}.md`;
}
const words = (q) => String(q || "").toLowerCase().split(/\s+/).filter(Boolean);
function matches(item, ws) {
  const hay = [item.title, item.description, item.meta, item.domain, (item.topics || []).join(" "), (item.cited_in || []).map((c) => c.title).join(" ")].join(" ").toLowerCase();
  return ws.every((w) => new RegExp("(^|[\\s\\-(:\"'·,./])" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).test(hay));
}
function findNode(g, key) {
  if (!key) { return null; }
  const k = String(key).trim();
  let n = g.nodes.find((x) => x.id === k);
  if (n) { return n; }
  if (/^https?:|^\//.test(k)) {
    // Same host and path (a project's own site is not a page on raskell.io); a .md copy finds its page.
    const norm = (u) => { const x = new URL(u, "https://raskell.io"); return x.hostname.replace(/^www\./, "") + x.pathname.replace(/\.md$/, "/").replace(/\/+$/, "") + x.hash; };
    let key;
    try { key = norm(k); } catch (e) { return null; }
    n = g.nodes.find((x) => { try { return x.url && norm(x.url) === key; } catch (e) { return false; } });
    if (n) { return n; }
  }
  const low = k.toLowerCase();
  return g.nodes.find((x) => x.id === "t:" + low) || g.nodes.find((x) => x.label && x.label.toLowerCase() === low) || null;
}
const brief = (n) => ({ id: n.id, kind: n.kind, label: n.label, url: n.url || undefined });

// Tools ------------------------------------------------------------------------------------------------------------
const TOOLS = [
  // The two tools ChatGPT connectors and deep research look for (OpenAI's MCP guide): search(query) returns
  // { results: [{ id, title, url }] } and fetch(id) returns { id, title, text, url, metadata }. The id is the page's
  // URL, so a result can be fetched as it is and cited by its URL.
  {
    name: "search",
    title: "Search (for ChatGPT connectors and deep research)",
    description: "Search raskell.io (articles, reviews, notes, talks, datasets, topics, projects, and books from the reading log) and return results to read with fetch. Each id is the item's URL.",
    inputSchema: { type: "object", properties: { query: { type: "string", minLength: 1, description: "Search terms" } }, required: ["query"], additionalProperties: false },
    outputSchema: { type: "object", properties: { results: { type: "array", items: { type: "object", properties: { id: { type: "string" }, title: { type: "string" }, url: { type: "string" } }, required: ["id", "title", "url"] } } }, required: ["results"] },
    async run(env, a) {
      const g = await fetchJson(env, "/garden.json"), ws = words(a.query);
      const order = { article: 0, review: 0, note: 1, talk: 1, dataset: 1, topic: 2, project: 3, work: 4 };
      const items = g.items.filter((i) => i.kind !== "link" && i.url && matches(i, ws)).sort((x, y) => (order[x.kind] ?? 5) - (order[y.kind] ?? 5));
      return { results: items.slice(0, 20).map((i) => ({ id: i.url, title: `${i.title} (${i.kind})`, url: i.url })) };
    }
  },
  {
    name: "fetch",
    title: "Fetch (for ChatGPT connectors and deep research)",
    description: "The full text of one item from search, by its id (its URL): pages and topics as Markdown, projects and books as their description with their topics and links.",
    inputSchema: { type: "object", properties: { id: { type: "string", minLength: 1, description: "An id from search: a raskell.io URL, a project URL, or a graph id such as t:agents" } }, required: ["id"], additionalProperties: false },
    outputSchema: { type: "object", properties: { id: { type: "string" }, title: { type: "string" }, text: { type: "string" }, url: { type: "string" }, metadata: { type: "object", additionalProperties: true } }, required: ["id", "title", "text", "url"] },
    async run(env, a) {
      const id = String(a.id).trim();
      let md = null; try { md = markdownPath(env, id); } catch (e) { md = null; }
      const g = await fetchJson(env, "/map.json"), node = findNode(g, id);
      if (md) {
        const text = await fetchText(env, md);
        const title = (text.match(/^title:\s*"?(.*?)"?\s*$/m) || [])[1] || (node && node.label) || id;
        const metadata = { markdown: "https://raskell.io" + md };
        if (node) { for (const k of ["kind", "date", "topic_kind", "review_of", "rating"]) { if (node[k] !== undefined) { metadata[k] = node[k]; } } }
        return { id, title, text, url: node && node.url ? node.url : id.replace(/\.md$/, "/"), metadata };
      }
      if (!node) { return { id, title: "Not found", text: `Nothing on raskell.io for '${id}'. Use search first.`, url: "https://raskell.io/search/", metadata: { error: true } }; }
      const byId = Object.fromEntries(g.nodes.map((n) => [n.id, n]));
      const linked = g.links.filter((l) => l.source === node.id || l.target === node.id).map((l) => {
        const o = byId[l.source === node.id ? l.target : l.source];
        return o ? `- ${l.rel}${l.source === node.id ? "" : " (incoming)"}: ${o.label}${o.url ? " <" + o.url + ">" : ""}` : null;
      }).filter(Boolean);
      const lines = [`# ${node.label}`, "", node.meta || "", "", node.description || "", "", "## Connections on raskell.io", "", ...linked];
      const metadata = { kind: node.kind, graph_id: node.id };
      for (const k of ["author", "status", "rating", "year", "finished", "work_kind"]) { if (node[k] !== undefined) { metadata[k] = node[k]; } }
      return { id, title: node.label, text: lines.join("\n"), url: node.url || "https://raskell.io/map/#" + node.id, metadata };
    }
  },
  {
    name: "search_site",
    title: "Search raskell.io",
    description: "Search everything on raskell.io: articles, reviews, notes, talks, datasets, books and papers from the reading log, projects, topics, and the external sources the writing cites. Matches titles, descriptions, topics, and authors. Read a result with get_page_markdown.",
    inputSchema: { type: "object", properties: {
      query: { type: "string", minLength: 1, description: "Search terms, e.g. 'model gateway' or 'Berners-Lee'" },
      kind: { type: "string", enum: ["any", "article", "review", "note", "talk", "dataset", "work", "project", "photo", "meme", "radar", "topic", "link"], description: "Only this kind (default any). work = a book or paper from the reading log; link = a cited external source." },
      limit: { type: "integer", minimum: 1, maximum: 50, description: "Max results (default 10)" } }, required: ["query"], additionalProperties: false },
    async run(env, a) {
      const g = await fetchJson(env, "/garden.json"), ws = words(a.query), kind = a.kind && a.kind !== "any" ? a.kind : null;
      const items = g.items.filter((i) => (!kind || i.kind === kind) && matches(i, ws));
      return { query: a.query, kind: kind || "any", total: items.length, results: items.slice(0, a.limit || 10).map((i) => {
        const o = { kind: i.kind, title: i.title, url: i.url, description: i.description || null };
        if (i.date) { o.date = i.date; }
        if (i.topics && i.topics.length) { o.topics = i.topics; }
        if (i.kind === "link") { o.cited_in = i.cited_in; o.reference = !!i.reference; }
        let md = null; try { md = i.url && i.url.startsWith("https://raskell.io") ? markdownPath(env, i.url) : null; } catch (e) { md = null; }
        if (md) { o.markdown = "https://raskell.io" + md; }
        return o;
      }) };
    }
  },
  {
    name: "get_page_markdown",
    title: "Read a page as Markdown",
    description: "The full text of an article, review, note, talk, dataset page, or topic on raskell.io as Markdown with front matter (title, date, topics; for reviews the work and the rating; for topics the definition and everything filed under it).",
    inputSchema: { type: "object", properties: { url: { type: "string", minLength: 1, description: "A raskell.io URL, e.g. https://raskell.io/articles/almost-irrelevant/ or https://raskell.io/tags/trust/" } }, required: ["url"], additionalProperties: false },
    async run(env, a) {
      const p = markdownPath(env, a.url);
      if (!p) { return { error: "Only articles, notes, talks, dataset pages, and topics have Markdown copies. For the whole site, use get_site_index." }; }
      return { url: "https://raskell.io" + p, markdown: await fetchText(env, p) };
    }
  },
  {
    name: "list_topics",
    title: "List the topics",
    description: "The topic vocabulary: every topic with its kind (domain, concept, technology), definition, broader and narrower topics, and how many pages, projects, and works are filed under it. Concepts are the ideas that cut across fields. A topic that is a term carries `term`: whether it was coined here, sharpened here (named by someone else, defined here), or adopted, who named it, its first use on the site, and the page that explains it.",
    inputSchema: { type: "object", properties: { kind: { type: "string", enum: ["any", "domain", "concept", "technology", "site"], description: "Only this kind of topic (default any)" }, origin: { type: "string", enum: ["any", "term", "coined", "sharpened", "adopted"], description: "Only terms ('term': any origin), or terms of one origin (default any topic)" } }, additionalProperties: false },
    async run(env, a) {
      const t = await fetchJson(env, "/tags.json"), k = a.kind && a.kind !== "any" ? a.kind : null, o = a.origin && a.origin !== "any" ? a.origin : null;
      return { topics: t.topics.filter((x) => (!k || x.kind === k) && (!o || (x.term && x.term.origin && (o === "term" || x.term.origin === o)))) };
    }
  },
  {
    name: "define_term",
    title: "Define a term",
    description: "What a term means on raskell.io and where it comes from: its definition, other names, whether it was coined here, sharpened here, or adopted (with who named it, when, and where), its first use on the site, and the page that explains it, plus the topic page as Markdown. Pass a name ('digital garden'), an abbreviation ('AX'), or a slug. The terms are listed at https://raskell.io/lexicon/.",
    inputSchema: { type: "object", properties: { term: { type: "string", minLength: 1 } }, required: ["term"], additionalProperties: false },
    async run(env, a) {
      const t = await fetchJson(env, "/tags.json"), q = String(a.term).trim().toLowerCase().replace(/^t:/, "");
      const slugFromUrl = (q.match(/\/tags\/([^/.]+)/) || [])[1];
      const names = (x) => [x.slug, x.name.toLowerCase(), ...((x.term && x.term.aliases) || []).map((s) => s.toLowerCase())];
      const hit = t.topics.find((x) => names(x).includes(slugFromUrl || q)) || t.topics.find((x) => x.slug === q.replace(/\s+/g, "-"));
      if (!hit) {
        const near = t.topics.filter((x) => names(x).some((n) => n.includes(q))).slice(0, 8).map((x) => x.name);
        return { error: `No term or topic '${a.term}'.`, did_you_mean: near, lexicon: "https://raskell.io/lexicon/" };
      }
      return { name: hit.name, definition: hit.description, kind: hit.kind, term: hit.term || null, url: hit.url,
               note: hit.term ? null : "A topic of the vocabulary, not a term with a recorded history.",
               markdown: await fetchText(env, `/tags/${hit.slug}.md`) };
    }
  },
  {
    name: "get_topic",
    title: "Read a topic",
    description: "One topic in full: its definition, broader and narrower topics, and every article, note, talk, dataset, project, and work filed under it, as Markdown. Pass a slug ('durable-execution'), a name ('Durable execution'), or a topic URL.",
    inputSchema: { type: "object", properties: { topic: { type: "string", minLength: 1 } }, required: ["topic"], additionalProperties: false },
    async run(env, a) {
      const t = await fetchJson(env, "/tags.json"), q = String(a.topic).trim().toLowerCase().replace(/^t:/, "");
      const slugFromUrl = (q.match(/\/tags\/([^/.]+)/) || [])[1];
      const hit = t.topics.find((x) => x.slug === (slugFromUrl || q)) || t.topics.find((x) => x.name.toLowerCase() === q);
      if (!hit) {
        const near = t.topics.filter((x) => x.slug.includes(q) || x.name.toLowerCase().includes(q)).slice(0, 8).map((x) => x.slug);
        return { error: `No topic '${a.topic}'.`, did_you_mean: near };
      }
      return { topic: hit, markdown: await fetchText(env, `/tags/${hit.slug}.md`) };
    }
  },
  {
    name: "get_connections",
    title: "Show what a node connects to",
    description: "The neighbourhood of one node in the site graph (an article, note, talk, dataset, topic, series, project, or work from the reading log): every linked node with the relation and its direction ('out': this node is the subject). Pass a URL, a graph id ('t:agents', 'p:zentinel', 'w:skin-in-the-game'), or a topic name.",
    inputSchema: { type: "object", properties: { node: { type: "string", minLength: 1 } }, required: ["node"], additionalProperties: false },
    async run(env, a) {
      const g = await fetchJson(env, "/map.json"), node = findNode(g, a.node);
      if (!node) { return { error: `No graph node for '${a.node}'. Ids look like a:/articles/<slug>/, t:<topic>, p:<project>, w:<work>.` }; }
      const byId = Object.fromEntries(g.nodes.map((n) => [n.id, n]));
      const connected = [];
      for (const l of g.links) {
        const other = l.source === node.id ? l.target : l.target === node.id ? l.source : null;
        if (other && byId[other]) { connected.push({ ...brief(byId[other]), rel: l.rel, direction: l.source === node.id ? "out" : "in" }); }
      }
      return { node, relations: g.relations, connected };
    }
  },
  {
    name: "find_path",
    title: "Find how two things connect",
    description: "The shortest chains of links between two nodes in the site graph, e.g. from the topic 'trust' to the article on durable execution, through the writing, topics, and projects in between. Each step names the relation. Reading-log works and project groups are skipped as stepping stones unless they are an end.",
    inputSchema: { type: "object", properties: {
      from: { type: "string", minLength: 1, description: "URL, graph id, or topic name" },
      to: { type: "string", minLength: 1, description: "URL, graph id, or topic name" },
      max_paths: { type: "integer", minimum: 1, maximum: 5, description: "How many shortest paths to return (default 3)" } }, required: ["from", "to"], additionalProperties: false },
    async run(env, a) {
      const g = await fetchJson(env, "/map.json"), A = findNode(g, a.from), B = findNode(g, a.to);
      if (!A || !B) { return { error: `No graph node for '${!A ? a.from : a.to}'.` }; }
      const byId = Object.fromEntries(g.nodes.map((n) => [n.id, n])), adj = {};
      for (const l of g.links) {
        (adj[l.source] = adj[l.source] || []).push({ to: l.target, rel: l.rel, dir: "out" });
        (adj[l.target] = adj[l.target] || []).push({ to: l.source, rel: l.rel, dir: "in" });
      }
      const pass = (id) => id === A.id || id === B.id || !(byId[id] && (byId[id].kind === "hub" || byId[id].kind === "work"));
      // Breadth first, keeping every shortest predecessor, then walk back up to max_paths chains.
      const dist = { [A.id]: 0 }, pred = {}, queue = [A.id];
      while (queue.length) {
        const id = queue.shift();
        if (id === B.id) { continue; }
        if (dist[B.id] !== undefined && dist[id] >= dist[B.id]) { continue; }
        for (const e of adj[id] || []) {
          if (!pass(e.to)) { continue; }
          if (dist[e.to] === undefined) { dist[e.to] = dist[id] + 1; queue.push(e.to); }
          if (dist[e.to] === dist[id] + 1) { (pred[e.to] = pred[e.to] || []).push({ from: id, rel: e.rel, dir: e.dir }); }
        }
      }
      if (dist[B.id] === undefined) { return { from: brief(A), to: brief(B), paths: [], note: "Not connected." }; }
      const out = [], max = a.max_paths || 3;
      (function walk(id, tail) {
        if (out.length >= max) { return; }
        if (id === A.id) { out.push([brief(A)].concat(tail)); return; }
        for (const p of pred[id] || []) { walk(p.from, [{ rel: p.rel, direction: p.dir, node: brief(byId[id]) }].concat(tail)); if (out.length >= max) { return; } }
      })(B.id, []);
      return { from: brief(A), to: brief(B), length: dist[B.id], paths: out };
    }
  },
  {
    name: "list_reading",
    title: "List the reading log",
    description: "Books, papers, and reports from the reading log: what is being read now, next, the backlog, and what has been read, with the month finished, ratings out of 10, one-line takes, topics, and links to reviews.",
    inputSchema: { type: "object", properties: { status: { type: "string", enum: ["any", "reading", "on-hold", "next", "backlog", "read", "set-aside"] } }, additionalProperties: false },
    async run(env, a) {
      const d = await fetchJson(env, "/reading.json"), st = a.status && a.status !== "any" ? a.status : null;
      return { source: d.source, works: d.works.filter((w) => !st || w.status === st) };
    }
  },
  {
    name: "list_radar",
    title: "Read the technology radar",
    description: "The Raskell Radar, a technology radar: tools, languages, protocols, and fields with a ring (rely-on, build-with, try, watch, let-go), who each fits (solo, small company, enterprise), what it asks you to trust, evidence, and the month it was last reviewed. Personal opinion; useful when choosing a stack. Filter by sector, ring, topic, who it fits, or security entries only.",
    inputSchema: { type: "object", properties: { sector: { type: "string", enum: ["agents", "languages", "platforms", "frontier"] }, ring: { type: "string", enum: ["rely-on", "build-with", "try", "watch", "let-go"] }, topic: { type: "string", description: "A topic slug, e.g. rust" }, fits: { type: "string", enum: ["solo", "small", "enterprise"] }, security: { type: "boolean", description: "Only entries about security" } }, additionalProperties: false },
    async run(env, a) {
      const d = await fetchJson(env, "/radar.json"), sec = new Set(d.security_topics || []);
      return { source: d.source, edition: d.edition, updated: d.updated, note: d.description, rings: d.rings, sizes: d.sizes, blips: d.blips.filter((b) =>
        (!a.sector || b.sector === a.sector) && (!a.ring || b.ring === a.ring) && (!a.topic || (b.topics || []).includes(a.topic)) &&
        (!a.fits || (b.fits || []).includes(a.fits)) && (!a.security || (b.topics || []).some((t) => sec.has(t)))) };
    }
  },
  {
    name: "get_blip",
    title: "Read one entry of the technology radar",
    description: "One entry of the Raskell Radar by id or name: its ring, opinion, security line, evidence, and every move between rings.",
    inputSchema: { type: "object", properties: { id: { type: "string", description: "An id (claude-code) or a name (Claude Code)" } }, required: ["id"], additionalProperties: false },
    async run(env, a) {
      const d = await fetchJson(env, "/radar.json"), k = String(a.id || "").trim().toLowerCase();
      const blip = d.blips.find((b) => b.id === k) || d.blips.find((b) => b.name.toLowerCase() === k);
      return blip ? { edition: d.edition, ...blip } : { error: `No radar entry ${a.id}`, ids: d.blips.map((b) => b.id) };
    }
  },
  {
    name: "radar_changes",
    title: "What moved on the technology radar",
    description: "Entries of the Raskell Radar that were added or changed ring in or after a month (YYYY-MM), newest first.",
    inputSchema: { type: "object", properties: { since: { type: "string", pattern: "^\\d{4}-\\d{2}$" } }, required: ["since"], additionalProperties: false },
    async run(env, a) {
      const d = await fetchJson(env, "/radar.json");
      const changes = d.blips.flatMap((b) => (b.moves || []).map((m, i) => ({ date: m.date, id: b.id, name: b.name, from: i ? b.moves[i - 1].ring : null, to: m.ring, url: b.url })));
      return { source: d.source, edition: d.edition, changes: changes.filter((c) => c.date >= a.since).sort((x, y) => y.date.localeCompare(x.date)) };
    }
  },
  {
    name: "list_datasets",
    title: "List the datasets",
    description: "The datasets published on raskell.io: title, description, page, data file URL (JSON), and licence.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    async run(env) {
      const g = await fetchJson(env, "/garden.json");
      return { index: "https://raskell.io/data/", datasets: g.items.filter((i) => i.kind === "dataset").map((i) => ({ title: i.title, description: i.description || null, page: i.url, file: i.file || null, licence: i.licence || null, date: i.date || null })) };
    }
  },
  {
    name: "find_links",
    title: "Find sources cited on raskell.io",
    description: "External sources the writing cites, with the pages that cite them and whether they are listed as references. Filter by words or a domain; omit the query for the most-cited sources.",
    inputSchema: { type: "object", properties: { query: { type: "string" }, references_only: { type: "boolean" }, limit: { type: "integer", minimum: 1, maximum: 100 } }, additionalProperties: false },
    async run(env, a) {
      const g = await fetchJson(env, "/garden.json"), ws = words(a.query);
      const links = g.items.filter((i) => i.kind === "link" && (!a.references_only || i.reference) && (!ws.length || matches(i, ws) || ws.every((w) => i.url.toLowerCase().includes(w))))
        .sort((x, y) => (y.cited_in || []).length - (x.cited_in || []).length);
      return { total: links.length, links: links.slice(0, a.limit || 20).map((l) => ({ title: l.title, url: l.url, reference: !!l.reference, cited_in: l.cited_in })) };
    }
  },
  {
    name: "get_site_index",
    title: "Read the site index (llms.txt)",
    description: "llms.txt: who writes raskell.io, every article, review, note, and talk with a one-line summary, the series, the reading log, the most cited sources, the topics, and the projects.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    async run(env) { return { url: "https://raskell.io/llms.txt", markdown: await fetchText(env, "/llms.txt") }; }
  }
];
for (const t of TOOLS) { t.annotations = { readOnlyHint: true, openWorldHint: false }; }

const RESOURCES = [
  { uri: "https://raskell.io/llms.txt", name: "llms.txt", title: "The site index", mimeType: "text/markdown", path: "/llms.txt" },
  { uri: "https://raskell.io/map.json", name: "map.json", title: "The site graph (typed, directed links)", mimeType: "application/json", path: "/map.json" },
  { uri: "https://raskell.io/tags.json", name: "tags.json", title: "The topic vocabulary", mimeType: "application/json", path: "/tags.json" },
  { uri: "https://raskell.io/reading.json", name: "reading.json", title: "The reading log", mimeType: "application/json", path: "/reading.json" }
];

// JSON-RPC over Streamable HTTP ------------------------------------------------------------------------------------
const ok = (id, result) => ({ jsonrpc: "2.0", id, result });
const fail = (id, code, message) => ({ jsonrpc: "2.0", id, error: { code, message } });

async function handle(env, msg) {
  if (!msg || msg.jsonrpc !== "2.0" || typeof msg.method !== "string") { return fail(msg && msg.id !== undefined ? msg.id : null, -32600, "Invalid request"); }
  const { id, method, params = {} } = msg;
  if (id === undefined) { return null; }   // a notification (initialized, cancelled): nothing to answer
  switch (method) {
    case "initialize": {
      const asked = params.protocolVersion, version = PROTOCOL_VERSIONS.includes(asked) ? asked : PROTOCOL_VERSIONS[0];
      return ok(id, { protocolVersion: version, capabilities: { tools: { listChanged: false }, resources: { listChanged: false } }, serverInfo: SERVER, instructions: INSTRUCTIONS });
    }
    case "ping": return ok(id, {});
    case "tools/list": return ok(id, { tools: TOOLS.map(({ run, ...t }) => t) });
    case "tools/call": {
      const tool = TOOLS.find((t) => t.name === params.name);
      if (!tool) { return fail(id, -32602, `Unknown tool: ${params.name}`); }
      try {
        const result = await tool.run(env, params.arguments || {});
        return ok(id, { content: [{ type: "text", text: JSON.stringify(result, null, 1) }], structuredContent: result, isError: !!result.error });
      } catch (e) {
        return ok(id, { content: [{ type: "text", text: String(e.message || e) }], isError: true });
      }
    }
    case "resources/list": return ok(id, { resources: RESOURCES.map(({ path, ...r }) => r) });
    case "resources/read": {
      const r = RESOURCES.find((x) => x.uri === params.uri);
      if (!r) { return fail(id, -32602, `Unknown resource: ${params.uri}`); }
      return ok(id, { contents: [{ uri: r.uri, mimeType: r.mimeType, text: await fetchText(env, r.path) }] });
    }
    case "prompts/list": return ok(id, { prompts: [] });
    default: return fail(id, -32601, `Method not found: ${method}`);
  }
}

const CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET, POST, DELETE, OPTIONS",
  "access-control-allow-headers": "content-type, accept, authorization, mcp-protocol-version, mcp-session-id, last-event-id",
  "access-control-expose-headers": "mcp-session-id, mcp-protocol-version"
};
const json = (body, status = 200, extra = {}) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", ...CORS, ...extra } });

// A short page for people who open the URL in a browser, and a server card for discovery.
function card(req) {
  const u = new URL(req.url);
  return {
    name: SERVER.name, title: SERVER.title, version: SERVER.version, description: INSTRUCTIONS,
    endpoint: `${u.origin}/mcp`, transport: "streamable-http", authentication: "none",
    tools: TOOLS.map((t) => ({ name: t.name, title: t.title, description: t.description })),
    documentation: "https://raskell.io/map/", source: "https://github.com/raskell-io/www.raskell.io/tree/main/workers/mcp"
  };
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (req.method === "OPTIONS") { return new Response(null, { status: 204, headers: CORS }); }
    if (url.pathname === "/.well-known/mcp/server-card.json" || url.pathname === "/.well-known/mcp.json") { return json(card(req)); }
    if (url.pathname === "/" && req.method === "GET") {
      const c = card(req);
      const text = `${c.title}\n\nA read-only MCP server (Streamable HTTP, no authentication).\nEndpoint: ${c.endpoint}\n\nTools: ${c.tools.map((t) => t.name).join(", ")}\n\nAdd it to a client, e.g.:\n  claude mcp add --transport http raskell ${c.endpoint}\n\nAbout the data: https://raskell.io/map/\n`;
      return new Response(text, { headers: { "content-type": "text/plain; charset=utf-8", ...CORS } });
    }
    if (url.pathname !== "/mcp") { return json({ error: "Not found. The MCP endpoint is /mcp." }, 404); }
    if (req.method === "GET") { return new Response("This server answers POST requests only (no server-sent events).", { status: 405, headers: { allow: "POST, OPTIONS", ...CORS } }); }
    if (req.method === "DELETE") { return new Response(null, { status: 405, headers: { allow: "POST, OPTIONS", ...CORS } }); }
    if (req.method !== "POST") { return json(fail(null, -32600, "Use POST"), 405); }
    let body;
    try { body = await req.json(); } catch (e) { return json(fail(null, -32700, "Parse error"), 400); }
    const version = req.headers.get("mcp-protocol-version");
    if (version && !PROTOCOL_VERSIONS.includes(version)) { return json(fail(null, -32600, `Unsupported protocol version ${version}`), 400); }
    if (Array.isArray(body)) {
      const out = (await Promise.all(body.map((m) => handle(env, m)))).filter(Boolean);
      return out.length ? json(out) : new Response(null, { status: 202, headers: CORS });
    }
    const out = await handle(env, body);
    return out ? json(out) : new Response(null, { status: 202, headers: CORS });
  }
};
