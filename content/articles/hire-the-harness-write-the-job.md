+++
title = "Hire the Harness, Write the Job"
date = 2026-12-12
draft = true
description = "Coding agents have become general runtimes for work. A platform should rent the loop from one and build what the harness cannot: the record, the rules, the capacity."

[taxonomies]
tags = ["agent-harness", "agents", "ai-platforms", "ai-engineering", "developer-tooling", "agent-protocols", "abstraction"]

[extra]
author = "Raffael"
in_short = [
  "A coding-agent harness such as Claude Code or Codex is a general runtime for work on a computer: it reads, searches, edits, runs and checks, and nothing in that list is specific to code.",
  "What turns it into a specialist is text: instruction files, skills, subagents, hooks and tool servers, most of them in formats that more than one harness reads.",
  "So a platform that runs agents should stop building the loop. I built one twice: the first Shiioo wrote its own personas, skills registry and workflow engine, the second hires harnesses that already exist.",
  "What the platform keeps is what a harness cannot give itself: a record nobody can rewrite, rules that sit outside the prompt, capacity across subscriptions and machines, isolation, and the way work comes in and goes out.",
  "Governance is where renting costs most: a purpose-built agent is governed by construction, a general harness by containment, policy, a record and checks on its output, all outside it.",
  "The case against is real: you depend on an interface you do not control, features marked experimental, and a vendor's terms. Own the loop when the agent is your product, when latency and cost per call decide, or when the model runs on your own hardware.",
]
+++

<!--
DRAFT NOTES (remove before publish)
1. Date is a placeholder: the Tuesdays up to 2026-12-15 are taken (The Run Outlives the Process, Context Is King,
   Your Agents Are a Cluster). Decide the slot; it sits naturally right after Your Agents Are a Cluster.
2. Sources were read by research agents on 2026-11-28, not by hand. Before publishing, open each page and check
   every quotation character by character. Lower confidence (reached through a fetch summary, not the raw page):
   the Thoughtworks Radar ring and date, the Docker Agent sentence, Google's "harness-agnostic" line (not used),
   the end of the /status changelog entry (not used).
3. Shiioo facts come from the repository on 2026-11-28: docs/adr/0009-harness-first-runtimes.md,
   docs/positioning.md, docs/design/deployment.md, crates/shiioo-runtime/src/harness/claude_code.rs.
   The line counts for the two Shiioos are the ones published in "Shiioo, Re-imagined" (2026-10-30); recount.
4. The occasion (a LinkedIn infographic by a page called "Claude Code Community") is described, not linked.
   Its closing line is not Anthropic's wording; the article says so.
4a. Second-hand or weak sources in "How the people who build them run them": Boris Cherny's January 2026 thread was
   read through a Thread Reader mirror (quotes "surprisingly vanilla", "give Claude a way to verify its work"); find
   the original posts and their date. The Every podcast transcript carried no date. The Anthropic Institute report
   shows no date on the page (press dates it 4 June 2026). The Ramp post shows no date. Not used because unverified:
   the YC interview (auto-captions), Lenny's Podcast, Steve Yegge's Gas Town (primary post could not be read).
4b. Governance section sources (2026-11-28, research agent): Strands and Pydantic AI docs and Claude Code docs read
   raw; Codex, LangGraph and most published statements through fetch summaries. EU AI Act Articles 12 and 14
   came from artificialintelligenceact.eu through a summary: check the wording against EUR-Lex. The postponed
   dates are from the adopted text PE-CONS 30/1/26 REV 1 (8 July 2026), Article 113; the Official Journal citation
   (reportedly Regulation (EU) 2026/1744) could not be opened. Willison's auto-mode quote was stitched from two
   summaries: verify it on the page.
5. When "Your Agents Are a Cluster" and "The Run Outlives the Process" are published, link them from the
   sections on agents talking to each other and on the record.
6. Not done: hero prompt, Chinese and Korean translations, X and LinkedIn drafts.
7. The repo figures for raskell.io (336 lines of AGENTS.md, three skills, 21 tasks) are from 2026-11-28.
-->

In January I wrote 44,000 lines of Rust to give AI agents a place to work. It had a workflow engine, a skills registry, personas with roles and reporting lines, an approval board, and a policy engine. In October I replaced it with something half the size, and the sentence that made most of the old code unnecessary sits in a decision record: *"Harnesses are the primary employees."*

This week a graphic went around LinkedIn that summarised a month of Claude Code releases and ended on the line that Claude Code is turning *"from a coding assistant into a programmable engineering runtime"*. The phrase is the author's, not Anthropic's; I could not find it in anything Anthropic has published. But the thought behind it is one I have been building on for a year, and by now it is close to consensus among the people who build these tools. This article is my attempt to state it as a design principle, with the alternatives beside it and the case against it taken seriously.

The principle: **an agent platform should bring its own harness, and build only what a harness cannot give itself.**

## What a harness is, and why a coding harness is not about code

A harness is the software around a model that turns it into an agent. Vivek Trivedy at LangChain gave the definition I find most useful: *"A harness is every piece of code, configuration, and execution logic that isn't the model itself."* The loop that calls the model, the tools it may use, the way context is assembled and trimmed, the permission checks, the handling of errors: all harness. In [part one of the handbook](/articles/what-an-agent-actually-is/) I wrote one in about two hundred lines of TypeScript, and I still think everyone who works with agents should do that once.

