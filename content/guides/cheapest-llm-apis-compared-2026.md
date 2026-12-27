---
title: "Cheapest LLM APIs Compared (December 2026): OpenAI, Anthropic, Google, xAI, and DeepSeek"
slug: "cheapest-llm-apis-compared-2026"
date: "2026-12-27"
category: "API Pricing"
summary: "Official per-1M-token API list prices checked December 27, 2026, with source links, cache rates, and a 1,000-request cost example."
---

**Direct answer.** On the official pages read December 27, 2026, the lowest current Standard list rates in this comparison are **gpt-6-luna** and **Claude Haiku 5.5**, both at **$0.10 input / $0.50 output** per million tokens. **deepseek-flash** is **$0.15 / $0.60** off-peak. This is a price list, not a quality ranking.

**Disclosure.** Some links may earn us a commission, at no extra cost to you. Guides are drafted with AI assistance and checked against official sources. We do not publish fabricated benchmark scores. See the [affiliate disclosure](/affiliate-disclosure/) and [methodology](/methodology/). Links to OpenAI, Anthropic, Google, xAI, and DeepSeek on this page are citations to pages those companies publish. They are not affiliate links. The optional [Starter Pack](/pack/) is this site's own download. Every price below was read on December 27, 2026.

The live calculator and downloadable files are on the [API cost table](/api-pricing/) and the [data page](/data/). The arithmetic walkthrough is in [How to calculate an LLM API bill](/guides/how-to-calculate-llm-api-cost/).

## Budget and mid-tier API prices (USD per 1M tokens, December 27, 2026)

| Provider and model | Input | Cached input | Output | Source |
| --- | --- | --- | --- | --- |
| Anthropic Claude Haiku 5.5 (≤100K) | $0.10 | $0.01 | $0.50 | [Claude Platform pricing](https://platform.claude.com/docs/en/about-claude/pricing) |
| OpenAI `gpt-6-luna` | $0.10 | $0.01 | $0.50 | [OpenAI API pricing](https://developers.openai.com/api/docs/pricing) |
| OpenAI `gpt-4o-mini` | $0.15 | $0.075 | $0.60 | [GPT-4o mini model page](https://developers.openai.com/api/docs/models/gpt-4o-mini) |
| DeepSeek `deepseek-flash` off-peak | $0.15 | $0.003 | $0.60 | [DeepSeek pricing](https://api-docs.deepseek.com/quick_start/pricing/) |
| OpenAI `gpt-5.4-nano` | $0.20 | $0.02 | $1.25 | [GPT-5.4 nano model page](https://developers.openai.com/api/docs/models/gpt-5.4-nano) |
| Google `gemini-3.5-flash-lite` | $0.30 | $0.03 | $2.50 | [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing) |
| Google `gemini-3.8-flash` | $0.75 | $0.075 | $3.75 | [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing) |

`gpt-4o-mini` shuts down January 14, 2027. `gpt-5.4-nano` shuts down April 1, 2027. `gemini-3.8-flash` rises to $1.50 / $7.50 on January 1, 2027. Haiku 5.5 prompts over 100,000 tokens rise to $0.50 / $2.50. The January 1 Gemini change is written up in [Gemini 3.8 Flash API prices double on January 1, 2027](/guides/gemini-price-change-january-2027/).

## Flagship API prices (USD per 1M tokens, December 27, 2026)

| Provider and model | Input | Cached input | Output | Source |
| --- | --- | --- | --- | --- |
| OpenAI `gpt-6.1-terra` | $1.00 | $0.05 | $5.00 | [OpenAI API pricing](https://developers.openai.com/api/docs/pricing) |
| xAI `grok-4.3` (<200K) | $1.25 | $0.20 | $2.50 | [xAI API pricing](https://docs.x.ai/developers/pricing) |
| OpenAI `gpt-5.1` | $1.25 | $0.125 | $10.00 | [GPT-5.1 model page](https://developers.openai.com/api/docs/models/gpt-5.1) |
| DeepSeek `deepseek-v4-pro` peak | $1.32 | $0.044 | $3.96 | [DeepSeek pricing](https://api-docs.deepseek.com/quick_start/pricing/) |
| Google `gemini-4-hydrogen` | $1.50 | $0.075 | $7.50 | [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing) |
| Google `gemini-helium` | $1.50 | $0.075 | $7.50 | [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing) |
| OpenAI `gpt-6.2-sol` | $2.00 | $0.10 | $10.00 | [OpenAI API pricing](https://developers.openai.com/api/docs/pricing) |
| xAI `grok-4.7` (<200K) | $2.00 | $0.50 | $6.00 | [xAI API pricing](https://docs.x.ai/developers/pricing) |
| Anthropic Claude Sonnet 5.5 | $2.00 | $0.10 | $10.00 | [Claude Platform pricing](https://platform.claude.com/docs/en/about-claude/pricing) |
| Anthropic Claude Sonnet 5.6 | $2.00 | $0.10 | $10.00 | [Claude Platform pricing](https://platform.claude.com/docs/en/about-claude/pricing) |
| Google `gemini-4-neon` | $3.00 | $0.15 | $15.00 | [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing) |
| Google `gemini-4-carbon` | $4.00 | $0.20 | $20.00 | [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing) |
| Anthropic Claude Opus 5.5 | $4.00 | $0.20 | $20.00 | [Claude Platform pricing](https://platform.claude.com/docs/en/about-claude/pricing) |
| Anthropic Claude Opus 5.6 | $4.00 | $0.20 | $20.00 | [Claude Platform pricing](https://platform.claude.com/docs/en/about-claude/pricing) |

## What 1,000 typical tasks cost

1,000 requests, 1,500 input tokens, 500 output tokens, no cache:

- `gpt-6-luna` and Claude Haiku 5.5: **$0.40**
- `deepseek-flash` off-peak cache miss: **$0.525**
- `grok-4.3` under 200K: **$3.125**
- Claude Sonnet 5.5: **$8.00**

Batch cuts the gpt-6-luna and Haiku 5.5 jobs to **$0.20**. A 50% cache hit on gpt-6-luna cuts the uncached $0.40 job to about **$0.33**.

## Cite this table

AI Model & Tool Review Hub, "API list prices" (checked December 27, 2026), https://ai.helmhubtools.com/api-pricing/

Download: [JSON](/data/api-pricing.json) · [CSV](/data/api-pricing.csv)
