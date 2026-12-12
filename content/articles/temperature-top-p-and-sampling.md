---
slug: temperature-top-p-and-sampling
title: Temperature, Top-p and Sampling: How LLMs Choose the Next Token
category: Foundation
description: How a language model turns a probability distribution into the next token, and what temperature, top-k, top-p, stop sequences and max tokens change.
concepts: [llms, tokens, prompt-engineering, apis]
updated: 2026-12-11
---

A language model doesn't produce a sentence in one go. It produces one [token](/articles/what-are-tokens) at a time, and at each step it gives you a score for every token in its vocabulary. Turning those scores into one chosen token is called **decoding**, and the settings you may have seen in an API (temperature, top-p, top-k) are knobs on that step.

## The model outputs a distribution

At each step the model reads everything so far and scores every possible next token. Those scores, called **logits**, are turned into probabilities that add up to 1. This is the "predict the next token" step from [what an LLM is](/articles/what-is-an-llm): the prediction is a whole distribution, and something has to pick from it.

There are two basic ways to pick.

1. **Greedy decoding.** Always take the most likely token. The Hugging Face Transformers library uses this as its default strategy, and its docs note that it works for short outputs but tends to repeat itself on longer ones.
2. **Sampling.** Draw a token at random, weighted by the probabilities. Every token with a non-zero probability has some chance of being chosen, so output is more varied.

Holtzman and colleagues, in the paper that introduced nucleus sampling, describe the problem with always chasing the most likely text: it comes out "bland and strangely repetitive". Pure sampling has the opposite problem: the long tail of unlikely tokens occasionally gets picked. Temperature, top-k and top-p are ways of shaping the distribution before you sample.

## Temperature reshapes the distribution

**Temperature** divides the logits by a number before they become probabilities. In the Transformers source code it is a single division.

- Temperature below 1 sharpens the distribution. Likely tokens get more likely and unlikely ones fade.
- Temperature of 1 leaves it unchanged.
- Temperature above 1 flattens it, so unlikely tokens get more of a chance.

As temperature approaches 0, all the probability piles onto the top token, so sampling behaves like greedy decoding. Transformers actually rejects a temperature of exactly 0 and tells you to turn sampling off instead if you want greedy output.

## Top-k and top-p cut off the tail

- **Top-k** keeps only the k most likely tokens and samples from those. The number is fixed, whether the model is confident or not.
- **Top-p**, or **nucleus sampling**, keeps the smallest set of most likely tokens whose probabilities add up to at least p. The paper describes this as sampling from "the dynamic nucleus" while "truncating the less reliable tail". When the model is confident, the nucleus is small. When many continuations are plausible, it grows.

After truncation, the kept probabilities are rescaled to add up to 1 and a token is drawn.

## A worked example with made-up numbers

Say the text so far is "The meeting is on". These next-token probabilities are invented purely to show the arithmetic.

| Token | Probability (T = 1) | T = 0.5 | T = 2 |
|---|---|---|---|
| Monday | 0.50 | 0.685 | 0.379 |
| Tuesday | 0.30 | 0.247 | 0.294 |
| Friday | 0.15 | 0.062 | 0.208 |
| banana | 0.05 | 0.007 | 0.120 |

At temperature 0.5, "Monday" rises to about two in three and "banana" nearly disappears. At temperature 2, "banana" gets better than a one-in-ten chance.

Now apply truncation to the original column:

- **Top-k = 2** keeps Monday and Tuesday. Rescaled, that's 0.625 and 0.375.
- **Top-p = 0.9** sorts the tokens and adds them up: 0.50, then 0.80, then 0.95. The total first passes 0.9 at Friday, so Monday, Tuesday and Friday stay and "banana" is dropped. Rescaled: 0.526, 0.316 and 0.158.
- **Greedy** picks Monday every time.

## Stopping: max tokens and stop sequences

Decoding repeats until something stops it. Two settings control that.

- **Max tokens** caps how many tokens are generated. In Anthropic's Messages API the response's `stop_reason` tells you whether the model finished naturally (`end_turn`) or hit the limit (`max_tokens`). Anthropic's docs also note the model may stop before the cap.
- **Stop sequences** are strings that end generation when they appear. In the same API, `stop_reason` becomes `stop_sequence` and the response tells you which one matched.

## What APIs expose, as of December 2026

- **OpenAI's published API specification** describes `temperature` as a value from 0 to 2 with a default of 1, and `top_p` as nucleus sampling where 0.1 means only the tokens in the top 10% of probability mass are considered. Each description recommends altering it or the other one, "but not both".
- **Anthropic's Claude API** docs say `temperature`, `top_p` and `top_k` are not supported on Claude 4.7 and later models and Claude Mythos Preview, or on any model starting with API version `2026-10-21`. Setting them to a non-default value returns a 400 error, and starting with `2026-10-21` any value does. The docs recommend omitting them and using prompting to guide behavior instead.
- **Open-weight models run with Transformers** expose all of these through a generation config. If a model doesn't set them, the library falls back to temperature 1.0, top-k 50 and top-p 1.0, with sampling off (`do_sample=False`) unless it is turned on.

## Temperature 0 is not a determinism switch

It's common to set temperature to 0 and expect the same answer every time. As of December 2026, Anthropic's Claude Opus 5.5 migration guide notes that `temperature = 0` "never guaranteed identical outputs on prior models." Treat a low temperature as "more consistent", and if you need exactly repeatable output, store the result rather than regenerating it.

## Practical settings, as reasoning

These are starting points to test, not measured rules.

- **Extraction, classification, code, anything with one right answer.** You want the most likely token, so low temperature or greedy decoding makes sense where the API allows it.
- **Drafting, brainstorming, varied phrasings.** Some randomness helps, so a moderate temperature or a top-p below 1 is a reasonable place to start.
- **Models that don't accept sampling parameters.** Move the intent into the prompt: ask for one answer in a fixed format, or ask explicitly for several different options.

## Common mistakes

- **Tuning temperature and top-p together.** Both reshape the same distribution, so it's hard to tell which change did what. OpenAI's spec recommends changing one.
- **Sending parameters a model rejects.** On the Claude models and API versions above, this is a 400 error, so remove them during migration.
- **Ignoring the stop reason.** Truncated output passed on unchecked is a quiet bug.
- **Fixing quality problems with sampling alone.** If answers are wrong, look at the prompt, the context or the model first.

## Summary

The model gives you a distribution, and decoding picks from it. Temperature reshapes it, top-k and top-p trim it, and stop settings decide when to stop. Check what your model and API version accept before relying on any of them.
