---
title: "Always Has Been: Multi-Agent Systems Run on Patterns We Already Had"
url: https://raskell.io/articles/your-agents-are-a-cluster/
author: Raffael Schneider
date: 2026-12-08
description: "Talks and books now sell multi-agent design as a new discipline. Its failures, its patterns, and its orchestration layers are decades old."
tags: [agents, distributed-systems, agent-harness, reliability, durable-execution, determinism, ai-platforms, anthropic]
---

# Always Has Been: Multi-Agent Systems Run on Patterns We Already Had

## In short

Multi-agent systems have become a genre of talks, books and frameworks, most of which present coordinating many agents as something new. It is not: the failures, the fixes, and the orchestration layers all existed before the first language model. In April I called agent coordination a management problem. That was half of it: management says who decides, and distributed systems says what each agent can know when it decides. Three sources from 2025, Cognition's Don't Build Multi-Agents, Anthropic's account of its research system, and the MAST failure study from Berkeley, describe the same failures from three directions, and every one of them already has a name in distributed systems. An agent's context is a cache of the world at the moment it read it, so the classic failures follow: stale reads, lost updates, split decisions, and work done twice. The fixes are old too: one writer per piece of state, a single decider for contested choices, reports checked against the artefact instead of trusted, and messages that are typed, few, and paid for. The industry has distributed itself before: monoliths, microservices, Kubernetes, WebAssembly nanoservices. The BEAM drew the lesson forty years ago, share nothing and supervise everything, and an agent is shaped almost exactly like one of its processes. The shape that works is a state machine around the model: the machine owns the states and the transitions, the model only chooses among them, and a workflow engine such as Temporal journals the choice so the run can be replayed. I am building one in Rust, Aqueduct, for procedures agents write and people approve. The first rule of distributed systems applies as well: do not distribute what you do not have to. Spread reading across many agents and keep writing in one thread.

Multi-agent systems have become a genre of their own. There are keynotes about them, books, and frameworks with their own words for everything: crews, swarms, handoffs, orchestrators. Most of it presents the coordination of many agents as a new discipline that needs new ideas. I do not think it is one. The failures are the ones distributed systems have catalogued for fifty years, and the patterns that fix them, and the orchestration layers that run them, existed long before anyone put a language model inside a loop.

