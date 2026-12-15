+++
title = "Home"

# "Selected writing" on the homepage: three pieces that show different sides of the work, above the latest
# writing and left out of it. Translated pages show their translation. Remove the line to hide the section.
[extra]
selected = ["articles/learning-to-play.md", "articles/building-it-intelligence.md", "articles/win-everything-control-no-one.md"]

# Notes stay out of "Latest writing" and get their own "All notes" link, so a burst of notes does not push
# the articles off the homepage.
latest_notes = false

# The homepage's now section: the projects under "Currently hacking on" (the heading is now_title in config.toml).
# Remove [[extra.now]] blocks to hide the section.
# The reading block is filled in from data/reading.toml (whatever has status "reading"). It shows as a row of its
# own above the heading, and switches on the "Reading now" line in the hero.
[[extra.now]]
reading = true
text = "Everything else I read, have read, and plan to read is in the reading log."

[[extra.now]]
name = "Shiioo"
text = "A virtual company of AI agents on your Mac, run from your phone. Claude Code, Codex and local models work in their own branches; a rules file decides what they may do alone, and the rest reaches you on Telegram as a question."
url = "https://shiioo.raskell.io"

[[extra.now]]
name = "Chronicle of Earth"
text = "An evidence-linked historical atlas, starting with 1900 to 2026: pick a place and a date, see what changed, and check the evidence behind every claim. Disagreement between sources is kept, and gaps are shown as gaps."
url = "https://chronicle-of-earth.github.io/"

[[extra.now]]
name = "Tanuki clearing"
text = "A small tamagotchi living on this site: visit the raskell tanuki in its clearing, bring it berries and leaves, and watch it try on its disguises."
url = "/mascot/#play"

+++

# Notes from the <span class="hero-term" data-flap="data plane.|agent loop.|rabbit hole.|latent space.|night shift.|training run.|field research.|frontier.|control plane.|simulation.|test kitchen.|event horizon.|packet capture.|singularity.|cold storage.|future.">machine room.</span>

<a class="hero-who" href="/about/"><img class="hero-who__face" src="/images/raffael-face.webp" alt="" width="64" height="64"><strong>Raffael</strong></a> architects AI and agent platforms by day,
and builds decentralised compute, language tooling, local-first apps, simulations, and games by night.
Writing about agents and the platforms they run on, trust and determinism in software,
the history and economics of technology, and the stories, games, and worlds people live in. Languages and models are tools.
They serve humans, not the other way around.
