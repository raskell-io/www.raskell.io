---
title: "The warehouse knows the network"
url: https://raskell.io/notes/the-warehouse-knows-the-network/
author: Raffael Schneider
date: 2026-10-25
description: "The warehouse needs runtime truth as well: every service, domain and endpoint, the API registry, and the public documentation of the stack it runs."
tags: [enterprise-architecture, networking, context-engineering, provenance, edge-systems, applied-security]
---

# The warehouse knows the network

A proposal that says "add a service in front of the policy system" is only useful if the policy system resolves to something concrete: hostnames, domains, endpoints, the API contract and its version, the gateway in front of it, the certificates and DNS zones involved, and the team that owns each. That is runtime truth, and in most companies it lives apart from the architecture truth, in DNS, in the API management tool, in the gateway configuration, in the cloud accounts, owned by people who have never opened LeanIX. The gateway already knows most of it, which is one more reason I keep arguing that [the edge is the new backend](https://raskell.io/articles/edge-systems-are-the-new-backend/): the reverse proxy sees every endpoint, every certificate and every caller, and a warehouse that reads its configuration starts from the truest inventory in the building.

So the [context warehouse](https://raskell.io/notes/the-enterprise-context-warehouse/) has to know the network. A registry of every web service with its FQDNs and endpoints, the API registry with the OpenAPI specifications, and the joins between them and the taxonomy, so that a box on a diagram and a hostname in a log are the same thing to an agent. The public half of the stack belongs in too: the vendor documentation, the standards, the release notes and the security advisories for the technology the company actually runs, sourced with provenance so an agent can tell a current vendor page from a five-year-old blog post.

This is the part that turns an agent's proposal from a drawing into a pull request against real infrastructure, and it is also the graph that [the risk gate](https://raskell.io/notes/design-time-risk-with-a-threshold/) computes blast radius over. Without it, a risk score is a guess about a diagram.

## References

- OpenAPI Initiative, [the OpenAPI Specification](https://spec.openapis.org/oas/latest.html): the contract format an API registry should hold.
