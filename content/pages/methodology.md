---
title: "Methodology"
description: "How API prices and free-tier facts are gathered, checked, dated, and published as a downloadable dataset."
---

This page is the dataset and AI-content disclosure for AI Model & Tool Review Hub. Read it with the [affiliate disclosure](/affiliate-disclosure/).

## Official sources come first

Plan names, free-tier limits, and API prices are taken from the provider's own pricing page, help center, model page, or API documentation. Each figure on the [API cost table](/api-pricing/) and [free-tier table](/free-tiers/) links to the page it was copied from. The current dataset was checked on December 27, 2026.

If a number on this site disagrees with the vendor's current page, trust the vendor page. Then write to [hello@helmhubtools.com](mailto:hello@helmhubtools.com) so the figure can be corrected.

## How the price dataset is built

1. Open the official pricing or model page for the exact SKU.
2. Copy the standard paid list rate in USD per 1 million tokens. Record cached-input and batch rates only when that page publishes them.
3. Record the source URL and the check date on the row.
4. Leave a field blank when the provider does not publish that number. Do not borrow a sibling model's price.
5. Compute monthly examples with the published formula. Those totals are arithmetic, not vendor quotes.
6. Publish the same rows as HTML, [JSON](/data/api-pricing.json), and [CSV](/data/api-pricing.csv).

The default calculator workload is 1,000 requests, 1,500 input tokens, and 500 output tokens, with no cache. Cache and batch examples are labeled as such.

The dataset does not include taxes, tool or search fees, regional premiums unless noted, hidden reasoning tokens, cache-write charges, or enterprise discounts.

## What "checked" means

A checked date means the official page was read on that day and the published number matched the figure on this site. A page is not marked checked merely because the rest of the site was updated.

Deprecated OpenAI models that no longer appear on the flagship pricing table are read from the official model page and the deprecations page.

## AI-assisted editorial work

AI tools are used while producing the site. That covers two jobs, kept separate:

- **Drafting.** An assistant helps outline and draft a page. The prices and plan limits are then checked against the linked sources.
- **No undocumented tests.** This site does not publish writing-test results unless the page names the tasks, the date, and what was actually run. The email guide compares published plan limits. It does not claim a writing test.

## No fabricated scores

This site does not invent accuracy percentages, win rates, or leaderboard ranks. When a guide says one assistant is a better fit for a job, that sentence is a practical judgment, and the page says so.

## What this site does not claim

- A guide is a snapshot, not a live feed. Vendors change prices and caps without notice.
- Nothing here is legal, financial, tax, or professional advice.
- Rankings are not for sale. When a commercial relationship exists, the disclosure pages say so.

## Corrections

If you spot a stale price or a broken source link, write to [hello@helmhubtools.com](mailto:hello@helmhubtools.com). Include the page address and the official page you checked.
