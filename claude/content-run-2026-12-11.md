# Content run — 2026-12-11 (unattended, overnight)

## Rules found in the repo
- There is no CLAUDE.md, TEAM.md or docs/ folder. The README is the only written guidance. It says the site deploys to Vercel from `main`, and that articles live in `content/articles/*.md` with a quiz in `content/quizzes/<slug>.json`.
- No CI workflows and no branch protection on `main`. The repo has no history of merged PRs to copy a convention from.
- **Merge decision:** no rule allows content PRs to merge themselves, and merging to `main` deploys to production. All PRs are **left open for Herb to merge**.
- Branches: one per article, named `claude/elegant-cannon-4tufnf-<topic>`, each cut from `main`. This log is on `claude/elegant-cannon-4tufnf`.

## Checks baseline (main @ 8d819b8)
- `npm run lint`: **already fails on main** with 97 problems (68 errors, 29 warnings), all in `src/`. ESLint does not lint markdown or JSON. Each PR must leave the count unchanged.
- `npm run build` (typecheck + vite): passes.
- The build rewrites `public/sitemap.xml` (only date stamps change, and Vercel rebuilds it on deploy), so it is not committed.

## Network constraint
This session cannot reach owasp.org, nist.gov, arxiv.org or vendor doc sites. raw.githubusercontent.com and huggingface.co are reachable, so topics were chosen where the primary source (spec, standard text, vendor docs or paper page) can be opened from those hosts. Topics that need blocked hosts are in the handoff list below.

## Topic gaps (against the site's 24 concepts and its homepage/concept-page hubs)
There are 20 articles. Concepts with no article of their own: `search`, `metadata`, `orchestration`, `multi-agent-systems`, `planning`, `monitoring`, `security`, `deployment`, `apis`. The whole Production cluster (monitoring, security, deployment) has almost nothing, and governance only appears inside the guardrails article.

## Picked (8)
| # | Slug | Concept gap | Category | Main primary sources |
|---|------|-------------|----------|----------------------|
| 1 | prompt-injection-explained | security | Integration | OWASP Top 10 for LLM Apps (GitHub), MCP spec security pages |
| 2 | observability-for-llm-apps | monitoring | Evaluation | OpenTelemetry GenAI semantic conventions |
| 3 | hybrid-search-and-reranking | search | Retrieval | Vector DB docs (GitHub), sentence-transformers docs |
| 4 | metadata-filtering-in-vector-search | metadata | Retrieval | pgvector README, vector DB docs |
| 5 | workflows-vs-agents | orchestration | Agents | Agent framework docs (GitHub), vendor cookbooks |
| 6 | multi-agent-systems-and-handoffs | multi-agent-systems | Agents | OpenAI Agents SDK docs, Google ADK docs |
| 7 | caching-batching-and-rate-limits | deployment | Integration | Vendor cookbooks (prompt caching, batch) |
| 8 | model-cards-and-ai-documentation | governance (evaluation, guardrails) | Evaluation | Hugging Face model-card docs, Mitchell et al. 2019 |

## Process per article
1. Research and writer helper: opens primary sources, saves excerpts, writes the draft, a claims-to-source table and a quiz.
2. Checker helper (separate, fresh context): re-opens each source, checks every claim, cuts or softens what it can't confirm, and logs the changes.
3. Final pass by me for voice and accuracy, then lint and build, a branch, a PR, and an entry below.

## Log

### 1. prompt-injection-explained: PR https://github.com/herbpark76/clarent-ai-systems-dna/pull/1 (open)
- Sources: OWASP Top 10 for LLM Apps 2026 (LLM01/03/10; the project moved to GenAI-Security-Project/GenAI-LLM-Top10), MCP spec 2026-07-28 tools page and security best practices, Greshake et al. 2023 abstract.
- Checker: 35 confirmed, 3 fixed, 0 cut. The fixes: tool annotations are a MUST in the spec; scopes advice is about OAuth scopes; credentials go "not with the model".
- Final pass: re-checked the Rule of Two attribution, "no reliable prevention" and the 4 Aug 2026 release date against the live file.
- Left out: incidents and attack-success percentages that OWASP takes from secondary reports.
- Lint 97 (= baseline), build ok.

