---
title: "Gemini 3.8 Flash API prices double on January 1, 2027: what it costs, and what else changes in January"
slug: "gemini-price-change-january-2027"
date: "2026-12-27"
category: "API Pricing"
summary: "Google lists Gemini 3.8 Flash at $0.75 / $3.75 per million tokens through December 31, 2026, then $1.50 / $7.50 from January 1, 2027. Worked costs and other January dates."
image: "/images/gemini-jan1-price-change.png"
---

*By Ivan, AI Model & Tool Review Hub. Prices checked against the providers' official pages on December 27, 2026.*

**Short answer:** Google's Gemini Developer API pricing page lists Gemini 3.8 Flash at $0.75 per million input tokens and $3.75 per million output tokens through December 31, 2026. Starting January 1, 2027, it lists $1.50 input and $7.50 output. That is double. For the example workload used on this site, 1,000 requests of 1,500 input and 500 output tokens each, the cost goes from $3.00 to $6.00. Gemini 3.6 Flash has the same change. The same page says the free tier for these models stays "free of charge", within its rate limits.

![Bar chart comparing the cost of 1,000 requests of 1,500 input and 500 output tokens. gpt-6-luna $0.40, Claude Haiku 5.5 $0.40, deepseek-flash off-peak $0.53, gemini-3.5-flash-lite $1.70, gemini-3.8-flash $3.00 through Dec 31 and $6.00 from Jan 1, grok-4.3 $3.13, gpt-6.1-terra $4.00, gemini-4-hydrogen $6.00, Claude Sonnet 5.6 $8.00.](/images/gemini-jan1-price-change.png)

## What exactly changes on January 1

