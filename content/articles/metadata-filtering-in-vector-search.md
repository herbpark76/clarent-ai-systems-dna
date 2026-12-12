---
slug: metadata-filtering-in-vector-search
title: "Metadata Filtering in Vector Search: Scoping Retrieval Without Losing Results"
category: Retrieval
description: How to scope vector search with metadata filters, why filtered approximate search can return too few results, and how to fix it.
concepts: [metadata, vector-databases, rag, search, security]
updated: 2026-12-11
---

Vector search finds the chunks closest in meaning to a question. It doesn't know which customer owns a chunk, which product version it describes, or whether the person asking may read it. **Metadata filtering** adds those conditions, so the search only returns chunks that are both similar and in scope.

The catch is that filters and approximate nearest neighbor (ANN) indexes don't always cooperate. The failure is quiet: fewer results than you asked for, sometimes none.

## Why you filter

- **Tenant or permission scope.** Customer A must never see customer B's documents, and internal notes must not reach external users.
- **Product version.** An answer about version 5 built from version 3 docs is confidently wrong.
- **Date and status.** Current material by default, older material only for "as of" questions.
- **Document type.** Policy versus forum post versus release note.
- **Language.** Return chunks in the language the user is reading.

[RAG for Vertical Data](/articles/rag-for-vertical-data) covers why time, scope and authority matter in specialized domains, and [Chunking Strategies for RAG](/articles/chunking-strategies-for-rag) explains why metadata belongs on every chunk.

## What to attach at ingestion

Decide your filter fields before you load data and write them onto every chunk as typed columns or payload fields: tenant ID, visibility or access group, product version, document type, language, published date and status. Copy them from the source system. Don't ask a model to infer a tenant or permission level from the text.

Order matters in some databases. Qdrant's documentation says payload indexes should be created before ingesting data, because its filterable HNSW index only gets filter-aware edges when it is built after the payload indexes exist. Otherwise you have to rebuild the HNSW index.

## Three ways to combine a filter with ANN search

1. **Pre-filtering.** Find the matching rows, then search only those. Reliable, but slow if the filter matches a large share of the data.
2. **Post-filtering.** Run the ANN search, take the top candidates, then drop the ones that fail the filter. Fast, and the source of the classic bug.
3. **Filtering during the search.** The index walks its graph or lists and only accepts matching items as results, continuing until it has enough.

Say you ask for 10 results and the index returns its 40 nearest candidates. If your tenant owns 1% of the rows, quite possibly none of those 40 belong to them. The filter removes everything and the model gets an empty context. Weaviate's docs describe this: with a restrictive post-filter, "there is a chance that the original vector search does not contain any match at all."

## What pgvector does

pgvector's README lists several options for a `WHERE` clause on a nearest neighbor query:

- **An index on the filter column** (B-tree by default), which "can provide fast, exact nearest neighbor search in many cases." It notes exact indexes work well when the condition matches a low percentage of rows.
- **Partial indexes** when you filter by only a few distinct values, such as an HNSW index `WHERE (category_id = 123)`.
- **Partitioning** when you filter by many different values.
- For tenants, the README warns that a shared approximate index lets one tenant's vectors affect recall and speed for others, and recommends list partitioning or separate tables.

With an HNSW or IVFFlat index, pgvector applies the filter after the index is scanned, so filtered queries can come back short. **Iterative index scans**, added in pgvector 0.8.0 (released 2024-10-30), fix this by scanning more of the index until enough rows are found or a limit is hit. The settings are:

- `hnsw.iterative_scan` and `ivfflat.iterative_scan`, set to `strict_order` or `relaxed_order` (`relaxed_order` can return results slightly out of distance order).
- `hnsw.max_scan_tuples` (20,000 by default) and `hnsw.scan_mem_multiplier` (a multiple of `work_mem`, 1 by default).
- `ivfflat.max_probes` for IVFFlat.

