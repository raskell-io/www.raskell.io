---
title: "Observability"
kind: topic
topic_kind: concept
url: https://raskell.io/tags/observability/
graph_id: t:observability
broader: [reliability]
narrower: [behaviour-diff, legibility, opentelemetry]
source: https://raskell.io/map.json
license: https://creativecommons.org/licenses/by/4.0/
---

# Observability

Seeing what a running system does: traces, metering, glass-box infrastructure, and what not to log.

## Broader topics

- [Reliability](https://raskell.io/tags/reliability.md): Failure modes, operability, and keeping systems up when the inputs and the dependencies misbehave.

## Narrower topics

- [Behaviour diff](https://raskell.io/tags/behaviour-diff.md): A review of a change by what the system now does rather than by which text changed: the same stimuli applied to both versions, and the differences in their behaviour shown side by side.
- [Legibility](https://raskell.io/tags/legibility.md): Making a complex system readable from above: what the measure captures, what it erases, and what breaks when the map replaces the territory.
- [OpenTelemetry](https://raskell.io/tags/opentelemetry.md): The vendor-neutral standard for traces, metrics, and logs, including the GenAI semantic conventions for model calls.

## Articles

- [The Behavioural Turn in Software Engineering](https://raskell.io/articles/the-behavioural-turn.md) (2026-11-05): Moving from assembly to C changed what we read. Coding agents change whether we read. What psychology learned about black boxes, and what it got wrong.
- [Observability Is Not Logging](https://raskell.io/articles/observability-is-not-logging.md) (2026-10-20): A cost total says nothing about how a run went. This part turns each agent run into a trace: which turn escalated, which tool failed, where the money went.
- [The Bill Is Part of the Loop](https://raskell.io/articles/the-bill-is-part-of-the-loop.md) (2026-07-18): Every model response already carries its own bill in the usage field, and the loop throws it away. This post reads that field, prices it against a table, and turns cost into a value the loop can see per turn and act on: a metering decorator that needs no loop change, a running ledger, prompt-cache accounting that moves the number the most, and a budget that degrades before it stops. Part eight of The Agent Platform Handbook.
- [What Zentinel Is Really Optimizing For](https://raskell.io/articles/what-zentinel-is-really-optimizing-for.md) (2026-03-22): Every major proxy was a product of its time. Zentinel is built for this one: safety, operability, and the operator's ability to sleep.

## Notes

- [What a recipe leaves out](https://raskell.io/notes/what-a-recipe-leaves-out.md) (2026-12-24): Programmers explain programs with recipes. I think recipes need more of what engineers write down, and engineers could learn something from cooks.
- [Design-time risk, with a threshold](https://raskell.io/notes/design-time-risk-with-a-threshold.md) (2026-10-25): Agents propose a change, other agents score its risk at design time, and the score decides: self-approve below a threshold, escalate to an architect above it.
- [Agents are their own principals](https://raskell.io/notes/agents-are-their-own-principals.md) (2026-10-25): On-behalf-of is already outdated. An agent needs its own identity, entitlements, budget and audit trail, like an employee, plus a human sponsor.

## Projects

- [Sango](https://sango.raskell.io): Edge diagnostics for the modern web. An operator-grade CLI that performs comprehensive endpoint analysis in a single command. TLS inspection, HTTP protocol detection (HTTP/1.1, HTT…
- [Zentinel](https://zentinelproxy.io): Security-first reverse proxy built to guard the free web. Rust on Cloudflare's Pingora, explicit configuration over hidden defaults, and WAF, auth and other policy in isolated agen…

## Reading

- [Airframe](https://raskell.io/reading/#airframe) (Michael Crichton, backlog): An incident investigation in a complex system, where the popular explanation arrives before the evidence.
- [Site Reliability Engineering](https://raskell.io/reading/#site-reliability-engineering) (Betsy Beyer, Chris Jones, Jennifer Petoff, and Niall Richard Murphy, read): How Google runs production: error budgets, service level objectives, toil, on-call, and postmortems.
