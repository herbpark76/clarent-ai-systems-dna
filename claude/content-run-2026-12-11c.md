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
