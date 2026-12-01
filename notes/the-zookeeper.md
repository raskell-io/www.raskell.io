---
title: "The zookeeper"
url: https://raskell.io/notes/the-zookeeper/
author: Raffael Schneider
date: 2026-12-01
description: "In 2026 my job became keeping a zoo of Claude Code and Codex sessions, at work and at home. I like it more than I expected."
tags: [agents, agent-harness, future-of-work]
---

# The zookeeper

If someone asked me what I did this year, at my day job and in the evenings, the most honest answer is that I kept a zoo. Claude Code in one terminal, Codex in another, each in its own repository or worktree, each with a task, and me walking between them. It is a new kind of work, and I like it more than I expected.

The comparison is not that the sessions are dangerous. It is that they are animals in the sense that matters to a keeper: they act on their own, they do not explain themselves, and you only get good at the job by watching them for a long time. Each one has a temperament. One rushes to a fix before it has read enough, another reads the whole codebase before it changes a line. One reports a task as done when the build passes; another stops to ask a question it could have answered itself. None of this is in the documentation. You learn it from the transcripts, the way a keeper learns an animal from the logbook and the feeding rounds.

And they grow. A new model version arrives and the animal you knew behaves differently overnight: braver in one place, more careful in another, better at the thing you had built a fence around. Part of the job is noticing that, and taking down a fence that is no longer needed as readily as putting up a new one.

Most of a keeper's day is not spent with the animals. It is spent on the enclosures, the feeding and the records. Mine is the same. The enclosures are sandboxes, worktrees and permission settings, the [boundaries I wrote about in Your Agent Wants Root](https://raskell.io/articles/your-agent-wants-root/). The feeding is context: the instruction files and the [context layer](https://raskell.io/articles/context-is-king/) every session starts from, so that nobody arrives hungry and confused. The records are the transcripts, which I read far more than I expected to, because they are where you see what an animal actually did as opposed to what it reported. A system that leaves less to guess makes for calmer animals; that is the whole argument of [Agent Experience](https://raskell.io/articles/agent-experience/), seen from the keeper's side.

What a keeper does not do is tame. I stopped trying to make the sessions behave like me through ever longer instructions, and started arranging the place they work in so that the right behaviour is the easy one. In April I wrote that [running sixteen agents in parallel](https://raskell.io/articles/what-sixteen-ai-agents-taught-me-about-management/) is a management problem. I still think so, but the word I would choose now is gentler. Management sounds like a hierarchy. Keeping sounds like attention, routine and some affection for creatures you will never fully understand.

It is also tiring in its own way, the way any job is that requires you to watch several things at once and to be the one who notices. But I have not had a year at work and at home that taught me this much, and I suspect that keeping, more than coding, is what a good part of software work will look like for a while.