The harnesses that got good first were the ones for programming, for a plain reason: programmers were the first users who would tolerate an agent on their own machine, and code is work that can be checked. Claude Code, Codex, opencode, Amp, Gemini CLI and the rest spent two years being hardened by people who complain in detail.

What came out of that is less specific to code than the names suggest. Look at what such a harness actually does:

| Capability | In a coding task | In any other task on a computer |
|---|---|---|
| Read and search files | find the function | find the clause, the invoice, the log line |
| Edit files | change the code | change the document, the spreadsheet, the config |
| Run commands | build and test | convert, query, deploy, send |
| Check the result | the tests pass | the numbers add up, the link answers, the page renders |
| Keep working context small | summarise a long session | the same |
| Ask before something risky | before `git push` | before sending, paying, deleting |

Nothing in the right-hand column needs a different loop. Simon Willison said it in October 2025: *"Claude Code is, with hindsight, poorly named."* He went on to call it *"a general agent"*. Anthropic made the same point a few weeks earlier when it renamed the Claude Code SDK to the Claude Agent SDK; the migration guide gives the reason: *"This change reflects the SDK's broader capabilities for building AI agents beyond coding tasks."* The announcement was more direct: *"the agent harness that powers Claude Code (the Claude Code SDK) can power many other types of agents, too."* OpenAI tells the same story about Codex from the other side: *"internal teams and external partners wanted the ability to embed the same harness in their own products"*.

By this November the idea had reached the Thoughtworks Technology Radar, as a technique called "coding harness for general-purpose agents": *"we see teams instead build on a coding harness for general-purpose agents, reusing the runtime of a mature coding agent."*

## A job description is a directory

If the loop is general, the specialisation has to live somewhere else. It lives in text.

{% diagram(title="One employee, as files") %}
  claims-triage/
  ├── AGENTS.md              who you are here, what the work is, what done means
  ├── .claude/
  │   ├── skills/
  │   │   ├── read-a-claim/SKILL.md        how to do one recurring thing
  │   │   └── write-the-summary/SKILL.md
  │   ├── agents/
  │   │   └── fact-checker.md              a helper with its own context and tools
  │   └── settings.json                    hooks: what runs before and after a tool call
  ├── .mcp.json              the systems this job may reach
  └── work/                  the files the job is about
{% end %}

Every part of that has a counterpart in a human job. The instruction file is the job description and the house rules. A skill is a procedure someone wrote down after doing it three times. A subagent is a colleague you hand a narrow question to, who comes back with an answer and not with their whole desk. A hook is a control that does not depend on anyone remembering it. The tool servers are the systems the role has access to.

The formats matter more than they look. Claude Code's documentation says it *"can also read a repository's AGENTS.md files in place of CLAUDE.md"*; Codex's says it *"reads `AGENTS.md` files before doing any work"*. Skills in both follow the same open standard. So the job description is not written for one vendor's program. Most of it moves with you when you change the harness.

I run this site that way, and I did not plan it as an experiment. raskell.io has an `AGENTS.md` of 336 lines that says where every kind of content is registered and every place it has to reach, three skills of 70 to 100 lines each (for curating content, for images, for social posts), and 21 small tasks. Last week's article was checked, published, verified on the live site and announced by handing those files to a coding agent. There is no agent code in the repository at all: no loop, no tool definitions, no prompt templates in a programming language. What I maintain is the description of the work.

Running it without a person at the keyboard is one flag. This is how a platform starts the same harness as a subprocess:

```sh
claude -p "Triage the claims in work/inbox and write a summary per claim." \
  --output-format stream-json
```

Every line that comes back is one event as JSON: a model response, a tool call, a tool result, and at the end the outcome with its cost. Codex has the equivalent, in its own words: *"Non-interactive mode lets you run Codex from scripts (for example, continuous integration (CI) jobs) without opening the interactive TUI."* So do opencode, Gemini CLI, Amp, goose and Cursor's command-line agent. A harness without a scriptable mode is now the exception.

## Five designs, and who owns what

"Use the harness as the runtime" is one of several ways to put an agent to work. They differ in who owns the loop, and that decides almost everything else.

| Design | Who owns the loop | What you write | What you can swap | Fits |
|---|---|---|---|---|
| 1. Your own loop on a model API | you | everything: loop, tools, context handling, permissions | the model, with effort | an agent that is itself your product; tight latency and cost |
| 2. A framework or SDK as a library (Strands Agents, Pydantic AI, LangGraph) | the library, assembled by you | the agent's shape in code, tools, typed results, state | the model, sometimes the framework | agents embedded in an application you ship |
| 3. A managed agent service | the vendor, on their machines | configuration | little | teams that want no infrastructure at all |
| 4. Bring your own harness | the harness, as a subprocess you drive | the job as text, plus the platform around it | the harness itself | a workforce of agents on real work, under your own rules |
| 5. The harness is the platform | the harness, and you stay inside it | the job as text, nothing else | nothing but the text | one person or a small team, attended work |

Design 1 is where everyone starts, and where the handbook series on this site lives on purpose. Thorsten Ball's sentence about it still holds: *"It's an LLM, a loop, and enough tokens."*

Design 4 is the one this article argues for when the question is a platform. Its clearest statement I have found in a product's documentation is Docker's, about its agent tool: *"The external CLI drives the coding loop while Docker Agent provides orchestration, hooks, permissions, and distribution."* Conductor says of itself that it *"runs the first-party Claude Code, Codex, Cursor, and OpenCode agents under the hood."* Herdr, a terminal workspace for agents, describes itself as running what you already run. Google's Agent Executor is a *"declarative orchestrator to run millions of autonomous agent workloads in a cluster"*, with the agent delivered as a container image. Different scales, the same split.