As of December 2026, pgvector 1.0.0 (released 2026-12-08) turns iterative scans on by default for HNSW. Its upgrade notes warn this can slow queries that filter on distance, and suggest a materialized CTE with the distance filter outside it, or `ALTER DATABASE dbname SET hnsw.iterative_scan = off`. On 0.8.x you enable them yourself.

## How dedicated vector databases handle it

**Qdrant** pairs the vector index with **payload indexes** on filtered fields, which also help its query planner estimate filter cardinality. Its filterable HNSW adds extra graph edges per indexed field. Since v1.16.0 it also offers ACORN, which looks at neighbors of neighbors when direct neighbors are filtered out, for combinations of strict filters. A strict mode option can reject queries that filter on unindexed fields.

**OpenSearch** documents "efficient k-NN filtering", applied during the search, which "ensures that `k` results are returned (if there are at least `k` results in total)." Its post-filtering options, by contrast, "may return significantly fewer than `k` results for a restrictive filter."

## A worked example: multi-tenant support docs

Say you run a help assistant for many customers, each with their own support articles. A hypothetical pgvector schema, partitioned by tenant:

```sql
CREATE TABLE doc_chunks (
  id bigserial,
  tenant_id int NOT NULL,
  product_version text NOT NULL,
  doc_type text NOT NULL,       -- 'guide', 'release_note', 'faq'
  language text NOT NULL,
  visibility text NOT NULL,     -- 'public' or 'internal'
  content text NOT NULL,
  embedding vector(1024)
) PARTITION BY LIST (tenant_id);

CREATE TABLE doc_chunks_t42 PARTITION OF doc_chunks FOR VALUES IN (42);
CREATE INDEX ON doc_chunks_t42 USING hnsw (embedding vector_cosine_ops);
CREATE INDEX ON doc_chunks_t42 (product_version, language);
```

The query, with every scope value bound by your server:

```sql
BEGIN;
SET LOCAL hnsw.iterative_scan = relaxed_order;
SELECT id, content, embedding <=> $1 AS distance
FROM doc_chunks
WHERE tenant_id = $2              -- from the authenticated session
  AND visibility = ANY($3)        -- from the user's role
  AND product_version = $4
  AND language = $5
ORDER BY distance
LIMIT 8;
COMMIT;
```

The tenant condition lets Postgres prune to one partition, so other tenants' vectors never enter the search. Iterative scanning then keeps going until it finds eight rows matching the other filters or hits a scan limit. Because this uses `relaxed_order`, the eight rows can come back slightly out of distance order, so re-sort them in your application (or use `strict_order`) if exact order matters.

## Filters are not access control on their own

A filter only protects data if your server decides its value. If the model writes the filter, for example through a search tool with a `tenant_id` argument, a prompt injection can ask for another tenant. Take tenant and permission values from the authenticated session, and treat any model-supplied arguments (version, date, language) as suggestions you validate, as [How Tool Calling Works](/articles/how-tool-calling-works) describes.

OWASP's LLM08:2025, Vector and Embedding Weaknesses, warns of context leakage between users in multi-tenant vector databases and recommends permission-aware vector stores. In Postgres you can add **row-level security** as a backstop: with it enabled, rows are only visible if a policy allows them. Superusers always bypass it and table owners normally do, so connect your app as a separate role.

## What to watch for

- **Short or empty results.** Log how many rows each retrieval returns, and investigate any filtered query that returns fewer than its limit.
- **Unindexed filter fields.** They work, slowly. Index what you filter on.
- **Stale metadata.** A document moved to another product keeps its old tags until re-ingested.
- **Version changes.** Defaults such as pgvector's iterative scans change between releases. Read the upgrade notes.

Get the metadata right at ingestion, decide scope on the server, and check that filtered queries return what you asked for. See also [Guardrails](/articles/guardrails-keeping-ai-systems-safe-and-on-task).
