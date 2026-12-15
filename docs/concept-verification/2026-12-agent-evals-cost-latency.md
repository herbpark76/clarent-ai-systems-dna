# Concept library: verification log (evaluating agents, cost and latency budgets)

What was checked for these two Deep Dives, against what, and when. Same rules as `docs/guides-verification-log.md`: a source is listed only if the page was actually opened, and "Verified" means the page supports what the article says.

All pages were opened on December 14, 2026. Where the fetch tool reported serving an older stored copy, that date is in the Notes column.

Articles covered:

- `content/articles/evaluating-ai-agents.md`
- `content/articles/cost-and-latency-budgets-for-agents.md`

## Evaluating AI agents

| Claim in article | Source | Status | Notes |
|---|---|---|---|
| Terms: task, trial, grader, transcript, outcome, evaluation harness, agent harness; model and harness are evaluated together | https://anthropic.com/engineering/demystifying-evals-for-ai-agents | Verified | Post dated Jan 9, 2026. |
| Grade outcomes instead of a fixed tool sequence; code, model and human graders with their strengths and weaknesses; capability vs. regression evals; saturation | Same post | Verified | |
| pass@k (at least one success in k) and pass^k (all k succeed) and when each fits | Same post | Verified | |
| Start with roughly 20 to 50 tasks from real failures; reference solutions; a 0% pass rate often means a broken task; test both directions; clean isolated environment per trial; read transcripts | Same post | Verified | |
| Automated evals alongside production monitoring, A/B tests, user feedback and human review | Same post | Verified | |
| τ-bench: simulated user, tools and policy; success judged by comparing the final database state with a goal state; leading 2024 function-calling agents under 50% of tasks; pass^8 under 25% in retail | https://arxiv.org/abs/2406.12045 | Verified | Abstract. Stored copy dated Nov 21, 2026. |
| "AI Agents That Matter": narrow focus on accuracy leads to needlessly complex and costly agents; optimize cost and accuracy jointly; holdout sets against overfitting | https://arxiv.org/abs/2407.01502 | Verified | Abstract (Kapoor, Stroebl, Siegel, Nadgir, Narayanan, 2024). Stored copy dated Oct 20, 2026. |
| OSWorld as a computer-use benchmark; benchmark versions get revised | https://arxiv.org/abs/2404.07972 and https://xlang.ai/blog/osworld-verified | Verified | |

The "80% per run is about one in three for five runs in a row" figure is arithmetic (0.8 to the power of 5 is 0.328) and assumes independent runs. The refund-agent task file is an invented example in no particular framework's format.

Not verified and left out: any current benchmark scores or leaderboard positions; SWE-bench figures (the benchmark is named in the concept's related technologies only).

## Cost and latency budgets

| Claim in article | Source | Status | Notes |
|---|---|---|---|
| The full conversation is sent with every request and each tool round is another request; thinking tokens are billed as output and the default budget can be tens of thousands of tokens per request; a break longer than the cache lifetime reprocesses the full context | https://code.claude.com/docs/en/costs | Verified | |
| Agent teams use roughly seven times the tokens of a standard session when teammates run in plan mode | Same page | Verified | |
| Average cost around $13 per developer per active day across enterprise deployments; under $30 for 90% of users | Same page | Verified | Anthropic's own figure for Claude Code, as of December 2026. |
| A hook that filters a log to matching lines cuts tens of thousands of tokens to hundreds; sub-agents keep verbose output out of the main context but their requests still cost; `/usage` attributes usage to skills, sub-agents and MCP servers; `--max-budget-usd` | Same page | Verified | |
| `--max-turns` | https://code.claude.com/docs/en/best-practices | Verified | |
| OSWorld-Human: large model calls for planning and reflection dominate latency; later steps take about three times as long; 2.7 to 4.3 times more steps than needed | https://arxiv.org/abs/2506.16042 | Verified | Abstract of v2. Stored copy dated Oct 7, 2026. |
| OpenAI latency guide: seven principles; track time to first token, end-to-end time and tokens per second; compare p50 and p95; faster modes charge a premium | https://developers.openai.com/api/docs/guides/latency-optimization | Verified | Copy dated Dec 14, 2026. |
| OpenAI background mode: 2-hour and 8-hour completion windows at 30% and 40% discounts on model tokens | https://developers.openai.com/api/docs/guides/background | Verified | Copy dated Dec 14, 2026. |

Arithmetic in the article, checked with a script:

- 2,000 tokens added per step for 30 steps: step 30 sends 60,000 tokens and the run sends 930,000 in total.
- $0.40 per run at an 85% success rate is $0.47 per success.
- Worked example with illustrative prices ($3 and $15 per million input and output tokens, cached input at one tenth): 270,000 input tokens and $0.88 for the baseline; 162,000 and $0.56 with trimming; $0.38 with the prefix cached; $0.45 per resolved ticket at 85%. The prices are invented for the example and are not any vendor's price list.

Not verified and left out: current per-token prices for any vendor, batch discounts (the article links to the existing caching Deep Dive instead), and any comparison of model speeds.

## Data files

`src/data/concepts.ts`, `src/data/plainEnglish.ts`, `src/data/learningPaths.ts`, `src/data/roadmaps.ts` and `supabase/migrations/20261214140000_seed_ai_concepts_agent_evaluation_cost_latency.sql` carry the same two concepts. The migration was run against an in-memory Postgres (PGlite) loaded with the existing content schema and seed migrations, on its own and together with the `20261214120000` and `20261214130000` migrations in more than one order: it applied cleanly, was idempotent, and left no relationship or tool rows pointing at missing concepts. It has not been run against the live database.
