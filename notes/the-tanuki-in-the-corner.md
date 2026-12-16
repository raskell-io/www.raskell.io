---
title: "The tanuki in the corner"
url: https://raskell.io/notes/the-tanuki-in-the-corner/
author: Raffael Schneider
date: 2026-12-16
revisions:
  - date: 2026-12-16
    note: "Written: the mascot, the robot in the corner, what it knows without a model, and the clearing where it lives."
description: "How the raskell tanuki went from a favicon to a companion that knows every page here and helps you find your way, with no model inside, yet."
tags: [digital-garden, agents, games, game-design, local-first, soundscapes]
---

# The tanuki in the corner

Microsoft Office 97 shipped with an assistant: an animated character in the corner of the screen that offered help while you worked. You could choose among several, a robot among them, but the one everybody remembers is the paperclip, Clippit, called [Clippy](https://en.wikipedia.org/wiki/Office_Assistant). It became one of the most mocked pieces of software of its decade, and Office 2007 removed it for good.

I think the idea was right and the manners were wrong. A small character that knows the place and points you somewhere useful is a good thing to have in a large house. Clippy interrupted, knew little about what you were doing, and was hard to send away. This site now has a character of its own in the bottom right corner, and this note is about how it got there and what it does.

## The mascot {#mascot}

The raskell tanuki started as a mark. In October its face replaced the favicons and the app icons, and on 7 December it got [a page of its own](https://raskell.io/mascot/), with an animated pixel tanuki and the story of the name ([The H in raskell](https://raskell.io/notes/the-h-in-raskell/) has the rest). A tanuki suits this site. In Japanese folklore it is a shapeshifter and a bit of a rascal, and a rascal who changes shape is not a bad description of someone who builds platforms by day and games by night.

## The robot in the corner {#robot}

One of its disguises is a small white robot, and on 8 December that robot moved into the corner of every page. It stays hidden on your first two pages. On the third it comes out and says hello, and from then on it is there when you want it.

<figure>
<img src="/tanuki-companion.avif" alt="Two views of the bottom right corner of a page. On the left, a small pixel-art tanuki in a white robot suit with an antenna stands under a speech bubble that says: Hello. You have been reading a while, so I came out. On the right, the same robot waves under an open menu headed Where to from here, with the entries More on Attention economy: 3 pages, After this one: Agent Experience, Before this one: Five Breakthroughs and a Dishwasher, Here is this page on the map, Play with Tanuki, and Search the site with the slash key." width="1880" height="940" loading="lazy">
<figcaption>The companion on I Stopped Consuming: coming out on the third page, and the menu it opens when you click it.</figcaption>
</figure>

Click it and it opens a menu called *Where to from here*: more on the page's first topic and how many pages share it, the pages before and after this one, the book from [my reading log](https://raskell.io/reading/) the page draws on, the page's place on [the map](https://raskell.io/map/), the clearing where it lives, and search, which the slash key also opens. On a long article it tells you how many minutes the read takes and that it will wait. Unasked, it speaks at most twice a page and never while it naps, and a switch in the footer sends it away.

Those are the lessons from Clippy, as I read them: wait to be asked, know the place, and leave when told.

## No model inside, yet {#no-model}

The companion is not AI, let alone an agent. There is no language model in it and no call to one. Every tip it offers is worked out when the site is built, from the page itself: its first topic, its neighbours, the book it draws on, its place on the map. In the browser a small script only chooses among those tips and decides when to speak.

It still knows its way around every page here, because the site already knows itself. Every article, note, book, project and topic is registered once and joined on the map, and the same graph is published for machines as [map.json](https://raskell.io/map.json), a search index, and [llms.txt](https://raskell.io/llms.txt), and through a server that agents can query. The robot reads from the same graph as the agents that visit the site, which is the idea behind [Own the source, rent the sinks](https://raskell.io/notes/own-the-source-rent-the-sinks/) and [Agent Experience](https://raskell.io/articles/agent-experience/).

That is why I am in no hurry to give it a model. A model would let it answer questions put in your own words, and an agent could go and fetch things for you. Neither would be worth much if the site underneath were not already in order, and that order is the part I care about. When the robot does get a model, it should answer from this site and nothing else, and it should keep its manners.

## Where it lives {#clearing}

When it is not in the corner, the tanuki lives in a clearing in a Japanese woodland, on [the mascot page](https://raskell.io/mascot/#play). The clearing is a small game, a [Tamagotchi](https://en.wikipedia.org/wiki/Tamagotchi) at heart (the egg-shaped digital pet that Bandai put into the world in 1996), except that this pet is not raised to grow up. You visit it, the way you visit a friend in the countryside.

<figure>
<img src="/tanuki-clearing-winter.avif" alt="A pixel-art tanuki with a green backpack stands on a snowy path in a Japanese woodland, with a wooden signpost, a farmhouse under snow, a straw nest and a fallen berry. Three hearts at the top left, the word Nearby at the top, a pouch at the top right, and a line of text at the bottom: Pick up a fallen leaf or listen to the rustling bush." width="1280" height="720" loading="lazy">
<figcaption>The clearing in December: snow on the farmhouse, a berry on the path, and the signpost to the footpaths on the left.</figcaption>
</figure>

It grew one evening at a time, from 11 December to today: seasons and a guessing game first, then a menu with an album, visitors and naps, and in the last two days friends who send postcards, sounds you can switch on, and footpaths to other places with their own weather. That is what I meant in [I Stopped Consuming](https://raskell.io/articles/i-stopped-consuming/): when building takes an evening, you can build your own entertainment instead of waiting for someone to sell it to you.

**Look after it.** Pet its head, give it berries, let it nap. A tired tanuki recovers on a timer, so coming back later is part of the game.

**Guess its disguises.** It has nine forms, the robot among them. You find them by guessing, and each one you find goes into the album. The fox, the clearing reminds you, is said to know only seven.

<figure>
<img src="/tanuki-clearing-album.avif" alt="The game menu open over the clearing, drawn as a cream paper panel. On the left the entries Resume, Album, Footpaths, Almanac, Sound, Manual and Quit game; on the right the album tabs Disguises 0 of 9, Stickers 2 of 19, Finds 0 of 100, Thoughts 0 of 93 and Postcards 0 of 25, above nine empty slots with question marks." width="1280" height="720" loading="lazy">
<figcaption>The album at the start: nine disguises to guess, and stickers, finds, thoughts and postcards to collect.</figcaption>
</figure>

**Forage.** What grows in the clearing follows the season, and finds go into a pouch.

**Meet the visitors.** Animals come by, each with a small sound of its own. The tanuki and its friends talk about pages on this site, so a conversation in the woods can end in an article, the same job the robot does in the corner.

**Follow the footpaths.** From the clearing, paths lead to places nearby, such as rice terraces, a reed lake, a coral shore and a konbini bus stop, and to six cities: Basel, Corfu, Hong Kong, San Francisco, Santiago de Chile and Tel Aviv. A path opens only when you have done something on another one; the ferry across the Rhine in Basel waits until you have lifted the bamboo sluice in the rice terraces. Each place has its own locals, a swan on the Rhine, a kite above the Star Ferry, a sea lion on a San Francisco wharf, its own food, and its own calendar: in December, Basel has snow and Santiago has a dry summer. Friends you meet there send postcards back.

<figure>
<img src="/tanuki-clearing-footpaths.avif" alt="A paper map held up by two tanuki paws. At the top a painted landscape of green rice terraces, a red torii gate and a farmhouse; under it the title Satoyama clearing, a line about the straw nest under the roots, the local forecast Winter, Noon, Overcast, the friends Hill crow and Field mouse, and the local tastes Berry and Plum. A row of tabs lists Satoyama clearing, Reed Lake, Coral Shore, Market Lane and Rice Terraces, and the bottom says You are here." width="1280" height="720" loading="lazy">
<figcaption>The footpaths open as a map the tanuki holds up, one page per place, each with its own forecast, friends and food.</figcaption>
</figure>

<figure>
<img src="/tanuki-clearing-basel.avif" alt="The same paper map on the page for Basel: a painted view of the Rhine with a small ferry, pastel houses on the bank and the red sandstone Münster with its two towers. Under it the line A reaction ferry crosses the Rhine beneath the twin towers of the Münster, the local forecast Winter, Noon, Light rain, the friends Rhine swan and Footnote moth, and the local tastes Basler Läckerli and Weggli. At the bottom: Route locked." width="1280" height="720" loading="lazy">
<figcaption>Basel, still locked: the route opens with a day pass from the konbini bus stop and the bamboo sluice lifted in the rice terraces.</figcaption>
</figure>

## How it is made {#made}

It is pixel art drawn on small canvases, 200 by 112 pixels for a landscape, scaled up without smoothing, in plain JavaScript and without a framework. The game keeps its save in your browser and nowhere else, so there is no account and nothing to log in to, and it works offline once it has been visited. It installs as its own full-screen app, in English, Chinese and Korean, and it takes a gamepad. Sound is off until you ask for it, and every close sound, paper, leaves, a paw on wood, is mixed from a few recorded scraps. The robot in the corner is the same animal in one of its nine forms, drawn on a canvas of 48 by 48 pixels.

None of this is necessary, and that is what I like about it. A website is usually something you read and leave. This one now has a small animal in it that knows its way around and is glad when you come back.

[Visit the clearing](https://raskell.io/mascot/#play).