I learned that the expensive way. In April I wrote about [the week I ran sixteen AI agents in parallel](https://raskell.io/articles/what-sixteen-ai-agents-taught-me-about-management/) and concluded that managing them is a management problem, not a technical one. I still believe that. But I have come to think it was half of the answer.

Management tells you who decides. It gives you roles, leads, escalation paths, and a budget. What it does not tell you is what each of those agents can *know* at the moment it decides, and almost every failure I saw that week came from there. Agent A refactored the authentication module while agent B wrote tests against the old one. Agent C chose REST for a new API while agent D generated gRPC stubs for it. Nobody was disobedient and nobody was stupid. They were working from different pictures of the same codebase, and the pictures disagreed.

That kind of failure has a name, and a literature, and about fifty years of fixes. It is the central problem of distributed systems. Sixteen agents working on one repository are not a team of employees so much as a cluster of nodes that share state over an unreliable channel. Once I started reading my own traces that way, most of the problems stopped looking new.

## Three reports, one diagnosis

I am not the only one who got here. In 2025, three very different sources described the failures of multi-agent systems, and read side by side they say the same thing.

Walden Yan at Cognition, the company behind Devin, wrote [Don't Build Multi-Agents](https://cognition.com/blog/dont-build-multi-agents) in June 2025. His example is a Flappy Bird clone split between two subagents: one builds the background with the pipes, the other builds the bird. One of them produces a background that looks like Super Mario Bros.; the other a bird that moves nothing like the one in Flappy Bird. Even when both get the full task, the results do not fit, because, in his words, *"The actions subagent 1 took and the actions subagent 2 took were based on conflicting assumptions not prescribed upfront."* He boils it down to two principles: *"Share context, and share full agent traces, not just individual messages"*, and *"Actions carry implicit decisions, and conflicting decisions carry bad results."*

A day later, Anthropic published [How we built our multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system). It is the success story: a lead agent with parallel subagents beat a single agent by 90.2% on Anthropic's internal research eval. But it is candid about the costs and the limits. Multi-agent systems *"use about 15× more tokens than chats."* Without detailed task descriptions, *"agents duplicate work, leave gaps, or fail to find necessary information."* And the fit is narrow: *"some domains that require all agents to share the same context or involve many dependencies between agents are not a good fit for multi-agent systems today"*, which includes most coding, since *"most coding tasks involve fewer truly parallelizable tasks than research."*

The third is a study. In [Why Do Multi-Agent LLM Systems Fail?](https://arxiv.org/abs/2503.13657), Mert Cemri and twelve colleagues at Berkeley annotated 1,642 execution traces from seven open-source multi-agent frameworks and sorted what went wrong into a taxonomy they call MAST: fourteen failure modes in three groups, system design issues, inter-agent misalignment, and task verification. Failure rates ran from 41% to 86.7%. Their conclusion is the one that matters here: the failures *"often stem from system design issues, not just LLM limitations."*

A startup that advises against the architecture, a lab that ships it, and a research group that measured it. All three put the failures in the space between the agents, not inside them.

Since then, two of them have had a sequel, and both moved toward the same line. In April 2026 Yan wrote [Multi-Agents: What's Actually Working](https://cognition.com/blog/multi-agents-working). He keeps the warning, *"Our original observations still hold today for parallel-writer swarms"*, and narrows it: *"we've found a narrower class of patterns that do: setups where multiple agents contribute intelligence to a task while writes stay single-threaded."* A reviewer that reads the diff, a stronger model consulted for a hard decision, a manager that splits work and collects it. Anthropic, for its part, shipped the experiment I ran by hand as a product. [Agent teams](https://code.claude.com/docs/en/agent-teams) in Claude Code share a task list and message each other by name, and the documentation is candid about where coordination stops. Claiming a task *"uses file locking to prevent race conditions"*, but nothing locks the files the task touches: *"Two teammates editing the same file leads to overwrites."* The advice that follows could come from a database textbook, *"Break the work so each teammate owns a different set of files"*, and the feature is still *"experimental and disabled by default."*

So the people who build these systems for a living have arrived at the same rule from both ends. The rest of this article is about why that rule is right, where it comes from, and what it takes to enforce it in code rather than in a prompt.

## The same failures, older names

Each of them has had a name in distributed systems for decades. If you want one book that covers all of them, it is Martin Kleppmann's [Designing Data-Intensive Applications](https://dataintensive.net/), whose chapters on replication, transactions, and consistency read today like a field guide to multi-agent bugs.

| What the agents did | Where I saw it | The name it already has |
|---|---|---|
| Wrote tests against an API another agent had just changed | my sixteen agents | a stale read |
| Overwrote another agent's change to the same file | my sixteen agents | a lost update |
| Chose REST and gRPC for the same API, in parallel | my sixteen agents, Cognition's bird and background | split brain: two nodes decide without consensus |
| Investigated the same question three times | Anthropic's chip crisis example | no partitioning of the work |
| Restarted a conversation and forgot what was agreed | MAST, conversation reset | a node restart that loses volatile state |
| Did not pass on what another agent needed to know | MAST, information withholding | a message that was never sent |
| Reported a task as done that was not | MAST, incorrect and incomplete verification | a faulty node whose reports cannot be trusted |
| Waited for the slowest subagent before anything moved | Anthropic, synchronous subagents | a barrier, and tail latency |
| Spent the budget on status updates and clarifications | my sixteen agents, Anthropic's *"excessive updates"* | a chatty protocol |

None of these are exotic. They are the first chapter of any book on distributed systems. What is new is only the node: a process that reads natural language, writes natural language, and is confident either way.

<figure>
<img src="/your-agents-are-a-cluster-always-has-been.avif" alt="The 'Always has been' meme: two astronauts look at the Earth. The first asks: Wait, our agent is just a state machine with an LLM classifier? The second, pointing a gun at him, answers: Always has been." width="1206" height="603" loading="lazy">
<figcaption>Found on LinkedIn, author unknown. Take away the language model and what is left is a state machine, and state machines that share state are the oldest problem in distributed systems.</figcaption>
</figure>

## The fallacies, again

In 1994, L Peter Deutsch and others at Sun Microsystems wrote down seven assumptions that every engineer new to distributed systems makes and later regrets, and around 1997 James Gosling added an eighth. They are known as the [fallacies of distributed computing](https://en.wikipedia.org/wiki/Fallacies_of_distributed_computing), and they read as if they had been written for agent builders:

1. **The network is reliable.** The agent is reliable. It is not: it stops halfway, loops, or declares victory early. MAST has a failure mode called *unaware of stopping conditions*.
2. **Latency is zero.** Every message between agents is a model call, seconds long, and a chain of them is minutes.
3. **Bandwidth is infinite.** The context window is not. Cognition's first principle, share full traces, runs straight into it, which is why the same post ends up proposing a model whose only job is to compress history.
4. **The network is secure.** Agent-to-agent messages are untrusted input. A subagent that read a poisoned web page passes the poison on as a finding, which is why [Beurer-Kellner and others](https://arxiv.org/abs/2506.08837) treat the boundary between agents as a place for the same isolation patterns as any tool output.
5. **Topology does not change.** Agents are spawned and discarded mid-task, and the orchestrator's picture of who is working on what goes out of date.
6. **There is one administrator.** Different agents run under different instructions, tools, and permissions, sometimes from different vendors.
7. **Transport cost is zero.** Every token between agents is paid for. This is the one that ended my experiment in April.
8. **The network is homogeneous.** One agent runs a frontier model, another a small one, a third a different provider, and they do not read the same message the same way.

The original list was a warning to people who treated remote calls like local ones. The agent version is a warning to people who treat a second agent like a second pair of hands.

## We have distributed ourselves before

The fallacies were not a one-time lesson. Every generation of architecture I have worked with learned them again, because each one moved the network to a new place and had to find out what that cost. In [The River and the Canal](https://raskell.io/articles/the-river-and-the-canal/) I drew those layers as a table of where the uncertainty went, and the short version is in [Every layer moves the uncertainty](https://raskell.io/notes/every-layer-moves-the-uncertainty/). For this article the same history matters for a narrower reason: where the network sits, and what each generation had to build once it was there.

| Generation | The unit | Where the network sits | What it had to build |
|---|---|---|---|
| The monolith | the function call | nowhere: one process, one memory | nothing, consistency came with the shared memory, until one machine was not enough |
| Microservices | the service | between every pair of services | retries, timeouts, idempotency keys, tracing, sagas, a service mesh |
| Kubernetes, Nomad | the container, the job | under a control loop that places and restarts | desired state and reconciliation: declare, observe, converge |
| WebAssembly nanoservices | the function, the component | between functions placed wherever there is room | composition, because small units are cheap to place and expensive to wire together |
| The BEAM | the process | inside the runtime | share nothing, messages, links, supervisors: distribution as a language feature |
| Agent systems | the agent | between agents, in natural language | mostly still missing |

The monolith had no network, which is why it was easy to reason about and hard to grow. [Microservices](https://en.wikipedia.org/wiki/Microservices) gave every team its own deployable unit and paid for it with a network between all of them. The calls that used to be function calls could now time out, arrive twice, or arrive in the wrong order, and a large part of the last fifteen years of infrastructure work, service meshes, distributed tracing, [observability that is more than logging](https://raskell.io/articles/observability-is-not-logging/), exists to manage that. The authentication, rate limiting and validation that every service had to repeat is the starting point of [Edge Systems Are the New Backend](https://raskell.io/articles/edge-systems-are-the-new-backend/).

[Kubernetes](https://kubernetes.io/) and [Nomad](https://www.nomadproject.io/) took the next step and made placement somebody else's problem. You declare what should run, and a control loop keeps comparing that with what does run and closes the gap. That idea, reconciliation, is the most useful thing the container era left behind, even though for two small apps the machinery around it cost me more than it saved, which is the story of [How AI Makes Bare Metal Viable Again](https://raskell.io/articles/how-ai-makes-bare-metal-viable-again/). The WebAssembly platforms pushed the unit smaller still. I followed [wasmCloud](https://wasmcloud.com/) closely, with its idea that an application is nothing but small functions, compiled to a portable format and placed wherever there is room, and [Archipelag.io](https://raskell.io/articles/archipelag-io-distributed-compute-from-mining-rigs-to-open-beta/) bets on the same format for work shipped to other people's machines. Nanoservices made placement nearly free and moved all of the difficulty into how the pieces are composed.

The BEAM is the odd one in the table, because it solved the problem first and then waited forty years for the rest of us. Erlang was designed for telephone switches, which could not be stopped to fix a bug. Joe Armstrong's [2003 thesis](https://erlang.org/download/armstrong_thesis_2003.pdf) starts from the assumption that the software is wrong: *"We assume that such programs do contain errors, and investigate methods for building reliable systems despite such errors."* Its answer was to put the cluster inside the runtime. A BEAM process shares no memory with any other. It holds its own state, receives messages in a mailbox, can crash at any moment, and is watched by a supervisor that restarts it from a known state. The thesis has the slogans for it: *"Let some other process do the error recovery."* and *"Let it crash."* Whether the other process runs on the same machine or on another continent changes very little in the code. That is why I build platforms that are [distributed by nature](https://raskell.io/articles/almost-irrelevant/#elixir-for-platforms-that-are-distributed-by-nature) on it, and why [the solo stack](https://raskell.io/articles/the-solo-stack-elixir-and-phoenix/) I use for anything live is Elixir.

Now look at an agent with that table in mind. It holds private state, its context, which nobody else can read. It receives messages, from the user, from tools, from other agents. It can stop at any moment, from a crash, a rate limit, or a context window that ran out. It is, almost exactly, a BEAM process, with one difference that matters a great deal: a BEAM process runs deterministic code, so restarting it from a known state gives you the same behaviour again. An agent restarted from scratch does not repeat itself. It produces a new run that may go somewhere else entirely.

So the BEAM gives agent systems three rules, and the difference gives them a fourth:

- **Share nothing.** Agents should not share a working copy and hope. They exchange messages and finished artefacts, and each owns its own state.
- **Supervise from outside.** The thing that notices an agent has stopped or gone wrong, and decides what happens next, should not be another agent reasoning about it. It should be the harness, with rules it cannot talk its way around.
- **Restart rather than repair.** An agent that has gone off course is cheaper to restart from a known point than to argue back on course.
- **Journal the model.** Because the model does not repeat itself, the known point has to be a record of what it already said. Restart, in an agent system, means replay.

The last rule is what makes an agent something you can supervise at all, and it comes back in the section on state machines.

### Orchestrating agents is orchestrating containers

The orchestration layer that the multi-agent talks describe as new is one I have operated before, under another name. If you have run Kubernetes, most of an agent orchestrator will look familiar, because the job is the same: take units of work that can fail, place them where there is capacity, watch them, restart them, and keep them from stepping on each other.

| Container orchestration | Agent orchestration |
|---|---|
| a pod spec: the image, the command, the environment | a task: the goal, the tools, the context it starts with |
| the scheduler places pods on nodes with free capacity | the dispatcher places runs on harnesses with free capacity: subscription windows, rate limits, tokens |
| requests and limits on CPU and memory | budgets on tokens, turns and wall-clock time |
| liveness and readiness probes | heartbeats, and detecting a run that has stalled or looped |
| the restart policy, and back-off after repeated crashes | retries with back-off, and escalation to a person after the third failure |
| a controller that reconciles desired and actual state | a supervisor that compares the work that was asked for with the work that was done |
| namespaces, RBAC, network policies | rules files, tool permissions, egress allow lists |
| leader election with a lease object | run ownership with a fenced lease |
| a sidecar next to the container | a hook around every tool call |

Shiioo has most of the right-hand column, and none of it is specific to language models: a capacity broker across subscription windows, a rules file checked before every tool call, containers with a read-only root and an egress allow list, remote nodes that take runs addressed to them. Each of them has an obvious ancestor in Kubernetes or Nomad.

The differences are real, and they are where the craft goes beyond containers. A container runs the same image the same way every time, so a probe can tell healthy from unhealthy. An agent can be alive, responsive, and wrong, so the probe has to become an evaluation of what it produced. And a container that crashes is restarted from its image, while an agent that crashes has to be restarted from its journal, or it comes back as a different run. Those two differences are what the rest of this article is about.

## Context is a cache

The idea that changed how I read my traces is simple: an agent's context is a cache. It is a copy of the world as it was when the agent read it, and nothing invalidates it when the world changes.

A human engineer has the same problem but is constantly, cheaply refreshed. You overhear a conversation, you see a commit in the channel, you notice the file you are editing changed on main. An agent gets none of that. It read the authentication module at nine o'clock, and at ten it is still writing tests for the module it remembers.

Leslie Lamport's [Time, Clocks, and the Ordering of Events in a Distributed System](https://lamport.azurewebsites.net/pubs/time-clocks.pdf) (1978) gives the precise version. What matters is not when something happened by the clock but whether one event *could have influenced* another, his *happened before* relation. Agent B's tests are wrong because they do not causally follow agent A's change: B acted without having seen it. Read Cognition's two principles with Lamport in mind and they become one rule. *Share full traces* means: make sure every agent has seen the events its work depends on. *Actions carry implicit decisions* means: every write is an event that later work must follow, or it will conflict.

Step by step, the REST and gRPC split from April looks like this. The details are simplified, but the shape is the one I kept finding:

| Step | Agent C | Agent D | Seen by the other? |
|---|---|---|---|
| 1 | reads the spec | reads the spec | |
| 2 | decides on REST | decides on gRPC | no |
| 3 | writes `openapi.yaml` | writes `api.proto` | no |
| 4 | reports "API done" | reports "stubs done" | only by the lead, who accepts both |

In Lamport's terms, neither decision happened before the other, so neither could have influenced the other. Both reports are true, and the system is still wrong.

Three things went wrong, and none of them was a bad answer. Two agents made the same decision concurrently, which is a split brain. Each wrote its decision into a file the other never read, which is a stale cache. And the lead accepted two reports that were each correct about their own part, which is trusting a node's account of its work instead of checking the artefact. A better model fixes none of the three, because each agent did the right thing with what it knew.

There is now a benchmark for exactly this. In [Passes Alone, Fails Together](https://arxiv.org/abs/2609.25396), Haocheng Xia, Eugene Wu and Yongjoo Park measure what happens when coding agents work in parallel: *"Parallel coding agents can produce patches that work alone but fail when merged."* On tasks built around twelve shared Django helpers, *"interference occurred in 97% of runs."* And the fix is the one Lamport would predict: *"A message describing the completed concurrent change recovered 82% of runs."* One message about an event that happened before, and most of the conflicts go away. The authors are careful to add that their constructed rates *"do not estimate how often these problems occur in practice"*: across 834 runs on 417 pairs of real Django pull requests, only one showed interference. Most parallel work does not collide, then, and where it does, it collides on a shared interface almost every time.

There are two classic ways to honour that rule. You can give everyone the same log and let them read it in order, which is what Cognition recommends: one agent, one continuous context. Or you can divide the state so that no two agents depend on the same part of it, and then their caches cannot disagree about anything that matters. Both are good. What does not work is the default most frameworks give you: several agents, a shared repository, and a chat channel between them, hoping that talking keeps their caches in sync.

## A state machine around the model

The meme further up is a joke, and it is also the best design advice in this article. *"Our agent is just a state machine with an LLM classifier"* describes what most agents that work in production turn into, and I think it describes what they should be from the start.

A state machine has a finite set of named states and an explicit list of the transitions allowed between them. Put the model inside one and its job changes. It no longer decides what happens next in an open world. It chooses among the transitions the current state allows, or it fills in the content of a step, and the machine does the rest. In its smallest form:

```rust
// Illustrative: the machine owns the states, the model only picks among the exits.
enum Ticket { Triage, NeedsInfo, Approve, Escalate }

fn step(state: Ticket, case: &Case, model: &impl Classifier) -> Ticket {
    match state {
        Ticket::Triage => match model.choose(case, &["complete", "missing_info"]) {
            Ok("complete") => Ticket::Approve,
            Ok("missing_info") => Ticket::NeedsInfo,
            _ => Ticket::Escalate, // anything else, a refusal or a timeout, goes to a person
        },
        other => other,
    }
}
```

The model cannot invent a fourth outcome, because the machine has no transition for it. Everything the model says that does not fit goes to a person. That single property buys four others:

- **You can enumerate what can happen.** Every state and every transition is in the code, so a reviewer can read them and a test can visit each one.
- **The state is a log.** Each transition is an event, and the current state is whatever the log says it is. A crash resumes in a known state.
- **Ownership becomes checkable.** "Who decides the API style" becomes a state that exactly one machine owns.
- **The uncertainty has an address.** The model is consulted at named points, so you know where the nondeterminism lives and can record it there.

Fred Schneider's 1990 tutorial on [the state machine approach](https://www.cs.cornell.edu/fbs/publications/SMSurvey.pdf) has been the basis of almost every replicated system since: make the service a deterministic state machine, agree on the order of its inputs, and every copy that applies the same inputs ends in the same state. Raft and Paxos are machinery for agreeing on that order. A multi-agent system that wants to be reliable needs the same two parts, a deterministic machine and an agreed log, and the model is one more source of inputs whose answers have to go into the log before anything acts on them.

### Temporal, for most of the work

The tool that puts this pattern into production today is a durable workflow engine, and for most organisations I would start with [Temporal](https://temporal.io/). I argued for it at length in [The Enterprise Stack](https://raskell.io/articles/the-enterprise-stack-nextjs-go-and-temporal/) and explained the mechanism in [The Run Outlives the Process](https://raskell.io/articles/the-run-outlives-the-process/). What matters here is why it fits agents in particular.

A Temporal workflow is the state machine written as ordinary code. The documentation says workflow code *"must be deterministic to support replay"*, and everything that is not, a network call, a clock, a model call, goes into an activity whose result is recorded in the workflow's history. That is exactly the line the state machine draws. The deterministic part decides which step comes next. The model call is an activity: it runs, its answer is journaled, and after a crash the workflow replays from the history without asking the model again, so the run that resumes is the run you had.

That covers most of what organisations want agents for. Some of the work is fully deterministic: the same case handled the same way every time, the kind of procedure [The River and the Canal](https://raskell.io/articles/the-river-and-the-canal/) argues businesses that sell sameness depend on. Some of it is heuristic: mostly procedure, with one or two points where judgement is needed, a classification, a summary, a draft for a person to approve. Both fit the same shape. The procedure is the workflow, and the judgement is an activity with a timeout, a retry policy, and a budget. The arithmetic in that essay is the reason not to do it the other way round: an agent that gets each of twenty steps right 95 percent of the time gets all twenty right about 36 percent of the time. A workflow that asks the model at two named points, and checks both answers, does much better.

Temporal also brings what a hand-written loop never has: timers that survive a week, signals and updates for an approval that arrives on Thursday, versioning for a workflow that changes while runs are in flight, and years of other people's hard cases. In [What an Agent Actually Is](https://raskell.io/articles/what-an-agent-actually-is/) I put a Temporal workflow with an LLM step in the table as an agent and promised to explain why almost every production agent ends up wrapped in a durable workflow. The answer is the one above: the workflow gives a nondeterministic node a deterministic history.

### Why I am building Aqueduct anyway

Temporal is the right default, and I am still building my own engine in Rust, [Aqueduct](https://github.com/raskell-io/aqueduct). There are three reasons, and none of them is that Temporal is wrong.

The first is where it starts. In production Temporal is a service with its own database to run, which is the right trade for a platform team and the wrong one for a command-line tool, a desktop app, or one binary on one server. Aqueduct starts as a library with an embedded store, *"closer to SQLite than to Tokio"*, as its FAQ puts it, and grows into a replicated cluster on the same core:

```rust
let engine = Engine::builder("./data")
    .workflow("greet", Arc::new(workflow(greet)))
    .step("lookup_name", |input: &Payload| Attempt::Completed(input.clone()))
    .open()?;

engine.start("greet:u-1", "greet", input)?; // durable when it returns
let result = engine.wait("greet:u-1", Duration::from_secs(10))?;
```

The second is who writes the workflows. In the meta-factory I described in The River and the Canal, agents explore new work and, when it recurs, write it down as a procedure that a person approves and an engine runs. A procedure an agent wrote has to be deterministic by construction, not by discipline. Aqueduct's procedures are hermetic [Starlark](https://github.com/bazelbuild/starlark) scripts, and the interpreter has no source of nondeterminism to reach for: no clock, no network, no random numbers. Judgement enters only through agent steps, which are bounded, budgeted, checked against a schema, and journaled. Engineers who need the full language write workflows in Rust on the same engine instead.

The third is how it is tested. A workflow engine is itself a distributed system, and the only way I trust one is deterministic simulation, in the tradition of [FoundationDB](https://apple.github.io/foundationdb/testing.html): run the whole cluster in one process, with a seeded scheduler, a fake clock, and a fake network that drops, delays and reorders, and check the invariants after every run. A five-machine Aqueduct cluster passes 100,000 simulated seeds every night. It is not ready to depend on yet. Its README says so, and the failover drill on real machines is still open. But it is built the way I think agent infrastructure has to be built, which brings me back to the cluster of agents.

## Pick one writer

Most of the fixes come down to who is allowed to write what.

**One owner per piece of state.** The cheapest consistency protocol is not to need one. Give each agent a part of the codebase it alone may change, a module, a directory, a service, and let others read but not write it. This is what [worker placement](https://raskell.io/notes/board-games-already-solved-agent-coordination/) does in a board game: one worker per action space, and if you wanted that space, you should have gone first. It is also why agents coordinating through shared state with clear ownership are easier to reason about than agents that message each other.

Ownership only counts if something enforces it. In [Shiioo](https://github.com/raskell-io/shiioo), the platform that runs my own agents, every run gets its own git worktree and branch, and a rules file decides what the agent may do without asking. The default rule for edits said, in its own description, that edits stay in the run's worktree. In October a live check caught Claude Code writing to a guessed absolute path in my own checkout, outside the worktree, and the rule let it through: it allowed edits on every path, whatever its description said. The fix resolves every path against the run's worktree first, so an edit anywhere else stops and asks me. The agent was not misbehaving. It guessed a path, which is what agents do, and the only thing between that guess and my working copy was a rule I had written loosely. Ownership written into a prompt is a request; ownership written into the harness is a boundary.

**Optimistic concurrency where ownership is impossible.** When two agents must touch the same code, let them work on branches and merge, and let the merge fail loudly. A merge with a conflict is a compare-and-swap that did not succeed, and the right response is the one databases use: read the new state, redo the work, try again. The harness has to do this, not the agent's good intentions.

**One decider for contested choices.** REST or gRPC is not a question that two agents should both answer. Consensus algorithms such as [Raft](https://raft.github.io/raft.pdf) make it tractable by electing a single leader that decides and replicating what it decided. The agent equivalent is the escalation path from my April post: a decision that crosses an ownership boundary goes to one place. The MAST authors report the same effect from the other side. In ChatDev, a change that gave the CEO agent the final say raised task success by 9.4%.

**Leases, not locks forever.** Agents die without cleaning up. Anything an agent reserves, a file, a ticket, the single deploy slot, should be reserved for a limited time and released automatically, so a stalled agent does not hold the cluster hostage.

**Fence the lease.** A lease with a timeout has a well-known hole, and Shiioo's decision record on run ownership states it in one line: *"a timeout can't tell a dead worker from a slow one."* A worker that stalls, in a slow model call, a garbage collection pause, a network partition, can wake up after its lease expired and somebody else took over, and carry on writing as if nothing happened. Then two workers interleave decisions in one run: tool calls done twice, contradictory messages, a corrupted log. Martin Kleppmann describes the fix in *Designing Data-Intensive Applications*, and it is what Shiioo does. Every grant of a lease gets an epoch, a number higher than any before it, and the store checks the epoch on every single write, in the same transaction as the write:

```rust
// crates/shiioo-core/src/head.rs
pub fn check_lease(&self, lease: &Lease, now: Timestamp) -> Result<(), StoreError> {
    let current = self.current_epoch();
    if lease.run_id != self.run_id || lease.epoch != current {
        return Err(StoreError::Fenced {
            presented: lease.epoch,
            current,
        });
    }
    match &self.lease {
        Some(held) if held.expires_at > now => Ok(()),
        _ => Err(StoreError::LeaseExpired(lease.epoch)),
    }
}
```

A worker that comes back from a pause presents an old epoch and is refused, so it has to take the lease again, which bumps the epoch and forces it to read the log before it acts. Each append also names the position it expects to write at, so even a worker inside its own lease cannot write on a stale view of the run. The decision record's consequence is the sentence I would want any agent platform to be able to say about itself: split-brain writes are impossible by construction, *"regardless of pauses, partitions or clock skew between workers."*

## Make failure boring

*"A distributed system is one in which the failure of a computer you didn't even know existed can render your own computer unusable,"* Leslie Lamport wrote in [an email in May 1987](https://lamport.azurewebsites.net/pubs/distributed-system.txt). Agents bring a variant: an agent you did trust can tell you it worked when it did not. Deutsch saw this one coming too. In 2021 he added a ninth fallacy to his list: *"The party you are communicating with is trustworthy."*

That is not malice, and it is not quite a [Byzantine fault](https://lamport.azurewebsites.net/pubs/byz.pdf) in the formal sense, but the defence is the same: do not act on a single unverified report. An agent saying "the tests pass" is a claim; the harness running the tests is evidence. MAST gives verification its own category for a reason. The cheapest reliable check is almost always against the artefact: the build, the diff, the test output, the HTTP response, never against the agent's summary of them. That is the job of [evaluation](https://raskell.io/articles/evaluation-closes-the-loop/), and in a multi-agent system it has to happen between every handover, not only at the end.

Partial failure needs the old tools as well. Steps should be idempotent, so retrying an agent's work after a crash does not do it twice. A run should keep a journal, so a restart resumes instead of resetting, which removes MAST's *conversation reset* by construction. And a change that spans several systems, a ticket, a branch, a deployment, needs what Hector Garcia-Molina and Kenneth Salem called a [saga](https://www.cs.cornell.edu/andru/cs711/2002fa/reading/sagas.pdf) in 1987: a sequence of steps, each with a compensating step that undoes it, so a run that fails halfway can be unwound instead of left half done.

### Test the cluster you cannot see

The bugs this article is about do not show up when you try the system by hand. They need two things to happen in the wrong order, a crash at the wrong moment, a worker that wakes up late. Distributed databases learned to find those bugs with deterministic simulation, and agent platforms should borrow it whole.

The trick is to make everything that is normally random a function of one seed: the order in which workers run, where they crash, when the network fails, what the clock says. Then you run thousands of seeds, check invariants after each, and any failure reproduces exactly from its seed number. For an agent platform there is one more thing to make deterministic, the model, and it is the easiest: replace it with a script. The coordination bugs live in the harness, so a scripted model that answers the same way every time is the right test double.

Shiioo has such a simulator. Each seed builds a scenario, a scripted conversation with tool calls that have side effects, others that are pure, and others that are safe to repeat, and drives it through a sequence of worker lives. A life can crash at any of five points: after the model responds, after a tool call is recorded as intended, while the tool runs, after it ran, or after its result is recorded. It can race another worker for the lease, be followed by a machine restart, or leave behind a stale call that is replayed after a takeover. When the run finishes, the simulator checks that:

- the hash chain of the log is intact, and epochs never go down;
- every lease a worker acquired appears in the log exactly once;
- every tool call has at most one result, unless a later result resolves an outcome that was unknown;
- a run that parked to wait for me held no lease until a worker took it again after my message;
- every message I sent was seen by a later model call.

On my machine today, the default run of 200 seeds took 26 seconds and simulated 497 worker lives, 232 crashes, 40 lease races, 85 machine restarts, and 40 stale replays that the fencing refused. All invariants held. A week of trying the system by hand would not have produced those crashes, and an agent platform will meet every one of them in production sooner or later.

## Budget the protocol

The lesson that cost me the most in April was that agents talking to each other is the expensive part. Anthropic's figure of about fifteen times the tokens of a chat matches what I saw. Distributed systems learned the same lesson about network round trips and answered it with protocol design, and the answers carry over.

- **Typed messages.** A message between agents should have a schema: a decision, its scope, whether it needs approval. Free text invites a reply, and a reply invites another one.
- **Fewer round trips.** Give a subagent everything it needs up front, as Anthropic's guidance says: *"an objective, an output format, guidance on the tools and sources to use, and clear task boundaries."* A good task description is a batched request.
- **No acknowledgements for their own sake.** Status updates nobody reads are the agent version of a chatty protocol. If the harness can see progress in the log, no agent needs to announce it.
- **Backpressure.** An orchestrator that can spawn fifty subagents for a simple question, which Anthropic reports its early versions did, needs a limit the same way a server needs a bounded queue.

In April I measured where the budget went, roughly, by reading the transcripts:

| Where the tokens went in April | Share |
|---|---|
| Useful work: code, tests, documentation | about 35% |
| Agent-to-agent coordination | about 40% |
| The escalation chain | about 15% |
| Clarifying questions and retries | about 10% |

Almost two thirds of the spend was protocol. The cheapest fix is the first item in the list above, and it is less abstract than it sounds. In the fan-out below, a reader may send the writer exactly one kind of message:

```rust
// Illustrative: one message per finding, and nothing else on the wire.
struct Finding {
    task: TaskId,
    kind: Kind,                 // Fact, Risk, Conflict, Blocker
    claim: String,              // one sentence
    evidence: Vec<Artefact>,    // file and line, test output, a URL; never "I checked"
    needs_decision: bool,       // true sends it to the one decider, not to another agent
}
```

There is no field for agreement, thanks, or a status update, so none of them can be sent. The evidence field makes every claim checkable against an artefact, which is the rule from the last section. And `Conflict` is the message the benchmark above found so valuable: a description of a change that already happened, sent to the one who has not seen it yet.

## Do not distribute what you do not have to

In *Patterns of Enterprise Application Architecture*, Martin Fowler called it [the First Law of Distributed Object Design](https://martinfowler.com/articles/distributed-objects-microservices.html): *"don't distribute your objects."* It has aged well because it is the honest answer: distribution buys you capacity and costs you consistency, and you should only pay when you need the capacity.

The same holds for agents, and the three reports agree on where the line is. Research, search, and review are reads: many agents can explore many directions at once, and their findings combine without conflicting. That is where Anthropic's system shines. Writing code is writes: every change constrains the next one, and agents working in parallel step on each other. That is where Cognition says to keep one thread.

Databases settled this long ago. Reads scale out to replicas; writes go through one primary. My advice for agents is the same.

*Fan out the reading, keep the writing in one thread*

```text
              ┌──────────────────────────────────┐
              │ the writer: one agent, one log   │
              │ owns the branch, makes every     │
              │ change, has read every finding   │
              └────────────────┬─────────────────┘
                               ▲
                               │  typed findings, one message each;
                               │  no writes, no chatter between readers
       ┌──────────┬────────────┼────────────┬──────────┐
       │          │            │            │          │
  ┌────┴─────┐┌───┴──────┐┌────┴─────┐┌─────┴────┐┌────┴─────┐
  │ search   ││ read the ││ review   ││ check    ││ read the │
  │ the code ││ tickets  ││ the diff ││ the docs ││ logs     │
  └──────────┘└──────────┘└──────────┘└──────────┘└──────────┘
     the readers: many, parallel, disposable, read-only
```

Fan out the reading: let ten agents search the codebase, read the tickets, review the diff, and check the documentation. Keep the writing in one thread that has seen all of it. When the work is too big for one thread, partition it so the writers do not share state, and give the boundaries an owner.

## Where I might be wrong

I have argued this from one side, so here are the strongest objections I know, and where I think each one holds.

**"Better models will make this go away."** Better models make each agent's cache more useful and its reports more often true. They do not make two caches agree. Database replicas did not become consistent by getting faster, and an agent with a million tokens of context still has not read the file another agent wrote a second ago. Model quality matters for the readers, though. Cognition's own follow-up reports that its *"smart-friend"* pattern, where one model consults a stronger one, *"works today when both models are strong"*, and did not with a weaker primary model.

**"Parallel agents already work for me."** They often do, and the benchmark above says why: across real pull requests, collisions were rare. Agent teams with one owner per set of files, or agents in separate worktrees on separate features, are the ownership rule in practice. The failures concentrate where the work shares an interface, and that is exactly where the rule says to put one writer.

**"Anthropic got 90 percent better results with many agents."** For research, which is reading. The same post says most coding has fewer parallel parts, and my advice is the same split: fan out the reading, keep the writing in one thread.

**"This is a lot of machinery for a weekend project."** It is, and Fowler's law agrees with you. One agent with a journal and a good task description is the right start. The machinery is for the day the second writer arrives, and it is cheaper to know what it will be before that day than after.

## What changes for platforms

For anyone building an agent platform inside an organisation, I think this changes who you need in the room. The people who know how to make agent coordination work are not mainly the people who write good prompts. They are the people who have run a cluster, debugged a split brain at three in the morning, and know why the retry needs an idempotency key. The vocabulary already exists. So do the patterns, the failure modes, and the tests.

Before an organisation runs a second agent on the same work, I would want an answer to each of these, written down, in code where possible:

| Question | The distributed-systems answer | Where it lives |
|---|---|---|
| Who may change each piece of state? | one owner, everyone else reads | worktrees, path rules, file ownership |
| Who decides a choice that crosses two owners? | a single decider | the escalation path, a human, a lead agent with the final say |
| How does a stalled agent lose its claim? | a lease with a fencing token | the store, checked on every write |
| What counts as done? | the artefact, not the report | tests, builds, diffs run by the harness |
| What happens after a crash? | replay from the journal | the event log, a workflow engine |
| What may agents say to each other? | a typed protocol with a budget | message schemas, token limits per run |
| How do you know it works? | invariants under simulated faults | a seeded simulator in CI |

The right-hand column has nothing to do with models. [Hire the Harness, Write the Job](https://raskell.io/articles/hire-the-harness-write-the-job/) makes the argument for the record and the rules from the platform's side; this table is the coordination half.

In April I wrote that agent orchestration is organisational design, and that good managers already have the skills it needs. I would now add the other half. Management decides who may act. Distributed systems decides what each actor can know when it acts. A multi-agent system needs both, and only the second one is written down in fifty years of papers we can read. The next talk on multi-agent orchestration will have new words for all of it. The patterns underneath will be the ones in those papers.

## References

- Walden Yan, [Don't Build Multi-Agents](https://cognition.com/blog/dont-build-multi-agents), Cognition, June 12, 2025.
- Jeremy Hadfield, Barry Zhang, Kenneth Lien, Florian Scholz, Jeremy Fox, and Daniel Ford, [How we built our multi-agent research system](https://www.anthropic.com/engineering/multi-agent-research-system), Anthropic, June 13, 2025.
- Mert Cemri and others, [Why Do Multi-Agent LLM Systems Fail?](https://arxiv.org/abs/2503.13657), arXiv:2503.13657, 2025.
- Leslie Lamport, [Time, Clocks, and the Ordering of Events in a Distributed System](https://lamport.azurewebsites.net/pubs/time-clocks.pdf), Communications of the ACM 21(7), 1978.
- Leslie Lamport, Robert Shostak, and Marshall Pease, [The Byzantine Generals Problem](https://lamport.azurewebsites.net/pubs/byz.pdf), ACM Transactions on Programming Languages and Systems 4(3), 1982.
- Hector Garcia-Molina and Kenneth Salem, [Sagas](https://www.cs.cornell.edu/andru/cs711/2002fa/reading/sagas.pdf), SIGMOD 1987.
- Diego Ongaro and John Ousterhout, [In Search of an Understandable Consensus Algorithm](https://raft.github.io/raft.pdf), USENIX ATC 2014.
- [Fallacies of distributed computing](https://en.wikipedia.org/wiki/Fallacies_of_distributed_computing), Wikipedia.
- Leslie Lamport, [distribution](https://lamport.azurewebsites.net/pubs/distributed-system.txt), email of May 28, 1987.
- Martin Kleppmann, [Designing Data-Intensive Applications](https://dataintensive.net/), O'Reilly Media, 2017.
- Luca Beurer-Kellner and others, [Design Patterns for Securing LLM Agents against Prompt Injections](https://arxiv.org/abs/2506.08837), arXiv:2506.08837, 2025.
- Walden Yan, [Multi-Agents: What's Actually Working](https://cognition.com/blog/multi-agents-working), Cognition, April 22, 2026.
- Anthropic, [Orchestrate teams of Claude Code sessions](https://code.claude.com/docs/en/agent-teams), Claude Code documentation, read December 8, 2026.
- Haocheng Xia, Eugene Wu, and Yongjoo Park, [Passes Alone, Fails Together: Benchmarking Semantic Coordination in Parallel LLM-Agent Development](https://arxiv.org/abs/2609.25396), arXiv:2609.25396, 2026.
- Fred B. Schneider, [Implementing Fault-Tolerant Services Using the State Machine Approach: A Tutorial](https://www.cs.cornell.edu/fbs/publications/SMSurvey.pdf), ACM Computing Surveys 22(4), 1990.
- Joe Armstrong, [Making reliable distributed systems in the presence of software errors](https://erlang.org/download/armstrong_thesis_2003.pdf), doctoral thesis, Royal Institute of Technology, Stockholm, 2003.
- Temporal, [Workflow Definition](https://docs.temporal.io/workflow-definition) and [Workflow Execution](https://docs.temporal.io/workflow-execution).
- FoundationDB, [Simulation and Testing](https://apple.github.io/foundationdb/testing.html).
- [wasmCloud](https://wasmcloud.com/), [Kubernetes](https://kubernetes.io/) and [HashiCorp Nomad](https://www.nomadproject.io/), orchestrators.
- [Shiioo](https://github.com/raskell-io/shiioo): decision records [0001, the event log is the only state](https://github.com/raskell-io/shiioo/blob/main/docs/adr/0001-event-log-is-the-only-state.md) and [0002, leases with fencing](https://github.com/raskell-io/shiioo/blob/main/docs/adr/0002-leases-with-fencing.md), 22 October 2026; the simulator in `crates/shiioo-sim`.
- [Aqueduct](https://github.com/raskell-io/aqueduct): README and FAQ, read December 8, 2026.
- Martin Fowler, *Patterns of Enterprise Application Architecture*, Addison-Wesley, 2002, chapter 7, "Distribution Strategies"; and [Microservices and the First Law of Distributed Objects](https://martinfowler.com/articles/distributed-objects-microservices.html), 2014.