### 2. observability-for-llm-apps: PR https://github.com/herbpark76/clarent-ai-systems-dna/pull/2 (open)
- Sources: OTel GenAI semconv, now in its own repo `open-telemetry/semantic-conventions-genai` (all Development status); the OTel concepts pages and maturity levels.
- Checker: 27 confirmed, 6 fixed, 0 cut. It removed `gen_ai.agent.name` from the inference-span example and changed "must offer opt-in" to "should".
- Final pass: checked the 2000 cardinality default against the source.
- Left out: finish-reason values for tool calls, the old `gen_ai.client.token.usage` metric name, and vendor tooling.
- Lint 97 (= baseline), build ok.

### 3. hybrid-search-and-reranking: PR https://github.com/herbpark76/clarent-ai-systems-dna/pull/3 (open)
- Sources: Elasticsearch RRF and similarity docs, OpenSearch normalization processor and hybrid search docs, Weaviate hybrid search concepts, Sentence Transformers retrieve & re-rank and cross-encoder docs, pgvector README.
- Checker: 28 confirmed, 6 fixed, 0 cut. RRF arithmetic recomputed. It fixed the candidate-count claim and the cross-encoder wording.
- Left out: Qdrant docs (path 404, no API to find the new one) and RRF paper authors (the source doesn't name them). Exact-identifier weakness kept as reasoning.
- Lint 97 (= baseline), build ok.

### 4. metadata-filtering-in-vector-search: PR https://github.com/herbpark76/clarent-ai-systems-dna/pull/4 (open)
- Sources: pgvector README and CHANGELOG (iterative scans arrived in 0.8.0; 1.0.0 on 2026-12-08 enables them by default for HNSW), Qdrant indexing and filtering docs, Weaviate filtering, OpenSearch filtered k-NN, OWASP LLM08:2025, Postgres DDL docs.
- Checker: 30 confirmed, 3 fixed, 0 cut. The fixes: OWASP wording, the RLS bypass rule, and the scan memory limit.
- Final pass: verified the pgvector 1.0.0 changelog myself and added a `relaxed_order` re-sort note.
- Flagged in the PR: the SQL wasn't executed because pgvector isn't available here.
- Left out: the pgvector 1.0 default ordering mode, Qdrant's tenant-index parameter, and performance numbers.
- Lint 97 (= baseline), build ok.

### 5. workflows-vs-agents: PR https://github.com/herbpark76/clarent-ai-systems-dna/pull/5 (open)
- Sources: Anthropic claude-cookbooks patterns/agents (README and notebooks), LangChain docs (workflows-agents, interrupts; LangGraph docs now live in langchain-ai/docs), OpenAI Agents SDK docs (multi_agent, running_agents, human_in_the_loop).
- Checker: 29 confirmed, 3 fixed, 0 cut. The code sample is now labelled pseudocode, and the `max_turns` handler behaviour was corrected.
- Final pass: softened an unsourced approval-fatigue claim.
- Left out: the default `max_turns` value (not in the docs fetched) and direct claims from Anthropic's "Building effective agents" post (anthropic.com is unreachable).
- Lint 97 (= baseline), build ok.

### 6. multi-agent-systems-and-handoffs: PR https://github.com/herbpark76/clarent-ai-systems-dna/pull/6 (open, merge after PR 5)
- Sources: OpenAI Agents SDK docs (handoffs, multi_agent, tools, tracing, running_agents), Google ADK workflows/collaboration, A2A README and specification (1.0.0 listed as latest; a Linux Foundation project contributed by Google).
- Checker: 27 confirmed, 3 fixed, 0 cut. The fixes: ADK mode names, `input_type` going to `on_handoff`, and what the filter strips.
- Final pass: noted that the code sketch's `await` runs inside an async function.
- Links to /articles/workflows-vs-agents, so PR 5 must merge first.
- Lint 97 (= baseline), build ok.

## Session 2 (after the usage-limit reset)

### Lint cleanup: PR https://github.com/herbpark76/clarent-ai-systems-dna/pull/7 (open)
- Fixes all 69 problems in `src/` and `api/`; lint goes from 97 to 28. **Correction:** this morning's log said all 97 were in `src/`. In fact 28 are in `supabase/functions/` (Deno edge functions), which this PR deliberately leaves alone.
- 27 targeted eslint-disables, each with a reason listed in the PR: 24 for react-refresh/only-export-components, where the real fix is splitting modules, and 3 for react-hooks/exhaustive-deps. `eslint.config.js` is unchanged.
- Typecheck and build pass. A Playwright smoke test of 6 routes found the same text and console output as main. Mergeable and clean against main 0b4f518.
- Reviewer notes: an existing stale-state bug in the LearnPortal auth effect was left as is. `normalDrafts` (AdminSignalDesk) and `getQuizSlugs()` (ArticlePage) were moved.

### 7. caching-batching-and-rate-limits: PR https://github.com/herbpark76/clarent-ai-systems-dna/pull/8 (open)
- Sources: Anthropic docs on platform.claude.com (reachable here, unlike most vendor sites: prompt caching, rate limits, batches, streaming, errors, SDK), Claude cookbook notebooks, OpenAI cookbook notebooks (Prompt Caching 101/201, rate limits, batch), SDK READMEs and `_constants.py`.
- Checker: 25 confirmed, 8 fixed, 0 cut. The fixes: ITPM excludes only cache reads; the "before GPT-5.6" scope is quoted exactly; vendor attributions.
- OpenAI figures rest on cookbooks only (its docs site is blocked).
- Lint 97 (= baseline), build ok.

### Process notes
- `main` moved during the run (0b4f518: vitest tests, guide prerender step). Re-run `npm ci` before building.
- ESLint picks up helper worktrees under `.claude/`. `ship.sh` now lints with `--ignore-pattern '.claude/**'`.

## Handoff: run stopped after article 7 (context limit)

**Open PRs for Herb (none merged):** 1–6 and 8 are articles, and 7 is the lint cleanup. Merge #5 before #6.

**Next topics, in order:**
8. `model-cards-and-ai-documentation` (governance; concepts evaluation and guardrails; category Evaluation). Sources: huggingface/hub-docs docs/hub/model-cards.md and the annotated template, plus Mitchell et al. 2019 (huggingface.co/papers/1810.03993).
9. Structured outputs and JSON Schema for LLM APIs (the `apis` concept). Sources: json-schema-org specs on GitHub and platform.claude.com structured-output docs.
10. How agents plan: ReAct and plan-and-execute (the `planning` concept). Sources: the ReAct paper (huggingface.co/papers/2210.03629) and framework docs on GitHub.
11. AI governance frameworks (NIST AI RMF, ISO/IEC 42001, EU AI Act): **skip until** nist.gov, eur-lex.europa.eu and iso.org are allowed on the network.
12. A follow-up lint PR for the 28 problems in `supabase/functions/`, which needs Deno-aware lint config or fixes.

**How to resume:** use `claude/content-run-kit/` (the writer brief, the checker brief and `ship.sh`). Update the scratchpad paths in them for a new session.

**Network notes:** owasp.org, nist.gov, arxiv.org, anthropic.com, OpenAI's docs and api.github.com are blocked. raw.githubusercontent.com, huggingface.co and platform.claude.com work. Moved projects: OWASP LLM Top 10 is now GenAI-Security-Project/GenAI-LLM-Top10, OTel GenAI semconv is now open-telemetry/semantic-conventions-genai, and the LangGraph docs are now langchain-ai/docs.