Design 5 is where the harness vendors themselves are heading, and it is what the graphic was really about.

## What the releases say

Read as a direction and not as a feature list, the last months of Claude Code's changelog move one way: more of what used to be a platform's job now happens inside the harness.

| Date | Version | What the changelog says |
|---|---|---|
| 12 November 2026 | 2.1.323 | *"Added Code Mode, an experimental opt-in in which Claude writes JavaScript to call its tools."* |
| 16 November 2026 | 2.1.326 | *"Added support for turning on Code Mode while agent teams are enabled."* |
| 19 November 2026 | 2.1.329 | *"Added this session's scheduled tasks, `/loop` wakeups, the goal and this conversation's forks to `/tasks`."* |
| 23 November 2026 | 2.1.331 | *"Added Code Mode support in terminal sessions on Amazon Bedrock, Google Cloud's Agent Platform, Microsoft Foundry and Claude Platform on AWS."* |
| 25 November 2026 | 2.1.332 | *"Added skills from MCP servers (beta). They show as `server:skill` in the `/` menu."* |

Three things in there are worth more than their one line.

Skills served by a tool server mean a procedure can now be distributed the way a tool is: a team publishes how its system should be used, and every agent that connects receives the method along with the access. That is the job description travelling over the network.

Code Mode, and the dynamic workflows that came in June, mean the harness writes a program to coordinate its own work. Anthropic's documentation describes a workflow as *"a JavaScript script that orchestrates many subagents at once. Claude writes the script for the task you describe, and a runtime executes it in the background."* The post that introduced them was titled "A harness for every task", and its framing is the one I would adopt: *"While the default Claude Code harness is built for coding, it is also useful for many other types of tasks"*.

The same release that added skills from tool servers added a hook that can refuse a skill's shell commands as it loads. More capability and more control arrive together, which is how you can tell a tool is being built for use without supervision.

A caution belongs here, because the graphic left it out. Code Mode is, in the documentation's words, *"experimental and off by default. It may change or be removed in any release."* Agent teams carry the same label. A direction is not a foundation yet.

## How the people who build them run them

If the harness is the runtime, the best evidence for how to run it at scale comes from the teams that build harnesses and the companies that have put thousands of changes through them. I went through what they have published, and it is more sober than the graphics.

**The setups are plain.** Boris Cherny, who created Claude Code, said of it on the Latent Space podcast in May 2025: *"We think of it as like a Unix utility."* He gave the principle behind that as *"do the simple thing first"*. When he described his own setup in a much-shared thread in January 2026, the summary was that it is *"surprisingly vanilla"*: a handful of sessions in terminal tabs and a few more in the browser, a plan before the work, one instruction file checked into the repository that the team amends every time the agent gets something wrong, a few subagents, and a hook that formats the code. The advice he ranks above the rest is to *"give Claude a way to verify its work"*. And on why subagents help at all: *"the value is actually the uncorrelated context windows"*. None of that is a framework. It is a tool with good defaults and a team that writes things down.

**The repository is the control surface.** OpenAI's account of building a product of about a million lines with three engineers and Codex, with no code written by hand, opens with *"Humans steer. Agents execute."* The work the people did, in their words: *"We prioritize work, translate user feedback into acceptance criteria, and validate outcomes."* Their instruction file is deliberately short: *"instead of treating AGENTS.md as the encyclopedia, we treat it as the table of contents."* Thariq Shihipar reports the same from inside Anthropic, where skills number in the hundreds, and names the kind that pays most: *"Verification skills have had the most measurable impact on Claude's output quality internally."*

**The companies with the largest numbers rented the loop.** Stripe's unattended agents, started from a chat message and run on isolated development machines, produce more than 1,300 merged pull requests a week, each reviewed by a person. About the engine, Stripe writes: *"The core agent loop runs on a fork of Block's coding agent goose"*. Ramp built its background agent on OpenCode in cloud sandboxes and reported that *"~30% of all pull requests merged to our frontend and backend repos are written by Inspect."* Neither wrote the loop. Both wrote everything around it: where a task comes from, where it runs, what it may reach, how its result is checked. OpenAI's own orchestrator for Codex, Symphony, makes the same split inside the vendor: *"we made our issue tracker the control plane"*, and *"If an agent crashes or stalls, Symphony restarts it."* The reason they built it is a number every platform should start from: *"most people could comfortably manage three to five sessions at a time"*.

The ways these teams put many agents on one job differ more than their tools do:

| Pattern | Who describes it | What they report |
|---|---|---|
| Independent sessions, a person reviews each | Cherny; OpenAI | three to five sessions per person before attention runs out |
| One lead that hands questions to subagents | Anthropic's research system; Cherny | clean context per question, at about fifteen times the tokens of a chat |
| Peers that claim tasks through lock files in git | Nicholas Carlini's C compiler | sixteen agents and no coordinator: *"I don't use an orchestration agent."* |
| Planners, workers and a judge | Cursor | flat peers with locks stalled; the hierarchy ran hundreds of agents |
| A loop that restarts a fresh agent on the same prompt | Geoffrey Huntley's Ralph; Carlini; Cursor | *"In its purest form, Ralph is a Bash loop."* |
| Unattended agents started from chat or an issue | Stripe; Ramp; OpenAI's Symphony | over 1,300 merged pull requests a week at Stripe |
| A fixed workflow with agent steps inside | Stripe's blueprints | deterministic steps around the loop, at most two rounds of CI |
| A team of agents that message each other | Claude Code's agent teams | experimental; *"Start with 3-5 teammates for most workflows."* |

