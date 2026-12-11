---
slug: vector-index-types-hnsw-and-ivf
title: Vector Index Types: HNSW, IVF and the Recall-Speed Trade-Off
category: Data
description: How HNSW and IVF vector indexes work, which settings trade recall for speed, and how to check recall on your own queries.
concepts: [vector-databases, embeddings, search]
updated: 2026-12-11
---

Once your documents are turned into [embeddings](/articles/what-are-embeddings), finding relevant ones means finding the vectors closest to a query vector. The simplest way is to compare the query with every stored vector and keep the closest few. That is **exact nearest-neighbour search**, and it always finds the true nearest neighbours. pgvector, the Postgres extension, does this by default and its documentation describes it as providing "perfect recall".

The catch is that every query touches every row, so the work grows with the size of the table.

An **approximate nearest-neighbour (ANN) index** fixes this by searching only part of the data. In pgvector's words, it "trades some recall for speed". **Recall** here means the share of the true nearest neighbours that the index actually returns. The FAISS library, which contains several search methods, says most of its indexing structures correspond to trade-offs between search time, search quality, memory used per vector, training time, adding time, and the need for external data for training.

This article covers two common families: HNSW and IVF.

## How HNSW works

HNSW stands for Hierarchical Navigable Small World. The original paper describes it as a **multi-layer structure of proximity graphs**. Each stored vector is a node linked to nearby vectors. The layers hold nested subsets of the stored vectors. The highest layer a vector appears in is chosen at random, with an exponentially decaying probability, so higher layers hold fewer vectors.

The paper says this keeps the links separated by their characteristic distance scales. Search starts from the upper layer, and the paper says that, together with the scale separation, this allows a logarithmic complexity scaling.

## How IVF works

IVF indexes are built on inverted lists, the term pgvector's README uses for them. pgvector's version is called **IVFFlat**. Its documentation puts it simply: the index "divides vectors into lists, and then searches a subset of those lists that are closest to the query vector". The lists come from clustering. pgvector's build runs a k-means step to find cluster centres, then assigns each vector to a list.

At query time you check only the few lists whose centres sit closest to your query. If a true neighbour landed in a list you skipped, you miss it. That is where IVF loses recall.

## How they compare in pgvector

As of December 2026, pgvector's README (version 1.0.0) compares the two like this:

- **HNSW** has better query performance in terms of the speed-recall trade-off, but builds more slowly and uses more memory.
- **IVFFlat** builds faster and uses less memory, but has a worse speed-recall trade-off.
- **HNSW can be created on an empty table**, because it has no training step. IVFFlat should be created after the table has some data, since its lists are learned from that data.

## The settings that matter

All defaults below are from the pgvector README as of December 2026.

**HNSW, at build time:**

- `m` is the maximum number of connections per layer. Default 16.
- `ef_construction` is the size of the candidate list used while building the graph. Default 64. Higher values give better recall but slower builds and inserts.

In its advice on index build time, the README says to use the defaults unless you see low recall.

**HNSW, at query time:** `hnsw.ef_search` is the size of the candidate list during search. Default 40. Higher means better recall and slower queries.

**IVFFlat, at build time:** `lists` is the number of lists. The README suggests starting at `rows / 1000` for up to 1 million rows and `sqrt(rows)` above that.

**IVFFlat, at query time:** `ivfflat.probes` is how many lists to search. The default is -1, which means `sqrt(lists)`. Higher means better recall and slower queries. Setting it to the number of lists gives exact nearest-neighbour search (the planner then won't use the index).

## A worked example

Say you run a support search tool over a hypothetical table of 500,000 ticket embeddings. These numbers are illustrative, not measured. Following the README's starting points, you would pick 500 lists (rows / 1000, since the table is under 1 million rows), and probes would default to about 22 (the square root of 500 is about 22.4).

For HNSW you might begin with the defaults:

```sql
CREATE INDEX ON items USING hnsw (embedding vector_l2_ops) WITH (m = 16, ef_construction = 64);
```

If recall turns out too low, raise the search candidate list for one query at a time and compare:

```sql
BEGIN;
SET LOCAL hnsw.ef_search = 100;
SELECT ...
COMMIT;
```

## Measure recall on your own queries

You cannot know your recall from defaults. pgvector's advice is to "monitor recall by comparing results from approximate search with exact search". Turning off index scans forces an exact search:

```sql
BEGIN;
SET LOCAL enable_indexscan = off; -- use exact search
SELECT ...
COMMIT;
```

A practical routine:

1. Collect a sample of real queries from your application.
2. Run each with the index and record the top results.
3. Run each again with index scans off and record the exact top results.
4. For each query, count how many exact results the approximate search also returned. Average across the sample.
5. Adjust `hnsw.ef_search` or `ivfflat.probes` and repeat until recall and latency are both acceptable.

## Smaller indexes with quantization

**Quantization** stores vectors in a compressed form. FAISS notes that methods using compressed codes generally give less precise search but can scale to billions of vectors in memory on one server. For smaller indexes, the pgvector README points to two options: index at half precision with the `halfvec` type, or use binary quantization, which the README recommends for smaller indexes and faster builds at scale. For binary quantization, it suggests re-ranking the candidates by the original vectors to recover recall.

## Common mistakes

- **Expecting identical results after adding an index.** pgvector warns that queries return different results once an approximate index exists.
- **Building IVFFlat on too little data.** If an IVFFlat query returns fewer rows than expected, the README says the index was likely created with too little data for the number of lists.
- **Forgetting filters.** The README for pgvector 0.8.7 explained that with approximate indexes, filtering is applied after the index is scanned, so a query with a `WHERE` clause can return fewer rows than you asked for. Iterative index scans scan more of the index until enough results are found, or until a limit such as `hnsw.max_scan_tuples` or `ivfflat.max_probes` is reached. As of December 2026, the current README says pgvector 1.0 enables them by default for HNSW, and for IVFFlat it shows enabling them with `SET ivfflat.iterative_scan = relaxed_order;`.
- **Sharing one index across tenants.** The README notes that one tenant's vectors can affect recall and speed for others, and suggests list partitioning or separate tables.

## Choosing

Use exact search while your table is small. When latency becomes a problem, try HNSW with default settings, measure recall against exact search on real queries, and only then start tuning. Pick IVFFlat if build time or memory matters more to you than query performance. For how these indexes fit into a retrieval pipeline, see [What is RAG](/articles/what-is-rag) and [Vector databases vs knowledge graphs](/articles/vector-dbs-vs-knowledge-graphs).
