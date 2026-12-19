---
name: lighthouse
description: Measure how fast raskell.io is and whether it got better or worse - run Lighthouse on the live site, save the numbers in the repository, compare them with earlier audits, and check the cache headers. Use when the user asks for a Lighthouse test, page speed, Core Web Vitals, a performance check or comparison, whether a speed change helped, what to make faster next, or about cache headers on raskell.io.
---

# Measuring raskell.io

The numbers live in `reports/lighthouse/`, one committed file per audit. The header of each task is its full
documentation; this skill is the order of work and how to read the result.

## 1. Before running

- Look at what is there: `mise run lighthouse-compare` (the last two) and `mise run lighthouse-compare --history /search/`
  (one page over time). When the question is only about the past, stop here.
- The audits measure this computer too. Check `uptime` and `ps -Ao %cpu,comm -r | head -5`: with a build, a video
  encode, or another audit running, wait or tell the user. Never stop a program that is not yours.
- The audit reads the live site. After a push, wait until the deploy is out, or it measures the old site.

## 2. Run

`mise run lighthouse --note "what changed since the last audit"`, in the background: it is 42 audits (seven pages,
phone and desktop, three runs each). It saves the file and prints the comparison with the audit before.

- One page while working on it: `mise run lighthouse --quick /search/`. Nothing is saved.
- A change that is not live yet: build, serve `public/`, and run
  `mise run lighthouse --site http://127.0.0.1:8000 --runs 3 /search/`. A local server has no compression, CDN, or
  Cloudflare headers, so compare only layout shift and script work with it, never load times, with the live numbers.

Audit before and after a speed change, each with a note. Once a month is enough otherwise.

## 3. Read it

- **Trust the marks, not the digits.** The comparison marks only changes larger than the usual variation. A score
  that moved by one or two points is noise. "uneven" means one run was an outlier: run that page again before
  drawing a conclusion.
- **Heed "careful".** Another version of Lighthouse, or a machine that measured much slower, can explain a change.
- **Desktop and phone both count.** Layout shift can show on one only: in December 2026 `/search/` had a CLS of 0.237 on
  desktop and 0 on the phone.
- **Name the cause from the page, not from the audit.** Lighthouse blames whatever loaded at the same time, often a
  font. Open the template and find what is inserted or resized. The full reports are in `.lighthouse/`.
- Good is LCP up to 2.5 s, CLS up to 0.1, TBT up to 200 ms. Beyond that, weigh the bytes a reader on a phone
  downloads over another point of score.
- Lighthouse does not see repeat visits: caching changes do not move the score. `cache-check` covers those.
- Lab numbers are not readers. Cloudflare Web Analytics has the field data; ask the user for it when it matters.

## 4. Cache headers

`static/_headers` lets browsers keep files for a year when every page links them with a version (`?h=` from
`get_url(cachebust=true)`, `?v=` for fonts). Everything else gets four hours from the zone's Browser Cache TTL.

- After a build: `mise run cache-check`. After a deploy that touched the rules: `mise run cache-check --live`.
- A new script, stylesheet, or folder of pictures that is always linked with a version gets a rule; one that is ever
  linked without does not. A wrong rule keeps an old file in readers' browsers for up to a year, and nothing on our
  side can take it back. The service workers never get one.
- The check reads HTML and CSS. A file that a script loads by a bare address is not seen: search the scripts for it.
- A replaced font file needs a higher `?v=` where it is linked.

## 5. Report

Say what got better or worse, with the numbers and the likely cause, then at most three things worth doing, the one
that helps readers most first. Give the saved file. Commit it only when asked; `reports/lighthouse/*.json` is committed,
`.lighthouse/` never is.
