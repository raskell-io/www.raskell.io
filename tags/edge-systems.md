---
title: "Edge systems"
kind: topic
topic_kind: domain
url: https://raskell.io/tags/edge-systems/
graph_id: t:edge-systems
narrower: [pingora, waf]
source: https://raskell.io/map.json
license: https://creativecommons.org/licenses/by/4.0/
---

# Edge systems

Reverse proxies, policy enforcement, CDNs, and logic that runs close to the user instead of in the backend.

## Narrower topics

- [Pingora](https://raskell.io/tags/pingora.md): Cloudflare's Rust framework for building proxies, the base of Zentinel.
- [WAF and traffic inspection](https://raskell.io/tags/waf.md): Web application firewalls, rule tuning, traffic replay, and inspecting requests without drowning operators.

## Articles

- [After PHP Gate: A Blueprint for the Static Web](https://raskell.io/articles/a-blueprint-for-the-static-web.md) (2026-10-26): Last week's PHP flaws reached every PHP installation serving web requests. My blueprint for sites and apps that run no code per request at all.
- [Traffic Replay as a Security Primitive](https://raskell.io/articles/traffic-replay-as-a-security-primitive.md) (2026-04-27): WAF tuning is a guessing game because you cannot reproduce the traffic that triggered the rule. Deterministic replay changes that.
- [The Economics of Inference](https://raskell.io/articles/the-economics-of-inference.md) (2026-04-22): Inference tokens are not API calls. They are a metered resource that is consumed, generates value, and correlates with power draw. The economics of the post-AI world look less like software and more like water, electricity, and gas.
- [What Zentinel Is Really Optimizing For](https://raskell.io/articles/what-zentinel-is-really-optimizing-for.md) (2026-03-22): Every major proxy was a product of its time. Zentinel is built for this one: safety, operability, and the operator's ability to sleep.
- [Archipelag.io Is in Open Beta: Here's Why I Built It](https://raskell.io/articles/archipelag-io-distributed-compute-from-mining-rigs-to-open-beta.md) (2026-03-13): From watching Ethereum miners in 2016 to building a decentralized compute network in open beta. Architecture, conviction, and the long road.
- [Edge Systems Are the New Backend](https://raskell.io/articles/edge-systems-are-the-new-backend.md) (2026-02-11): Auth, policy, and business logic are migrating to the edge. The traditional backend is becoming a persistence layer.
- [Looking back on 2025](https://raskell.io/articles/looking-back-on-2025.md) (2025-12-31): On reading Tim Berners-Lee in Okinawa, and why AI might accidentally save the web from itself.

## Notes

- [The warehouse knows the network](https://raskell.io/notes/the-warehouse-knows-the-network.md) (2026-10-25): The warehouse needs runtime truth as well: every service, domain and endpoint, the API registry, and the public documentation of the stack it runs.
- [A model gateway is a reverse proxy](https://raskell.io/notes/a-model-gateway-is-a-reverse-proxy.md) (2026-10-17): Routing, fallback, metering, and policy for model calls are the problems edge proxies solved for HTTP. The vocabulary carries over almost unchanged.

## Projects

- [Archipelag.io](https://archipelag.io): Decentralized AI compute: AI jobs run on a network of community-operated GPU hosts. Jobs prefer nearby hosts and a preferred region, and every job records where it ran; strict regi…
- [Learn You the Web](https://learn-you-the-web.raskell.io): A friendly guide to how the web actually works. For Real This Time. HTTP, DNS, TLS, and the protocols that hold it all together. without the hand-waving or oversimplification.
- [Sango](https://sango.raskell.io): Edge diagnostics for the modern web. An operator-grade CLI that performs comprehensive endpoint analysis in a single command. TLS inspection, HTTP protocol detection (HTTP/1.1, HTT…
- [Ushio](https://github.com/raskell-io/ushio): Deterministic edge traffic replay for understanding WAF and proxy behavior. Capture traffic as HAR files, rewrite URLs for staging/production comparison, mutate headers, strip cook…
- [Zentinel](https://zentinelproxy.io): Security-first reverse proxy built to guard the free web. Rust on Cloudflare's Pingora, explicit configuration over hidden defaults, and WAF, auth and other policy in isolated agen…
