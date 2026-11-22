---
title: "Game AI"
kind: topic
topic_kind: domain
url: https://raskell.io/tags/game-ai/
graph_id: t:game-ai
broader: [machine-learning, games]
narrower: [self-play, tree-search]
source: https://raskell.io/map.json
license: https://creativecommons.org/licenses/by/4.0/
---

# Game AI

Programs that play games: search, evaluation, learned networks, and how their strength is measured, from chess engines to Go and real-time strategy.

## Broader topics

- [Machine learning](https://raskell.io/tags/machine-learning.md): How models learn from data: the mathematics, the training methods, and what the results can and cannot do.
- [Games](https://raskell.io/tags/games.md): Games made with care: tactics, fishing, and the engines and fantasy consoles they run on.

## Narrower topics

- [Self-play](https://raskell.io/tags/self-play.md): A program improving by playing itself: generating its own training data, learning from the outcomes, and testing each generation against the last.
- [Tree search](https://raskell.io/tags/tree-search.md): Looking ahead by expanding a tree of moves: minimax and alpha-beta, Monte Carlo tree search, and the pruning and ordering that make them tractable.

## Articles

- [Three Parts and No Brain](https://raskell.io/articles/three-parts-and-no-brain.md) (2026-11-05): What a chess program is made of, and how far a hand-written one gets against the computer opponent on lichess, before any learning starts.
- [The River and the Canal](https://raskell.io/articles/the-river-and-the-canal.md) (2026-10-31): Agents explore the rugged world; workflows are what exploration leaves behind. Chess, StarCraft, a factory under the sea, and why I build an engine.
- [The Engine Plays Itself](https://raskell.io/articles/the-engine-plays-itself.md) (2026-10-28): Self-play as reinforcement learning: the engine makes its own training data, a network learns to predict the outcome, and one unfitted constant cost 176 Elo.
- [An Evaluation You Can Learn](https://raskell.io/articles/an-evaluation-you-can-learn.md) (2026-10-27): NNUE from scratch: a piece-square table with a hidden layer, updated two rows at a time, quantised to integers, fast enough for a million calls a second.
- [Learning to Play](https://raskell.io/articles/learning-to-play.md) (2026-10-25): A chess prodigy's handbook, three old games and one laptop: rebuilding the ideas behind game-playing AI in Rust for a browser on my phone, and measuring them.

## Notes

- [Shannon's wedge](https://raskell.io/notes/shannons-wedge.md) (2026-10-26): In 1950 Shannon called chess programs useless and worth building anyway, as a wedge into harder problems. The wedge reached proteins.
- [Goals in a wide range of environments](https://raskell.io/notes/goals-in-a-wide-range-of-environments.md) (2026-10-26): Shane Legg could not build intelligence without measuring it, so he defined it. My agents and my chess engines both sit under the definition.
