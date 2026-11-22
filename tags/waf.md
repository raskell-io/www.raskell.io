---
title: "WAF and traffic inspection"
kind: topic
topic_kind: concept
url: https://raskell.io/tags/waf/
graph_id: t:waf
broader: [applied-security, edge-systems]
source: https://raskell.io/map.json
license: https://creativecommons.org/licenses/by/4.0/
---

# WAF and traffic inspection

Web application firewalls, rule tuning, traffic replay, and inspecting requests without drowning operators.

## Broader topics

- [Applied security](https://raskell.io/tags/applied-security.md): Security under production pressure: adversarial input, signal versus noise, and controls that operators can live with.
- [Edge systems](https://raskell.io/tags/edge-systems.md): Reverse proxies, policy enforcement, CDNs, and logic that runs close to the user instead of in the backend.

## Articles

- [Traffic Replay as a Security Primitive](https://raskell.io/articles/traffic-replay-as-a-security-primitive.md) (2026-04-27): WAF tuning is a guessing game because you cannot reproduce the traffic that triggered the rule. Deterministic replay changes that.
- [What Zentinel Is Really Optimizing For](https://raskell.io/articles/what-zentinel-is-really-optimizing-for.md) (2026-03-22): Every major proxy was a product of its time. Zentinel is built for this one: safety, operability, and the operator's ability to sleep.
- [Edge Systems Are the New Backend](https://raskell.io/articles/edge-systems-are-the-new-backend.md) (2026-02-11): Auth, policy, and business logic are migrating to the edge. The traditional backend is becoming a persistence layer.

## Notes

- [Alert triage is a context problem](https://raskell.io/notes/alert-triage-is-a-context-problem.md) (2026-10-17): An LLM does not make a noisy WAF quieter. Giving it the context an operator would look up first does.

## Projects

- [Ushio](https://github.com/raskell-io/ushio): Deterministic edge traffic replay for understanding WAF and proxy behavior. Capture traffic as HAR files, rewrite URLs for staging/production comparison, mutate headers, strip cook…
- [Zentinel](https://zentinelproxy.io): Security-first reverse proxy built to guard the free web. Rust on Cloudflare's Pingora, explicit configuration over hidden defaults, and WAF, auth and other policy in isolated agen…