Two rows contradict each other, and the contradiction is instructive. Carlini's sixteen peers needed nothing but a directory of lock files, and Cursor found that with the same idea *"Twenty agents would slow down to the effective throughput of two or three"*. The difference Carlini himself points to is the check at the end: *"the task verifier is nearly perfect, otherwise Claude will solve the wrong problem."* A compiler has a test suite that says yes or no. Most work does not, and without it the coordination has to carry what the verifier would have.

What nobody in this list describes is a room of agents in discussion. Anthropic measured the price of the nearest thing: *"multi-agent systems use about 15× more tokens than chats"*, and added that *"most coding tasks involve fewer truly parallelizable tasks than research"*. Cognition, which argued in 2025 against building multi-agent systems at all, narrowed that position this April: a managing agent with child agents and a reviewer with a clean context work, parallel writers still do not, and *"most of the sexy ideas in that space still don't see meaningful adoption."*

And the constraint has moved. Anthropic reports that *"As of May 2026, more than 80% of the code we merge into Anthropic's codebase was authored by Claude"*, and in the same report: *"human code review has become a new bottleneck."* The scarce thing in every one of these accounts is a person's attention for checking results. A platform that does not economise on that has optimised the wrong resource.

## What the platform keeps

If the loop is rented, what is left to build? Everything a harness cannot give itself, because it would have to be trusted to police its own work. I arrived at this list by building the wrong thing first.

The first [Shiioo](/articles/what-sixteen-ai-agents-taught-me-about-management/) modelled a company: agents as employees with skills files, squads and leads, coordinating through messages, on top of a workflow engine I wrote. It was a harness, a framework and a platform at once, and none of them well. The [second](/articles/shiioo-reimagined-and-a-home-ai-lab/) started from a decision record that reads, in part:

> Harnesses are the primary employees. Claude Code and Codex run as subprocesses on a node, driven through their headless / JSON interfaces or the Agent Client Protocol, with Shiioo recording their steps as events and routing their permission requests through Shiioo's rules.

The reasons it gives are practical ones. My capacity is in subscriptions, which only work through the vendors' own programs. And those programs *"improve without any work on Shiioo's side"*. An employee in the new Shiioo is five lines:

```toml
[[employees]]
name = "sango"
kind = "claude-code"
max_five_hour = 0.8
max_seven_day = 0.9
```

What Shiioo itself does is the rest:

| Concern | Why the harness cannot own it | What the platform does |
|---|---|---|
| The record | a process cannot be the witness of its own actions | an append-only, hash-chained log of every model message, tool call, verdict and approval, written before anything acts on it |
| The rules | an instruction in a prompt is a request, not a control | a rules file outside the agent's reach; the harness asks before every tool call, and no answer means no |
| Capacity | a session knows its own budget, not the others' | routing across subscriptions, machines and local models; queueing when the windows are used up |
| Isolation | the harness runs with whatever the process may do | a worktree, a container, an allow list for the network, secrets kept out of the log |
| Intake and delivery | a session starts when someone starts it | work arrives from a phone, an issue, a schedule; it leaves as a branch, a file, a draft for approval |
| Identity and accountability | the agent borrows whoever launched it | which agent did what, on whose behalf, approved by whom |

The connection between the two layers is small, which is the point. Claude Code and Codex both let a program run before every tool call and decide whether it goes ahead. Shiioo registers itself there. The harness keeps its loop, its tools and its context handling, and every action still passes a rule I wrote in a file the agent cannot edit. In Shiioo's principles this is "rules over prompts": what an agent may do is decided by the platform and the owner, not by the agent's instructions.

In [Agent Experience](/articles/agent-experience/) I argued that a system should leave an agent little to guess. This is the same idea from the operator's side: a platform should leave little to trust.

## Governance: the freedom you rent

Everything so far argues for renting the loop. Governance is where that argument has to pay for itself, because the property that makes a coding harness a good general runtime is the same property that makes it hard to govern.

By governance I mean something narrow and practical. An operator hands an agent a job with clauses attached: the house rules, the regulations that apply to the data, the design constraints of the system it works on, the limits the operator set personally. Governance is the answer to two questions about those clauses. While the agent runs, can I stop it from leaving them? And afterwards, can I show, to myself or to someone who has a right to ask, that it stayed inside them?

### Two shapes of harness

A harness built for one job with an agent framework, Strands Agents or Pydantic AI, say, starts from a closed world. The builder writes down the tools the agent may call, each with typed arguments. The builder decides the control flow: which step follows which, where a person must approve, when the run ends. The result has a type, and a validator rejects anything that does not fit it. Whatever the model decides at runtime, it decides inside a space the code enumerated in advance.

A coding harness starts from an open world, on purpose. Its most important tools are a shell and a file editor, and a shell is not one tool but every program on the machine. Its specialisation lives in text, as the earlier sections showed, and text is the weakest kind of control there is: an instruction file can ask the agent not to touch the billing directory, but nothing in the instruction makes it impossible. The harness was designed as an empty vessel for any kind of work, and an empty vessel is exactly what an auditor does not want to see.

