+++
title = "The most from the least"
date = 2026-12-12
description = "The demoscene taught me my first C: plasma effects, fractals, and the art of the biggest picture from the fewest bytes, a thread that runs on to compression and ML."
draft = true

[taxonomies]
tags = ["demoscene", "fractals", "compression", "creativity", "machine-learning", "internet-culture"]

[extra]
author = "Raffael"

[[extra.revisions]]
date = 2026-12-12
note = "Written: the demoscene, the plasma effect and the plasma fractal, size-limited intros, and the line to compression and machine learning."
+++

I have never been to a demoparty. But the first C programs I ever ran were demo effects, and most of them were not mine. It was the early 2000s, on Debian. I found code that sceners had written, on a website I visited constantly and whose name I no longer remember, compiled it, and then did the only thing I could do at the time: I changed the starting values and watched what happened. A different divisor, a different palette, a second wave on top of the first, and the screen did something new. I wanted to see how much I could get out of a few lines I barely understood, and I think that question has stayed with me ever since. I could not name the demos now, though I would know them the moment I saw them again.

## What the demoscene is {#scene}

The demoscene is a computer art subculture that makes demos: audiovisual pieces that are not videos but programs, computing every frame and every note in real time. It grew out of crack intros, the animated signatures that people who cracked games for the Commodore 64, the ZX Spectrum, and later the Amiga put in front of the games they had cracked. The intros became a competition of their own, the competition moved to parties where groups showed their work on a big screen, and the art outgrew its origins. In 2020 Finland added its demoscene to its national inventory of intangible cultural heritage, the first digital subculture on such a list.

The part that fascinates me most is the size limit. Besides demos of any size, parties run intro competitions with a hard cap on the size of the program: 64k intros must fit in 65,536 bytes, 4k intros in 4,096. A 4k intro is smaller than most emails, and it plays minutes of moving pictures and music. Nothing is stored. Everything is generated.

## The plasma {#plasma}

The plasma was one of the effects I played with most. It is a field of colour that flows and boils like something alive, and it is made of almost nothing: add a few sine waves over the x and y coordinates, let one of them move with time, and turn the sum into a colour from a palette.

Written down, a plasma is a field over the screen: for every pixel at (<em>x</em>, <em>y</em>) and every moment <em>t</em>, a sum of <em>n</em> waves,

<p class="formula"><em>P</em>(<em>x</em>, <em>y</em>, <em>t</em>) = <span class="formula__big">&Sigma;</span><sub><em>i</em>=1</sub><sup><em>n</em></sup> sin(<em>f<sub>i</sub></em>(<em>x</em>, <em>y</em>) + <em>&omega;<sub>i</sub></em> <em>t</em>)</p>

where each <em>f<sub>i</sub></em> is a simple function of position: a line, a diagonal, or the distance from a point. Because every sine lies between &minus;1 and 1, the sum lies between &minus;<em>n</em> and <em>n</em>. The picture is that number seen through a palette, a list of colours that wraps around:

<p class="formula">colour(<em>x</em>, <em>y</em>, <em>t</em>) = palette[ &lfloor;<em>k</em> &middot; (<em>P</em> + <em>n</em>)&rfloor; mod 256 ]</p>

The version I played with has four waves, two along the axes, one along the diagonal that moves with time, and one in rings around the corner of the screen:

<p class="formula"><em>P</em> = sin(<em>x</em>/16) + sin(<em>y</em>/8) + sin((<em>x</em> + <em>y</em> + <em>t</em>)/16) + sin(&radic;(<em>x</em>&sup2; + <em>y</em>&sup2;)/8)</p>

and with <em>n</em> = 4 and <em>k</em> = 32 the values from &minus;4 to 4 spread over all 256 colours. In C it looks roughly like this:

```c
for (int y = 0; y < HEIGHT; y++) {
    for (int x = 0; x < WIDTH; x++) {
        double v = sin(x / 16.0)
                 + sin(y / 8.0)
                 + sin((x + y + t) / 16.0)
                 + sin(sqrt(x * x + y * y) / 8.0);
        screen[y][x] = palette[(int)((v + 4.0) * 32.0) & 255];
    }
}
```

The numbers 16.0 and 8.0 are the dials. Change them and the waves stretch or tighten; change the palette and the same field becomes fire, water, or a neon sky. That was my whole method, and it taught me more about what code can do than any textbook did then.

Here it is running: the same four waves, on a grid of 320 pixels scaled up without smoothing, the way it looked on a VGA screen, with the palette cycling through the site's colours.

{{ demo_fx(fx="sine", label="A plasma of flowing teal, gold, and dark bands, drawn live in low resolution", caption="The classic plasma: four sine waves added up and turned into a colour. A shader of about a dozen lines; adapted from the effects on [arcanist.sh](https://arcanist.sh).") }}

## Fractals {#fractals}

