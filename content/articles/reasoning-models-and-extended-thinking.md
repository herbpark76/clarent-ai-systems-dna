---
slug: reasoning-models-and-extended-thinking
title: Reasoning Models and Extended Thinking: When to Let the Model Think Longer
category: Foundation
description: What thinking models do with extra output tokens, how Claude's API exposes thinking and effort, and when the extra cost pays off.
concepts: [llms, tokens, planning]
updated: 2026-12-11
---

A standard [LLM](/articles/what-is-an-llm) answers in one pass. A **reasoning model** (Anthropic calls the feature **thinking**) first spends [tokens](/articles/what-are-tokens) working through the problem, then writes the answer. That scratch work costs money and time, so the question is when it pays off.

## Where the idea comes from

The chain-of-thought prompting paper showed that generating a chain of thought, a series of intermediate reasoning steps, significantly improves the ability of large language models to perform complex reasoning. Its method was plain prompting: include a few worked examples that show the steps. The authors report gains on arithmetic, commonsense and symbolic reasoning tasks.

A follow-up paper on **self-consistency** changed how the answer is decoded. It samples a diverse set of reasoning paths instead of only the single greedy one, then selects the most consistent answer.

Reasoning models build this into the model itself. The DeepSeek-R1 paper, for example, describes DeepSeek-R1-Zero, a model trained with large-scale reinforcement learning, in which numerous reasoning behaviours emerge through that training. The common thread is spending more computation when the model answers, not only when it is trained.

## How Claude exposes thinking (as of December 2026)

When thinking is active, the response contains one or more `thinking` blocks before the `text` blocks. Each thinking block carries a `signature` field, an encrypted copy of the full reasoning. How you turn it on depends on the model:

- **Claude 5 and later models, and Claude Mythos Preview:** adaptive thinking is on by default. The model decides per request whether to think and how much.
- **Claude Opus 4.8, Claude Opus 4.7, Claude Opus 4.6 and Claude Sonnet 4.6:** thinking is off until you send `thinking: {type: "adaptive"}`.
- **Claude Opus 4.5, Claude Sonnet 4.5 and Claude Haiku 4.5:** only the older manual mode, **extended thinking**, with `thinking: {type: "enabled", budget_tokens: N}`. The docs now call this a legacy feature, and Claude 4.7 and later models reject it with a 400 error.

On adaptive models the main control is **effort**, set at `output_config.effort`, with levels `low`, `medium`, `high`, `xhigh` and `max` (not every model supports every level). The default is `high` on most models and `medium` on Claude Opus 5.5 and Claude Haiku 5.5. Effort is soft guidance and applies to all output, including text and tool calls. The hard ceiling is `max_tokens`, which covers thinking and the answer combined.

Here is the request from Anthropic's thinking docs, with summarized thinking switched on:

```json
{
  "model": "claude-opus-5-5",
  "max_tokens": 16000,
  "thinking": {
    "type": "adaptive",
    "display": "summarized"
  },
  "messages": [
    {
      "role": "user",
      "content": "What is the greatest common divisor of 1071 and 462?"
    }
  ]
}
```

## What you pay for and what you see

Thinking tokens are billed as output tokens, even when the thinking text isn't returned to you. You never see the raw reasoning. With `display: "summarized"` you get a summary, written by a different model. With `display: "omitted"`, the default on Claude 5 and later models, the `thinking` field comes back empty. Omitting speeds up streaming but doesn't reduce cost.

To see what thinking actually cost, read `usage.output_tokens_details.thinking_tokens` in the response.

## Thinking with tools and across turns

A tool-use loop counts as one assistant turn, and with adaptive thinking Claude can think between tool calls. Two rules matter:

1. When you return tool results, pass the thinking blocks back **complete and unmodified**. Edited blocks are rejected with a 400 error.
2. Don't toggle thinking in the middle of a turn. Change the configuration between turns.

Some models keep earlier turns' thinking blocks in context. As of December 2026 the docs list Claude Opus 4.5 and later Opus models, Claude Sonnet 4.6 and later Sonnet models, Claude Haiku 5.5, and the Fable and Mythos models. You can pass all thinking blocks back: the API filters them and bills input tokens only for the blocks actually shown to Claude. Changing the thinking configuration or the effort level between requests can also invalidate your prompt cache, so pick one setting per conversation and hold it.

## When it helps and when it's waste

Anthropic's docs name maths, coding, analysis and long-running agentic work as examples of complex tasks where thinking improves performance. Those are problems where intermediate steps matter: a proof, a tricky bug, a multi-step plan an [agent](/articles/what-are-ai-agents) has to follow.

For a simple factual question, adaptive thinking may skip the thinking block entirely. For chat, short tool tasks and simple, high-volume requests, the docs suggest `low` effort on Claude Haiku 5.5, and `medium` or `low` for latency-sensitive work on Claude Sonnet 5.5. Thinking on a lookup mostly adds latency and output tokens.

## A worked example

Say you run an internal assistant on Claude Sonnet 5.5 that does two jobs. It answers "where is the expense policy?" questions, and it drafts root-cause notes from incident timelines. These are hypothetical workloads, not measurements.

1. **Build an eval set** for each job, with examples and a pass/fail rubric.
2. **Run an effort sweep.** Send each set at `low`, `medium` and `high`, keeping everything else fixed.
3. **Record four things per run:** answer quality, `output_tokens`, `thinking_tokens` and latency. Count any responses that end with `stop_reason: "max_tokens"`.
4. **Pick the lowest level where quality holds** for each job. You might find the policy questions pass at `low` while the incident notes need `high`.
5. **Route by job.** Send each job type with its own effort setting, and keep a given conversation on one setting so caching keeps working.

## Common mistakes

- **Sizing `max_tokens` for a no-thinking reply.** Thinking counts toward it. If you see `stop_reason: "max_tokens"`, either raise the cap or lower effort, depending on whether those answers needed the reasoning.
- **Prompting instead of lowering effort.** Anthropic recommends lowering effort before reaching for prompt-based steering. On Claude Sonnet 5.5, asking for less thinking in the system prompt doesn't reliably reduce it, and in Anthropic's testing, telling Claude Haiku 5.5 to answer directly didn't stop it from thinking.
- **Assuming every turn starts with a thinking block.** With adaptive thinking, many don't.
- **Asking for reasoning in the response text.** Read the summarized thinking blocks instead. Some models might refuse requests for their internal reasoning in the answer.
- **Carrying old settings forward.** `budget_tokens` fails on Claude 4.7 and later models. Many newer models also reject non-default `temperature`, `top_p` or `top_k`, and Claude Opus 5.5 and Claude Sonnet 5.5 reject forced tool use. Check the docs per model.

Other providers have similar controls. OpenAI's API spec, for instance, has a `reasoning_effort` field and reports `reasoning_tokens` in usage.

## Key takeaways

- You pay for all thinking tokens as output, whether or not you see them.
- As of December 2026, effort is the main dial on adaptive Claude models, and `max_tokens` is the hard cap.
- Pass thinking blocks back unchanged during tool use.
- Use the lowest effort that holds quality on your own evals. For testing changes like this, see [prompt engineering that holds up in production](/articles/prompt-engineering-that-holds-up-in-production).