The frameworks have grown the tools for that closed world. Strands Agents, the open-source toolkit from AWS, has hooks that *"let you add logging, validation, guardrails, and custom logic to the agent loop"*, authorization policies in Cedar that are default deny (*"a tool with no matching `permit` is blocked"*), a step that lets *"a person approve, edit, or reject a tool call"*, and results *"validated against the schema"*. Pydantic AI, which calls itself *"a typed, extensible agent loop"*, validates structured output with Pydantic, lets a tool call wait for a person's approval, puts limits on tokens, requests, tool calls and cost, and emits *"OpenTelemetry traces of every run, model request and tool call"*.

One detail complicates the picture, and it supports the rest of this article. Both projects now also ship a ready-made general harness next to the framework. Strands' harness documentation says: *"Agents get shell, file tools, and web access out of the box."* Pydantic's ships a coding agent. So the line does not run between vendors or between frameworks and products. It runs between two shapes, the closed world and the open one, and the same toolkit now offers both.

The general harnesses have grown controls too, and Anthropic's documentation for Claude Code is unusually honest about their limits. An organisation can push managed settings that users cannot override (*"Nothing in your own settings files or `--settings` overrides a managed key"*): only its own permission rules, only its own hooks, only approved tool servers, no mode that skips the permission checks. A hook that runs before a tool call *"Can block it"*. A sandbox isolates shell commands and their child processes. And then the same documentation explains what each of these does not do. A deny rule *"covers the invocation Claude usually produces and isn't a security boundary around the program"*: a rule against `curl` does not stop `/usr/bin/curl` or `sh -c 'curl …'`. *"Bash permission patterns that try to constrain command arguments are fragile."* A hook that times out does not block, *"so don't count on a stalled hook to act as a gate"*. The sandbox's read restrictions do not apply to the file-reading tool, and its domain list does not limit the web-fetching tool. And a developer *"who is an administrator on the machine can edit the managed source itself"*. Codex offers the same kinds of control (an operating-system sandbox, approval policies, requirements an administrator sets that users cannot override) with the same kind of boundary.

| | Purpose-built harness (an agent framework) | General harness (Claude Code, Codex) |
|---|---|---|
| What the agent can do | the tools the code lists, with typed arguments | anything the shell and the machine allow |
| Where the constraints live | in code, reviewed and versioned like code | in text the agent reads, and in controls outside it |
| What a constraint is | the absence of a capability | a rule that catches a capability |
| What can be shown before a run | the list of possible actions, from the code | the configuration of the controls around it |
| What can be shown after a run | the trace of the steps the code allowed | whatever the record outside the harness captured |
| What changing the job costs | a code change and a release | a change to a text file |
| How it fails | it cannot do the unforeseen task | it does the unforeseen thing |

The fourth row is the heart of it. In the purpose-built harness the agent cannot send an email because no email tool exists. In the general harness the agent cannot send an email because a rule recognised the attempt. The first is an allow list by construction. The second is, in practice, a deny list over a shell, and a deny list over a shell is a list of the ways someone thought of. Shiioo's rules judge each segment of a chained command separately for exactly this reason, so that `git status && git push` still asks. What no rule on a command string can know is what an allowed command does once it runs: a test suite the agent has just edited is still `npm test`. Rules on command strings are a seatbelt, not a wall, and the vendor's own documentation, quoted above, says the same.

### Governing an open vessel

This does not mean a general harness cannot be governed. It means its governance cannot come from inside it, and it has to be built in layers, each covering what the one above leaves open.

{% diagram(title="Five layers around a general harness") %}
   the operator's clauses
          │
   1  contain    sandbox, worktree, network allow list, scoped credentials     what is possible at all
   2  narrow     the tools switched on for this job, no shell where none is needed   what the job may use
   3  decide     a policy outside the agent, asked before every tool call      allow · ask · deny
   4  record     an append-only log, written before effects                    what happened, and why
   5  verify     checks on the output: tests, linters, policy on the diff      whether the result complies
          │
   the evidence: the configuration of 1 to 3, the log of 4, the results of 5
{% end %}

**Contain** decides what is possible at all, independent of what the agent intends: a sandbox for the file system, an allow list for the network, credentials that reach only what this job needs. This layer is the only one that holds against an agent that has been talked into something by a document it read, because it does not depend on recognising the attempt. Simon Willison, who coined the lethal trifecta of private data, untrusted content and a way to send data out, put the lesson of a year of attacks on agents plainly: *"the only safe way to run agents if there's any risk of attracting the attention of an adversarial attack is with a sandbox"*. Meta's "Agents Rule of Two" turns the same idea into a design rule: an agent should hold *"no more than two of the following three properties within a session"*.

**Narrow** turns the general harness into a narrower one for the job at hand. A job that reads contracts and writes summaries does not need a shell. Switching tools off is the cheapest governance there is, and it moves a general harness some way towards the closed world of a purpose-built one.

**Decide** is where the operator's clauses become checks. Before every tool call the harness asks a decision point outside itself, and the answer is allow, ask or deny. In Shiioo this is a rules file the agent cannot edit, the default for anything unmatched is to ask, and an unreachable server means deny. Every verdict is written to the log with the rule that produced it, so the question "why was this allowed?" has an answer that names a line in a file. AWS built the same idea into its agent platform as a policy layer at the gateway, enforced *"at the boundary outside of agent's code"*, so that it *"remains reliable regardless of how the agent is implemented"*. That sentence is the whole argument for this layer: if the decision sits outside the agent, it stops mattering which harness the agent runs in.

