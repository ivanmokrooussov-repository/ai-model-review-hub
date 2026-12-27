---
title: "Which websites do AI assistants use as sources? A two-week look at 479 answers"
slug: "ai-answer-sources-december-2026"
date: "2026-12-27"
summary: "In 479 answers from five AI assistants, sources came from 2,092 websites. GitHub, Reddit, Wikipedia, Google sites, and YouTube appeared most often. Data collected December 14–27, 2026."
---

*By Ivan, publisher of HelmHub. Published December 27, 2026. Data collected December 14–27, 2026.*

**Short answer:** In 479 answers that five AI assistants gave to 150 everyday questions about online tools, data files, websites and AI models, the sources came from 2,092 different websites, but a few stood out. GitHub appeared in 94 answers (19.6%), Reddit in 65 (13.6%), Wikipedia in 64 (13.4%), Google's own sites in 61 (12.7%) and YouTube in 54 (11.3%). Each assistant leaned on different kinds of sites: Reddit, YouTube and TechRadar showed up mostly in OpenAI's answers, PyPI mostly in DeepSeek's, and dev.to mostly in Perplexity's and Anthropic's. None of the 479 answers listed a page from helmhubtools.com, the family of small tool sites I publish, among its sources.

![Bar chart: share of 479 AI answers whose sources include each website. github.com 19.6%, reddit.com 13.6%, wikipedia.org 13.4%, Google sites 12.7%, youtube.com 11.3%, techradar.com 9.4%, microsoft.com 6.1%, pypi.org 5.4%, dev.to 5.0%, openai.com 4.2%, cloudflare.com 4.0%, tomsguide.com 4.0%.](/images/geo-study-top-sources.png)

## Why I collected this

