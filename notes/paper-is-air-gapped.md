---
title: "Paper is air-gapped"
url: https://raskell.io/notes/paper-is-air-gapped/
author: Raffael Schneider
date: 2026-12-24
revisions:
  - date: 2026-12-24
    note: "Written after the Xerox meme came by on X."
description: "Xerox jumped 42 percent because companies print their critical records again. It reads like a joke, and I think they have a point."
tags: [applied-security, reliability, data-sovereignty, risk, external-memory]
---

# Paper is air-gapped

A meme came by on X yesterday:

![A meme. The text above the picture says: BREAKING: Xerox stock soars +42% as companies print critical records to guard against cyberattacks. Below it, a man with long white hair and dark armour looks down, unimpressed, at a sheet of parchment in his hands.](https://raskell.io/paper-is-air-gapped-meme.jpg)

Found on X, maker unknown. The still is from HBO's *House of the Dragon*.

I laughed, and then I looked it up. It is true, more or less. On Monday 21 December Xerox [closed 42.7 percent higher](https://www.techzine.com/news/devices/146788/xerox-stock-soars-on-interest-in-print-as-a-cyber-backup/), after a newspaper report that some companies are building paper archives again, because they fear attacks carried out with AI. The rest of the story is less heroic. The share closed at $1.07, and about 47 percent of the freely tradable shares were sold short, so part of the jump may be investors buying back in a hurry. Nobody has shown the new orders yet.

I still think the people at the printer have a point.

## A binder in a factory {#binder}

Keeping a copy off the grid is nothing new. It has been common practice for as long as there have been computers, and before computers it was simply called keeping records. What is funny is to arrive back there in 2026, with models that can read a whole archive in an afternoon.

The best case I know is Norsk Hydro, the Norwegian aluminium company. On 19 March 2019 ransomware took down its network, and the first warning at the main entrance [had to be written by hand](https://www.havtil.no/en/explore-technical-subjects2/technical-competence/features/2023/ransomware-taught-key-lessons/), *"because nobody could access a printer anymore."* At the plant in Lichtervelde, in Belgium, a sales manager had never quite trusted the IT system. Every Monday morning he printed out all the orders and put them in a ring binder. *"He became a hero, because the factory was more or less unaffected by the attack and could operate as normal"*, Hydro's head of communication says. Elsewhere in the company, people were emptying wastepaper baskets in search of customer data that somebody might have printed.

In 2025 the British cyber security agency, the NCSC, [asked companies](https://www.rapid7.com/blog/post/it-pen-paper-and-preparedness-what-the-uks-latest-cyber-guidance-really-means/) to keep their emergency plans offline or in print. A plan for the day the network is gone does not help much if it is stored on the network.

## What I would print {#print}

Paper cannot be encrypted by somebody on another continent. It needs no password, no update, and no supplier who still exists in ten years. It can also burn, get wet, and be read by anyone who opens the drawer, and nobody can search it. So I would not print everything. I would print what I need on the first day without a computer:

| Print | Why |
|---|---|
| Who to call: staff, customers, suppliers, the bank, the insurance | The address book is on the phone that no longer signs in |
| Open orders and unpaid invoices, once a week | This is the ring binder. It keeps the work going, and the money coming in |
| The recovery plan | It has to be readable when nothing else is |
| Recovery codes and the key to the backups, in a safe | An encrypted backup without its key is noise |

Everything else belongs on a disk that is unplugged after the copy. Paper is a poor place for a database. [qr-backup](https://hackaday.com/2024/09/12/back-up-your-data-on-paper-with-lots-of-qr-codes/), a small tool that prints files as pages of QR codes, stores about 3 KB on a page, and up to 130 KB if you print more densely. For a key that is plenty. [Paperback](https://github.com/cyphar/paperback) goes one step further: it prints the backup encrypted and splits the key over several sheets, which you give to different people. And if paper does not last long enough for you, there is [an older archive](https://raskell.io/notes/the-oldest-archive/).

## The way back {#back}

Printing is the easy half. One day somebody has to get the page back into a computer, and that is where I see a gap. A large company has a machine in the corridor that swallows a stack of paper and returns a searchable file. A carpenter with four employees has a phone.

The phone is almost enough. It has a good camera, and reading text from a photo is close to solved. What is missing is the routine around it: an app that prints the right five pages every Monday, puts a code on each so that it knows what it is looking at, and reads them back in when you hold the camera over them. Nobody at the carpenter's should have to know the word air gap.

I have been thinking about the same problem from another side. I would like to build a small device that photographs the pages of a physical book and turns them into text. [Anna's Archive is gone](https://raskell.io/notes/the-end-of-annas-archive/), and the books on my own shelf are still there. A page is a page, whether it comes from a novel or from a ring binder, and most of the machine would be the same. If I build it, I will write down how.

## References

- Techzine, [Xerox stock soars on interest in print as a cyber backup](https://www.techzine.com/news/devices/146788/xerox-stock-soars-on-interest-in-print-as-a-cyber-backup/), December 2026.
- Havtil, the Norwegian Ocean Industry Authority, [Ransomware taught key lessons](https://www.havtil.no/en/explore-technical-subjects2/technical-competence/features/2023/ransomware-taught-key-lessons/), 2023, on the attack on Norsk Hydro.
- Rapid7, [Pen, Paper, and Preparedness](https://www.rapid7.com/blog/post/it-pen-paper-and-preparedness-what-the-uks-latest-cyber-guidance-really-means/), on the NCSC's letter to companies, October 2025.
- Hackaday, [Back Up Your Data On Paper With Lots Of QR Codes](https://hackaday.com/2024/09/12/back-up-your-data-on-paper-with-lots-of-qr-codes/), September 2024.
- Aleksa Sarai, [paperback](https://github.com/cyphar/paperback), encrypted paper backups with a key split over several sheets.
