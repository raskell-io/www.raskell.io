+++
title = "Start Here"
description = "New here? Start with three pieces, then go deeper along ten reading tracks. Each track reads well in order, and each piece stands on its own."
template = "tracks.html"

[extra.quick]
title = "Three ways in"
deck = "Three starting points, each showing a different side of what I do."
items = [
  { path = "articles/solved-enough.md", note = "What I think of my own field in 2026: software engineering is largely solved, and the interesting work has moved to deciding what is worth building." },
  { path = "articles/hire-the-harness-write-the-job.md", note = "How I would build an agent platform for a company today: rent the loop from a coding agent, and put the work into the job you hand it." },
  { path = "notes/digital-garden.md", note = "What this site is: a garden of notes, reviews, a reading log, and projects, joined on one map that people and agents can both read." },
]

[extra.gallery]
title = "Book reviews"
deck = "Long reviews of the books I learn most from, each with what the book argues, what it gets right, and where I disagree."
items = [
  { path = "articles/review-a-brief-history-of-intelligence.md", note = "Max Bennett's five breakthroughs in how brains work, each mapped onto an idea in AI: a deep book, and slow going on a first read." },
  { path = "articles/review-skin-in-the-game.md", note = "Nassim Taleb's Skin in the Game, and the one phrase I kept: now that code is cheap, it names what is left, someone who owns the outcome." },
  { path = "articles/review-empire-of-ai.md", note = "Karen Hao's inside account of OpenAI and Sam Altman: gripping reporting, an argument about empire I only half accept." },
  { path = "articles/review-how-life-works.md", note = "Philip Ball's tour of the new biology: why the genome is not a blueprint, and the best popular science book I know." },
  { path = "articles/win-everything-control-no-one.md", note = "Sebastian Mallaby's biography of Demis Hassabis, the best history of modern AI I know." },
  { path = "articles/review-the-code-breaker.md" },
  { path = "articles/review-infinite-jest.md" },
  { path = "articles/review-the-rise-and-fall-of-the-dinosaurs.md" },
]

[[extra.tracks]]
title = "Edge systems and applied security"
deck = "How policy, auth, WAF, and observability are moving to the edge, and what that means for how we build backends."
art = "images/what-i-do/edge.avif"
items = [
  { path = "articles/edge-systems-are-the-new-backend.md", note = "Auth, policy, inference, and business logic are moving to the edge and the client. The traditional backend is becoming a persistence layer." },
  { path = "articles/a-blueprint-for-the-static-web.md" },
  { path = "articles/what-zentinel-is-really-optimizing-for.md", brand = "zentinel", note = "Every major proxy was a product of its time. Zentinel is a product of this one: safety, operability, and the operator's ability to sleep." },
  { path = "articles/notes-from-rsac-2026.md", note = "Third time at RSA Conference, first time as a speaker. What I saw on the floor and what I am still processing." },
]

[[extra.tracks]]
title = "Building agent platforms"
deck = "The Agent Platform Handbook builds an agent harness from first principles, one post and one working piece of code at a time."
art = "images/what-i-do/agents.avif"
items = [
  { path = "articles/what-an-agent-actually-is.md", note = "The most overloaded word in the industry, taken apart: the anatomy, the lineage, and a working agent in about two hundred lines of TypeScript." },
  { path = "articles/your-agent-wants-root.md", note = "An agent with a shell tool is arbitrary code execution with a friendly face. Why Docker alone is not enough, and a hardened sandbox you can use today." },
  { path = "articles/the-bill-is-part-of-the-loop.md", note = "Every response already carries its own cost. Turning that number into something the loop can see and act on." },
  { path = "articles/the-run-outlives-the-process.md" },
]

[[extra.tracks]]
title = "Agents at work"
deck = "What changes when a company runs on agents: the context they read, the harness they run in, and who answers for what they do."
art = "images/what-i-do/ai-eng.avif"
items = [
  { path = "articles/hire-the-harness-write-the-job.md" },
  { path = "articles/context-is-king.md" },
  { path = "articles/building-it-intelligence.md" },
  { path = "articles/agent-experience.md" },
  { path = "articles/your-agents-are-a-cluster.md" },
]

[[extra.tracks]]
title = "Machines that learn to play"
deck = "How game-playing programs learn, shown on chess, shogi and Go: the series, the engines you can play against, and the books behind them."
art = "images/what-i-do/simulations.avif"
items = [
  { path = "articles/learning-to-play.md" },
  { path = "articles/three-parts-and-no-brain.md" },
  { project = "kishi", image = "start-here-kishi.avif", note = "The engines from the series, playing chess, shogi and Go in your browser, offline, from novice to full strength." },
  { work = "reinforcement-learning-an-introduction", note = "The textbook behind self-play: what an engine that learns from its own games is actually doing." },
  { path = "articles/win-everything-control-no-one.md", image = "review-win-everything-control-no-one.avif", note = "My review of The Infinity Machine: DeepMind's road from game-playing programs and AlphaGo to the race for general intelligence." },
]

