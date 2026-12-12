---
title: "Evaluation"
kind: topic
topic_kind: concept
url: https://raskell.io/tags/evaluation/
graph_id: t:evaluation
broader: [agents, metrics]
narrower: [artifact-over-trust, cold-start-test]
source: https://raskell.io/map.json
license: https://creativecommons.org/licenses/by/4.0/
---

# Evaluation

Measuring whether an AI system does the right thing: golden sets, structural checks, LLM-as-judge, and regression suites.

## Broader topics

- [Agents](https://raskell.io/tags/agents.md): LLM agents as software: the loop, tools, context, memory, sandboxes, and the platform underneath them.
- [Metrics](https://raskell.io/tags/metrics.md): What to measure, leading versus lagging signals, and vanity numbers that look like insight.

## Narrower topics

- [Artifact over-trust](https://raskell.io/tags/artifact-over-trust.md): Trusting a generated artifact because it reads well: a form of automation bias in which a fluent document, such as an AI-written business case, is wrong in a way only the team that owns the subject would spot.
- [Cold-start test](https://raskell.io/tags/cold-start-test.md): A test of agent experience: a fresh agent with no prior context gets a task in a system, and what is counted is how much it has to guess; the agent stays fixed and the system is what is measured.

## Articles

- [Evaluation Closes the Loop](https://raskell.io/articles/evaluation-closes-the-loop.md) (2026-11-12): A trace shows what an agent did, not whether it was right. This part scores the agent against known cases and fails the build when a passing case breaks.
- [The Behavioural Turn in Software Engineering](https://raskell.io/articles/the-behavioural-turn.md) (2026-11-05): Moving from assembly to C changed what we read. Coding agents change whether we read. What psychology learned about black boxes, and what it got wrong.

## Notes

- [In vivo, not in vitro](https://raskell.io/notes/in-vivo-not-in-vitro.md) (2026-11-07): An open question: can intelligence be measured anywhere but in performance? My hunch is that it shows only when an agent acts.
- [Goals in a wide range of environments](https://raskell.io/notes/goals-in-a-wide-range-of-environments.md) (2026-10-26): Shane Legg could not build intelligence without measuring it, so he defined it. My agents and my chess engines both sit under the definition.
- [Context inertia, and the cure is forgetting](https://raskell.io/notes/context-inertia-and-the-cure-is-forgetting.md) (2026-10-26): Long-running agents fixate on a subtask and will not let go. The fix is the oldest tool in the box: clear the context and keep the work.
- [Design-time risk, with a threshold](https://raskell.io/notes/design-time-risk-with-a-threshold.md) (2026-10-25): Agents propose a change, other agents score its risk at design time, and the score decides: self-approve below a threshold, escalate to an architect above it.

## Reading

- [AI Engineering](https://raskell.io/reading/#ai-engineering) (Chip Huyen, backlog): Building applications on foundation models: evaluation, prompting, retrieval, agents, fine-tuning, and serving.
- [AI Snake Oil](https://raskell.io/reading/#ai-snake-oil) (Arvind Narayanan and Sayash Kapoor, backlog): Which kinds of AI work and which are sold as working, with tools to tell the difference.
- [The Alignment Problem](https://raskell.io/reading/#the-alignment-problem) (Brian Christian, backlog): How machine learning systems come to do what we did not intend, and the research trying to fix it.