**Record** is what turns a run into evidence. The harness's own transcript is the agent's account of its work; the platform's log is the witness. In Shiioo each run is an append-only, hash-chained log of model messages, tool calls, results, verdicts and approvals, written before anything acts on it, so a gap or an edit shows.

**Verify** is the layer people forget, and it is the only one that covers the third kind of clause. Rules and regulations often concern actions: do not send personal data outside the region, do not deploy on a Friday. Design constraints concern results: no new dependency without review, every public function documented, the payment module never imports the logging library directly. No permission system can enforce those at the tool call, because the violation is not in any single action, it is in the shape of what was produced. They are checked on the output, by tests, linters, architecture checks and policy run against the diff, before the result is accepted. This layer is the same whichever harness wrote the code, and it is where the teams in the earlier section put their effort: verification was the lever every one of them named.

### What the regulation asks

For work that falls under regulation, the layers are not only good practice. The EU AI Act asks two things of high-risk AI systems that map directly onto them. Article 12: *"High-risk AI systems shall technically allow for the automatic recording of events (logs) over the lifetime of the system."* Article 14: they *"shall be designed and developed in such a way, including with appropriate human-machine interface tools, that they can be effectively overseen by natural persons during the period in which they are in use"*, down to a *"'stop' button"*.

A coding agent writing software is not a high-risk system in the Act's sense. An agent that works inside a process the Act lists, such as credit scoring, recruitment or access to essential services, may be part of one. The dates moved this year: the amendment adopted in July 2026 postponed the obligations for the high-risk systems listed in Annex III from 2 August 2026 to 2 December 2027, and for those covered by Annex I to 2 August 2028. That is time to build the record and the oversight, not a reason to wait.

Read against the two shapes, the articles favour neither. A purpose-built agent makes the record easier to interpret, because the possible events are known in advance. A general harness can meet both articles as well, but only through the layers around it: the log is the platform's, not the harness's, and the stop button is a decision point the harness has to ask.

### Which shape for which work

I end up with a rule of thumb rather than a winner. The more a job is defined by its clauses, the narrower its harness should be.

| The job | Shape |
|---|---|
| exploratory work on a codebase or a problem nobody has written down | a general harness, contained, with a policy outside it and a person reviewing the result |
| a recurring step whose inputs and outputs are known, inside a regulated process | a purpose-built agent, or a general harness narrowed to a few tools with a typed result |
| a step where the operator must show in advance what the agent could do, not only what it did | a purpose-built agent: the list of tools is the proof |
| anything with a side effect outside the system | either, but the side effect goes through an approval that is recorded |

The two shapes also differ in which direction they can move. A general harness can be narrowed: fewer tools, no shell, a tighter sandbox, a typed result checked at the end. A purpose-built harness cannot cheaply be widened, because every new capability is new code. That asymmetry is why I still start from the general harness and narrow it, and write a purpose-built agent only when a job has settled and its clauses demand that the list of possible actions be the evidence.

## Should the employees talk to each other?

The picture that makes this idea attractive is a company of specialists: one harness configured as the analyst, one as the reviewer, one as the release manager, handing work to each other. I drew that picture myself in January, and I have to report what it cost.

In the first Shiioo, coordination between agents consumed most of the token budget. Squad leads held long exchanges with their teams about requirements; agents asked each other questions that a better task description would have made unnecessary. When the generous holiday limits ended, I could no longer pay for the meetings. The second Shiioo removed them on purpose: the agents do not talk to each other. A task goes in, and a branch or a file comes out.

The harnesses are now growing the capability I removed. Claude Code's agent teams let teammates, in the documentation's words, *"communicate directly with each other"*, and sessions on one machine can pass messages. But two details matter for anyone designing a platform today. Agent teams are *"experimental and disabled by default"*. And: *"In non-interactive mode with the `-p` flag, including Agent SDK sessions, Claude doesn't spawn teammates."* The mode a platform drives is exactly the mode in which the specialists cannot yet form a team by themselves.

The teams in the previous section point the same way: the patterns that carry real volume pass tasks and results, and the one measured figure for agents working as a group is fifteen times the tokens of a single conversation.

My position, for now: let specialists exchange artifacts, not conversation. A branch, a file, a typed result, a review comment on a pull request. Conversation between agents is worth its price where two of them hold context the other cannot be given cheaply, and that is rarer than the org-chart picture suggests. Inside one task, a subagent that returns an answer is usually enough.

## The case for owning the loop

The strongest objections come from people who have built agents for a living, and they deserve more than a paragraph of dismissal.

Dex Horthy's 12-factor agents makes "Own your control flow" its eighth factor. Armin Ronacher, after a year of building them, concluded that *"the differences between models are significant enough that you will need to build your own agent abstraction."* Mario Zechner wrote his own minimal coding agent because, as he put it, *"Existing harnesses make this extremely hard or impossible by injecting stuff behind your back"*. And a field guide from Arize has the sentence I would put on the wall of anyone adopting this principle: *"The better a harness fits its model, the less of it is yours."*

They are right about several things.

You depend on an interface you do not control. Shiioo's adapter for Claude Code is written against the event format of one specific version, with recorded fixtures, and it is tested against the real program because the format can change. The decision record names that consequence plainly: *"Shiioo depends on interfaces it doesn't control."*

You do not see everything the harness puts into the context, and you cannot remove what you do not see. For work where every token of context is part of your product, that is disqualifying.

The features that make the harness a platform are the youngest ones. Code Mode and agent teams may change or go away.