[[extra.tracks]]
title = "Stories, games, and worlds"
deck = "What stories and games do to the people who live with them, the worlds I keep returning to, and the ones I want to build."
art = "images/what-i-do/stories.avif"
items = [
  { path = "articles/i-stopped-consuming.md", note = "Why the apps I open in my free time became apps I built, and why making a game feels like playing one." },
  { path = "notes/the-traveller-mode.md", note = "Assassin's Creed Shadows, a night by the Katsura river, and the game I would rather play: one I visit as a scholar." },
  { path = "notes/goat-games.md", image = "start-here-goat-games.avif", note = "My twenty-five greatest games as one chart, from Phantasy Star Online to Anno 1602." },
  { path = "notes/the-tanuki-in-the-corner.md", image = "tanuki-clearing-winter.avif" },
]

[[extra.tracks]]
title = "Brains, emulation, and simulated minds"
deck = "What it would take to copy a brain into a computer, and what a few thousand simulated neurons already do."
art = "images/what-i-do/security.avif"
items = [
  { path = "articles/brain-emulation-as-an-infrastructure-problem.md" },
  { work = "from-worm-to-human" },
  { work = "state-of-brain-emulation-2025" },
  { project = "hotaru", note = "Simulated neuron cultures on a 60-electrode array play Pong in your browser, and improve only when their input goes quiet as the paddle finds the ball." },
]

[[extra.tracks]]
title = "The open web and its data"
deck = "The web as a gift, as a training set, and as a commons worth keeping open."
art = "images/what-i-do/open-standards.avif"
items = [
  { path = "articles/the-web-was-the-training-set.md", image = "review-the-web-was-the-training-set.png", note = "Tim Berners-Lee's memoir, and why the open web he gave away became the training set for AI." },
  { path = "articles/the-bottleneck-is-data-and-europe-is-sitting-on-it.md" },
  { path = "articles/this-site-is-becoming-a-map.md" },
  { path = "notes/own-the-source-rent-the-sinks.md" },
]

[[extra.tracks]]
title = "Platform automation and operability"
deck = "Workflows, guardrails, and the tooling that makes shipping sustainable."
art = "images/what-i-do/automation.avif"
items = [
  { path = "articles/how-ai-makes-bare-metal-viable-again.md", note = "I moved two production apps from Kubernetes to a single Hetzner box. The missing piece was not the hardware." },
  { path = "articles/mise-ate-my-makefile.md", note = "Mise replaced Make, asdf, and a pile of shell scripts with a single TOML file per project." },
  { path = "articles/how-i-work-these-days.md", note = "From Kaggle and Hugging Face in 2020 to coding agents in late 2025, and why the routine finally feels right." },
]

[[extra.tracks]]
title = "Languages, AI, and open source"
deck = "What happens to programming languages when AI writes most of the code, and why Haskell still matters."
art = "images/what-i-do/languages.avif"
items = [
  { path = "articles/what-programming-languages-become-when-ai-writes-the-code.md", note = "Three futures for the layer between human intent and machine execution, and why I bet on Haskell." },
  { path = "articles/almost-irrelevant.md" },
  { path = "articles/the-spec-the-agent-does-not-write.md" },
  { path = "articles/why-we-built-a-haskell-package-manager-in-rust.md", note = "hx, a fast Haskell toolchain written in Rust, and why it follows the playbook that modernised Python tooling." },
]

[[extra.tracks]]
title = "The person behind it"
deck = "Notes in which I describe myself rather than my work: the people, places, tools, and looks behind it. I keep them up to date."
art = "images/what-i-do/local-first.avif"
items = [
  { path = "notes/people-who-shaped-how-i-think.md", image = "start-here-people.avif" },
  { path = "notes/what-i-use.md", image = "what-i-use-ha-giang.avif" },
  { path = "notes/where-i-feel-at-home.md", image = "start-here-where-i-feel-at-home.avif" },
  { path = "notes/blue-water-white-plastic.md", image = "bwwp-imac.avif" },
  { path = "notes/shanshui-paradise.md", image = "shanshui-paradise-archive.avif" },
]
+++

The ten tracks below go deeper, one subject at a time. A track can mix kinds: an article, the project it describes, and the book worth reading alongside.
