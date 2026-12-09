---
slug: what-is-chunking
title: What Is Chunking?
category: Retrieval
description: Why AI systems cut long documents into smaller passages before answering questions about them, and what goes wrong when the cuts are in the wrong place. No technical background needed.
concepts: [chunking, rag, embeddings, context-windows]
updated: 2026-12-09
---

Ask a company AI assistant a question about the travel policy and it answers in a few seconds, quoting the right paragraph. It didn't read the whole 60-page handbook to do that. Long before you asked, the handbook was cut into small passages so the system could find the right one quickly. That cutting step is called **chunking**.

## The one-sentence version

Chunking is splitting long documents into smaller passages, so an AI system can find and use only the part that answers the question.

Each passage is called a **chunk**. A chunk is usually somewhere between a paragraph and a page long.

## Why not just give the AI the whole document?

There are three reasons.

**It may not fit.** A model can only look at a limited amount of text at once. That limit is its [context window](/articles/what-is-a-context-window). One handbook might fit. A whole company's worth of policies, contracts and manuals won't.

**It costs more and takes longer.** AI services charge by the amount of text the model reads. Sending 60 pages to answer a one-line question is like photocopying the whole binder every time someone asks where the stapler is.

**The answer gets worse.** When a model is handed a lot of unrelated text, the one sentence that matters is easier to miss. Giving it three relevant passages usually produces a better answer than giving it three hundred pages.

## Where chunking fits

Systems that answer questions from your own documents typically work in two stages. This approach is called [RAG](/articles/what-is-rag), and it has its own lesson.

Before anyone asks a question:

1. Each document is split into chunks.
2. Each chunk is filed so it can be found by what it means. (This uses [embeddings](/articles/what-are-embeddings), which place passages on similar topics close together.)

When someone asks a question:

1. The system finds the handful of chunks that best match the question.
2. Those chunks are handed to the model along with the question.
3. The model writes its answer from them.

The model only ever sees the chunks that were retrieved. So the quality of the answer depends heavily on how the document was cut up in the first place.

Think of adding tabs to a thick binder. With good tabs, you flip straight to "Travel" and read two pages. With no tabs, or tabs in the wrong places, you either read everything or miss the page you needed.

## Too big, too small, about right

The main decision in chunking is how big the pieces should be.

**Too big.** If each chunk is ten pages, a question about meal limits pulls back ten pages that also cover flights, hotels and car rental. The model has to dig through all of it, and you are close to the "whole document" problem again.

**Too small.** If each chunk is a single sentence, you might retrieve "The limit is $75 per day." The limit for what? Meals? Hotels? The sentence that explained it was cut off and filed somewhere else.

**About right.** A good chunk is a piece of text that makes sense when read on its own. In practice that often means a section or a few related paragraphs, kept together with their heading.

## A worked example

A handbook has this section:

> **4.2 Meals.** Employees may claim up to $75 per day for meals while traveling. Receipts are required for any single meal over $25. Alcohol is not reimbursable.

Suppose the system splits text every 20 words, with no regard for sentences or headings. One chunk ends at "...for any single meal" and the next starts with "over $25. Alcohol is not reimbursable." Neither piece is clear by itself. When someone asks "do I need a receipt for a $30 dinner?", the system may retrieve only half the rule, and the model may answer wrongly or say it doesn't know.

Now suppose the system splits at section headings instead. Section 4.2 stays in one piece, with its title attached. The same question retrieves the complete rule, and the model can answer and quote it.

It's the same document and the same AI model, but the answers are very different. The only thing that changed was where the cuts were made.

## Two things good systems do

**Follow the document's own structure.** Headings, sections, numbered clauses and table rows are natural places to cut. Cutting at a fixed number of words is simpler to build, and it's the usual cause of chunks that stop mid-thought.

**Let chunks overlap a little.** Repeating a sentence or two at the start of each chunk means an idea that straddles a boundary still appears whole in at least one of them.

Many systems also attach a label to each chunk, such as the document title, section name and date, so the model knows where a passage came from and how current it is.

## Why this matters if you never build one

You may never choose a chunk size yourself. It still helps to know the idea.

- If an assistant gives an answer that is half right, or says a document doesn't mention something you know is in it, poor chunking is a likely cause. The fix may not need a better model.
- Well-organized documents work better with AI. Clear headings, one topic per section and tables with labeled columns all make clean chunks.
- When evaluating an AI product that works with your documents, ask how it splits them. "By section, with headings kept" is a much better answer than "every 500 characters".

If you want the builder's view, with specific sizes and strategies, see [Chunking Strategies for RAG](/articles/chunking-strategies-for-rag).

## Key takeaways

- Chunking is cutting documents into smaller passages so the right one can be found and handed to the model.
- It's needed because the whole library won't fit, costs more to send and makes answers worse.
- Chunks that are too big bury the answer. Chunks that are too small lose the meaning. A good chunk makes sense when read alone.
- The model only sees what was retrieved, so careless cuts lead to wrong or incomplete answers, even with a strong model.

**Where to go next on the map:** [RAG](/concepts/rag) · [Embeddings](/concepts/embeddings) · [Metadata](/concepts/metadata)
