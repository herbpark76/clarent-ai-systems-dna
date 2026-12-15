# Concept library: verification log (context engineering, agent skills, coding agents)

What was checked for these three Deep Dives, against what, and when. Same rules as `docs/guides-verification-log.md`: a source is listed only if the page was actually opened, and "Verified" means the page supports what the article says.

All pages were opened on December 14, 2026. The fetch tool sometimes served a stored copy; where it reported an older copy date, that date is in the Notes column and the article avoids "as of December 2026" for that claim unless a second, current source agreed.

Articles covered:

- `content/articles/context-engineering-for-agents.md`
- `content/articles/agent-skills-and-reusable-instructions.md`
- `content/articles/ai-coding-agents-and-how-teams-use-them.md`

## Context engineering

| Claim in article | Source | Status | Notes |
|---|---|---|---|
| Definition (curating and maintaining the best set of tokens during inference); "natural progression" of prompt engineering; published September 2025 | https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents | Verified | Post dated Sep 29, 2025. |
| Context as a finite resource with diminishing returns; attention budget; goal of the "smallest set of high-signal tokens" | Same post | Verified | Only quoted phrase taken from this post. |
| System prompt at a middle level of detail; start minimal and add for observed failures; small non-overlapping tool set; a few canonical examples | Same post | Verified | Paraphrased. |
| Just-in-time retrieval with identifiers (file paths, saved queries, links) vs. pre-loaded retrieval; slower at run time; Claude Code hybrid | Same post | Verified | |
| Compaction, structured notes, sub-agents; sub-agent summaries often 1,000 to 2,000 tokens; which technique suits which kind of task | Same post | Verified | |
| "Lost in the Middle": best when relevant information is at the beginning or end, worse in the middle | https://arxiv.org/abs/2307.03172 | Verified | Liu et al., 2023. Abstract only. |
| Context Rot: 18 models; performance falls as input grows even on simple tasks; a single distractor lowers accuracy; presentation matters | https://www.trychroma.com/research/context-rot | Verified | Chroma technical report, July 14, 2025. |
| LangChain definition; missing context is the more common cause of unreliable agents | https://docs.langchain.com/oss/python/langchain/context-engineering | Verified | Stored copy dated Oct 28, 2026. Not a dated claim in the article. |
| Anthropic context editing is beta; clears tool results by default at 100,000 input tokens, keeping the 3 most recent tool uses; placeholder left; clearing invalidates the cached prefix; `clear_at_least` | https://platform.claude.com/docs/en/build-with-claude/context-editing | Verified | Beta header `context-management-2025-06-27`. |
| Anthropic compaction is beta; at a token threshold or on demand; replaces older turns with a model-written summary | https://platform.claude.com/docs/en/build-with-claude/compaction | Verified | |
| OpenAI Responses API: `context_management` with `compact_threshold`; compaction item is encrypted and opaque; standalone `/responses/compact` endpoint | https://developers.openai.com/api/docs/guides/compaction | Verified | Stored copy dated Dec 7, 2026. |
| Claude Code: instructions from early in a conversation can be lost at compaction; persistent rules belong in the instruction file | https://code.claude.com/docs/en/how-claude-code-works | Verified | |
| Anthropic memory tool: model requests file operations under `/memories`, the application executes them; handler must validate paths | https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool | Verified | |

Not verified and left out: any numbers for how much compaction or context editing improves task success; vendor benchmark claims.

## Agent skills and reusable instructions

