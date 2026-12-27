---
title: "How to Calculate an LLM API Bill (Worked Examples for 1,000 Requests)"
slug: "how-to-calculate-llm-api-cost"
date: "2026-12-27"
category: "API Pricing"
summary: "A step-by-step way to turn list prices per million tokens into a monthly API bill, with cache and batch examples checked December 27, 2026."
---

**Direct answer.** Multiply tokens by the list price and divide by 1,000,000. For 1,000 requests of 1,500 input tokens and 500 output tokens, gpt-6-luna and Claude Haiku 5.5 each cost **$0.40** at the December 27, 2026 Standard rates. You can recompute the same numbers on the [API cost table](/api-pricing/).

**Disclosure.** Some links may earn us a commission, at no extra cost to you. Guides are drafted with AI assistance and checked against official sources. We do not publish fabricated benchmark scores. See the [affiliate disclosure](/affiliate-disclosure/) and [methodology](/methodology/). Links to vendor pricing pages are citations, not affiliate links. The optional [Starter Pack](/pack/) is this site's own download. Prices were read on December 27, 2026.

## The formula

Monthly cost =

1. `(requests × uncached input tokens ÷ 1,000,000) × input price`
2. plus `(requests × cached input tokens ÷ 1,000,000) × cached input price`
3. plus `(requests × output tokens ÷ 1,000,000) × output price`

Use the vendor's published USD price per 1 million tokens. Do not mix a consumer chat subscription into this arithmetic.

## Worked example: 1,000 typical tasks

Assume:

- 1,000 requests per month
- 1,500 input tokens each
- 500 output tokens each
- no prompt cache

Then:

- Input volume = 1,000 × 1,500 = **1.5 million tokens**
- Output volume = 1,000 × 500 = **0.5 million tokens**

| Model | Input math | Output math | Monthly total |
| --- | --- | --- | --- |
| `gpt-6-luna` Standard short | 1.5 × $0.10 = $0.15 | 0.5 × $0.50 = $0.25 | **$0.40** |
| Claude Haiku 5.5, prompts up to 100K | 1.5 × $0.10 = $0.15 | 0.5 × $0.50 = $0.25 | **$0.40** |
| `deepseek-flash` off-peak, cache miss | 1.5 × $0.15 = $0.225 | 0.5 × $0.60 = $0.30 | **$0.525** |
| `gemini-3.5-flash-lite` paid | 1.5 × $0.30 = $0.45 | 0.5 × $2.50 = $1.25 | **$1.70** |

These totals are arithmetic from the official list rates. They are not invoices.

## Step by step

1. Count or estimate requests per month.
2. Estimate average input tokens, including system prompt and retrieved context.
3. Estimate average output tokens.
4. Look up the current input, cached-input, and output prices on the vendor page, or on the [downloadable dataset](/data/).
5. Apply the formula.
6. Recalculate if prompts cross a published long-context cliff, if DeepSeek peak hours apply, or if reasoning tokens are billed as output.

## Cache savings

On gpt-6-luna, cached input is $0.01 per million tokens instead of $0.10. If half of the 1.5 million input tokens hit cache:

- Uncached input: 0.75 × $0.10 = $0.075
- Cached input: 0.75 × $0.01 = $0.0075
- Output: 0.5 × $0.50 = $0.25
- Total: **$0.3325**, which the calculator rounds for display

Cache writes can cost extra on some OpenAI models. Google's Gemini pricing page also says that starting January 12, 2027, cache writes on all Gemini 4 models cost 1.25x the service tier's base input rate. This example prices cache hits only.

## Batch savings

OpenAI lists gpt-6-luna Batch at $0.05 input and $0.25 output. The same uncached 1,000-request job is:

- 1.5 × $0.05 = $0.075
- 0.5 × $0.25 = $0.125
- Total: **$0.20**

Claude Haiku 5.5 Batch is also half of the base rate for prompts up to 100,000 tokens, so that job is also **$0.20**. Batch is slower. Use it only when the job can wait.

## What this math leaves out

- Taxes
- Search, grounding, and other tool fees
- Hidden reasoning tokens billed as output
- Regional premiums, such as xAI's 1.1× US endpoint
- Free-tier rate limits, which are covered on [Free API tiers](/free-tiers/)

## Official sources checked December 27, 2026

- [OpenAI API pricing](https://developers.openai.com/api/docs/pricing)
- [GPT-6 Luna model page](https://developers.openai.com/api/docs/models/gpt-6-luna)
- [Claude Platform pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [Gemini Developer API pricing](https://ai.google.dev/gemini-api/docs/pricing)
- [DeepSeek Models & Pricing](https://api-docs.deepseek.com/quick_start/pricing/)
- [Downloadable API price dataset](/data/api-pricing.json)
