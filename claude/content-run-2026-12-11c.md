# Content run, part 3: 2026-12-11

Continues `claude/content-run-2026-12-11b.md` (on branch `claude/practical-hamilton-d72nwi`). Same kit, with the scratchpad path, branch prefix and session link changed for this session.

## Setup
- **No CLAUDE.md** on `main`. The rules come from the README and the part 2 log and kit.
- **Branches:** one per PR, named `claude/serene-hawking-7d38lm-<topic>` and cut from `main`. This log and the kit copy are on `claude/serene-hawking-7d38lm`.
- **Merging:** every PR is left **open for Herb**. Nothing is merged. All 15 earlier PRs (#1–#15) are still open.
- **Baseline (main @ 0b4f518):** lint 97, build passes.
- **Network (rechecked today):** huggingface.co, raw.githubusercontent.com, api.github.com and platform.claude.com work. arxiv.org, nist.gov, modelcontextprotocol.io, sbert.net, datatracker.ietf.org and rfc-editor.org are blocked. So the MCP authorization article describes the OAuth RFCs only as far as the MCP spec itself does, and the governance frameworks stay skipped.
- **Process per article:** unchanged. A writer helper writes, a separate checker helper re-fetches every source, then I do the final pass and run `ship.sh` (lint must stay at 97, build, PR).

## Log

### 14. fine-tuning-vs-rag-vs-prompting: PR https://github.com/herbpark76/clarent-ai-systems-dna/pull/16 (open)
- Sources: LoRA and RAG abstracts (huggingface.co API), the PEFT docs index and README, and platform.claude.com (prompt engineering overview, success criteria/evals).
- Checker: 12 confirmed, 6 fixed, 0 cut. The LoRA comparison setting was restored, "(sometimes extra)" parameters, the RAG result was scoped to language generation, and one attribution was corrected.
- Final pass: re-fetched the 10,000x/3x figures, the RAG provenance and Wikipedia-index wording, the PEFT "comparable" line and the 19MB/11GB example. "Presents" became "explores", matching the abstract.
- Left out: which vendors offer fine-tuning (no source). Lint 97, build ok.

### 15. long-context-vs-retrieval: PR https://github.com/herbpark76/clarent-ai-systems-dna/pull/17 (open)
- Sources: Lost in the Middle, RAG and RULER abstracts; platform.claude.com context windows, prompt caching, pricing and prompting best practices (the long-context-tips URL now redirects there).
- Checker: 21 confirmed, 4 fixed, 0 cut. RULER now matches its abstract; the 30 percent claim reads "in tests".
- Final pass: re-fetched the 1M/200k model list, "context rot", the caching multipliers and the 30 percent line. Named the 0.05x cache-read exception (Opus 5.5, Sonnet 5.5) and added Haiku 5.5's higher price over 100k tokens, both dated.
- Left out: dollar prices, and latency-vs-length claims. Lint 97, build ok.

### 16. mcp-authorization: PR https://github.com/herbpark76/clarent-ai-systems-dna/pull/18 (open)
- Sources: MCP spec 2026-07-28 `basic/authorization/` (index, server discovery, client registration, security considerations), the changelog, docs.json, schema.ts and the 2026-07-28 security best practices tutorial. All from GitHub raw.
- The RFCs are named only as the spec cites them, because IETF sites are blocked.
- Checker: 31 confirmed, 7 fixed, 0 cut. The `Accept` and `Mcp-Method` headers were restored in the example, and the SHOULD/MUST scopes were corrected.
- Final pass: re-fetched about 15 normative lines myself (stdio SHOULD NOT, DCR deprecated, S256, the PKCE refusal, `resource` "regardless", the exact issuer match, refresh rotation, the retry limit, redirect URIs, proxy per-client consent). Reworded the confused-deputy MUST to match the guide and softened one unsourced closing line.
- Lint 97, build ok.

### 17. choosing-embedding-models: PR https://github.com/herbpark76/clarent-ai-systems-dna/pull/19 (open)
- Sources: MTEB and MRL abstracts, the MTEB README, the Sentence Transformers docs and evaluator source, model cards for all-MiniLM-L6-v2 and nomic-embed-text-v1.5, and the sentence-transformers 6.3.0 wheel from PyPI.
- Checker: 23 confirmed, 11 fixed, 0 cut.
- Final pass: re-fetched the MTEB numbers (8/58/112/33), the MRL 14x line and the normalization quotes. Confirmed the new import path `sentence_transformers.sentence_transformer.evaluation` and the evaluator arguments in the 6.3.0 release, and dated it in the code. Dropped `trust_remote_code=True` (the card says it's not needed from v5.3.0).
- **Note:** on sentence-transformers main and 6.3.0, the old `sentence_transformers.evaluation` path is gone. Check any other content that imports from it.
- Lint 97, build ok.

### 18. reasoning-models-and-extended-thinking: PR https://github.com/herbpark76/clarent-ai-systems-dna/pull/20 (open)
- Sources: platform.claude.com thinking, extended-thinking, adaptive-thinking (now "steering and cost") and effort; CoT, self-consistency and DeepSeek-R1 abstracts; openai-openapi.yaml.
- Checker: 36 confirmed, 6 fixed, 0 cut.
- Final pass: re-fetched the per-model mode table, the defaults (display omitted; effort `high`, or `medium` on Opus 5.5 and Haiku 5.5), the legacy/400 line, the forced-tool-use and sampling rejections, and the steering notes. Rewrote the prior-turn thinking sentence to the docs' exact model list and billing wording.
- **Note (as of Dec 2026):** `budget_tokens` is legacy and rejected on Claude 4.7 and later. Opus 5.5, Sonnet 5.5, Fable and Mythos 5.1/5.2 reject forced `tool_choice`.
- Lint 97, build ok.

## Extra topics from gaps
After the five handoff topics:
- **Data** has only 2 articles on main. Picked vector index types (HNSW, IVF).
- **Protocols** has only `what-is-mcp` on main. Picked MCP transports.
- **Integration** has 1 on main. Picked streaming responses.

### 19. streaming-llm-responses: PR https://github.com/herbpark76/clarent-ai-systems-dna/pull/21 (open)
- Sources: platform.claude.com streaming, errors / handling errors, fine-grained tool streaming and stop reasons; openai-openapi.yaml.
- Checker: 30 confirmed, 2 fixed, 0 cut. The connection-alive quote now names the SDK's `.stream()`, and the SDK error behaviour matches the docs.
- Final pass: re-fetched the idle-connection and 10-minute lines, "the SDK requires streaming to avoid HTTP timeouts", cumulative `usage`, the unknown-event-type line, "The SDK doesn't retry an error in a stream", the PHP `message_stop` check, and the OpenAI chunk and `[DONE]` lines.
- Left out: time-to-first-token figures and the WHATWG SSE spec. Lint 97, build ok.

### 20. vector-index-types-hnsw-and-ivf: PR https://github.com/herbpark76/clarent-ai-systems-dna/pull/22 (open)
- Sources: the pgvector README (master, v1.0.0, plus v0.8.7 for the old post-filtering explanation, credited as such), the HNSW abstract and the FAISS README.
- Checker: 30 confirmed, 12 fixed, 1 cut. The cut was an HNSW layer description that isn't in the abstract.
- Final pass: re-fetched every pgvector default (16/64/40/-1), the lists guidance, iterative scans on by default for HNSW in 1.0, `ivfflat.iterative_scan = relaxed_order`, and the HNSW abstract. Recomputed the example (500,000/1000 = 500 lists; √500 ≈ 22.4 probes).
- Lint 97, build ok.

### 21. mcp-transports-stdio-and-streamable-http: PR https://github.com/herbpark76/clarent-ai-systems-dna/pull/23 (open)
- Sources: MCP spec 2026-07-28 `basic/transports/` (index, stdio, streamable-http), basic/index, changelog, docs.json and schema.ts. All from GitHub raw.
- Checker: 32 confirmed, 8 fixed, 0 cut.
- Final pass: re-fetched the stateless model, `initialize` removal, "without parsing the body", -32020 `HeaderMismatch`, MUST re-issue, server-minted handles, cancellation MUST, 405 SHOULD, and HTTP+SSE SHOULD NOT adopt.
- **Note:** 2026-07-28 makes MCP stateless (no `initialize`, no sessions, no GET stream, no resumability). `what-is-mcp` and `mcp-for-domain-tools` on main don't mention these. #15 already says `initialize` is gone.
- Lint 97, build ok.

## Continuation (same session, after Herb's go-ahead)
Prompt caching and batch processing were skipped, because open PR #8 already has sections on both.

### 22. evaluating-rag-systems: PR https://github.com/herbpark76/clarent-ai-systems-dna/pull/24 (open)
- Sources: RAGAS and ARES abstracts; ragas README and metric docs (faithfulness, answer_relevance, context_precision, context_recall, nvidia_metrics, index); Sentence Transformers `information_retrieval.py`; platform.claude.com develop-tests.
- Checker: 19 confirmed, 6 fixed, 0 cut. The fixes cover which metrics are LLM-judged, which need a reference, and where Context Relevance is listed.
- Final pass: re-fetched the abstract quotes, "without evaluating factual accuracy", "always requires a reference", the Context Precision ranking line, the Response/Answer Relevancy naming, and the three Anthropic eval-guidance lines.
- Lint 97, build ok.

### 23. parsing-documents-for-rag: PR https://github.com/herbpark76/clarent-ai-systems-dna/pull/25 (open)
- Sources: Docling report abstract (2408.09869); Docling README, chunking and DoclingDocument docs, supported formats, and three example notebooks; platform.claude.com pdf-support.
- Checker: 21 confirmed, 2 fixed, 0 cut. The checker confirmed the code names against the released docling 2.158.0 / docling-core 2.110.0 wheels. Q1 was replaced because its answer stated an unsourced PDF claim as fact.
- Final pass: re-fetched every quoted phrase. The two apparent misses were line wraps in the source.
- Lint 97, build ok.

### 24. agent-to-agent-protocol-a2a: PR https://github.com/herbpark76/clarent-ai-systems-dna/pull/26 (open)
- Sources: a2aproject/A2A README, specification.md, CHANGELOG, a2a.proto and docs/topics pages (GitHub raw). api.github.com refuses this repo.
- Checker: 36 confirmed, 3 fixed, 0 cut.
- Final pass: re-fetched the "Latest Released Version 1.0.0" label, the 1.0.1 entry (2026-05-26), the patch-compatibility line, the MCP/A2A quotes, the artifact/message MUST/SHOULD lines, the `A2A-Version` MUST, empty meaning 0.3, and both examples.
- Lint 97, build ok.

## Handoff: run stopped at about 75% context

**Open PRs for Herb from this run, none merged:**
- Handoff topics: #16 fine-tuning vs RAG vs prompting, #17 long context vs retrieval, #18 MCP authorization, #19 embedding models, #20 reasoning models.
- Gap topics: #21 streaming, #22 vector index types, #23 MCP transports.
- Continuation: #24 evaluating RAG, #25 parsing documents for RAG, #26 A2A.

PRs #1–#15 from parts 1 and 2 are still open too:
- Merge #5 before #6.
- #7 and #9 together take lint from 97 to 0.

Every article PR is cut from `main` and only adds `content/articles/<slug>.md` and `content/quizzes/<slug>.json`, so they merge in any order. None links to an article that isn't on main.

Process: the same in every article. Writer helper, then a separate checker helper that re-fetched every source, then my own final pass re-fetching the key claims, then `ship.sh` (lint 97 = baseline, build, sitemap entry).

**Next topics (gaps with reachable primary sources):**
1. **Guardrail and moderation classifiers** (Evaluation/Integration): e.g. Llama Guard abstracts on huggingface.co and model cards. Check for overlap with the guardrails article and #1 prompt injection first.
2. **Text-to-SQL / LLMs over structured data** (Domain or Data): Spider/BIRD abstracts on huggingface.co. Keep it to the abstracts.
3. **Agent evaluation** (Evaluation): SWE-bench / tau-bench abstracts, plus the platform.claude.com eval docs.
4. **Knowledge-graph RAG (GraphRAG)** (Retrieval): the GraphRAG abstract (2404.16130) and the microsoft/graphrag docs on GitHub raw. Check for overlap with the knowledge-graph articles.
5. Skipped: prompt caching and batches (covered in #8), and the governance frameworks (hosts blocked).

**Follow-ups noticed:**
- As of Dec 2026, sentence-transformers 6.x moved evaluators to `sentence_transformers.sentence_transformer.evaluation`, and the old `sentence_transformers.evaluation` path is gone on main and in 6.3.0.
- Claude 4.7 and later reject `budget_tokens` and non-default sampling parameters. Opus 5.5, Sonnet 5.5, and Fable/Mythos 5.1–5.2 reject forced `tool_choice`. Watch for these in new content.
- Claude docs URL moves: `long-context-tips` redirects to prompting best practices, and `adaptive-thinking` serves "steering thinking".

**How to resume:** use `claude/content-run-kit/` on this branch (`ship.sh`, the briefs). Change the scratchpad path, branch prefix and session link in `ship.sh` for a new session, and re-run `npm ci` before building.

**Network (Dec 11):** huggingface.co (abstracts via `/api/papers/<id>`), raw.githubusercontent.com, pypi.org and platform.claude.com work. The GitHub contents API refuses repos not attached to the session, so use raw paths. arxiv.org, nist.gov, modelcontextprotocol.io, sbert.net, datatracker.ietf.org and rfc-editor.org are blocked.