| Claim in article | Source | Status | Notes |
|---|---|---|---|
| Directory layout; `SKILL.md` required; frontmatter fields and limits (`name` 1 to 64 characters, lowercase letters, numbers, hyphens, must match the folder; `description` 1 to 1,024 characters; `compatibility` up to 500; `allowed-tools` experimental) | https://agentskills.io/specification | Verified | Full text read. The article's table simplifies the `name` rule (the spec also bans leading, trailing and doubled hyphens). |
| Progressive disclosure figures: about 100 tokens of metadata, body under 5,000 tokens recommended, under 500 lines | Same spec | Verified | |
| Poor example description "Helps with PDFs." | Same spec | Verified | Only quoted phrase taken from the spec. |
| Anthropic introduced skills in October 2025; published as an open standard in December 2025 | https://www.anthropic.com/research/equipping-agents-for-the-real-world-with-agent-skills | Verified | Published Oct 16, 2025; update note dated Dec 18, 2025. |
| Only a script's output enters context; use trusted sources; audit all files; risk from skills that fetch external URLs; custom skills don't sync across surfaces | https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview | Verified | |
| OpenAI: skills build on the open agent skills standard; explicit and implicit invocation; `allow_implicit_invocation` in `agents/openai.yaml`; 2% context budget for the initial list; Codex locations; test prompts that should and should not trigger; prefer instructions over scripts | https://learn.chatgpt.com/docs/build-skills (redirect from https://developers.openai.com/codex/skills) | Verified | Copy dated Dec 14, 2026. |
| GitHub Copilot: skills are an open standard; project and personal locations | https://docs.github.com/en/copilot/concepts/customizations/agent-skills | Verified | Stored copy dated Oct 30, 2026; the same paths appeared in a live search excerpt of the page on Dec 14, 2026. |
| Claude Code: `disable-model-invocation: true`; skill locations; every line of the always-on file costs attention; put team procedures in skills | https://code.claude.com/docs/en/best-practices and https://code.claude.com/docs/en/how-claude-code-works | Verified | |
| AGENTS.md: "README for agents"; plain Markdown, no required fields; nearest file wins; explicit user prompts override; Agentic AI Foundation under the Linux Foundation; more than 60,000 open-source projects | https://agents.md/ | Verified | Copy dated Dec 14, 2026. The project count is the site's own figure. |
| Copilot reads `AGENTS.md`, `CLAUDE.md` and `GEMINI.md`; `.github/copilot-instructions.md` | https://docs.github.com/en/copilot/reference/custom-instructions-support | Verified | Stored copy dated Oct 12, 2026. |

Not verified and left out: how many products support skills; any marketplace or download counts.

## AI coding agents

| Claim in article | Source | Status | Notes |
|---|---|---|---|
| Loop of gather context, take action, verify results; harness definition; tool categories; execution environments; checkpoints cover local file edits only; permission modes | https://code.claude.com/docs/en/how-claude-code-works | Verified | |
| Instructions the model reads vs. controls the harness enforces; keep the instruction file short; give the agent a check to run; five questions before an unattended run; worktrees for parallel sessions; review against a spec | https://code.claude.com/docs/en/best-practices | Verified | |
| Copilot cloud agent: ephemeral environment powered by GitHub Actions; one repository, one branch, one pull request per task; 59-minute hard limit; example task types | https://docs.github.com/en/copilot/concepts/agents/cloud-agent/about-cloud-agent | Verified | Stored copies dated Oct 3 and Oct 5, 2026, so the article says "as of late 2026". |
| Codex: sandbox is the technical boundary, approval policy decides when to ask; `workspace-write` is the default local mode | https://learn.chatgpt.com/docs/sandboxing (redirect from https://developers.openai.com/codex/concepts/sandboxing) | Verified | Copy dated Dec 13, 2026. |
| Codex: network access is off by default in `workspace-write` | https://learn.chatgpt.com/docs/agent-approvals-security (redirect from https://developers.openai.com/codex/agent-approvals-security) | Verified | Copy dated Dec 14, 2026. |
| METR 2025 trial: 16 developers, 246 tasks, 19% longer with AI allowed, 24% speedup forecast, 20% believed afterwards | https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/ | Verified | Paper: arXiv 2507.09089. |
| METR 2026 update: began August 2025, 57 developers, estimates lean toward a speedup with intervals that include no effect, data judged unreliable because of selection effects, developers probably helped more in early 2026 | https://metr.org/blog/2026-02-24-uplift-update/ | Verified | Post dated Feb 24, 2026. |
| DORA 2025: nearly 5,000 respondents; about 90% use AI at work; AI as an amplifier | https://dora.dev/dora-report-2025/ and https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report | Verified | Announcement dated Sep 23, 2025 (stored copy dated Oct 27, 2026). |

Not verified and left out: benchmark scores for any product, market-share figures, and vendor productivity claims.

## Data files

`src/data/concepts.ts`, `src/data/plainEnglish.ts`, `src/data/learningPaths.ts`, `src/data/roadmaps.ts` and `supabase/migrations/20261214120000_seed_ai_concepts_context_skills_coding.sql` carry the same three concepts. The migration was run twice against an in-memory Postgres (PGlite) loaded with the existing content schema and seed migrations: it applied cleanly, was idempotent, and left no relationship or tool rows pointing at missing concepts. It has not been run against the live database.
