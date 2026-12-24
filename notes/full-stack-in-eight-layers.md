---
title: "Full stack, in eight layers"
url: https://raskell.io/notes/full-stack-in-eight-layers/
author: Raffael Schneider
date: 2026-12-24
revisions:
  - date: 2026-12-24
    note: "Written after the chart came by on LinkedIn."
description: "A chart on LinkedIn stacks the AI era on top of the old web stack, eight layers high. I agree with the layers, and add my own tools to each."
tags: [ai-engineering, agents, ai-platforms, developer-tooling]
---

# Full stack, in eight layers

*"Full stack used to mean frontend, backend and a database. Now it has 8 layers, and half of them are AI."* That is how Khizar Amin introduces a chart that came by on LinkedIn this week. Its subtitle is the part I agree with most: *"new tools on top, same foundations below"*.

<figure>
<a href="/full-stack-in-eight-layers-chart.avif"><img src="/full-stack-in-eight-layers-chart.avif" alt="Eight floating layers with the tools I would keep and add in each, from top to bottom. 8, AI coding tools: Claude Code, Codex, Cursor, OpenCode, OpenSpec. 7, agents: MCP, LangGraph, Agent Skills, Temporal. 6, search: keyword search first, then pgvector, Elastic when it grows. 5, models: Claude, OpenAI, Gemini, DeepSeek, Kimi. 4, frontend: React, Next.js, TypeScript, Phoenix LiveView, Zola. 3, backend: Python, Node.js, Elixir, Go, Rust. 2, data: PostgreSQL, Supabase, SQLite, Oban. 1, test and ship: GitHub, Docker, mise, OpenTelemetry, Zentinel, Vela. Between layers 7 and 6 an extra layer with a dashed amber outline, checking: golden-set evaluation and a sandbox." width="1440" height="1800" loading="lazy"></a>
<figcaption>The eight layers with my picks, redrawn after Khizar Amin's chart. White is what stays from the original, and the amber layer is the one I miss. Open the picture for the full size.</figcaption>
</figure>

The layers are right, and so are many of the tools. Which ones you pick is a matter of taste and of what you are building. I would keep the ones most people know and add my own:

| Layer | On the chart | What I would keep and add |
|---|---|---|
| 8. AI coding tools | Claude Code, Codex, Cursor, Copilot, Replit | Claude Code, Codex and Cursor stay. I add OpenCode, and OpenSpec for writing down what the agent should build |
| 7. Agents and automation | MCP, LangGraph, CrewAI, n8n, Zapier | MCP and LangGraph stay. I add Agent Skills, and Temporal for [everything that has to wait](https://raskell.io/articles/the-enterprise-stack-nextjs-go-and-temporal/) |
| 6. RAG and search | LlamaIndex, LangChain, Qdrant, Milvus, Elastic | Plain keyword search first, as [a tool the agent calls](https://raskell.io/articles/retrieval-is-a-tool-not-a-layer/), then pgvector in the database that is already there. Elastic stays for when it grows |
| 5. LLMs | Claude, OpenAI, Gemini, Llama, Mistral | Claude, OpenAI and Gemini stay. I add two with open weights, DeepSeek and Kimi |
| 4. Frontend | React, Next.js, Astro, Tailwind, TypeScript | React, Next.js and TypeScript stay, for many teams. I add [Phoenix LiveView](https://raskell.io/articles/the-solo-stack-elixir-and-phoenix/) for when I build alone, and [Zola](https://raskell.io/articles/a-blueprint-for-the-static-web/) when static files are enough |
| 3. Backend and APIs | Node.js, Express, Python, FastAPI, Swagger | Python and Node.js stay. I add Elixir for when I build alone, Go for many teams, and Rust for the heavy parts |
| 2. Data | PostgreSQL, MongoDB, Redis, Prisma, Supabase | PostgreSQL stays, and so does Supabase, which is built on it. SQLite goes further than people expect. Oban keeps the job queue in the same database, so there is no Redis |
| 1. Test and ship | Jest, Docker, GitHub, Nginx, Vercel | GitHub and Docker stay. I add [mise](https://raskell.io/articles/mise-ate-my-makefile/), OpenTelemetry, and two of my own: Zentinel in front and [Vela](https://raskell.io/articles/how-ai-makes-bare-metal-viable-again/) to deploy |

More than half of my additions are on my [technology radar](https://raskell.io/radar/), with the reasons and what each one asks you to trust.

One thing I miss on the chart is a place for checking. Jest tells you whether the code does what the test says. It does not tell you whether an agent's answer was any good, or what the agent was allowed to touch while it worked. I would put evaluation against a golden set and a proper sandbox next to layer 7, before adding another framework there.

And nobody needs all eight. This site gets by with a static generator, a repository, and two coding agents.

## References

- Khizar Amin, post on LinkedIn with the chart *"Full stack now has 8 layers. The AI-era stack: new tools on top, same foundations below"*, December 2026.
