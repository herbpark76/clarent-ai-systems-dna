---
slug: long-context-vs-retrieval
title: Long Context vs Retrieval: When to Stuff the Prompt and When to Search
category: Retrieval
description: How to decide between putting whole documents in a model's context window and retrieving relevant chunks, and when to combine both.
concepts: [context-windows, rag, search, context-engineering]
updated: 2026-12-11
---

Context windows have grown large enough that a reasonable question keeps coming up: why build a retrieval pipeline at all? If the model can read the whole manual, just give it the whole manual.

Sometimes that is the right call. Often it isn't. Here is what the research and vendor docs say about long inputs, what they cost, and a rule for choosing.

## The two options

**Long context** means you put entire documents into the prompt and let the model find what matters. (For the basics, see [What Is a Context Window?](/articles/what-is-a-context-window).)

**Retrieval**, usually called RAG, means you search a corpus first and pass only the most relevant chunks to the model. The original RAG paper describes this as combining the model's built-in "parametric" memory with a "non-parametric memory", in that case a dense vector index accessed with a neural retriever. The same paper names two problems that motivated the design: providing provenance for answers, and updating a model's knowledge. Both still matter when you choose. (See [What is RAG?](/articles/what-is-rag).)

## How big is "large"?

As of December 2026, Anthropic's documentation lists a 1M-token context window for models including Claude Opus 5.5, Sonnet 5.5 and Haiku 5.5, and 200k tokens for other Claude models. Everything in the request counts toward that limit: the system prompt, every message, tool definitions, documents, and the output the model generates. If tokens are unfamiliar, start with [What Are Tokens?](/articles/what-are-tokens).

## Fitting is not the same as working

A window that can hold a document does not guarantee the model uses all of it well.

The "Lost in the Middle" study tested models on multi-document question answering and key-value retrieval. Its abstract reports that performance is often highest when the relevant information sits at the beginning or end of the input, and that it degrades significantly when the model has to use information in the middle of a long context. It also found performance substantially decreases as the input grows longer, even for models built for long contexts.

The RULER benchmark makes a related point. Its authors note that simple "needle in a haystack" tests only measure a superficial form of long-context understanding. When they evaluated models on RULER, all of them showed large performance drops as context length increased, despite nearly perfect accuracy on the basic needle test.

Anthropic's context window docs agree: more context isn't automatically better, and as token count grows, accuracy and recall degrade. They call this context rot.

## Cost and latency follow input size

You pay for every input token on every request. Pricing is quoted per million input tokens, so a prompt carrying a full document set costs more each time than one carrying a few retrieved passages. On Claude Haiku 5.5, prompts over 100,000 tokens are also billed at a higher long-context rate (as of December 2026).

**Prompt caching** changes this for repeated contexts. Anthropic's docs describe it as letting the API resume from a cached prompt prefix, which "significantly reduces processing time and costs for repetitive tasks". As of December 2026, the documented terms are:

1. Cache reads are billed at 0.1 times the base input price (0.05 times on Claude Opus 5.5 and Claude Sonnet 5.5).
2. Writing to the cache costs 1.25 times base input for the default 5-minute lifetime, or 2 times for a 1-hour lifetime.
3. The cache is refreshed at no extra cost each time it is used.
4. Only an identical prefix hits the cache. Changing anything at or before the cache breakpoint produces a miss.

So put the stable documents first and the changing question last, which also matches the prompting advice below.

## Prompting long inputs well

If you do go long, Anthropic's prompting guide gives three concrete tips for inputs of roughly 20k tokens or more:

1. **Put long documents at the top**, above your instructions and query. The guide says queries at the end can improve response quality by up to 30 percent in tests, especially with complex multi-document inputs.
2. **Wrap each document in tags** with its metadata, so the model can tell sources apart.
3. **Ask for relevant quotes first**, then the answer. The guide says this helps the model focus on relevant content and ignore the rest.

A minimal structure looks like this:

```xml
<documents>
  <document index="1">
    <source>returns_policy.md</source>
    <document_content>{{RETURNS_POLICY}}</document_content>
  </document>
  <document index="2">
    <source>warranty_terms.md</source>
    <document_content>{{WARRANTY_TERMS}}</document_content>
  </document>
</documents>

First, quote the passages relevant to the question in <quotes> tags.
Then answer the question using only those passages.

Question: {{USER_QUESTION}}
```

## A decision rule

Ask four questions.

1. **Does the corpus fit comfortably?** Leave room for instructions, conversation history and output. If the relevant material is a small fraction of the window, long context is an option. If the corpus is many times the window, you need retrieval.
2. **How often does it change?** A stable set of documents suits a cached prefix. A corpus that changes daily breaks the cache and is easier to keep current in an index.
3. **Do you need citations?** Retrieval returns chunk IDs and sources you can show. With long context, ask for quotes and source tags as above.
4. **How many queries will you run?** Low volume makes the per-request cost of long context easier to accept. High volume against a stable prefix makes caching attractive. High volume against a large, changing corpus points to retrieval.

### A hypothetical example

Say you run an internal assistant for a support team. It answers from a handful of policy documents that change a few times a year, plus a large ticket archive that grows every day.

The policies fit easily and rarely change. Put them at the top of the prompt in tagged documents and cache that prefix. The archive is too big and changes daily, so index it and retrieve. Each request then carries the cached policies, a few retrieved tickets, and the question at the end.

## Hybrid: retrieve, then be generous

You don't have to choose one. One pattern is to retrieve at a coarse level, then hand the model a generous amount of context: whole sections or whole documents around the hits instead of tiny fragments. This keeps the window focused while giving the model surrounding text to reason with. See [Chunking Strategies for RAG](/articles/chunking-strategies-for-rag).

## What to watch for

- **Assuming a big window means good recall.** Test with questions whose answers sit in the middle of your documents.
- **Putting the question first.** Long material goes above the query.
- **Cache misses from a changing prefix.** Timestamps or per-user data near the top will stop the cache from matching.
- **Quoting window sizes or prices from memory.** They change; check the docs and date what you write down.

Long context and retrieval solve different parts of the same problem. Measure on your own documents and questions, and pick whichever combination holds up.
