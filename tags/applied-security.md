---
title: "Applied security"
kind: topic
topic_kind: domain
url: https://raskell.io/tags/applied-security/
graph_id: t:applied-security
narrower: [agent-identity, cryptography, isolation, privacy, provenance, waf]
source: https://raskell.io/map.json
license: https://creativecommons.org/licenses/by/4.0/
---

# Applied security

Security under production pressure: adversarial input, signal versus noise, and controls that operators can live with.

## Narrower topics

- [Agent identity](https://raskell.io/tags/agent-identity.md): Agents as principals of their own: identities, entitlements, credentials, budgets and audit trails provisioned like an employee's, with a human sponsor, instead of borrowed rights.
- [Cryptography](https://raskell.io/tags/cryptography.md): Codes and ciphers, from historical codebreaking to the mathematics that keeps secrets and money safe today.
- [Isolation](https://raskell.io/tags/isolation.md): Keeping work apart so that one failure or one untrusted program cannot reach the rest: sandboxes, processes, and failure domains.
- [Privacy](https://raskell.io/tags/privacy.md): Control by a person over what others know about them: tracking, profiling, and consent on the web, and designs that avoid collecting the data at all.
- [Provenance](https://raskell.io/tags/provenance.md): Where something came from and who vouches for it: signed media, rights-clear training data, and artifacts that carry their own history.
- [WAF and traffic inspection](https://raskell.io/tags/waf.md): Web application firewalls, rule tuning, traffic replay, and inspecting requests without drowning operators.

## Articles

- [After PHP Gate: A Blueprint for the Static Web](https://raskell.io/articles/a-blueprint-for-the-static-web.md) (2026-10-26): Last week's PHP flaws reached every PHP installation serving web requests. My blueprint for sites and apps that run no code per request at all.
- [Your Agent Wants Root](https://raskell.io/articles/your-agent-wants-root.md) (2026-06-05): An agent with a shell tool is arbitrary code execution with a friendly face. A short tour of why Docker alone is not enough, what Firecracker, gVisor, and Kata actually solve, and a hardened sandbox you can wrap the post-one agent in today. Part two of The Agent Platform Handbook.
- [Traffic Replay as a Security Primitive](https://raskell.io/articles/traffic-replay-as-a-security-primitive.md) (2026-04-27): WAF tuning is a guessing game because you cannot reproduce the traffic that triggered the rule. Deterministic replay changes that.
- [Notes from RSAC 2026](https://raskell.io/articles/notes-from-rsac-2026.md) (2026-04-09): Third time at RSA Conference, first time as a speaker. What I saw, what I heard, and what I am still processing.
- [What Zentinel Is Really Optimizing For](https://raskell.io/articles/what-zentinel-is-really-optimizing-for.md) (2026-03-22): Every major proxy was a product of its time. Zentinel is built for this one: safety, operability, and the operator's ability to sleep.
- [Edge Systems Are the New Backend](https://raskell.io/articles/edge-systems-are-the-new-backend.md) (2026-02-11): Auth, policy, and business logic are migrating to the edge. The traditional backend is becoming a persistence layer.

## Notes

- [Paper is air-gapped](https://raskell.io/notes/paper-is-air-gapped.md) (2026-12-24): Xerox jumped 42 percent because companies print their critical records again. It reads like a joke, and I think they have a point.
- [Own identity, human sponsor](https://raskell.io/notes/own-identity-human-sponsor.md) (2026-10-26): An agent that can act needs its own identity and a named human who answers for it, the way a contractor has a manager. The rule on its own.
- [The warehouse knows the network](https://raskell.io/notes/the-warehouse-knows-the-network.md) (2026-10-25): The warehouse needs runtime truth as well: every service, domain and endpoint, the API registry, and the public documentation of the stack it runs.
- [Agents are their own principals](https://raskell.io/notes/agents-are-their-own-principals.md) (2026-10-25): On-behalf-of is already outdated. An agent needs its own identity, entitlements, budget and audit trail, like an employee, plus a human sponsor.
- [Alert triage is a context problem](https://raskell.io/notes/alert-triage-is-a-context-problem.md) (2026-10-17): An LLM does not make a noisy WAF quieter. Giving it the context an operator would look up first does.

## Projects

- [Ushio](https://github.com/raskell-io/ushio): Deterministic edge traffic replay for understanding WAF and proxy behavior. Capture traffic as HAR files, rewrite URLs for staging/production comparison, mutate headers, strip cook…
- [Zentinel](https://zentinelproxy.io): Security-first reverse proxy built to guard the free web. Rust on Cloudflare's Pingora, explicit configuration over hidden defaults, and WAF, auth and other policy in isolated agen…

## Reading

- [Cryptonomicon](https://raskell.io/reading/#cryptonomicon) (Neal Stephenson, backlog): Codebreaking in the Second World War and a data haven in the 1990s, told by someone who enjoys explaining how things work.
- [Deep Dive](https://raskell.io/reading/#deep-dive) (Rae L. Baker, backlog): Methods and tools for open source intelligence: finding, checking, and connecting what people and organisations leave online.
- [@War](https://raskell.io/reading/#at-war) (Shane Harris, read): How the NSA, Cyber Command, and private contractors turned the internet into a domain of war.
- [Codebreaking](https://raskell.io/reading/#codebreaking) (Elonka Dunin and Klaus Schmeh, read): A hands-on guide to breaking classical ciphers and codes, with real cases solved and unsolved.
