# Content run, part 2: 2026-12-11

Continues `claude/content-run-2026-12-11.md` (on branch `claude/elegant-cannon-4tufnf`). Same kit, with paths and branch names changed for this session.

## Setup
- **No CLAUDE.md** exists on `main` or on any branch, which matches part 1. The rules come from the README and the part 1 log and kit.
- **Branches:** one per PR, named `claude/practical-hamilton-d72nwi-<topic>` and cut from `main`. This log is on `claude/practical-hamilton-d72nwi`.
- **Merging:** every PR is left **open for Herb**. Nothing is merged.
- **Baseline (main @ 0b4f518):** lint 97 (28 of them in `supabase/functions/`). The build passes.
- **Network (rechecked today):** huggingface.co, raw.githubusercontent.com and platform.claude.com work. arxiv.org, nist.gov, developers.openai.com, modelcontextprotocol.io, docs.python.org and esm.sh are blocked. The governance frameworks (NIST AI RMF, ISO/IEC 42001, EU AI Act) stay skipped.
- **Process per article:** unchanged from part 1. A writer helper writes, a separate checker helper re-fetches every source, then I do the final pass and run `ship.sh` (lint must stay at 97, build, PR).

## Log

### Lint cleanup 2: PR https://github.com/herbpark76/clarent-ai-systems-dna/pull/9 (open)
- Fixes all 28 problems in `supabase/functions/` with no eslint-disables and no config change. Lint goes from 97 to 69 on its own, and to 0 together with #7. It doesn't conflict with #7.
- The fixes: unused imports, variables and parameters removed; useless regex escapes dropped (same matches); 15 `any` types narrowed.
- Checked with `deno check` (Deno 2.9.9, downloaded from GitHub releases) before and after: the same pre-existing type errors with the same messages, mostly from the untyped Supabase client. No function was deployed or run.

### 8. model-cards-and-ai-documentation: PR https://github.com/herbpark76/clarent-ai-systems-dna/pull/10 (open)
- Sources: Hugging Face hub-docs (model cards, annotated model card, dataset cards); huggingface_hub templates for model and dataset cards; abstracts for Mitchell et al. (dated 2018-10-05) and Gebru et al. (dated 2018-03-23).
- Checker: 23 confirmed, 7 fixed, 1 cut. The cut was the unsourced claim that out-of-scope use is "most likely to prevent misuse". The fixes kept the Mitchell summary within its abstract and dated the Hub features.
- Final pass: re-fetched both abstracts and the annotated guide, and confirmed the "sociotechnic" role and the electronics analogy.
- Left out: the governance frameworks (blocked) and adoption figures.
- Lint 97 (= baseline), build ok.

### 9. how-ai-agents-plan: PR https://github.com/herbpark76/clarent-ai-systems-dna/pull/11 (open)
- Sources:
  - Abstracts for CoT, ReAct, Plan-and-Solve and Reflexion (huggingface.co/papers).
  - LangChain docs (agents.mdx, workflows-agents, Deep Agents overview).
  - OpenAI Agents SDK `running_agents.md`.
  - claude-cookbooks `patterns/agents`.
  - platform.claude.com extended thinking.
- Checker: 16 confirmed, 5 fixed, 0 cut.
  - Paper claims kept within their abstracts.
  - `max_turns` corrected: `error_handlers` can return a controlled output.
  - The trace is labelled made-up.
- Final pass:
  - Re-fetched the 9,999 recursion limit, `write_todos` and `MaxTurnsExceeded` myself.
  - Dated the framework descriptions.
  - Removed quotes from the title, because the frontmatter parser in `src/lib/frontmatter.ts` doesn't strip them.
- Left out: benchmark numbers, and a LangGraph plan-and-execute tutorial (no primary source found).
- Lint 97 (= baseline), build ok.

### 10. structured-outputs-and-json-schema: PR https://github.com/herbpark76/clarent-ai-systems-dna/pull/12 (open)
- Sources: platform.claude.com (Structured outputs, Strict tool use, Define tools), the JSON Schema 2020-12 core and validation specs (GitHub), and the OpenAI cookbook Structured_Outputs_Intro.
- Checker: 32 confirmed, 8 fixed, 0 cut.
  - The schema location is now `output_config.format.schema`.
  - "Parses" became "in most cases".
  - Forced-tool alternatives completed.
  - The example schema validates with jsonschema 4.26.0.
- Final pass: re-fetched the forced-tool-use row, the enum capitalization caveat, the property ordering, `minItems` and the `reasoning_extraction` note; removed quotes from the title.
- Left out: OpenAI's supported-keyword list (its docs are blocked).
- Lint 97 (= baseline), build ok.

## Extra topics from gaps
After the three handoff topics, I picked these from gaps in the site's sections:
- **Evaluation** had no article on model-based grading.
- **Foundation** had nothing on sampling and decoding.
- **Protocols** has only `what-is-mcp`, plus `mcp-for-domain-tools`, which is filed under Domain.