The terms are the vendor's. Anthropic's documentation for the Agent SDK says it *"does not allow third party developers to offer claude.ai login or rate limits"* for products built on it without approval. Running your own subscription on your own machine, as I do, is one thing. Building a service for others on top of it is another, and it means paying per token through the API.

And the Thoughtworks entry that describes the technique names its price in the same breath: *"the trade-off is less control in exchange for a runtime that's already been tested extensively."*

So the principle needs a boundary. I would still own the loop in three cases.

| Own the loop when | Because |
|---|---|
| the agent is the product a customer talks to | latency, cost per conversation and the exact content of the context are what you sell |
| the task is narrow and runs millions of times | a general harness carries tools and context you pay for on every call |
| you must show in advance what the agent could do, not only what it did | a closed list of tools and a typed result are evidence a general harness cannot give; see the section on governance |
| the model runs on your own hardware | the vendors' harnesses are fitted to the vendors' models; Shiioo keeps a small native loop for exactly this |

For everything that looks like work a capable colleague would do at a computer, with files and tools and a result someone checks, I would rent.

There is a hedge against the dependence, and it is the reason the word "own" is in the title. If the platform treats the harness as replaceable, the dependence is on a category and not on a company. That takes two harnesses in real use, not one and a plan. It takes job descriptions in the shared formats: `AGENTS.md`, the open skills standard, tool servers over MCP. And it helps that the wire between editor and agent is being standardised too: the Agent Client Protocol *"standardizes communication between code editors/IDEs and coding agents"*, with around fifty agents listed. It was designed for editors and not for orchestration, so it does not solve the platform's problem, but it shows which way the boundary is hardening.

## Where this leaves the canal

A month ago, in [The River and the Canal](/articles/the-river-and-the-canal/), I described a pitch for exactly this architecture, an orchestrator of sandboxes that each run a coding harness fed Markdown describing the job, and wrote that I was sceptical of building agent orchestrators for everything. I still am, and I do not think the two positions conflict.

A harness is the right runtime for the part of work that is exploration: the unfamiliar codebase, the vague request, the problem nobody has written a procedure for. Work that a business has already turned into procedure should stay procedure, in a workflow engine, because the predictability is what the business sells. Bring your own harness is a principle about how to run the explorers. It says nothing in favour of sending explorers to do the accounting.

Stripe's blueprints show the two living together: a fixed sequence of steps a person designed, with an agent loop inside the steps that need judgement.

What is new is that the harness has started to dig its own canals. A workflow script that the agent writes for a task and a runtime executes is a small, temporary procedure, written by the explorer, for work it has just understood. I find that the most interesting line in the changelog, and the one I would watch.

## What I would do with this

- **Write the job, not the agent.** Put the role, the procedures and the definition of done into files in the shared formats. That text is the asset; it outlives the harness.
- **Drive the harness from outside for anything unattended.** Headless mode, events as JSON, one process per task, one worktree per process.
- **Put the rules where the agent cannot edit them.** A hook that asks an external decision point before every tool call, with deny as the answer when nobody answers.
- **Narrow before you trust.** Switch off the tools a job does not need, contain the rest, and check the result against the design constraints before it is accepted.
- **Keep the record yourself.** Not the harness's transcript: your own log, written before effects happen.
- **Run two harnesses.** The second one is what keeps the first one replaceable.
- **Pass artifacts between agents, and count the tokens when you let them talk.**
- **Build your own loop once anyway.** Two hundred lines, to know what you are renting.

The first Shiioo failed at being a harness and succeeded at teaching me what a platform is for. The loop was never the hard part, and it is no longer mine to maintain. What is left is the part that was always the actual job: deciding what the agents may do, and being able to show afterwards what they did.

## References

