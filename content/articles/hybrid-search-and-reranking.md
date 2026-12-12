---
slug: hybrid-search-and-reranking
title: "Hybrid Search and Reranking: Getting the Right Chunks into RAG"
category: Retrieval
description: How hybrid search combines keyword and vector results, how fusion works, and why a reranker should only score the top candidates.
concepts: [search, rag, embeddings, vector-databases, evaluation]
updated: 2026-12-11
---

A RAG system can only answer from the chunks it retrieves. The [RAG overview](/articles/what-is-rag) lists hybrid search and reranking as steps in the query path. This article explains how they work and how to tune them.

## Two kinds of search, two kinds of failure

**Keyword search** scores chunks by the words they share with the query. The usual scoring function is **BM25**, which is the default similarity in Elasticsearch. Its documentation describes it as a TF/IDF based similarity with built-in term frequency normalization, controlled by two parameters: `k1` for term frequency saturation and `b` for how much document length matters.

Keyword search is very good when the query contains a literal string that also appears in the right chunk, such as a part number or an error code. Paraphrase is its weak spot. The Sentence Transformers documentation notes that lexical search "will not recognize synonyms, acronyms or spelling variations." Ask "how tight should the bolts be?" and a chunk that only says "torque specification" may never match.

**Vector search** compares [embeddings](/articles/what-are-embeddings), so it finds chunks that mean the same thing in different words. It struggles with exact identifiers. A string like `4471-B` carries almost no meaning for an embedding model, so a chunk about `4471-C`, or a general page about brackets, can land just as close to the query as the chunk you need.

Each method fails where the other is strong, which is why hybrid search runs both.

## How hybrid search works

Hybrid search sends the query to both retrievers and merges the two result lists into one ranking. The hard part is the merge. Weaviate's docs point out that BM25 scores are not bounded the way vector distances are, and the OpenSearch documentation notes that the two "use different scales to calculate relevance scores", so you can't just add them together.

### Reciprocal Rank Fusion (RRF)

RRF ignores the scores entirely and uses only each chunk's position in each list. The Elasticsearch documentation gives the formula: for every result list that contains a document, add

```
1 / (k + rank)
```

where `rank` starts at 1 and `k` is a ranking constant. A chunk's final score is the sum across all lists.

A larger `k` gives lower-ranked documents more influence. As of December 2026, Elasticsearch calls it `rank_constant` and defaults it to 60, and Weaviate's ranked fusion uses `1/(RANK + 60)`. A chunk that appears in both lists, even at middling positions, often beats a chunk that tops only one. The OpenSearch docs recommend rank-based fusion when "you want a configuration that works without first measuring how your query clauses score documents."

### Weighted score fusion

The alternative keeps the scores. You first normalise each list onto a common scale, then take a weighted combination. One option is **min-max**: subtract the list's lowest score and divide by its range, so the best result becomes 1 and the worst 0. As of December 2026, min-max is OpenSearch's default normalisation, and Weaviate's default `relativeScoreFusion` (since v1.24) works the same way.

You then weight the two sides. In Weaviate this is `alpha`: 0 is keyword only, 1 is vector only. Its docs warn that the effective default can differ depending on your client library and server version, so set `alpha` explicitly. OpenSearch takes a `weights` array that must sum to 1.

Score fusion keeps the gaps between scores, which RRF throws away. The cost is that the weights need tuning.

## Retrieve, then rerank

Vector retrieval uses a **bi-encoder**: the query and each chunk are embedded separately, and chunk embeddings are computed ahead of time, which keeps search fast.

A **cross-encoder** takes the query and a chunk together and outputs one relevance score. The Sentence Transformers docs explain why it gives better results: it performs "attention across the query and the document." They also explain why it is often slower: it needs computation for each pair rather than each text, so scoring millions of pairs would be slow.

So you retrieve a wide candidate set cheaply, then let the cross-encoder rerank only those candidates. The Sentence Transformers docs describe retrieving, for example, 100 candidates and reranking only those. The pgvector README suggests either RRF or a cross-encoder to combine hybrid results, and you can do both: fuse, then rerank.

## A worked example: a part number query

Say you run a maintenance assistant over equipment manuals, and a technician asks: *"What torque for the 4471-B mounting bracket bolts?"*

Four chunks matter here:

- **A**: the 4471-B install guide, which names the part and gives the torque.
- **B**: the 4471-C install guide, a near-identical sibling part.
- **C**: a general page on bracket torque practice.
- **D**: a parts catalogue line listing 4471-B with no instructions.

Suppose the keyword retriever ranks D first and A second, because both contain `4471-B`. The vector retriever ranks C first, B second and A third, because they read like answers about bracket torque.

With RRF and `k = 60`:

```
A: 1/(60+2) + 1/(60+3) = 0.0161 + 0.0159 = 0.0320
C: 1/(60+1)            = 0.0164
D: 1/(60+1)            = 0.0164
B: 1/(60+2)            = 0.0161
```

Chunk A wins because both retrievers found it, even though neither put it first. A cross-encoder then rescores the top candidates. Because it reads "4471-B" in the query alongside "4471-C" in chunk B, it has a chance to push B down. These numbers are illustrative, not measurements.

## Tuning and evaluating

Test each setting against real queries before you change it:

1. **Build a query set** with both identifier-heavy and paraphrased questions (see the [evaluation guide](/articles/how-to-evaluate-ai-systems)).
2. **Measure retrieval recall at each stage**: keyword alone, vector alone, fused, and reranked. That shows where the right chunk gets lost.
3. **Tune the candidate depth.** Elasticsearch's docs note that a larger `rank_window_size` improves relevance at the cost of performance.
4. **Then adjust weights or `k`**, re-running the full set each time.

## Common mistakes

- **Adding raw scores.** BM25 and vector scores sit on different scales. Normalise or use RRF.
- **Leaving fusion defaults unexamined.** Defaults differ between products, versions and, in Weaviate's case, client libraries.
- **Reranking too few candidates.** If the right chunk sits at position 40 and you rerank 20, it is gone.
- **Blaming retrieval for chunking problems.** If the part number and the torque value land in different chunks, no fusion method fixes it. See [chunking strategies](/articles/chunking-strategies-for-rag).

## Key takeaways

- Keyword search handles exact strings, vector search handles paraphrase, and hybrid search runs both.
- RRF merges by rank with a constant `k` and needs little tuning. Score fusion normalises and weights scores and needs tuning.
- Cross-encoders generally perform better than bi-encoders but are slower, so they rerank a shortlist.

For vocabulary, versions and scope filters, see [RAG for vertical data](/articles/rag-for-vertical-data).
