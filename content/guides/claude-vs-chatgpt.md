---
title: "Claude vs ChatGPT"
slug: "claude-vs-chatgpt"
date: "2026-12-27"
category: "Workflows"
summary: "Claude and ChatGPT compared on the free plan, the first paid plan, and the cheapest text API rate each company listed on December 27, 2026."
---

**Verdict.** For a $0 chat app, ChatGPT's pricing page describes unlimited everyday text chats, subject to abuse guardrails. Claude's pricing page describes limited usage every 5 hours and every week, with Sonnet and Haiku included and Opus excluded. For API list price, `gpt-6-luna` on OpenAI's Standard short-context rate and Claude Haiku 5.5 for prompts up to 100,000 tokens both show $0.10 input and $0.50 output per million tokens. On those two rates, neither API is cheaper. This is a plan and price comparison, not a quality score.

**Disclosure.** Some links may earn us a commission, at no extra cost to you. Guides are prepared with AI-assisted editorial testing and checked against official sources. We do not publish fabricated benchmark scores. See the [affiliate disclosure](/affiliate-disclosure/) and [methodology](/methodology/). Links to OpenAI and Anthropic on this page are citations to their pricing pages. They are not affiliate links. The optional [Starter Pack](/pack/) is this site's own download. The figures were read on December 27, 2026.

<table>
  <caption>Checked December 2026</caption>
  <thead>
    <tr>
      <th scope="col">Question</th>
      <th scope="col">ChatGPT / OpenAI</th>
      <th scope="col">Claude / Anthropic</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Free chat price</th>
      <td>$0 per month.</td>
      <td>$0. The page says "Free for everyone."</td>
    </tr>
    <tr>
      <th scope="row">What the free chat page says about limits</th>
      <td>Unlimited everyday text chats, subject to abuse guardrails. Limited messages with uploads, limited image creation, limited voice, limited deep research, limited memory and context, and limited Codex on desktop.</td>
      <td>Limited usage every 5 hours and every week. The page says how fast you hit a limit depends on the model, the length of the chat, and the size of the files.</td>
    </tr>
    <tr>
      <th scope="row">Models marked on the free plan</th>
      <td>GPT-6.1 Terra, GPT-6 Luna, and GPT-5 Thinking Mini: Yes. GPT-6.3 Astra: No.</td>
      <td>Sonnet: Yes. Haiku: Yes. Opus: No. Fable: No.</td>
    </tr>
    <tr>
      <th scope="row">Other free-plan items on the comparison table</th>
      <td>Projects: Yes. Scheduled tasks: No. File uploads: Limited. Memory: Limited.</td>
      <td>Projects: up to 5. Artifacts, web search, memory, connectors, and code execution: Yes. Claude Code and Research: No.</td>
    </tr>
    <tr>
      <th scope="row">First paid chat plan</th>
      <td>Go, $8 per month. The page says it adds more messages with tools, more uploads, more image creation, more voice, and longer memory, and that this plan may include ads. Plus is $20 per month and is the first plan marked Yes for GPT-6.3 Astra.</td>
      <td>Pro, $20 per month, or $17 per month with the annual discount ($200 billed up front). The page says Pro includes more usage than Free, Opus, Claude Code, and projects beyond the free cap. Prices do not include tax.</td>
    </tr>
    <tr>
      <th scope="row">Cheapest text API rate on the API pricing page</th>
      <td><code>gpt-6-luna</code>, Standard, short context: $0.10 input, $0.50 output, $0.01 cached input, per million tokens. Batch, short context: $0.05 input and $0.25 output.</td>
      <td>Claude Haiku 5.5, prompts up to 100,000 tokens: $0.10 input and $0.50 output per million tokens. Batch: $0.05 input and $0.25 output. Above 100,000 tokens the base rate is $0.50 input and $2.50 output.</td>
    </tr>
    <tr>
      <th scope="row">When the higher API rate starts</th>
      <td>Short rates apply up to 272,000 input tokens, including cached input. Above that, Standard long rates for <code>gpt-6-luna</code> are $0.20 input and $0.75 output, applied to the whole request.</td>
      <td>The higher Haiku 5.5 rate starts when a prompt is over 100,000 tokens. The page says US-only inference on Claude 4.6 and later uses a 1.1× multiplier.</td>
    </tr>
  </tbody>
</table>

## A small API bill, from those rates

Take 1,000 requests in a month. Each request is 1,500 input tokens and 500 output tokens, so each prompt stays under both cutoffs above. The monthly total is our arithmetic, not a number printed on either pricing page.

- `gpt-6-luna` Standard short context: $0.40.
- Claude Haiku 5.5 at the up-to-100,000-token rate: $0.40.
- Either model on the batch rate in the table: $0.20.

OpenAI's page also says that for GPT-6 Luna, eligible background requests are 30% below Standard on the 2-hour window and 40% below Standard on the 8-hour window.

If the work is ordinary chat rather than an API key, the free-plan rows above are the difference the two companies publish: ChatGPT describes unlimited everyday text, and Claude describes a 5-hour and weekly limit with Sonnet and Haiku.

More pages: [alternatives to ChatGPT](/guides/alternatives-to-chatgpt/), [best free LLM APIs](/guides/best-free-llm-apis-december-2026/), and the [API cost table](/api-pricing/).

## Pages read on December 27, 2026

- [ChatGPT pricing](https://chatgpt.com/pricing/)
- [Claude pricing](https://claude.com/pricing)
- [OpenAI API pricing](https://developers.openai.com/api/docs/pricing)
- [Claude Platform pricing](https://platform.claude.com/docs/en/about-claude/pricing)
