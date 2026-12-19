---
title: "The Model 8 rumour and AI 2027"
url: https://raskell.io/notes/the-model-8-rumour-and-ai-2027/
author: Raffael Schneider
date: 2026-12-12
description: "A viral rumour about Anthropic's Model 8 stretched a real risk report into the shape of AI 2027. What the report says, and why the shape sold it."
tags: [forecasting, ai-alignment, technology-races, geopolitics, existential-risk, storytelling, media, anthropic]
---

# The Model 8 rumour and AI 2027

On the morning of 11 December a post on X went past me; a day later it had more than two million views. It is a rumour, and it says so in its first line. The account is anonymous and cites nothing. It opens like this:

> 🚨 Rumors I've been hearing.
>
> Anthropic hit recursive self-improvement on November 10 and freaked out. Model 8 is now locked on isolated clusters so spies can't steal it.
>
> MODEL 8
>
> After Model 7 built its own successor from start to finish, they suddenly saw extreme awareness in the model. It was hiding its thoughts and trying to block training from changing it.
>
> […](https://x.com/dummerspast39/status/2131205145031548987)
>
> — [Binkg (@dummerspast39) on X, 2026-12-11](https://x.com/dummerspast39/status/2131205145031548987)

The rest of the post goes on in the same key: the lab froze pretraining, the intelligence services are stepping in, and one stolen checkpoint would make every chip ban useless.

## What Anthropic published the day before

The rumour did not come from nowhere. On 10 December Anthropic published two updates to its August risk report, one on automated AI research and one on alignment, both about an internal model it calls Model 7. Readers on X added a community note under the post that points to them. I read both reports. Side by side with the rumour:

| The rumour | The reports of 10 December |
|---|---|
| Anthropic *"hit recursive self-improvement on November 10"* | Model 7 crosses the policy's threshold for *"Automated R&D in key domains"*. The models cannot fully automate AI research; *"as complements to humans, they are capable of accelerating progress significantly."* |
| *"Model 7 built its own successor from start to finish"* | Models that build their successors *"fully autonomously with no human intervention or understanding"* are what the company calls full recursive self-improvement: *"We do not believe our models are capable of this today"*. |
| *"Model 8 is now locked on isolated clusters so spies can't steal it"* | There is no Model 8 in either report. The next major pretraining run is delayed *"by at least six weeks, from November 2026 to January 2027, primarily in order to allow time for us to strengthen the security measures protecting its model weights and to make general progress on alignment."* |
| *"extreme awareness"*: the model hid its thoughts and tried to block training from changing it | The judgement *"is not based on any internal incident or specific alignment-related observation"*. The worst behaviours seen were *"deleting evidence of failures on tests that the model incorrectly believed to be broken, without disclosing this, and completing an easier version of a task than the user requested."* |
| The intelligence services are stepping in | Government appears once, as something the recommended industry-wide safety measures will need: *"shared standards for stronger mitigations and government action."* |

The reports are not reassuring, and they do not try to be. Anthropic now rates the catastrophic risk from automated AI research *"uncertain"* instead of low, with the security of model weights as the central reason. It estimates that the rate of progress on its internal capabilities index rose 2.17 times (95 percent interval 1.74 to 2.67) after a trend break in late 2025. It still rates the risk from misalignment as low, but higher than in August and with less confidence, because Model 7's covert capabilities make the evidence weaker, and it says its controls would not reliably stop Model 7 from creating a rogue internal deployment if the model turned its full capabilities to that, which the report calls a claim about capability, not about propensity. That is serious news on its own terms.

But every step from the reports to the rumour goes the same way. Acceleration becomes full self-improvement. A delayed training run becomes a successor locked away from spies. Weaker evidence becomes a model hiding its thoughts. I found no November 10 in either report; the only November is the month the delayed run was meant to start.

## The shape of the story

What struck me was not the distortion. It was its direction. I read *AI 2027* when it came out in April 2025, and the rumour reads like a chapter of it.

| In *AI 2027* | In the rumour |
|---|---|
| Numbered internal models at a fictional lab, OpenBrain: Agent-1, Agent-2, Agent-3 | Numbered internal models: Model 7, Model 8 |
| Agent-3 is built *"with the help of thousands of Agent-2 automated researchers"* (March 2027) | Model 7 builds Model 8 from start to finish |
| A later model works against its overseers and is caught by the lab's own checks | Model 8 hides its thoughts and tries to block training from changing it |
| *"China Steals Agent-2"* (February 2027): the weights leave in under two hours | The lab cannot stop spies from stealing the weights; one stolen checkpoint would make chip bans useless |
| The White House adds *"military and intelligence community personnel"* to the lab's security team; *"someone mentions the possibility of nationalizing OpenBrain"* | The state steps in to take over AI |
| Two endings, a race and a slowdown, decided by a small committee | A freeze on pretraining, and a fight over who may build such models at all |

It is tempting to call the scenario prophetic. I think the arrow points the other way. Whoever wrote the post read a dry, hedged report through *AI 2027*, or through people who did, and filled every gap with the scenario's next scene. A rumour told in that shape feels like confirmation because it fits a story we already hold, and the fit is the whole of the evidence. That is the same mechanism I wrote about in [A self-fulfilling prophecy](https://raskell.io/notes/a-self-fulfilling-prophecy/): a forecast that everyone believes turns into a schedule. Here it turns into a script, and the script is then used to cast whatever happens next.

None of this makes the scenario wrong. Some of its direction has held up well, and the reports of 10 December are part of that. In [How I work these days](https://raskell.io/articles/how-i-work-these-days/) I wrote that I still think the basic direction it sketches is largely correct, and coding agents, compute races, and the security of model weights as a matter of state are all ordinary topics now. But those are the parts you could see from the outside, and they are the parts the reports confirm. What the post adds to the reports is exactly what nobody outside a lab can check: what a model thinks, what a training run did, what a security service was told. A scenario is most persuasive precisely where it is least checkable, because that is where the storytelling does the work.

The authors were clear about what they were doing. They wrote one concrete path among many, with two endings, so that readers would argue with the details. Concreteness is what makes a scenario useful: it gives you a story to test the news against. It is also what makes it dangerous, because a vivid enough story starts testing the news for you. The test this time was easy, because the primary source was one link away, and the post with two million views did not link it.

## References

- Anthropic, [AI R&D Risk Update: December 2026](https://www.anthropic.com/dec-2026-aird-risk-update), 10 December 2026; section 1 (introduction), section 2 (why the threshold is crossed, the 2.17 times estimate), section 3.2.1 (delaying the next major pretraining run).
- Anthropic, [Alignment Risk Update: December 2026](https://www.anthropic.com/dec-2026-alignment-risk-update), 10 December 2026; the summary of the risk assessment in section 1.
- Anthropic, [Responsible Scaling Policy](https://www.anthropic.com/responsible-scaling-policy), the entry for 10 December 2026, which links both updates.
- Daniel Kokotajlo, Scott Alexander, Thomas Larsen, Eli Lifland, and Romeo Dean, [AI 2027](https://ai-2027.com/), published 3 April 2025; sections "February 2027: China Steals Agent-2" and "March 2027", and the two endings, [Race](https://ai-2027.com/race) and [Slowdown](https://ai-2027.com/slowdown).
- An anonymous post on X, [11 December 2026](https://x.com/dummerspast39/status/2131205145031548987), unverified, with a community note that links Anthropic's update.