### 11. llm-as-a-judge: PR https://github.com/herbpark76/clarent-ai-systems-dna/pull/13 (open)
- Sources: abstracts for Zheng 2306.05685, G-Eval 2303.16634, Wang 2305.17926, Panickssery 2404.13076 and Verga 2404.18796; the FastChat llm_judge README and judge prompts; Anthropic's evaluation guidance on platform.claude.com.
- Checker: 12 confirmed, 10 fixed, 0 cut. The fixes: the FastChat grading modes, the length instruction (pairwise prompts only), and each number tied to its setting.
- Final pass: re-fetched every abstract and the README myself. All the numbers match (over 80%, 0.514, 66 of 80, over seven times less expensive).
- Left out: per-mode agreement figures, and kappa thresholds (no primary source).
- Lint 97 (= baseline), build ok.

### 12. temperature-top-p-and-sampling: PR https://github.com/herbpark76/clarent-ai-systems-dna/pull/14 (open)
- Sources: the Holtzman et al. abstract (1904.09751); Transformers generation docs and source; platform.claude.com (Messages examples, Create Message, the `2026-10-21` migration guide, the Opus 5.5 migration guide); `openai/openai-openapi` openapi.yaml.
- Checker: 17 confirmed, 6 fixed, 1 cut.
  - Claude models now named exactly as the docs do.
  - The OpenAI "not both" advice is correctly scoped.
  - Transformers' `do_sample` is described as the fallback default.
- Final pass:
  - Re-fetched the sampling-parameter sentence, the "never guaranteed identical outputs" note and Transformers' temperature check myself.
  - Recomputed the made-up table.
- **Note for the site:** as of Dec 2026, Claude 4.7 and later models (and any model on API `2026-10-21`) reject `temperature`, `top_p` and `top_k`. Other articles that suggest setting temperature for Claude may need a dated note.
- Left out: why temperature 0 varies, min-p, and Claude parameter ranges.
- Lint 97 (= baseline), build ok.

### 13. mcp-resources-and-prompts: PR https://github.com/herbpark76/clarent-ai-systems-dna/pull/15 (open)
- Sources: MCP spec 2026-07-28, which is the latest (docs.json labels it latest and `LATEST_PROTOCOL_VERSION` matches; only a `draft` folder is newer). Pages used: server index, resources, prompts, tools and discover; changelog; `schema.ts`. All from GitHub raw.
- Checker: 30 confirmed, 6 fixed, 0 cut.
  - Watch notifications now go through the `subscriptions/listen` filter and depend on the declared capabilities.
  - Prompt argument fields are marked optional.
  - The `https://` rule is "should".
  - The `resources/read` example matches `schema.ts` field by field.
- Final pass: re-fetched the control table, `subscriptions/listen`, `resourcesListChanged` and the version constant myself; toned down one overstated line.
- **Note:** in 2026-07-28, `resources/subscribe` is replaced by `subscriptions/listen`. If the open MCP PRs or the existing MCP articles mention the old method, they need a check.
- Lint 97 (= baseline), build ok.

## Handoff: run stopped at about 75% context

**Open PRs for Herb, all from this run, none merged:**
- Articles: #10 model cards, #11 agent planning, #12 structured outputs, #13 LLM-as-a-judge, #14 sampling, #15 MCP resources and prompts.
- Lint: #9 fixes the 28 problems in `supabase/functions/`.

Part 1's PRs #1–#8 are still open too. Merge #5 before #6. #7 and #9 together take lint from 97 to 0, and they don't conflict.

Each article PR is cut from `main` and only adds `content/articles/<slug>.md` and `content/quizzes/<slug>.json`, so they merge in any order. None links to an article that isn't on main.

**Next topics (gaps that still have reachable primary sources):**
1. **Fine-tuning vs RAG vs prompting** (Foundation). Sources: LoRA (huggingface.co/papers/2106.09685), Hugging Face PEFT docs on GitHub, and the platform.claude.com docs on choosing an approach.
2. **Embedding models: choosing and evaluating** (Data, which has only 2 articles). Sources: MTEB (huggingface.co/papers/2210.07316), Sentence Transformers docs on GitHub.
3. **Reasoning models and extended thinking** (Foundation/Agents). Sources: platform.claude.com extended/adaptive thinking docs.
4. **Long-context vs retrieval, "lost in the middle"** (Retrieval). Source: huggingface.co/papers/2307.03172.
5. **MCP authorization** (Protocols). Source: the MCP spec 2026-07-28 `basic/authorization` on GitHub.
6. Still skipped: the governance frameworks (NIST AI RMF, ISO/IEC 42001, EU AI Act). nist.gov is blocked, and so are the others as far as I know. Allow those hosts to unblock them.

**Follow-ups noticed:**
- Claude 4.7 and later reject `temperature`, `top_p` and `top_k` (as of Dec 2026). No current article mentions temperature, but watch for it in new content.
- The site's frontmatter parser (`src/lib/frontmatter.ts`) doesn't strip quotes, so titles must be unquoted. The writer brief should say so (the checkers enforced it in this run).

**How to resume:** use `claude/content-run-kit/` on this branch. `ship.sh` there has this session's scratchpad path and branch prefix, so change both for a new session. Re-run `npm ci` before building.

**Network (Dec 11):** huggingface.co, raw.githubusercontent.com and platform.claude.com work. arxiv.org, nist.gov, developers.openai.com, modelcontextprotocol.io, docs.python.org and esm.sh are blocked. Deno can be downloaded from GitHub releases if the edge functions need a type check.