- Vivek Trivedy, [The Anatomy of an Agent Harness](https://www.langchain.com/blog/the-anatomy-of-an-agent-harness), LangChain, 11 March 2026.
- Simon Willison, [Claude Skills are awesome, maybe a bigger deal than MCP](https://simonwillison.net/2025/Oct/16/claude-skills/), 16 October 2025.
- Anthropic, [Building agents with the Claude Agent SDK](https://claude.com/blog/building-agents-with-the-claude-agent-sdk), 29 September 2025; the [Agent SDK overview](https://code.claude.com/docs/en/agent-sdk/overview) and [migration guide](https://code.claude.com/docs/en/agent-sdk/migration-guide).
- Thariq Shihipar and Sid Bidasaria, [A harness for every task: dynamic workflows in Claude Code](https://claude.com/blog/a-harness-for-every-task-dynamic-workflows-in-claude-code), Anthropic, 2 June 2026.
- Anthropic, Claude Code documentation: [changelog](https://code.claude.com/docs/en/changelog), [headless mode](https://code.claude.com/docs/en/headless), [memory files](https://code.claude.com/docs/en/memory), [skills](https://code.claude.com/docs/en/skills), [subagents](https://code.claude.com/docs/en/sub-agents), [hooks](https://code.claude.com/docs/en/hooks-guide), [Code Mode](https://code.claude.com/docs/en/code-mode), [workflows](https://code.claude.com/docs/en/workflows), [agent teams](https://code.claude.com/docs/en/agent-teams).
- OpenAI, [Unlocking the Codex harness](https://openai.com/index/unlocking-the-codex-harness/), 4 February 2026; Codex documentation on [non-interactive mode](https://developers.openai.com/codex/noninteractive) and [AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md).
- Thoughtworks Technology Radar, [Coding harness for general-purpose agents](https://www.thoughtworks.com/radar/techniques/coding-harness-for-general-purpose-agents), November 2026.
- Docker, [Docker Agent: harnesses](https://docs.docker.com/ai/docker-agent/features/harnesses/); [Conductor](https://www.conductor.build/); [Herdr](https://github.com/herdrdev/herdr); Google, [Agent Executor](https://github.com/google/ax).
- [Agent Client Protocol](https://agentclientprotocol.com/get-started/introduction), and Nathan Sobo, [Bring Your Own Agent to Zed](https://zed.dev/blog/bring-your-own-agent-to-zed), 27 August 2025.
- Boris Cherny on [Latent Space](https://www.latent.space/p/claude-code), 7 May 2025; with Cat Wu on Every's [AI & I](https://every.to/podcast/transcript-how-to-use-claude-code-like-the-people-who-built-it); his thread on his own setup, January 2026, read through a [mirror](https://threadreaderapp.com/thread/2007179832300581177.html).
- Ryan Lopopolo, [Harness engineering: leveraging Codex in an agent-first world](https://openai.com/index/harness-engineering/), OpenAI, 11 February 2026; OpenAI, [Symphony](https://openai.com/index/open-source-codex-orchestration-symphony/), 27 April 2026.
- Thariq Shihipar, [Lessons from building Claude Code: How we use skills](https://claude.dev/blog/lessons-from-building-claude-code-how-we-use-skills/), Anthropic, 3 June 2026.
- Alistair Gray, [Minions: Stripe's one-shot, end-to-end coding agents](https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents) and [part 2](https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2), Stripe, February 2026.
- Ramp, [Why we built our background agent](https://builders.ramp.com/post/why-we-built-our-background-agent).
- Nicholas Carlini, [Building a C compiler with a team of parallel Claudes](https://www.anthropic.com/engineering/building-c-compiler), Anthropic, 5 February 2026.
- Anthropic, [How we built our multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system), 13 June 2025.
- Wilson Lin, [Scaling long-running autonomous coding](https://cursor.com/blog/scaling-agents), Cursor, 14 January 2026.
- Geoffrey Huntley, [Ralph Wiggum as a "software engineer"](https://ghuntley.com/ralph/), 14 July 2025.
- Walden Yan, [Multi-Agents: What's Actually Working](https://cognition.com/blog/multi-agents-working), Cognition, 22 April 2026.
- Anthropic Institute, [When AI builds itself](https://www.anthropic.com/institute/recursive-self-improvement), 2026.
- Strands Agents, [documentation](https://strandsagents.com/docs/user-guide/sdk/agents/hooks/): hooks, [interventions](https://strandsagents.com/docs/user-guide/sdk/agents/interventions/), [human in the loop](https://strandsagents.com/docs/user-guide/sdk/agents/interventions/human-in-the-loop/), [harness](https://strandsagents.com/docs/user-guide/harness/).
- Pydantic AI, [overview](https://pydantic.dev/docs/ai/overview/), [deferred tools](https://pydantic.dev/docs/ai/tools-toolsets/deferred-tools/), [Logfire](https://pydantic.dev/docs/ai/integrations/logfire/).
- Anthropic, Claude Code documentation on [permissions](https://code.claude.com/docs/en/permissions), [managed settings](https://code.claude.com/docs/en/managed-settings), [hooks](https://code.claude.com/docs/en/hooks), [sandboxing](https://code.claude.com/docs/en/sandboxing) and [monitoring](https://code.claude.com/docs/en/monitoring-usage); OpenAI, [Codex approvals and security](https://learn.chatgpt.com/docs/agent-approvals-security) and [managed configuration](https://learn.chatgpt.com/docs/enterprise/managed-configuration).
- Simon Willison, [The lethal trifecta for AI agents](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/), 16 June 2025, and [Breaking Claude Code Opus 5 Auto Mode](https://simonwillison.net/2026/Aug/27/breaking-claude-code-opus-5-auto-mode/), 27 August 2026.
- Meta, [Agents Rule of Two](https://ai.meta.com/blog/practical-ai-agent-security/), 31 October 2025.
- AWS, [Policy in Amazon Bedrock AgentCore](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy.html).
- Regulation (EU) 2024/1689, the AI Act, [Article 12](https://artificialintelligenceact.eu/article/12/) and [Article 14](https://artificialintelligenceact.eu/article/14/); the amending regulation as adopted, [PE-CONS 30/1/26 REV 1](https://data.consilium.europa.eu/doc/document/PE-30-2026-REV-1/en/pdf), 8 July 2026.
- Thorsten Ball, [How to Build an Agent](https://ampcode.com/how-to-build-an-agent), 15 April 2025.
- Dex Horthy, [12-factor agents](https://github.com/humanlayer/12-factor-agents), 2025.
- Armin Ronacher, [Agent Design Is Still Hard](https://lucumr.pocoo.org/2025/11/21/agents-are-hard/), 21 November 2025.
- Mario Zechner, [What I learned building an opinionated and minimal coding agent](https://mariozechner.at/posts/2025-11-30-pi-coding-agent/), 30 November 2025.
- Aparna Dhinakaran, [Own the Loop](https://arize.com/blog/own-the-loop-field-guide-agent-harnesses/), Arize, July 2026.
- [Shiioo](https://github.com/raskell-io/shiioo): decision record 0009, "Harnesses are the primary runtime", 24 October 2026.
