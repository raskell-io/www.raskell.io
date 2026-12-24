---
title: "The last sense to go digital"
url: https://raskell.io/notes/the-last-sense-to-go-digital/
author: Raffael Schneider
date: 2026-12-24
description: "A device that reads smells and one that emits them are two different problems. How close each one is at the end of 2026, and what I would build first."
tags: [olfaction, interfaces, robotics, forecasting]
---

# The last sense to go digital

I have argued for years that smell will be the last of the five senses we digitise. In [Smell is pattern recognition](https://raskell.io/notes/smell-is-pattern-recognition/) I gave the reason from the side of the brain. This note is about the device: what it would have to do, and how far along it is.

A camera and a screen are two inventions, and so are a microphone and a loudspeaker. Smell needs the same pair, a reader and a writer, and a format in between that both agree on.

| | Sight | Sound | Smell |
|---|---|---|---|
| Read | Camera | Microphone | Laboratory instruments; small sensor arrays for narrow tasks |
| Store | Three numbers per pixel | One pressure value per sample | No common format |
| Write | Screen | Loudspeaker | Cartridges with a handful of scents |
| Clear | The next frame | Silence | A fan, and patience |

## Reading {#read}

The laboratory version works. A gas chromatograph separates a smell into its molecules and a mass spectrometer helps to name them. What is missing is the version that fits in a phone.

The small version is the electronic nose, an array of gas sensors that each respond to many things. It does not list the molecules. It produces a pattern, and software learns which pattern means what, which is close to how a nose does it. It can be good at a narrow question it was trained on. It is not a general nose, and its sensors drift.

![A mixture of molecules reaches six gas sensors, which each give one reading. The six readings together are compared with stored patterns for hay, mint, and smoke. Mint matches.](https://raskell.io/figures/electronic-nose.svg)

*How an electronic nose works, in principle. No single sensor knows what it is smelling. The six readings together are compared with patterns it has learned.*

The recognition side has moved the most. In November 2026 Osmo told *MIT Technology Review* that its model had reached *"human-level olfactory intelligence"*, by which it means about as good as an average person at detecting smells and telling them apart. That is the company's claim. In the same article the smell scientist Avery Gilbert points out how heavily the work still leans on human sniffers, and Michael Schmuker says the sensors have to improve before industrial or medical use.

## Writing {#write}

People have tried to build the writer for much longer. In 1960 the film *Scent of Mystery* was shown in Smell-O-Vision, which sent 30 odours to the seats on cue from the film. In the balcony they arrived seconds late, with a hiss. In 1999 DigiScents announced the iSmell, a box of scented oils beside the computer. It raised 20 million dollars, by its founder's account, and was gone by the end of 2001. People who knew it still disagree about why: too hard to get through testing, no demand, or the residue that would linger.

The current devices are far better engineered and have the same shape. In 2026 a group at the Institute of Science Tokyo, with Rakuten, published a display worn with a VR headset that blends up to eight components at once. Osmo can compose and print a scent from a description, on a robot the article calls *"the size of a school bus"*.

Every one of these is a printer with a fixed set of inks. A screen gets away with three because the eye has three kinds of cones. A human nose has around 400 kinds of receptor, and I know of no short list of inks that would cover it.

![The eye has three kinds of cone and a screen has three colours. The nose has about 400 kinds of receptor, while a 2026 virtual reality scent display blends eight components and Smell-O-Vision in 1960 had 30 odours.](https://raskell.io/figures/receptors-and-inks.svg)

*One dot is one kind of receptor, or one ink. A device may not need 400 inks. How many it would need is not known.*

## Is there an RGB for smell? {#rgb}

This is the question I would watch, because there is a hint that the answer is not a flat no.

In 2020 a group around Noam Sobel at the Weizmann Institute published a measure that predicts how similar two mixtures smell. With it they made olfactory metamers: pairs of mixtures that share no molecule and still smell the same to people. Colour has metamers too, and they are why a screen works. It does not reproduce the light that came off the lemon. It sends different light that your eye cannot distinguish from it.

![Mixture A and mixture B contain entirely different molecules, drawn as different structures. Both lead to the same perceived smell.](https://raskell.io/figures/olfactory-metamers.svg)

*An olfactory metamer. The two mixtures have no molecule in common, and people smell the same thing. The molecules are drawn as symbols.*

So a smell writer may not need the original molecules, only some mixture that lands in the same place. That softens what I wrote in the earlier note, that an output device has to put the actual molecules into the air. It has to put molecules there, but perhaps not the same ones. How many inks it would take, I do not know.

## What makes it hard {#hard}

- **Smell has no off switch.** A pixel goes dark at once. A molecule stays in the room, the cartridge, and your coat.
- **It runs out.** A loudspeaker needs power. A scent device needs refills, and somebody has to sell them.
- **It is chemistry you inhale.** Every ink has to be safe, for people with allergies too.
- **You cannot look away.** Whoever sits beside you smells it as well.
- **There is no obvious reason to buy one.** Gilbert's verdict on the iSmell was that *"it wasn't really what people wanted."* This may be the hardest of the five.

## How close {#close}

These are guesses.

| Device | My guess |
|---|---|
| A nose for one narrow job (this crop, this spoilage, this counterfeit) | Has begun, and will spread quietly |
| A writer with a small set of scents, for headsets, museums, and training | Works now, stays a niche |
| A general reader in a phone | Not before the late 2030s |
| A general writer in a living room | After everything else on this list, if it comes at all |

## What I would build first {#first}

I would start with the reader, and take it outdoors. Plants under attack release different volatile compounds, so a disease can in principle be smelled. A 2022 review of the methods is sober about it: heat, humidity, soil and drifting sensors all change the signal, and most of the studies were done in a laboratory.

That is where this meets another interest of mine, physical AI and robots in agriculture, which my idea of growing [wasabi in the Jura](https://raskell.io/notes/wasabi-in-switzerland/) feeds. A small machine that passes the same plants every day, with a camera and a nose, does not need to know every smell in the world. It needs to know what this bed smelled like yesterday. A cheap sensor that drifts slowly might be good enough for that comparison. I have not tested it.

![A sensor reading, one point per day, rises slowly over three weeks as the sensor drifts, staying inside an expected band. Near the end it leaves the band quickly, which is the signal to look at that bed.](https://raskell.io/figures/sensor-drift.svg)

*Why yesterday helps. Drift is slow, so a sudden step stands out even when the absolute value means little. The curve is an illustration and not a measurement.*

<figure>
<a href="/images/unbuilt/scent-robot.avif"><img src="/images/unbuilt/scent-robot.avif" alt="Blueprint of a small four-wheeled robot on a stone path beside terraced wasabi beds. An arm holds an air intake above the leaves, and one plant gives off an amber plume among blue ones." width="1280" height="720" loading="lazy"></a>
<figcaption>The field version, imagined. The amber plant smells different from yesterday, and that is all the machine has to notice.</figcaption>
</figure>

The format in between needs people more than hardware: someone has to write down what things smell like, in words that others can use. That is [an encyclopaedia of smells](https://raskell.io/notes/an-encyclopaedia-of-smells/), and it is the part I could start on alone.

<figure>
<a href="/images/unbuilt/scent-device.avif"><img src="/images/unbuilt/scent-device.avif" alt="Blueprint cutaway of a desktop device. On the left, sensors read the air above a sprig of mint. On the right, a ring of glass vials feeds a nozzle that releases an amber mist." width="1280" height="720" loading="lazy"></a>
<figcaption>The reader and the writer in one box, imagined. It smells the mint on the left and plays it back on the right.</figcaption>
</figure>

## References

- Amit Katwala, "[This smell startup says its AI nose is as good as a human's](https://www.technologyreview.com/2026/11/18/1148816/smell-startup-osmo-ai-nose-good-as-humans/)", *MIT Technology Review*, 18 November 2026: Osmo's claim, the printing robot, Gilbert and Schmuker.
- A. Ravia, K. Snitz, et al., "A measure of smell enables the creation of olfactory metamers", *Nature* 588 (2020), [doi:10.1038/s41586-020-2891-7](https://doi.org/10.1038/s41586-020-2891-7); read in the abstract.
- Institute of Science Tokyo, "[When smell meets virtual reality](https://www.eurekalert.org/news-releases/1122127)", 31 March 2026, on the eight-channel display in *IEEE Sensors Journal*.
- Zachary Crockett, "[The failed quest to bring smells to the internet](https://thehustle.co/the-failed-quest-to-bring-smells-to-the-internet)", *The Hustle*, on DigiScents, with Gilbert's verdict.
- Wikipedia, [Smell-O-Vision](https://en.wikipedia.org/wiki/Smell-O-Vision), on 1960, and [Olfactory receptor](https://en.wikipedia.org/wiki/Olfactory_receptor), on the number of human receptor genes.
- S. MacDougall, F. Bayansal, A. Ahmadi, "Emerging Methods of Monitoring Volatile Organic Compounds for Detection of Plant Pests and Disease", *Biosensors* 12 (2022), [doi:10.3390/bios12040239](https://doi.org/10.3390/bios12040239).
- A. Cellini et al., "Potential Applications and Limitations of Electronic Nose Devices for Plant Disease Diagnosis", *Sensors* 17 (2017), [doi:10.3390/s17112596](https://doi.org/10.3390/s17112596); read in the abstract.
