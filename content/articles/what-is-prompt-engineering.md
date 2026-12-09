---
slug: what-is-prompt-engineering
title: What Is Prompt Engineering?
category: Foundation
description: How to ask an AI tool for what you want and get a useful answer the first time. Plain English, no technical background needed.
concepts: [prompt-engineering, llms, context-windows]
updated: 2026-12-09
---

Two people can ask the same AI tool for the same thing and get very different results. One gets a vague, generic answer. The other gets something they can use straight away. The difference is usually the **prompt**: the words you type in. **Prompt engineering** is the skill of writing those words well.

## The one-sentence version

Prompt engineering is giving an AI clear instructions, the right background and an example of what you want, so you get a useful answer more often.

The name makes it sound technical. It isn't. If you can brief a colleague, you can write a good prompt.

## Why the wording matters so much

An [LLM](/articles/what-is-an-llm) writes its answer by predicting what should come next, based on the text in front of it. Your prompt *is* that text. The model can't see your screen, doesn't know your job and has no idea what you asked for last week. It only has what you typed.

So when a prompt is short and vague, the model fills the gaps with the most average answer it can produce. Ask "write an email about the delay" and you get a polite, generic email about a delay. It can't know which delay, who the customer is or how formal you want to sound, so it guesses.

Think of the model as a smart new hire on their first day. They are capable and quick, but they know nothing about your company. Hand them a sticky note that says "email about the delay" and you'd expect a poor result. Give them a proper brief and they do well.

## The four parts of a good prompt

Most good prompts contain the same four things. You don't need all four every time, but each one you add removes some guessing.

1. The job. Say exactly what you want done, and for whom. "Summarize this report for our CFO" is better than "summarize this".
2. The background. Add what a newcomer would need to know: who the audience is, what has already happened and what matters most.
3. The material. Paste in the document, email thread or numbers you want the model to work from. If you leave it out, the model falls back on general knowledge.
4. The format. Say what the answer should look like: three bullets, a table, under 100 words, a friendly tone.

## A worked example

Say a shipment to a customer is going to be late and you want help writing to them.

A first attempt:

> Write an email about the delay.

The reply will be bland and will include made-up details, because the model had nothing to go on.

A better version:

> Write an email to a customer, Dana at Northwind, telling her that order 4417 will arrive on March 14 instead of March 7. The cause was a supplier shortage, which is now resolved. Apologize once, don't over-explain, and offer free expedited shipping on her next order. Keep it under 120 words and keep the tone warm but professional.

This prompt has the job (an email to a customer), the background (what happened and why), the material (the order number and dates) and the format (length and tone). The answer will be close to something you can send.

Notice that the better prompt isn't clever. It's just complete.

## Three habits that help the most

**Show an example.** If you want answers in a particular style, paste one in and say "match this". One good example often does more than a paragraph of description.

**Ask it to show its work.** For anything involving reasoning or numbers, add "explain your steps" or "quote the sentence you relied on". This makes mistakes much easier to spot.

**Treat it as a conversation.** Your first prompt rarely has to be perfect. Read the answer, then say what to change: "shorter", "less formal", "you missed the refund policy". Refining in two or three rounds is normal and is usually faster than trying to write the perfect prompt up front.

## What prompting can't fix

A good prompt gets more out of the model. It doesn't change what the model is.

- It can't supply facts the model doesn't have. If the answer depends on your company's documents or on recent events, you have to provide them. Systems that do this automatically use a technique called [RAG](/articles/what-is-rag).
- It doesn't guarantee a correct answer. A well-written prompt lowers the chance of a made-up detail, but the model can still be confidently wrong. Check anything that matters.
- Telling the model to "be accurate" or "don't make mistakes" does very little. Giving it the source material and asking it to quote from it does a lot.

## When a prompt is used over and over

So far this has been about one person typing into a chat window. Companies also write prompts that run thousands of times inside a product, such as the standing instructions behind a customer support assistant. Those are often called **system prompts**.

The same four parts apply, but the stakes are higher, because one unclear sentence affects every customer. Teams test these prompts against many real examples before they go live. If you want to go further into that side, see [Prompt Engineering That Holds Up in Production](/articles/prompt-engineering-that-holds-up-in-production).

## Key takeaways

- The model only knows what's in your prompt. Vague questions get average answers.
- A good prompt covers the job, the background, the material and the format.
- Examples, "show your work" and follow-up corrections are the three habits that improve results the most.
- Prompting can't add facts the model doesn't have and can't guarantee accuracy. Supply the sources and check what matters.

**Where to go next on the map:** [Chunking](/concepts/chunking) · [RAG](/concepts/rag) · [Context Windows](/concepts/context-windows)
