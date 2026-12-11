---
slug: evaluating-rag-systems
title: Evaluating RAG Systems: Testing Retrieval and Answers Separately
category: Evaluation
description: How to measure a RAG system's retrieval and its generated answers separately, build a labelled test set, and catch regressions.
concepts: [rag, evaluation, search]
updated: 2026-12-11
---

A [RAG system](/articles/what-is-rag) can fail in two places. The retriever can miss the passage that holds the answer, or the model can get the right passage and still write something it doesn't support. Both look like a wrong answer, so scoring only the final answer won't tell you which part to fix.

So you measure the two halves separately. For the wider picture of test sets, scoring methods and monitoring, see [How to Evaluate AI Systems](/articles/how-to-evaluate-ai-systems).

## Part 1: measuring retrieval

Retrieval evaluation needs three things: a set of queries, the corpus of documents or chunks, and labels saying which documents are relevant to each query. The Sentence Transformers library's `InformationRetrievalEvaluator` takes exactly these as inputs: a dictionary of queries, a dictionary of corpus documents, and a mapping from each query ID to its set of relevant document IDs.

Here is how that evaluator's source code defines its metrics over the top k results:

- **Recall@k**: the number of relevant documents in the top k, divided by the total number of relevant documents for that query.
- **Precision@k**: the number of relevant documents in the top k, divided by k.
- **Accuracy@k**: whether at least one relevant document appears in the top k.
- **MRR@k** (mean reciprocal rank): one divided by the rank of the first relevant result, averaged over queries. It rewards putting a relevant result first.
- **NDCG@k** (normalized discounted cumulative gain): gives credit for each relevant result, discounted by a log of its position, then normalized against the best possible ordering. It rewards getting all the relevant results near the top.

Recall matters most for RAG, because the model can only use what reaches it. MRR and NDCG matter more when you pass only a few chunks to the model.

These metrics are deterministic and cheap to rerun on every change to [chunking](/articles/chunking-strategies-for-rag) or [embeddings](/articles/what-are-embeddings).

## Part 2: measuring the answer

Generation metrics look at the question, the retrieved context and the response together. The RAGAS paper describes a framework for evaluating RAG pipelines "without having to rely on ground truth human annotations", across dimensions like whether the retriever finds relevant, focused passages and whether the model uses them faithfully. The ragas library implements metrics for these, many of them judged by an LLM. As of December 2026, its documentation lists these among its metrics:

- **Faithfulness**: the share of claims in the response that can be supported by the retrieved context. An LLM breaks the answer into claims and checks each one. This is the groundedness check.
- **Answer Relevancy** (listed as Response Relevancy in the docs index): an LLM generates questions from the response, and the score is the average cosine similarity between their embeddings and the embedding of the original question. The docs say it judges how well the answer matches the question's intent "without evaluating factual accuracy".
- **Context Precision**: whether relevant chunks are ranked above irrelevant ones in the retrieved context.
- **Context Recall**: how much of a reference answer's content can be attributed to the retrieved context. The docs note it "always requires a reference".
- **Context Relevance** (in the docs' Nvidia metrics section): an LLM judge rates whether the retrieved contexts are pertinent to the question.

Context precision, recall and relevance are retrieval measures too, usually judged by an LLM instead of computed from relevance labels. Context Relevance needs no reference at all, which helps before you have labels.

## Reference-free and reference-based metrics

Faithfulness needs only the question, context and response, and Answer Relevancy only the question and response, so you can run them on live traffic. Others need a reference: Context Recall needs a reference answer, the default Context Precision compares each retrieved context against a reference answer, and its ID-based and non-LLM variants compare against reference contexts.

A faithful answer can still be wrong if the retrieved context is wrong or out of date. A relevant answer can be fluent and incorrect. And every LLM-judged score is itself a model output that can be mistaken. The ARES paper, for example, uses a small set of human-annotated datapoints to correct for its judges' prediction errors. Check a sample of judge scores against human judgment before you trust them, and keep at least some reference answers for correctness.

## Building the test set

1. **Collect real queries.** Pull them from logs, support tickets or the people who will use the system. Anthropic's evaluation guidance says to design evals that mirror your real-world task distribution.
2. **Label relevant chunks.** For each query, record the IDs of the chunks that contain the answer.
3. **Write reference answers** for a subset, or at least the key facts they must contain.
4. **Add edge cases.** Anthropic's guidance lists irrelevant or nonexistent input data and ambiguous cases among its examples. For RAG, include questions your corpus can't answer, where the right behaviour is to say so.
5. **Prefer more cases over perfect ones.** The same guidance says more questions with automated grading beats fewer hand-graded ones.

## A hypothetical worked example

Say you run an internal assistant over your company's HR policies. Your test set has real employee questions labelled with the policy sections that answer them, plus some the policies don't cover.

You switch embedding models, rerun the set and compare with the last run:

```json
{
  "change": "embedding model swap",
  "retrieval": { "recall@5": "lower than baseline", "mrr@10": "about the same" },
  "generation": { "faithfulness": "about the same", "answer_relevancy": "about the same" },
  "unanswerable_handled": "unchanged"
}
```

Faithfulness held, so the model still sticks to what it's given. Recall dropped, so some answers now come from the wrong sections. Without the split, you might have blamed the prompt. You look at the queries that lost their relevant chunk, see a pattern in policy names and acronyms, and test a hybrid keyword and vector search before shipping.

## Running it as a regression test

Treat the set like a unit test suite. Rerun it whenever you change chunk size, the embedding model, the retriever, the reranker, the prompt or the model. Store each run's scores, compare per query, and read the cases that got worse, since averages can hide them. Add each new production failure as a test case.

## What to watch for

- Scoring only end-to-end answers, so retrieval and generation problems blur together.
- Relevance labels tied to chunk boundaries that break when you re-chunk.
- Trusting LLM-judge scores without checking a sample by hand.
- Reading high faithfulness as correctness.
- No unanswerable questions in the set, so you never test whether the system declines.

A few retrieval numbers and a few judged answer scores, rerun on every change, tell you where a RAG system is failing and whether your last change helped.
