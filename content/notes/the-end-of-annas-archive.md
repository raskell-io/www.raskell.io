+++
title = "The End of Anna's Archive"
date = 2026-12-23
description = "Anna's Archive has been offline since 16 December 2026. A note to remember it, and what the record says about AI labs and shadow libraries."

[taxonomies]
tags = ["training-data", "intellectual-property", "commons", "anthropic", "openai", "meta-platforms"]

[extra]
author = "Raffael"
people = ["Aaron Swartz"]
+++

I learned today that Anna's Archive is gone. The largest of the shadow libraries, a search engine for tens of millions of books and papers, most of them copied without permission, [went offline on 16 December](https://torrentfreak.com/annas-archive-shuts-down-following-apparent-enforcement-action/). Its remaining addresses show only a farewell:

{% <quote source="Anna and the team, farewell page on annas-archive.pk, read on 23 December 2026"> %}
Due to what appears to be an enforcement action, we are locked out of our servers. The volunteering team is fine, but without our servers or access to the data, we are unable to continue operations. This will likely be the end of Anna's Archive.
{% </quote> %}

Nobody has publicly claimed the action so far. It follows two default judgments in New York this year, [322 million dollars for Spotify and the record labels and 19.5 million for thirteen publishers](https://www.heise.de/en/news/Shadow-library-Anna-s-Archive-loses-servers-and-shuts-down-11563855.html), but whether either led to the lockout is not known.

I used the site a lot. I am a Swiss citizen and I live in Switzerland, where [downloading a protected work for private use is permitted](https://www.ige.ch/en/intellectual-property/counterfeiting-and-piracy/what-does-the-law-say). The Federal Supreme Court [said in 2019](http://relevancy.bger.ch/php/clir/http/index.php?highlight_docid=atf%3A%2F%2F145-III-72%3Ade&lang=de&type=show_document) that this holds even when the copy was put online unlawfully. The rule covers the reader, not the library: uploading stays prohibited, and software is excluded.

The law is one thing, and what I believe is another. I believe in the freedom of information. When knowledge is free to access, more people can learn, check, and build on it, and to me that good outweighs the benefits of copyright. This is my opinion, and I know that many authors see it differently.

A personal hero of mine is {{ <portrait name="Aaron Swartz" /> }}Aaron Swartz. He helped to write RSS and Markdown, and this note is written in one and goes out over the other. In July 2008 he put the same belief more sharply than I would, in his [Guerilla Open Access Manifesto](https://archive.org/stream/GuerillaOpenAccessManifesto/Goamjuly2008_djvu.txt): *"Information is power. But like all power, there are those who want to keep it for themselves."* Three years later he was [charged in the United States](https://www.justice.gov/archive/usao/ma/news/2011/July/SwartzAaronPR.html) over the download of more than four million documents from JSTOR, an archive of academic journals, and faced up to 35 years in prison. He [died by suicide on 11 January 2013](https://en.wikipedia.org/wiki/Aaron_Swartz), at 26, before the case came to trial.

A few hours ago I published [a thank you note to Anthropic](@/notes/thank-you-anthropic.md). I still mean it, and I am still not hating on anyone. But it makes this news all the more interesting, because the labs whose models I use every day learned from libraries like this one.

## What is on the record

How well that is documented differs from company to company.

| Company | What the record says | Where it stands |
|---|---|---|
| Anthropic | Downloaded at least five million books from LibGen in 2021 and at least two million from the Pirate Library Mirror in 2022 | [Court order, June 2025](https://storage.courtlistener.com/recap/gov.uscourts.cand.434709/gov.uscourts.cand.434709.231.0_4.pdf); a settlement of 1.5 billion dollars, [approved in July 2026](https://www.courthousenews.com/wp-content/uploads/2026/07/order-anthropic-authors.pdf) |
| OpenAI | An employee downloaded pirated books from LibGen in 2018; two datasets, Books1 and Books2, were deleted in 2022 | [Called undisputed in a court order, November 2025](https://www.nysd.uscourts.gov/sites/default/files/2026-01/25md3143%20-%2011.24.25%20Order%20re%20ECF%20Nos.%20413,%20428,%20479,%20504,%20615.pdf) |
| Meta | Used BitTorrent to download data from Anna's Archive, at least 81.7 terabytes by the authors' count | [Admitted by Meta](https://torrentfreak.com/annas-archive-shuts-down-following-apparent-enforcement-action/); the figure is from [the authors' court filing](https://torrentfreak.com/meta-torrented-over-81-tb-of-data-through-annas-archive-despite-few-seeders-250206/) |
| Nvidia | Asked Anna's Archive for access to its collection | [The authors' court filing](https://www.pcgamesn.com/nvidia/ai-pirated-books) |
| Google | Trained on a web crawl, C4, that contains books from pirate sites, a Z-Library address among them | [The publishers' complaint, July 2026](https://publishers.org/wp-content/uploads/2026/07/Hachette-v.-Google-Dkt.-1-Complaint2.pdf) |
| DeepSeek | Used 860,000 English and 180,000 Chinese e-books from Anna's Archive for a vision model | [Its own paper, 2024](https://arxiv.org/abs/2403.05525) |

The first two rows come from judges, DeepSeek's from its own paper, and Meta's from Meta, except for the figure. The Nvidia and Google rows are what the people suing them say. The Google row is also a different kind of claim: pirated pages swept up in a crawl, not a library fetched on purpose.

One name in the first row matters here. The farewell page lists the chain of addresses that vouch for each other, and the chain begins with pilimi.org. That is the Pirate Library Mirror, the project Anna's Archive grew out of, and the one Anthropic copied in July 2022, months before the archive opened.

The judge in that case separated two things: training on the books was fair use, and building a library out of pirated copies was not. I wrote more about that line, and about why the labs took the risk, in [The bottleneck is data](@/articles/the-bottleneck-is-data-and-europe-is-sitting-on-it.md).

## What stays

The farewell says that most of the data has been backed up *"by volunteers and a small number of companies"*. It does not name the companies.

So the library closes to its readers, while what the models learned from shelves like these stays in the models. The authors were not asked in either case, and I can see why they went to court. But if I had to choose who should have kept the access, I would have started with the readers.

This note is here to remember the day.

## References

- Portrait from Wikimedia Commons, cropped and toned: [Aaron Swartz](https://commons.wikimedia.org/wiki/File:Aaron_Swartz_Headshot_2007.jpg) (Aaron Swartz, public domain).