There is a second plasma, and it is the bridge to fractals. The *plasma fractal*, also called the diamond-square algorithm or random midpoint displacement, starts with the four corners of a square, sets the middle to their average plus a random amount, does the same for the edges, and repeats at every smaller scale, each time with less randomness. The result looks like the demo plasma, but Wikipedia is careful to say that the technical basis of the two is completely different. The sine plasma is smooth and periodic. The fractal plasma is self-similar: zoom in and the same kind of roughness appears again, which is why it became a standard way to generate terrain and clouds.

The next screen is a plasma that is a fractal. It is not the diamond-square algorithm but its smooth cousin, fractal noise: the same noise added at half the size and half the strength, six times over, and then fed back into itself so that it folds like silk.

{{ demo_fx(fx="silk", label="Soft folds of teal and gold that drift and fold into each other, drawn live", caption="Fractal noise warped through itself: six octaves of the same noise, each half the size of the last, so the roughness repeats at every scale.") }}

And the most famous fractal of all, a Julia set, whose one parameter travels along the edge of the Mandelbrot set so that the shape never settles. The whole picture is one line of arithmetic, *z* squared plus *c*, repeated up to 128 times for each pixel.

{{ demo_fx(fx="julia", label="A Julia set, a lacy fractal shape in teal and gold on a dark ground, slowly turning and changing shape", caption="A Julia set: *z* becomes *z*² + *c*, over and over, and the colour says how quickly each point escapes.") }}

I think fractals and the demoscene belong together for one reason: both get endless detail out of a short rule. A few lines describe a coastline at every scale, or a mountain range, or a cloud. It is the idea I have carried longest, the one in [Everything is a fractal](@/notes/everything-is-a-fractal.md), and I suspect the demo effects were where I first felt it, long before I could say it.

## The most impact from the least code {#least}

What the scene prizes is impact per byte. The most famous example outside it is *.kkrieger*, a first-person shooter by the German group .theprodukkt that won the 96k game competition at Breakpoint in April 2004. The whole game, with its levels, textures, and sounds, fits in 97,280 bytes, because none of it is stored: it is all generated from code when the game starts. Its makers built their own tools for this procedural generation, and their own executable compressor, kkrunchy, to squeeze the program itself.

That last step is where the demoscene meets a second subculture I have always watched with fascination: data compression. Compression people compete too. The Hutter Prize, announced by Marcus Hutter in 2006, pays for every improvement in compressing a snapshot of Wikipedia without loss: first 100 MB of it, since 2020 a full gigabyte, with a prize fund of 500,000 euros. Its reasoning is that a program that compresses text better must predict it better, and that predicting well is a form of intelligence. The demoscener asks how much picture fits in a few kilobytes; the compression enthusiast asks how few bytes a body of knowledge really needs. It is the same question asked from the other end.

## From the scene to the leaderboards {#ml}

And the line goes on. I see the same instinct in the data scientists who came next, and in the machine learning people after them, the ones on Kaggle and Hugging Face: squeeze the most signal from the least, find the short description that explains the data, beat the leaderboard by a fraction of a percent. A trained model is, in a real sense, a compressed dataset, which is the argument of [Intelligence is compression](@/notes/intelligence-is-compression.md). This is my reading, not a history: I do not claim that one community grew out of the other. But the demoscener tuning a 4k intro, the compressor tuning a context model, and the Kaggler tuning a model for one more decimal point look to me like the same kind of person, in different decades, with the same love for doing more with less.

## References

- Wikipedia, [Demoscene](https://en.wikipedia.org/wiki/Demoscene): the origin in crack intros, demoparties, and Finland's listing in 2020 as the first digital subculture on an intangible heritage list; [Crack intro](https://en.wikipedia.org/wiki/Crack_intro); [64k intro](https://en.wikipedia.org/wiki/64k_intro): the 64k and 4k limits.
- Wikipedia, [Plasma effect](https://en.wikipedia.org/wiki/Plasma_effect): sine waves over x and y, and the difference from the plasma fractal; [Diamond-square algorithm](https://en.wikipedia.org/wiki/Diamond-square_algorithm): also called the plasma fractal, random midpoint displacement, and its use for terrain.
- Wikipedia, [.kkrieger](https://en.wikipedia.org/wiki/.kkrieger): .theprodukkt, first place in the 96k game competition at Breakpoint 2004, 97,280 bytes, procedural generation; Howard Wen, [Interview: Frugal Fragging with .kkrieger](https://www.gamedeveloper.com/design/interview-frugal-fragging-with-i-kkrieger-i-), Game Developer.
- Marcus Hutter, [500'000€ Prize for Compressing Human Knowledge](https://www.hutter1.net/prize/index.htm) and its [FAQ](https://www.hutter1.net/prize/hfaq.htm); Wikipedia, [Hutter Prize](https://en.wikipedia.org/wiki/Hutter_Prize): announced in 2006 with enwik8, expanded in 2020 to enwik9 and 500,000 euros.
