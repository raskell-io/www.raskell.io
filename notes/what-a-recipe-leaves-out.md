---
title: "What a recipe leaves out"
url: https://raskell.io/notes/what-a-recipe-leaves-out/
author: Raffael Schneider
date: 2026-12-24
description: "Programmers explain programs with recipes. I think recipes need more of what engineers write down, and engineers could learn something from cooks."
tags: [food, tacit-knowledge, legibility, observability, provenance]
---

# What a recipe leaves out

Recipes are how we explain programs to people who do not program. The ingredients are the input, the steps are the code, the dish is the output. I have heard it many times, and I have always felt that the comparison only went one way. Programming borrowed the recipe, and home cooking got little back.

A coworker helped me to sharpen the idea. He cooks for his family, and at the moment he is into baking sourdough bread. One of my aunts says similar things, and she comes from the professional side: she worked for a long time as a pastry chef in high-end kitchens, mostly in Austria. She is retired now, and still cooks and bakes.

The usual recipe is a list of ingredients and a list of steps. As a specification, that is thin. It leaves out most of what decides whether the dish works.

## What I would add {#add}

Take one line that could be in any cookbook: *"Put the steak in a hot pan and fry until brown."*

| What is missing | The question it leaves open | What the recipe could say |
|---|---|---|
| The material | Which cut, how thick, from where, how old, in what state? | Sirloin, 3 cm, patted dry, one hour out of the fridge |
| The surroundings | Where was this cooked, and in what air? | A kitchen in Basel, 260 m above the sea, 21 °C |
| The physical condition | How hot is hot? | A drop of water skitters across the pan instead of boiling away |
| The reaction | What is supposed to happen? | Maillard browning, which gets going at about 140 °C |
| The result | What should it taste like? | Roasted and savoury, a salty crust, no bitterness |

The rows depend on each other, and that is what I like about them. Once the reaction has a name, the rest of the step explains itself. Browning needs a surface well above 100 °C, and a wet surface stays near 100 °C until its water has boiled off. So *"pat it dry"* stops being a ritual and becomes a condition. If the steak comes out grey, you know where to look.

The drop of water is a measurement too. It skitters because it floats on its own steam, which starts at a pan temperature of roughly 193 °C. It is called the Leidenfrost effect, and it needs no thermometer.

## The kitchen is an input {#kitchen}

Air pressure sounds like pedantry until you cook on a mountain. Water boils at 100 °C at sea level and at about 95 °C at 1,500 metres, so everything simmered there takes longer. Drier air also pulls moisture out of food faster. A recipe that says "boil for ten minutes" was written somewhere, and it rarely says where.

Bakers already deal with this. They aim for a dough temperature, and the water is whatever gets them there. With sourdough, the starter goes into the sum as well:

```text
  4 × target dough    300 °F  (4 × 75)
− flour                68
− room                 68
− starter              71
− mixer friction       26
= water                67 °F  (19 °C)
```

On a colder day the same bread needs warmer water. The recipe does not give the water temperature. It gives the target and the way to calculate it, and it works in a kitchen the author has never seen.

## Where engineering did reach the food {#factories}

I wanted to write that engineering never managed to inform cooking. That is not true. It informed the factories.

Industrial batch production has a standard for recipes, ISA-88, and it keeps four kinds apart. A general recipe describes the product without naming a site or equipment. A site recipe adapts it to a place, a master recipe to the equipment, and a control recipe makes one single batch. That is my complaint about the missing kitchen, answered in 1995, for chemical plants among others.

Food safety took the same route. HACCP, the system behind much of today's food production, came out of the work of Pillsbury, NASA, and the US Army on food for astronauts. It borrowed from the way engineers looked for points of failure in weapons and spacecraft.

Some of it reached cooks. *Modernist Cuisine* prints what its authors call *"parametric recipes"*: tables of ratios, with suggested variables, in place of one fixed list. Cooklang lets you write a recipe as plain text that software can read.

The recipe most of us find online is still ingredients and steps. The vocabulary that websites use to describe recipes to search engines, schema.org, has fields for cooking time, method, cuisine, and yield. It has none for the state of an ingredient, the temperature of a pan, or the way the dish should taste.

## What engineers could learn {#engineers}

It goes the other way as well.

- **Wait for a condition, not for a time.** *"Until golden"* is a better instruction than *"eight minutes"*, because it survives a different stove. Software is full of eight minutes: a script that sleeps for thirty seconds and hopes the database is up. A readiness check is the cook's version.
- **Taste while you cook.** A cook checks at every step, when the dish can still be saved. Many teams look closely only at the end, when it is served.
- **Know your ingredients.** A tomato in August and one in February have the same name, and a cook treats them differently. We tend to trust the name and the version number, and look at the data only after something breaks.
- **Say how it should taste.** Our specifications say what a system must do and rarely what it should be like to use. A cook would start there.

## Precision is not enough {#precision}

There is a good argument against all this. In *The Craftsman*, Richard Sennett compares several ways of writing down the same kind of chicken dish. The exact one, all verbs and correct anatomy, is of little use to anyone who cannot already do it. He calls this *"dead denotation"*, and he finds it in software manuals too.

I agree with him, and it is why I would not replace *"until it smells of hazelnuts"* with a number. I would write both. The number lets you repeat the dish and find the mistake. The smell tells you, at the stove, that you are there. And a weeknight soup needs neither.

I plan to put a few recipes of my own on this site. They will have to say where they were cooked, what the ingredients were like, what should be happening in the pan, and how it should taste.

## References

- [Maillard reaction](https://en.wikipedia.org/wiki/Maillard_reaction) and [Leidenfrost effect](https://en.wikipedia.org/wiki/Leidenfrost_effect), Wikipedia, for the two temperatures.
- Colorado State University Extension, [High elevation food preparation](https://extension.colostate.edu/resource/high-elevation-food-preparation/), for boiling points and dry air.
- King Arthur Baking, [Dough temperature](https://www.kingarthurbaking.com/pro/reference/dough-temperature), for the formula and the example, which it gives for any dough with a preferment.
- [ISA-88](https://en.wikipedia.org/wiki/ISA-88), Wikipedia, and US patent [6,834,370](https://patents.google.com/patent/US6834370B1/en), which quotes the standard's definitions of the four recipes.
- NASA Spinoff, [on HACCP and the Apollo programme](https://spinoff.nasa.gov/node/11346), and [HACCP](https://en.wikipedia.org/wiki/Hazard_analysis_and_critical_control_points), Wikipedia.
- *Modernist Cuisine*, [Inside the lab: trials and variables](https://modernistcuisine.com/mc/inside-the-lab-with-the-modernist-cuisine-kitchen-team-trials-and-variables).
- [Cooklang specification](https://cooklang.org/docs/spec/) and [schema.org Recipe](https://schema.org/Recipe).
- Richard Sennett, *The Craftsman* (2008), chapter 6, "Expressive Instructions".
