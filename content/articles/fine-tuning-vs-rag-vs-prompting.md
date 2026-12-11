---
slug: fine-tuning-vs-rag-vs-prompting
title: Fine-Tuning vs RAG vs Prompting: Choosing How to Adapt a Model
category: Foundation
description: A decision guide to prompting, retrieval and fine-tuning: what each changes, what each costs, and when to combine them.
concepts: [llms, rag, prompt-engineering]
updated: 2026-12-11
---

A general-purpose language model rarely does exactly what your application needs out of the box. You have three main levers to change that: **prompting**, **retrieval-augmented generation (RAG)** and **fine-tuning**. Each one changes something different, so picking well starts with knowing what each touches.

## What each approach changes

**Prompting changes the instructions.** You write the task, rules, output format and a few examples into the prompt. The model itself is untouched.

**RAG changes the knowledge available at query time.** Before the model answers, your system searches your own documents and places the most relevant passages in the prompt. The original RAG paper describes this as combining the model's "parametric memory" (what it learned in training) with a "non-parametric memory", in their case a dense vector index of Wikipedia searched by a neural retriever. The weights stay as they are; you update the index. See [What is RAG?](/articles/what-is-rag) for the mechanics.

**Fine-tuning changes the model's weights.** You continue training a model on examples of the inputs and outputs you want, so the behaviour is built into the model and you no longer have to spell it out in every prompt. Full fine-tuning retrains every parameter, which the LoRA authors note becomes less feasible as models grow.

## Parameter-efficient fine-tuning in brief

**Parameter-efficient fine-tuning (PEFT)** methods fine-tune only a small number of (sometimes extra) parameters instead of all of them. The Hugging Face PEFT library documentation says this significantly decreases compute and storage costs while giving performance comparable to a fully fine-tuned model.

The best-known method is **LoRA** (Low-Rank Adaptation). According to its paper's abstract, LoRA freezes the pre-trained weights and injects small trainable "rank decomposition matrices" into each layer of the Transformer. Compared with GPT-3 175B fine-tuned with Adam, the authors report LoRA cut trainable parameters by 10,000 times and GPU memory needs by 3 times, with quality on par with or better than full fine-tuning on the models they tested, and no added inference latency.

So a fine-tune can be a small adapter loaded on top of a base model: the PEFT README gives one example where the final LoRA checkpoint for bigscience/T0_3B was 19MB, against 11GB for the full model. It is still training, with a dataset, a training run and a new artifact to version.

## What each costs to build and maintain

- **Prompting** is the cheapest to start and change. The ongoing cost is tokens: long instructions and examples are sent with every request and take room in the [context window](/articles/what-is-a-context-window).
- **RAG** costs an indexing pipeline, a search layer, and the work of keeping documents chunked, current and permissioned. Updating knowledge is cheap: you re-index a document.
- **Fine-tuning** costs a curated set of training examples, training runs, evaluation of each new version, and hosting or managing the tuned model.

## When each one fits

**Start with prompting and evals.** Anthropic's prompt engineering guide assumes you already have clear success criteria, a way to test against them empirically, and a first draft prompt, and its evaluation guide describes a loop of writing test cases, testing the prompt, refining it and checking against held-out evals. Without that test set you can't tell whether RAG or fine-tuning would improve anything. The prompt engineering guide also notes that not every failing eval is a prompting problem; latency and cost, for example, are sometimes easier to fix by choosing a different model.

**Reach for RAG when the problem is knowledge.** If answers depend on private, large or frequently changing information, or users need to see where an answer came from, retrieval is the natural fit. The RAG paper names both "providing provenance" and "updating their world knowledge" as open problems for models that rely on their parameters alone, and reports that on language generation tasks RAG models produced more specific, diverse and factual language than a state-of-the-art parametric-only baseline.

**Consider fine-tuning when the problem is behaviour.** If you need the same narrow task done in a consistent format, style or decision pattern, and a well-built prompt with examples still drifts on your evals, fine-tuning can bake that behaviour in. It is a poor way to add facts that change, because every change means another training run and the model can't point to a source.

**Combine them when you need both.** The three stack. A tuned model still takes a prompt, and that prompt can carry retrieved passages. The RAG paper itself explores a general-purpose fine-tuning recipe for retrieval-augmented generation.

## A worked example

Say you run a support assistant for a software product (a hypothetical case). You walk through the decision like this:

1. **Write evals first.** Collect real questions, including awkward ones, with what a good answer looks like: correct, uses current docs, follows your reply template.
2. **Prompt.** Write instructions, the reply template and a few example replies. Run the evals. Format and tone mostly pass; questions about features released last month fail, because the model has never seen those docs.
3. **Add RAG.** Index the help centre and release notes, retrieve the top passages per question, and ask the model to cite them. The knowledge failures now pass, and updating an article updates the answers.
4. **Check what is left.** Suppose a stubborn set of failures remains where the model ignores your escalation format on certain ticket types, even with more examples. That is a behaviour problem on a narrow task, which is when a LoRA fine-tune on curated tickets becomes worth testing, still fed by the same prompt and retrieval.

At every step, the eval set decides whether the change helped.

## Common mistakes

- **Fine-tuning to teach facts.** Facts change and need sources. That is what retrieval is for.
- **Skipping evals.** Without a test set you can't compare approaches, and you won't notice when a new model version or index change breaks something. See [How to Evaluate AI Systems](/articles/how-to-evaluate-ai-systems).
- **Giving up on prompting too early.** Many format and tone problems are fixed by clearer instructions and better examples. [Prompt Engineering That Holds Up in Production](/articles/prompt-engineering-that-holds-up-in-production) covers how.
- **Blaming the model for retrieval failures.** If the right passage never reached the prompt, no amount of tuning the generator will fix it. Check retrieval separately.

## Key takeaways

- Prompting changes instructions, RAG changes the knowledge supplied at query time, and fine-tuning changes the weights.
- Start with a prompt and an eval set, then add retrieval for knowledge gaps and fine-tuning for stubborn behaviour gaps.
- LoRA and other PEFT methods make fine-tuning far lighter by training only a small set of parameters.
- The approaches stack, and the evals tell you which layer to work on next.
