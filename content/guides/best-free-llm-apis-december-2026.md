---
title: "Best Free LLM APIs (December 2026)"
slug: "best-free-llm-apis-december-2026"
date: "2026-12-27"
category: "Free Tiers"
summary: "Which official API pricing pages list a $0 text tier on December 27, 2026, with the paid list rates beside them."
---

**Verdict.** On the official pages read on December 27, 2026, "best free LLM API" means a text API whose own pricing table lists input and output as free of charge. The Gemini API pricing page does that for `gemini-3.5-flash-lite`, `gemini-helium`, `gemini-4-hydrogen`, and `gemini-3.8-flash`. OpenAI, Anthropic, DeepSeek, and xAI do not publish a $0 public text rate for the models compared here. OpenAI's gpt-6-luna page marks Free as not supported. This is not a quality score.

**Disclosure.** Some links may earn us a commission, at no extra cost to you. Guides are prepared with AI-assisted editorial testing and checked against official sources. We do not publish fabricated benchmark scores. See the [affiliate disclosure](/affiliate-disclosure/) and [methodology](/methodology/). Links to OpenAI, Anthropic, Google, xAI, and DeepSeek on this page are citations to pages those companies publish. They are not affiliate links. The optional [Starter Pack](/pack/) is this site's own download. Every price below is copied from the linked page, read on December 27, 2026.

The [best free AI chat](/guides/best-free-ai-chat-options-2026/) guide is about consumer chat apps. This page is only about API pricing pages.

<table>
  <caption>Checked December 2026</caption>
  <thead>
    <tr>
      <th scope="col">API and model</th>
      <th scope="col">Free tier on the page</th>
      <th scope="col">Paid list rate, per 1M tokens</th>
      <th scope="col">Also on that page</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Google Gemini API, <code>gemini-3.5-flash-lite</code></th>
      <td>Input and output: Free of charge. Used to improve products: Yes.</td>
      <td>$0.30 input, $2.50 output. Context caching $0.03.</td>
      <td>Grounding with Google Search is listed as not available on the free tier. Paid grounding is 5,000 requests a month, then $14 per 1,000.</td>
    </tr>
    <tr>
      <th scope="row">Google Gemini API, <code>gemini-helium</code></th>
      <td>Input and output: Free of charge. Used to improve products: Yes.</td>
      <td>$1.50 input, $7.50 output. Context caching $0.075.</td>
      <td>The page describes a 1M-token context window. Free-tier Google Search grounding is listed as not available.</td>
    </tr>
    <tr>
      <th scope="row">Google Gemini API, <code>gemini-4-hydrogen</code></th>
      <td>Input and output: Free of charge. Used to improve products: Yes.</td>
      <td>$1.50 input, $7.50 output. Context caching $0.075.</td>
      <td>Paid use is marked "Used to improve our products: No." <code>gemini-4-carbon</code> and <code>gemini-4-neon</code> are marked not available on the free tier.</td>
    </tr>
    <tr>
      <th scope="row">OpenAI API, <code>gpt-6-luna</code></th>
      <td>No $0 text rate on the pricing page.</td>
      <td>Standard, short context: $0.10 input, $0.50 output, $0.01 cached input. Batch, short context: $0.05 input, $0.25 output.</td>
      <td>Short rates apply up to 272,000 input tokens. Above that, long rates apply to the whole request: Standard long is $0.20 input and $0.75 output. The page names a 30% discount on Standard for a 2-hour background window and 40% for an 8-hour window.</td>
    </tr>
    <tr>
      <th scope="row">Anthropic API, Claude Haiku 5.5</th>
      <td>No $0 text rate on the pricing page.</td>
      <td>Prompts up to 100,000 tokens: $0.10 input, $0.50 output. Above 100,000 tokens: $0.50 input, $2.50 output. Batch is half those rates.</td>
      <td>Cache hits are $0.01 per million tokens on the shorter prompts. The page says US-only inference on Claude 4.6 and later uses a 1.1× multiplier.</td>
    </tr>
    <tr>
      <th scope="row">DeepSeek API, <code>deepseek-flash</code></th>
      <td>No free tier on the pricing page.</td>
      <td>Cache-miss input: $0.15 off-peak, $0.30 peak. Output: $0.60 off-peak, $1.20 peak. Cache-hit input: $0.003 off-peak, $0.006 peak.</td>
      <td>Off-peak is half of peak. Peak hours are 01:00–04:00 and 06:00–10:00 UTC, Monday–Friday, excluding Chinese public holidays.</td>
    </tr>
    <tr>
      <th scope="row">xAI API, <code>grok-4.3</code></th>
      <td>No $0 row in the text price table.</td>
      <td>Under 200,000 prompt tokens: $1.25 input, $0.20 cached input, $2.50 output. At 200,000 and above, the whole request is $2.50 input, $0.40 cached, $5.00 output.</td>
      <td>This is the lowest text rate on that page. <code>grok-4.7</code> is $2.00 input and $6.00 output under 200,000 tokens. The page says the US endpoint bills 1.1× global token rates, and that Grok Build's free tier does not include Grok 4.7 Fast.</td>
    </tr>
  </tbody>
</table>

## How to read "free"

The Gemini pricing page, read on December 27, 2026, says the free tier has limited access to certain models. It does not print a requests-per-minute number for `gemini-3.5-flash-lite`. Check Google AI Studio for the project limit. Do not treat the free token price as an unlimited allowance.

`gemini-3.8-flash` is also marked free of charge on the free tier. Its paid rate on that page is $0.75 input and $3.75 output per million tokens through December 31, 2026, then $1.50 and $7.50 starting January 1, 2027.

ChatGPT's $0 consumer plan is not an API tier. It is covered on [Claude vs ChatGPT](/guides/claude-vs-chatgpt/).

For a small paid job of 1,000 requests, each with 1,500 input tokens and 500 output tokens, and each prompt under the long-context cutoff named above, the list rates work out as follows. This is arithmetic from those rates, not a figure printed by the vendors.

- Gemini free tier, token price as listed: $0. The page does not give a numeric cap for `gemini-3.5-flash-lite`.
- `gpt-6-luna` Standard short, and Claude Haiku 5.5 at the up-to-100,000-token rate: $0.40.
- The same two models on the batch rates above: $0.20.
- `deepseek-flash` off-peak, cache miss: $0.525.
- `gemini-3.5-flash-lite` paid: $1.70.
- `grok-4.3` under 200,000 tokens: $3.125.

## Pages read on December 27, 2026

- [Gemini API pricing](https://ai.google.dev/gemini-api/docs/pricing)
- [Gemini API rate limits](https://ai.google.dev/gemini-api/docs/rate-limits)
- [OpenAI API pricing](https://developers.openai.com/api/docs/pricing)
- [Claude Platform pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [DeepSeek API pricing](https://api-docs.deepseek.com/quick_start/pricing)
- [xAI API pricing](https://docs.x.ai/developers/pricing), which says it was last updated December 17, 2026

Related pages on this site: [Claude vs ChatGPT](/guides/claude-vs-chatgpt/), [alternatives to ChatGPT](/guides/alternatives-to-chatgpt/), and the [API cost table](/api-pricing/). The [Cheapest LLM APIs Compared](/guides/cheapest-llm-apis-compared-2026/) guide was rechecked on December 27, 2026 and uses the same official pricing pages.
