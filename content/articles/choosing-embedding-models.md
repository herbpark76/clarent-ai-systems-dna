---
slug: choosing-embedding-models
title: Choosing an Embedding Model: Benchmarks, Dimensions and Testing on Your Own Data
category: Data
description: How to pick a text embedding model for retrieval, from reading benchmarks to comparing dimensions and testing on your own queries.
concepts: [embeddings, vector-databases, search]
updated: 2026-12-11
---

The embedding model decides what "similar" means in your search or RAG system. Every document and every query passes through it. If you are new to the idea, start with [What Are Embeddings?](/articles/what-are-embeddings). This article covers the next step: picking a model and checking it works on your data.

## What a benchmark can tell you

A common starting point is the **Massive Text Embedding Benchmark (MTEB)** and its public leaderboard. The original MTEB paper describes 8 embedding tasks covering 58 datasets and 112 languages, and it benchmarked 33 models. Its motivation was that a model that does well on one task, such as semantic textual similarity (STS), may not do as well on others like clustering or reranking. As of December 2026, the project README says MTEB has since been heavily expanded in a multilingual follow-up, MMTEB.

The paper's headline finding is worth keeping in mind: "no particular text embedding method dominates across all tasks." A model that ranks well on an overall average may be ordinary on the one task you care about.

Use the leaderboard to build a shortlist. Look at retrieval scores rather than the overall average, and check whether the datasets resemble your content. Rankings change often, so a position you see is only true on the day you look. This article deliberately names no top models.

## What to compare between candidates

Once you have three or four candidates, compare them on the properties that shape your system.

1. **Maximum sequence length.** Models stop reading at a limit. As of December 2026, the model card for `all-MiniLM-L6-v2` says "input text longer than 256 word pieces is truncated." Anything past the limit is silently ignored, which matters for how you size chunks (see [Chunking Strategies for RAG](/articles/chunking-strategies-for-rag)).
2. **Dimensions and storage.** Each vector has a fixed size, such as 768 or 1024 dimensions. Bigger vectors cost more storage and make each comparison slower.
3. **Similarity function and normalization.** Some models are tuned for dot product, others produce normalized vectors of length 1. The Sentence Transformers docs note that normalized vectors "can be used with dot-product, cosine-similarity and Euclidean distance," and that dot product on normalized embeddings is equivalent to cosine similarity. Configure your vector index to match what the model expects.
4. **Query and document prompts.** Many retrieval models are asymmetric and expect a different prefix for queries and documents. As of December 2026, the `nomic-embed-text-v1.5` card says the input "*must* include a *task instruction prefix*", using `search_query:` for questions and `search_document:` for indexed text. Instruction-style models take a longer prompt, such as "Represent the Wikipedia question for retrieving supporting documents: ". Leaving the prefix out is an easy way to get poor results from a good model.
5. **Language coverage.** If your content spans languages, check which ones the model was trained on. The Sentence Transformers docs note that in some multilingual encoders, such as multilingual BERT and XLM-RoBERTa out of the box, the same sentence in two languages is mapped to different places.
6. **Licence.** Open model cards state a licence in their metadata (as of December 2026, both cards above list `apache-2.0`). Check it before you build on a model.
7. **Hosted or self-hosted.** An API model saves infrastructure work but ties you to the provider's pricing, limits and model lifecycle. A self-hosted model keeps text in your environment, and you run it.

## Matryoshka embeddings: shrinking vectors after the fact

**Matryoshka Representation Learning (MRL)** trains a model so a single embedding can be cut down to fit different compute budgets. The paper reports up to 14x smaller embedding size at the same level of accuracy for ImageNet-1K classification, and shows the method extends to language models such as BERT.

In practice, a model trained this way lets you keep only the first N dimensions of each vector. The Sentence Transformers docs describe training on 768, 512, 256, 128, 64 and 32 dimensions at once, and suggest a "shortlisting and reranking" pattern: search with short vectors, then rescore the shortlist with full ones. The `nomic-embed-text-v1.5` card publishes MTEB scores at several sizes from 768 down to 64, so you can see the trade-off.

Two cautions. Truncation holds up much better on models trained for it than on standard models, so check the model card. And follow the card's recipe: the nomic example normalizes the vectors again after truncating.

## Build a small retrieval eval on your own data

The step that matters most is testing candidates on your own queries, and a small set is enough. The Sentence Transformers `InformationRetrievalEvaluator` takes three things:

- `queries`: query ID to query text
- `corpus`: document ID to document text
- `relevant_docs`: query ID to the set of relevant document IDs

It then reports, among others:

- **Recall@k**: of the relevant documents for a query, the fraction found in the top k.
- **MRR@k** (mean reciprocal rank): 1 divided by the rank of the first relevant result in the top k (0 if there is none), averaged over queries. A first hit at rank 1 scores 1, at rank 2 scores 0.5.
- **NDCG@k**: rewards relevant results more when they appear higher, scaled against a perfect ranking.

The evaluator also accepts a `query_prompt` and `corpus_prompt`, and a `truncate_dim`, so you can test prefixes and Matryoshka sizes in the same run.

### A worked example (hypothetical)

Say you run an internal help desk search over a few thousand policy documents. You pull 60 real questions from support tickets and, for each, mark the one to three documents a support lead says answer it. You chunk the documents as production will and run the evaluator for each candidate:

```python
# Import path as of sentence-transformers 6.3.0, the current release in December 2026
from sentence_transformers import SentenceTransformer
from sentence_transformers.sentence_transformer.evaluation import InformationRetrievalEvaluator

evaluator = InformationRetrievalEvaluator(
    queries=queries,            # {"q1": "How do I claim travel expenses?", ...}
    corpus=corpus,              # {"doc-17": "Travel expenses must be ...", ...}
    relevant_docs=relevant_docs,  # {"q1": {"doc-17"}, ...}
    query_prompt="search_query: ",
    corpus_prompt="search_document: ",
    name="helpdesk",
)
model = SentenceTransformer("nomic-ai/nomic-embed-text-v1.5")
print(evaluator(model))
```

Compare Recall@10 if a reranker or LLM will read the top 10, and MRR if users mostly look at the first result. Run each candidate at the dimension you actually plan to store. Keep the question set as a regression test. [How to Evaluate AI Systems](/articles/how-to-evaluate-ai-systems) covers eval sets more broadly.

## What to watch for

- **Switching models means re-embedding everything.** Each model produces its own vector space, often with a different number of dimensions. A query embedded by one model cannot be meaningfully compared with documents embedded by another. Plan for a full re-index and keep the original text so you can do it.
- **Mismatched prefixes or similarity functions** between indexing and query time. Record the model name, prompts and dimension with the index.
- **Testing on tidy, invented questions.** Use real queries from logs or tickets.
- **Chasing small score gaps.** On a set of 60 questions, a difference of one or two queries may well be noise.

## Summary

Use benchmarks for a shortlist, compare the practical properties, then test on your own queries with recall, MRR and NDCG. Choose a model you can keep for a while, because changing it means rebuilding your index. For how the resulting vectors fit into a wider retrieval design, see [Vector Databases vs Knowledge Graphs](/articles/vector-dbs-vs-knowledge-graphs).
