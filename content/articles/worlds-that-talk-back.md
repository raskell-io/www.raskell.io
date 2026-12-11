+++
title = "Worlds That Talk Back"
date = 2026-12-19
draft = true
description = "The worlds, games and simulations I have not built yet: what they are, how I think they could be built, and where each of them is likely to fail."

[taxonomies]
tags = ["simulation", "game-design", "games", "emergence", "agents", "world-building", "world-engines"]

[extra]
author = "Raffael"
in_short = [
  "In 2026 I started building my own entertainment; the part I want to go on with is worlds that run without me and surprise me.",
  "Most of the ideas share one design: plain rules own the facts, a language model only speaks and judges, and nothing it says changes the world until the rules accept it.",
  "Four worlds are described here: a city whose people answer, a chronicle written by its own inhabitants, a duel in a city of machines, and a colony too far away for help.",
  "The arithmetic decides a lot: at local speeds a town can afford a few hundred spoken sentences per game day, so a world has to choose who gets to think.",
  "None of these exists. The smallest first step for each is at the end.",
]
+++

In *Anno 1602*, the people of my island could tell me exactly four or five things: that they wanted cloth, or spices, or a chapel, or that the taxes were too high. I was happy to spend whole evenings on it. What I wondered was what they said to each other when I was looking at another island.

[I Stopped Consuming](/articles/i-stopped-consuming/) was about the year I began building my own entertainment, and it ended with a direction: I want to build worlds. This is the longer version of that last section. It is a list of things I have not built, with my best guess at how each could be built and what would go wrong. I am writing them down because [ideas have stopped waiting](/notes/ideas-stop-waiting/), and an idea that is written down is most of the way to a first prompt.

## What was missing

