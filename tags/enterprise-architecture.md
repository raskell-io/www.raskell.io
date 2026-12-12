---
title: "Enterprise architecture"
kind: topic
topic_kind: domain
url: https://raskell.io/tags/enterprise-architecture/
graph_id: t:enterprise-architecture
narrower: [data-fusion, it-intelligence]
source: https://raskell.io/map.json
license: https://creativecommons.org/licenses/by/4.0/
---

# Enterprise architecture

How a company's capabilities, applications, data and infrastructure fit together, who owns what, and how the landscape is changed on purpose.

## Narrower topics

- [Data fusion](https://raskell.io/tags/data-fusion.md): Giving data from many sources one shared meaning, one customer, one revenue figure, and the question of which layer should do that work.
- [IT intelligence](https://raskell.io/tags/it-intelligence.md): What business intelligence is for sales, applied to a company's own IT: knowing what it runs, who owns each part, and how the parts connect, as current and checked facts that people and agents can query.

## Articles

- [The Enterprise Stack: Next.js, Go and Temporal for Platforms Many Teams Share](https://raskell.io/articles/the-enterprise-stack-nextjs-go-and-temporal.md) (2026-11-19): How I would build an enterprise platform many teams share: Next.js in front, a Go API and CLI, and Temporal running the connectors.
- [Building IT Intelligence: A Reference Implementation in One Repository](https://raskell.io/articles/building-it-intelligence.md) (2026-11-16): How to build an Enterprise Context Platform from open source parts: ontology, connectors, workflows, store, API, MCP and UI, in one repository you can run.
- [IT Intelligence: The Missing Data Layer of Enterprise IT](https://raskell.io/articles/it-intelligence.md) (2026-11-04): Business intelligence tells a company how it sells. Nothing tells it how its IT fits together. Why I started building an Enterprise Context Platform.

## Notes

- [Data fusion belongs in the store](https://raskell.io/notes/data-fusion-belongs-in-the-store.md) (2026-11-20): An agent that joins five MCP servers by itself carries the integration burden on every call. The store could do that work once, for every agent.
- [What the architect does now](https://raskell.io/notes/what-the-architect-does-now.md) (2026-10-26): If agents propose changes and a gate scores them, the architect stops reviewing designs and starts setting thresholds and owning escalations.
- [The annotations are the most valuable records](https://raskell.io/notes/the-annotations-are-the-most-valuable-records.md) (2026-10-26): Every ontology of a company is wrong where the company runs on informal knowledge. The records that say so are the best thing in it.
- [A maturity ladder for internal sources](https://raskell.io/notes/a-maturity-ladder-for-internal-sources.md) (2026-10-26): Rate every internal system on how readable it is, five-star style, and measure the time from asking to the first record. Two numbers for how far a company is.
- [The warehouse knows the network](https://raskell.io/notes/the-warehouse-knows-the-network.md) (2026-10-25): The warehouse needs runtime truth as well: every service, domain and endpoint, the API registry, and the public documentation of the stack it runs.
- [The enterprise context warehouse](https://raskell.io/notes/the-enterprise-context-warehouse.md) (2026-10-25): What the company knows about itself, exported from its systems of record into text a model reads natively, with provenance on every record.
- [The bottleneck is read access](https://raskell.io/notes/the-bottleneck-is-read-access.md) (2026-10-25): The loop assumes the sources can be read. In a large company that is the hard part: data has owners, ownership feels like standing, APIs mature slowly.
- [Design-time risk, with a threshold](https://raskell.io/notes/design-time-risk-with-a-threshold.md) (2026-10-25): Agents propose a change, other agents score its risk at design time, and the score decides: self-approve below a threshold, escalate to an architect above it.
- [Architecture becomes a loop](https://raskell.io/notes/architecture-becomes-a-loop.md) (2026-10-25): Enterprise architecture used to be a quarterly document. With agents it is a loop: context, proposal, risk gate, change, and context again.
- [A taxonomy agents can read](https://raskell.io/notes/a-taxonomy-agents-can-read.md) (2026-10-25): The ontology lets agents reason over the warehouse. It also makes the company legible to them, and the map is wrong wherever the company is informal.

## Reading

- [The Phoenix Project](https://raskell.io/reading/#the-phoenix-project) (Gene Kim, Kevin Behr, and George Spafford, read): A novel about an IT manager saving a failing project, and the DevOps ideas he learns along the way.
