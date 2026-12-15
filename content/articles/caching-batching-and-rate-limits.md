---
slug: caching-batching-and-rate-limits
title: "Caching, Batching and Rate Limits: Running LLM Apps in Production"
category: Integration
description: How prompt caching, batch APIs, retries with backoff and streaming cut the cost and latency of LLM apps and keep them inside provider limits.
concepts: [deployment, apis, tokens, context-windows, monitoring, cost-and-latency]
updated: 2026-12-11
---

In production, an LLM app sends the same long instructions and documents thousands of times, and every request is billed in [tokens](/articles/what-are-tokens) and counted against provider limits. A few levers make most of the difference.

Figures below come from Anthropic's and OpenAI's own documentation and cookbooks **as of December 2026**. They change often, so check current vendor pages before budgeting.

## Prompt caching

Every request resends the whole prompt (see [context windows](/articles/what-is-a-context-window)). **Prompt caching** lets the provider reuse the work it already did on the start of a prompt.

It works on prefixes. A cache hit needs the beginning of your prompt to match an earlier request exactly. Anthropic builds the prefix in the order tools, then system, then messages, and a change at one level invalidates that level and everything after it. OpenAI's cookbook gives the same advice: put instructions, tool definitions and schemas first, and user input and other changing values at the end. A timestamp or user name near the top breaks the match for everything behind it.

How the two vendors handle it, as of December 2026:

- **Anthropic.** You opt in with `cache_control`, either once at the top level of the request (automatic caching) or on specific blocks. The default cache lifetime is 5 minutes, refreshed free each time it is used, and a 1-hour lifetime is available. Cache writes cost 1.25 times the base input price (2 times for the 1-hour cache). Cache reads cost 0.1 times the base input price, and less on some newer models. The minimum cacheable prompt is 512 to 4,096 tokens depending on the model. Shorter prompts are processed without caching and no error is returned.
- **OpenAI.** According to OpenAI's prompt caching cookbooks, caching is automatic for prompts of 1,024 tokens or more, with no extra fee. The discount varies by model: the examples in the Prompt Caching 201 cookbook range from 50% to 90% for text models. That cookbook carries a note: "This guide applies only to models before GPT-5.6."

You confirm hits in the response's usage fields. Anthropic reports `cache_creation_input_tokens` (written to the cache), `cache_read_input_tokens` (read from it) and `input_tokens` (the uncached part after the last breakpoint). If both cache fields are 0, nothing was cached. OpenAI's cookbooks show `cached_tokens` under `usage.prompt_tokens_details`.

## Batch APIs

If nobody is waiting for the answer, send the work as a batch. You submit many requests at once, each with your own `custom_id`, and collect the results later. Results don't come back in input order, so match on that ID.

As of December 2026, Anthropic's Message Batches API charges 50% of standard prices. Most batches finish within an hour, and any requests still unprocessed after 24 hours expire. OpenAI's Batch API takes a `completion_window` of `24h` at a lower price, which its Prompt Caching 201 cookbook puts at 50%. Batches suit tagging, classification and bulk summaries, never anything a user is watching.

## Rate limits and 429s

Providers cap how much you can send. Anthropic measures requests per minute (RPM), input tokens per minute (ITPM) and output tokens per minute (OTPM). OpenAI measures requests per minute or day and tokens per minute. Go over any of them and you get HTTP **429**.

Anthropic's default ITPM limits don't count tokens read from the cache, so caching also raises your effective throughput. Its capacity refills continuously, so short bursts can trip a limit even when your per-minute average is fine.

The standard response to a 429 is to **retry with exponential backoff and jitter**: wait briefly, retry, and double the wait after each failure, with some randomness so many clients don't retry at the same moment. OpenAI's cookbook notes that failed requests still count toward your per-minute limit, so retrying in a tight loop makes things worse. Anthropic's docs say that when a 429 carries a `retry-after` header, you should wait at least that many seconds before retrying. Anthropic also returns `anthropic-ratelimit-*` headers showing your limit, what remains and when it resets, which you can log and alert on.

As of December 2026, both the Anthropic and OpenAI Python SDKs retry 429s, connection errors and server errors twice by default with a short exponential backoff, configurable through `max_retries`. An interactive app should give up quickly; a background job can retry longer.

## Streaming

Streaming doesn't make generation faster, but users see the first words almost immediately instead of staring at a spinner. Both vendors stream over server-sent events. Anthropic's SDK documentation also advises against setting a large `max_tokens` without streaming, because some networks drop idle connections while a large non-streaming response is generated. One catch: OpenAI's SDK doesn't automatically retry a stream that fails partway, since replaying it could duplicate text you already showed.

## Caching answers in your own app

You can also cache complete responses in your own store, keyed on the request, so a repeated question costs nothing. This is riskier than prompt caching, which still runs the model each time. Your own cache can return an answer that is out of date after the source document changes, or one written for a different user. Include the document version and the user's permission scope in the key, set an expiry, and never share cached answers that contain personal data.

## A worked example: a document-QA app

Say you run an internal assistant that answers questions about a 40-page staff handbook. Each request currently looks like this:

1. System prompt: "Today is 11 December 2026. You are helping Priya in Finance..."
2. The handbook text.
3. The question.

The date and name at the top make every prefix different, so nothing is reused. Restructured, stable material goes first and changing material last:

```python
response = client.messages.create(
    model=MODEL,
    max_tokens=1024,
    system=[
        {"type": "text", "text": INSTRUCTIONS},
        {"type": "text", "text": HANDBOOK_TEXT,
         "cache_control": {"type": "ephemeral"}},  # cache up to here
    ],
    messages=[{"role": "user",
               "content": f"Date: {today}. User: {name}, Finance.\n\n{question}"}],
)
u = response.usage
print(u.cache_creation_input_tokens, u.cache_read_input_tokens, u.input_tokens)
```

The first request writes the handbook to the cache. Later requests should show the handbook under `cache_read_input_tokens` and only the final user message (date, name and question) under `input_tokens`. If the handbook were 30,000 tokens and the model used the standard 0.1 multiplier, each cache hit would bill that part like 3,000 ordinary input tokens. The nightly job that re-checks answers against the handbook moves to the batch API.

## What to watch for

- **Hidden prefix changes.** Timestamps, reordered tools or a reformatted document break the match. Check the cache-read fields after every prompt change.
- **Sparse traffic or short prompts.** Anthropic's default cache expires after 5 minutes unused, and prefixes below the minimum are silently not cached.
- **Retries without limits.** Cap attempts and log every 429 so you can see when you need a higher limit.

Track cache reads, 429s and latency alongside cost to see which lever is paying off.