The games I have in mind are the ones where you set something going and watch. The people in *Anno* have needs. In *Black & White*, the creature learned from what you did: according to the [Wikipedia article](https://en.wikipedia.org/wiki/Black_%26_White_(video_game)), it was taught with a reinforcement learning system of slaps and strokes, on top of a model of beliefs, desires and intentions. *Dwarf Fortress*, in alpha since 2006, generates a world and then [lets its history develop](https://en.wikipedia.org/wiki/Dwarf_Fortress) for as many years as you choose before you arrive.

All three have inhabitants that want things. None of them has inhabitants you can talk to, because there was no way to make that. Then, in April 2023, Joon Sung Park and others put twenty-five language model agents into a small town. They told one of them that she wanted to throw a Valentine's Day party. Over the next two days of game time the agents spread the invitations, made new acquaintances, asked each other out, and coordinated to arrive together ([Generative Agents](https://arxiv.org/abs/2304.03442)). What they needed for it was a way to observe, to plan, and to reflect on what they remembered.

That paper answered whether it can be done. It left open whether it can be a game: something with stakes and rules that hold, running on a machine I own, and interesting in the third hour. My own first try was [Terrarium](https://terrarium.raskell.io), a small society of language model agents with personalities, needs, memories, and beliefs that can be wrong.

> **TODO (Raffael):** what did Terrarium actually do that surprised or disappointed you? One concrete scene from a run (the chronicle in `terrarium/output/chronicle.md` would be the place to look) belongs here.

## One design under all of them

When I sketch these worlds, I keep arriving at the same three layers.

{% diagram(title="Rules own the facts, models own the voices") %}
  THE WORLD     plain code, deterministic, saved
                grain, walls, weather, who is where, who owns what
                   │                                  ▲
                   │ what this person could know      │ accepted actions only
                   ▼                                  │
  THE PERSON    needs, traits, memory, beliefs     THE GATE
                (beliefs may be wrong)             is it possible? is it allowed?
                   │                                  ▲
                   ▼                                  │
  THE VOICE     a language model: speaks, chooses one proposed action
{% end %}

The world is ordinary code, and it alone decides what is true. The person is data: what they need, what they remember, and what they believe, which is not always what happened. The voice is a language model that is shown only what that person could know, and returns a sentence and one proposed action. The gate checks the proposal against the rules and either applies it or tells the person that it did not work.

In Rust, the important part is small:

```rust
/// What the voice may ask for. It cannot write to the world.
enum Intent {
    Say { to: PersonId, text: String },
    Give { to: PersonId, what: Good, amount: u32 },
    Go { to: PlaceId },
    Wait,
}

fn step(world: &mut World, who: PersonId, intent: Intent) -> Result<Event, Refusal> {
    let action = world.check(who, intent)?;   // enough grain? same room? alive?
    Ok(world.apply(action))                   // the only place facts change
}
```

A baker can promise you a hundred loaves. The promise is real, because he said it and you will remember it, and the loaves are not, because `check` counts the flour. That gap is where the stories come from. A model that could write to the world directly would simply have the loaves appear, and by the second evening nothing in the place would mean anything.

It is the same separation I care about at work, where a model proposes and something stricter than a model decides. In [Plan, then let go](/notes/plan-then-execute/) I enjoyed finding one idea in a game and in an agent harness. Here is a second one.

## Who gets to think

A town of five hundred people sounds modest until everyone has to think with a language model. In [the article on my home lab](/articles/shiioo-reimagined-and-a-home-ai-lab/) I worked out a ceiling of about 34 tokens per second for a dense 70-billion-parameter model at 4-bit precision on my Mac Studio. Take that ceiling, allow sixty tokens for a sentence and an action, and ignore the time to read the prompt:

```text
one utterance             60 tokens / 34 tokens per second   ≈  1.8 seconds
500 people, once a day    500 x 1.8 s                        ≈  15 minutes per game day
500 people, hourly        16 waking hours x 15 min           ≈  4 hours per game day
```

So a world like this has to choose who thinks and when. My answer is four levels of attention:

| Level | Who | What runs them |
|---|---|---|
| Crowd | everyone, always | needs and timetables, plain code |
| Neighbour | people near you, or near something unusual | a small model, one line, often reused |
| Character | the twenty or so you know by name | a larger model, memory, reflection overnight |
| Chronicler | nobody in the town | reads the event log after the week and decides what mattered |

People move between the levels. The woman who sells fish is crowd until you ask her about her brother, and from then on she is somebody. That happens to be how attention works in a real town, too. I like that the budget and the fiction want the same thing.

## World one: a city whose people answer

A city builder on an island, in the tradition of *Anno*, in which you never see a satisfaction meter. If you want to know how the dockers are doing, you go down to the dock and ask one. He tells you what he believes, coloured by his mood and by what his cousin said. Ask the foreman and you get a different city. Petitions arrive in the handwriting of people who can exaggerate. You have to govern on testimony.

**How.** The economy is classic and fully simulated. The people are the four levels above. Rumours are objects: a claim, where it came from, and how much it has drifted on the way. Testimony is generated from a person's beliefs and never from the true state, so being misled is a rule of the game and not a hallucination.

**Where it fails.** Reading. A city that talks is a city that produces text, and text is work. I think it needs few words, well chosen, and a way to play a whole evening on glances and tone.

## World two: the chronicle

Generate a small valley with four or five villages, and let a hundred years pass. Nobody plays. At the end you receive a book: the history of the valley as its own people wrote it, with the village scribes contradicting each other. You can then walk into the last year and find out which of them lied.

**How.** The event log is the truth and is never shown. Each village has a scribe with loyalties and a limited view, who writes one entry a year, and later scribes read earlier ones and copy their mistakes. It can run overnight, since nobody is waiting, which makes it the cheapest of the four and probably the first I would build.

**Where it fails.** Sameness. Language models drift towards a pleasant average, and a hundred years of reasonable people is a dull book. The conflict has to come from the rules, from scarcity, inheritance, weather and grudges, so that the scribes have something real to disagree about.

## World three: a duel in a city of machines

I wrote about this one in [a note on Future Cop](/notes/a-duel-between-genres/): one against one, a ruined city, and a single transforming unit per player that is both hero and commander. Everything you own can be taken, and the only way to protect a place is to be there.

It needs no language model at all. I include it because a world can also be interesting through tension, and because it raises a problem I do know something about. A duel needs an opponent, and I have one friend who would play it at eleven at night.

> **TODO (Raffael):** is the line about the friend true? Otherwise cut it.

**How.** A deterministic simulation that can run much faster than real time without graphics, and an opponent trained by self-play, as with the engines in [Learning to Play](/articles/learning-to-play/). Real time, hidden information and continuous movement make it a great deal harder than chess, so I would start on one small arena with five turrets and two tanks.

**Where it fails.** An opponent trained to win is not trained to be fun. That needs a second goal, such as staying close to the player's strength, and I do not know yet how to write that goal down.

## World four: too far for help

A colony somewhere that a message takes twenty minutes to reach. You are mission control. You never act, you only write, and by the time your advice arrives the situation has changed and the people there have already decided something. Terrarium has a Mars scenario and a space station among its settings; this would make the distance the game.

**How.** Your messages enter the world as letters. Each colonist reads them with their own opinion of you, which grows or wears out with how well your last advice turned out. Over months you find out whether they still listen. Waterfront, my successor to *Gangsters*, has the same rhythm at a weekly scale: plan, let go, live with the result.

**Where it fails.** Trust has to be earned and lost by rules the player can feel, or it becomes a mood that the model improvises.

> **TODO (Raffael):** these four come from what you have written so far. World two and world four are my extrapolations from *Dwarf Fortress*, Terrarium and the space shelf of your reading log. Which do you really carry in your head, which are missing (smell? biology? a harbour that is not Waterfront?), and which should go?

## Worlds nobody writes

There is another road, which is to have the model be the world. Google DeepMind's [Genie 3](https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/), from August 2025, generates an environment you can walk through at 24 frames per second in 720p, and stays consistent for a few minutes. It is an astonishing thing to see described, and it is the opposite of what I want. A world that forgets what is behind me cannot hold a grudge. My guess is that the two meet, with rules remembering and models drawing, and I would be glad to be overtaken by someone who does it better.

## The objections

**Nobody asked for these.** That is the point of them. The [home-cooked argument](/articles/i-stopped-consuming/#a-home-cooked-meal) holds for a world as well as for an app: it can be fitted to one person, and then it may turn out that a few others have the same taste.

**It may not be fun.** Most simulations are more fun to build than to play. My test is simple and hard: do I open it on an evening when I do not feel like working on it?

**Simulated people can be used carelessly.** A world full of persuasive voices that remember you is also a description of something manipulative. Mine run locally, forget when I delete the save, and have nothing to sell.

## The smallest first steps

| World | First evening | I continue if |
|---|---|---|
| The city | one dock, three dockers, one false rumour | asking around feels like finding something out |
| The chronicle | one village, ten years, two scribes | I read to the end |
| The duel | one arena, no art, a scripted opponent | I ask for a rematch |
| The colony | six people, letters by hand | I worry about one of them the next day |

The worry in the last row is the measure for all of them. I do not need the people in these worlds to be real. I need to catch myself wondering how they are when I am looking at another island.

## References

- Joon Sung Park, Joseph C. O'Brien, Carrie J. Cai, Meredith Ringel Morris, Percy Liang and Michael S. Bernstein, [Generative Agents: Interactive Simulacra of Human Behavior](https://arxiv.org/abs/2304.03442), arXiv:2304.03442, 2023.
- Google DeepMind, [Genie 3: A new frontier for world models](https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/), 5 August 2025.
- [Anno 1602](https://en.wikipedia.org/wiki/Anno_1602) (Max Design, 1998), [Black & White](https://en.wikipedia.org/wiki/Black_%26_White_(video_game)) (Lionhead Studios, 2001) and [Dwarf Fortress](https://en.wikipedia.org/wiki/Dwarf_Fortress) (Bay 12 Games, first alpha 2006), Wikipedia.