From the [Gemini Developer API pricing page](https://ai.google.dev/gemini-api/docs/pricing), read on December 27, 2026, paid tier, Standard service level, per 1 million tokens:

| Model | Price | Through Dec 31, 2026 | From Jan 1, 2027 |
|---|---|---|---|
| Gemini 3.8 Flash | Input | $0.75 | $1.50 |
| Gemini 3.8 Flash | Output (including thinking tokens) | $3.75 | $7.50 |
| Gemini 3.8 Flash | Context caching | $0.075 | $0.15 |
| Gemini 3.8 Flash | Cache storage, per hour | $0.50 | $1.00 |
| Gemini 3.8 Flash | Batch and Flex input / output | $0.375 / $1.875 | $0.75 / $3.75 |
| Gemini 3.6 Flash | Input | $0.75 | $1.50 |
| Gemini 3.6 Flash | Output (including thinking tokens) | $3.75 | $7.50 |
| Gemini 3.6 Flash | Context caching | $0.075 | $0.15 |

The page also lists January 1 increases for two text-to-speech models (Gemini 3.8 Flash TTS and Gemini 3.8 Flash-Lite TTS) and two robotics preview models (Gemini Robotics ER 2 Preview and Gemini Robotics ER 2 Streaming Preview). Those are not compared here.

## What the change means in money

All figures below are arithmetic from the list prices above. They are not vendor quotes. They leave out taxes, tool and grounding fees, cache storage, and volume discounts.

**Example 1: 1,000 requests, each with 1,500 input tokens and 500 output tokens.** This is 1.5 million input tokens and 0.5 million output tokens.

- Through December 31: (1.5 × $0.75) + (0.5 × $3.75) = $1.125 + $1.875 = **$3.00**
- From January 1: (1.5 × $1.50) + (0.5 × $7.50) = $2.25 + $3.75 = **$6.00**

**Example 2: the same requests, but 100,000 a month.** Multiply by 100: **$300** becomes **$600**.

**Example 3: 10,000 requests, each with 10,000 input tokens and 2,000 output tokens.** This is 100 million input tokens and 20 million output tokens.

- Through December 31: (100 × $0.75) + (20 × $3.75) = $75 + $75 = **$150**
- From January 1: (100 × $1.50) + (20 × $7.50) = $150 + $150 = **$300**

**With Batch mode** (Gemini lists Batch at half the Standard price), example 1 costs $1.50 through December 31 and $3.00 from January 1.

**With caching:** if half of the input tokens in example 1 are billed at the cached-input rate, the cost is about $2.49 through December 31 and about $4.99 from January 1. Caching lowers the bill, but the January prices are still double.

## How Gemini 3.8 Flash compares before and after

Cost of example 1 (1,000 requests × 1,500 input + 500 output tokens), Standard list prices:

| Model | Cost of example 1 |
|---|---|
| gpt-6-luna (OpenAI) | $0.40 |
| Claude Haiku 5.5 (Anthropic), prompts up to 100,000 tokens | $0.40 |
| deepseek-flash (DeepSeek), off-peak | $0.53 |
| gemini-3.5-flash-lite (Google) | $1.70 |
| **gemini-3.8-flash (Google), through December 31** | **$3.00** |
| grok-4.3 (xAI), prompts under 200,000 tokens | $3.13 |
| gpt-6.1-terra (OpenAI) | $4.00 |
| **gemini-3.8-flash (Google), from January 1** | **$6.00** |
| gemini-4-hydrogen (Google) | $6.00 |
| Claude Sonnet 5.6 (Anthropic) | $8.00 |

After January 1, on this workload, Gemini 3.8 Flash costs the same as Gemini 4 Hydrogen ($6.00). Price is not quality: this table does not say which model gives better answers. DeepSeek's off-peak rate applies outside its peak hours, which DeepSeek lists as 01:00–04:00 and 06:00–10:00 UTC, Monday to Friday, excluding Chinese public holidays. At peak, DeepSeek's rates double.

You can change the number of requests and tokens in the [API cost table](/api-pricing/), or download the prices as [JSON](/data/api-pricing.json) or [CSV](/data/api-pricing.csv).

## Other January 2027 dates on the providers' pages

| Date | Change | Source |
|---|---|---|
| January 1, 2027 | Gemini 3.8 Flash and Gemini 3.6 Flash paid prices double | [Google pricing](https://ai.google.dev/gemini-api/docs/pricing) |
| January 6, 2027 | OpenAI shuts down tts-1, tts-1-hd and gpt-4o-mini-tts (recommended replacement: gpt-realtime-2.1-mini) | [OpenAI deprecations](https://developers.openai.com/api/docs/deprecations) |
| January 12, 2027 | Cache writes on all Gemini 4 models cost 1.25 times the service tier's base input rate. Google says prompt caching then uses a default minimum 5-minute cache lifetime for the 95% read discount, and that cache writes can be opted out of ahead of time | [Google pricing](https://ai.google.dev/gemini-api/docs/pricing) |
| January 14, 2027 | OpenAI shuts down gpt-4o, gpt-4o-mini, gpt-4.1 and gpt-4.1-mini (recommended replacement: gpt-6-luna) | [OpenAI deprecations](https://developers.openai.com/api/docs/deprecations) |
| January 20, 2027 | OpenAI shuts down several realtime and audio models, including gpt-realtime and gpt-4o-audio | [OpenAI deprecations](https://developers.openai.com/api/docs/deprecations) |

For anyone still using gpt-4o-mini: this site's price table lists it at $0.15 input and $0.60 output per million tokens, so example 1 costs about $0.53. Its recommended replacement, gpt-6-luna, is listed at $0.10 and $0.50, so the same example costs $0.40. Check that the replacement suits your task before switching; price is only one factor.

## What to do before January 1

1. Check which model your code calls. If it is `gemini-3.8-flash` or `gemini-3.6-flash` on the paid tier, expect about double the token cost from January 1.
2. Estimate the new bill with your own request counts. The [API cost table](/api-pricing/) does the arithmetic.
3. If you use Batch mode or caching, remember that those prices also double for these models.
4. If you are on gpt-4o-mini, gpt-4o, gpt-4.1 or gpt-4.1-mini, plan the move before January 14.
5. Re-check the provider's page before you rely on any figure. Prices change.

*The Google, OpenAI, Anthropic, xAI and DeepSeek links in this article are citations to pages those companies publish, not affiliate links.*