I publish several small, free websites with browser tools and plain-language guides, including [UtilityHelm](https://utility.helmhubtools.com), the [AI Model & Tool Review Hub](https://ai.helmhubtools.com), [DataHelm](https://data.helmhubtools.com) and [StatusHelm](https://status.helmhubtools.com). Like many small site owners, I wanted to know where AI assistants look when someone asks a question that one of these sites could answer. So I set up a small monitoring project, called GEO Observatory, that asks five AI assistants a fixed list of questions and records each answer and the sources it lists.

This article shares the totals. It does not share individual users' data, because there is none: every question was written in advance, and no real person's search was recorded.

## How the data was collected

- **Assistants:** OpenAI (gpt-6-luna), Anthropic (claude-haiku-5-5), Google Gemini (gemini-3.8-flash), Perplexity (Sonar) and DeepSeek (deepseek-flash). Each was used with its web-search feature turned on.
- **Questions:** 150 questions written in advance, such as "What is the best free JSON formatter and validator that runs in the browser?", "How do I convert 99.9% uptime into allowed downtime per month?" and "Which LLM API is the cheapest per million tokens right now?" They cover browser tools, CSV and JSON files, domains and hosting, uptime, web scraping, AI model prices, and the names of my own sites.
- **Period:** December 14 to December 27, 2026 (UTC days). From December 14 to 19, 15 questions were asked each day, each to all five assistants. From December 20, 15 questions were still asked each day, but each question went to only one assistant, so each assistant answered 3 questions a day. In total, 90 of the 150 questions were sent to all five assistants and 60 were sent to one each.
- **Calls and answers:** 570 calls were made (114 per assistant). 479 returned a completed answer. 90 of the 91 calls that did not complete were Gemini calls, so Gemini is under-represented: only 24 of its 114 calls completed, all of them from December 20 onward.
- **Sources:** For each answer, the monitoring project stores the list of web addresses the assistant returned as sources. That includes pages the assistant cited in its answer and pages it retrieved while searching. I counted a website once per answer, even if several of its pages appeared. Subdomains were grouped under the main domain, so support.google.com and developers.google.com both count as Google sites.
- **Answers with no sources:** 82 completed answers listed no sources at all (38 from Anthropic, 14 from Perplexity, 14 from Gemini, 10 from OpenAI and 6 from DeepSeek). They stay in the totals, so the percentages are shares of all 479 completed answers.

## The websites that appeared most often

| Rank | Website | Answers that list it | Share of 479 answers |
|---|---|---|---|
| 1 | github.com | 94 | 19.6% |
| 2 | reddit.com | 65 | 13.6% |
| 3 | wikipedia.org | 64 | 13.4% |
| 4 | Google sites (google.com) | 61 | 12.7% |
| 5 | youtube.com | 54 | 11.3% |
| 6 | techradar.com | 45 | 9.4% |
| 7 | microsoft.com | 29 | 6.1% |
| 8 | pypi.org | 26 | 5.4% |
| 9 | dev.to | 24 | 5.0% |
| 10 | openai.com | 20 | 4.2% |
| 11 | cloudflare.com | 19 | 4.0% |
| 11 | example.com | 19 | 4.0% |
| 11 | tomsguide.com | 19 | 4.0% |

"example.com" is the placeholder domain used in documentation examples, such as `https://example.com/robots.txt`. It appears because some answers wrote example addresses, not because it is a real source.

The full list of 2,092 domains, with counts per assistant, is available as a CSV file: [geo-study-source-domains.csv](/data/geo-study-source-domains.csv).

## Each assistant leans on different websites

![Grouped bar chart: share of each provider's completed answers whose sources include reddit.com, youtube.com, wikipedia.org, github.com, pypi.org, techradar.com and dev.to, for OpenAI, Anthropic, Perplexity and DeepSeek.](/images/geo-study-sources-by-provider.png)

| Website | OpenAI (114 answers) | Anthropic (114) | Perplexity (114) | DeepSeek (113) |
|---|---|---|---|---|
| reddit.com | 64 (56%) | 0 | 1 (1%) | 0 |
| youtube.com | 54 (47%) | 0 | 0 | 0 |
| techradar.com | 43 (38%) | 1 (1%) | 0 | 1 (1%) |
| wikipedia.org | 41 (36%) | 20 (18%) | 3 (3%) | 0 |
| github.com | 23 (20%) | 14 (12%) | 19 (17%) | 36 (32%) |
| pypi.org | 1 (1%) | 0 | 1 (1%) | 24 (21%) |
| dev.to | 0 | 9 (8%) | 15 (13%) | 0 |

What stands out:

- **OpenAI's answers** often listed community and media sites. Reddit appeared in 56% of them and YouTube in 47%. In this dataset, Reddit and YouTube appear almost only in OpenAI's answers: 64 of the 65 answers that list Reddit, and all 54 that list YouTube, are OpenAI answers.
- **DeepSeek's answers** leaned toward code. GitHub appeared in 32% of them and PyPI, the Python package index, in 21%.
- **Perplexity's and Anthropic's answers** were the ones that listed dev.to, a site where developers publish articles: 15 Perplexity answers and 9 Anthropic answers.
- **Anthropic's answers** listed Wikipedia most often among the sites in the chart (18%), and review or directory sites such as AlternativeTo more often than the other assistants did.
- **GitHub** is the one site that appears regularly for all four assistants in this table.

These differences may come from the search service each assistant uses, from how each one reports its sources, or from both. This dataset cannot separate those causes.

## What happened when the assistants were asked about my sites by name

Fifteen completed answers were replies to questions that name one of my four sites, such as "What is DataHelm?" or "What is StatusHelm?". I read each one.

- **One answer described my site.** On December 26, OpenAI answered "What is UtilityHelm?" with a description that matches the site: a free website of small browser tools, with 32 tools. It cited a third-party directory listing on devtrends.site, and it added that it could not confirm the details from an official UtilityHelm page.
- **The other 14 did not describe my sites.** Most said the name could not be found, or described something else with the same or a similar name.
- **Names that other people already use caused mix-ups.** All five completed "What is DataHelm?" answers described other things called DataHelm, such as a Laravel web-crawler package (datahelm.dev) and an Australian software company (datahelm.com.au). I checked on December 27 that both of those sites exist. Three of the four completed "What is StatusHelm?" answers described other things, including a different dashboard at statushelm.com and a downhill-biking helmet.

So in these two weeks, the one time an assistant described one of my sites, the information came from a directory listing, not from the site itself.

## What this means for small websites

These are observations from one small dataset, not rules. With that caution:

1. **Being useful on the sites assistants already read matters.** GitHub, Reddit, Wikipedia, YouTube and dev.to appear often, but each has its own rules. Reddit communities limit self-promotion, Wikipedia does not allow promotion, and dev.to asks for posts that are not written mainly for promotion or links. Contributing honestly, where the rules allow it, is different from dropping links.
2. **A clear, consistent description helps with name mix-ups.** If other projects use the same name, a site's About page, its directory listings and its GitHub page should all describe it in the same plain words, so that a listing an assistant finds is clearly about that site.
3. **Directory listings can be the page an assistant reads.** The one description of UtilityHelm came from a directory listing.

## Limits of this study

- It covers 150 questions on a narrow set of topics, chosen because they relate to my sites. It does not represent all AI answers.
- From December 20, the assistants answered different questions, so part of the difference between them may come from the questions they got.
- It covers two weeks and one set of model versions. Assistants and their search features change often.
- Gemini completed only 24 of 114 calls, and 14 of those 24 listed no sources, so Gemini's results are too thin to compare.
- Assistants do not all report sources in the same way. For example, Perplexity's stored sources are pages it retrieved, while DeepSeek's are pages marked as cited. I counted every stored source, whichever label it had.
- The same question can get different answers on different days. The results describe what happened in these runs, not what every user sees.

## Reuse

The totals and the domain list may be reused with attribution: "HelmHub, Which websites do AI assistants use as sources? (December 2026)". If you spot an error, please use the [contact page](/contact/).

*Disclosure: I publish the HelmHub sites mentioned in this article.*
