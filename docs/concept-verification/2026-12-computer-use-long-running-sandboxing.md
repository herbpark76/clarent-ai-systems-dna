# Concept library: verification log (computer use, long-running agents, sandboxing and permissions)

What was checked for these three Deep Dives, against what, and when. Same rules as `docs/guides-verification-log.md`: a source is listed only if the page was actually opened, and "Verified" means the page supports what the article says. "Partial" means only an excerpt of the page was read, or the page supports part of the claim.

All pages were opened on December 14, 2026. Where the fetch tool reported serving an older stored copy, that date is in the Notes column.

Articles covered:

- `content/articles/computer-use-and-browser-agents.md`
- `content/articles/long-running-and-background-agents.md`
- `content/articles/agent-sandboxing-and-permissions.md`

## Computer-use and browser agents

| Claim in article | Source | Status | Notes |
|---|---|---|---|
| Anthropic computer use tool: 17 member tools (`screenshot`, `left_click`, `type`, `key`, `scroll`, `wait` and others); the application runs every action; the model never connects to the environment | https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool | Verified | Toolset `computer_toolset_20260801`. |
| Anthropic precautions: dedicated VM or container with minimal privileges; avoid login credentials; allow list of domains; human confirmation for consequential actions; classifiers scan tool returns such as screenshots; logins raise the risk | Same page | Verified | |
| Anthropic limitations: latency may be too slow for interactive use; scrolling and spreadsheet cells unreliable; suited to background tasks in trusted environments | Same page | Verified | |
| OpenAI computer tool: `computer_call` with an ordered `actions` list, `computer_call_output` with a screenshot, repeat until no calls remain; `completed` means the model finished writing the call | https://developers.openai.com/api/docs/guides/tools-computer-use | Verified | Copy dated Dec 14, 2026. |
| OpenAI: generated automation code as a supported option; screenshots count as image input; isolated browser or VM with a fresh profile; keep credentials out of page text and screenshots; allow list of sites; confirm consequential actions; typing sensitive data counts as transmission; page text cannot grant permission; set step, time or cost limits and verify the outcome | Same page | Verified | The "cannot grant permission" line is paraphrased in the article, not quoted. |
| Playwright MCP uses accessibility snapshots instead of screenshots, with element references; no vision model required; add screenshots for charts and canvas apps | https://playwright.dev/mcp/snapshots and https://playwright.dev/mcp/introduction | Partial | Read as search-result excerpts of both pages, not full fetches. |
| Claude Code: computer use is the broadest and slowest option; order is MCP server, shell command, browser integration, then screen control; per-app approval per session; stronger warnings for terminals, Finder and System Settings; runs on the actual desktop unlike the sandboxed shell | https://code.claude.com/docs/en/computer-use | Verified | |
| OSWorld: 369 tasks on real web and desktop apps; humans over 72%, best model about 12% at publication; main causes are GUI grounding and operational knowledge | https://arxiv.org/abs/2404.07972 | Verified | Abstract. Stored copy dated Oct 7, 2026. |
| OSWorld-Verified released July 2025 after fixing roughly 300 reported issues | https://xlang.ai/blog/osworld-verified | Verified | Post dated Jul 28, 2025. |
| Scores reported since 2024 are far higher | Search-result excerpts of later arXiv papers (2505.03570, 2607.26041) | Partial | No specific score is given in the article for this reason. |
| OSWorld-Human: the highest-scoring agents take 2.7 to 4.3 times more steps than needed | https://arxiv.org/abs/2506.16042 | Verified | Abstract of v2. An earlier version of the paper gave 1.4 to 2.7 times. |

## Long-running and background agents

| Claim in article | Source | Status | Notes |
|---|---|---|---|
| OpenAI background mode: `background: true`; poll while `queued` or `in_progress`; cancel; webhooks; response data is stored temporarily even with `store` false | https://developers.openai.com/api/docs/guides/background | Verified | Copy dated Dec 14, 2026. |
| Copilot cloud agent: assign a task and get a pull request; 59-minute hard limit per session | https://docs.github.com/en/copilot/concepts/agents/cloud-agent/about-cloud-agent | Verified | Stored copies dated Oct 3 and Oct 5, 2026, so the article says "as of late 2026". |
| LangGraph: a checkpointer saves a thread's state; the in-memory checkpointer loses checkpoints on restart and production should use a database-backed one | https://docs.langchain.com/oss/python/langgraph/durable-execution | Verified | The page now serves LangGraph's persistence overview. |
| LangGraph durability modes `"exit"`, `"async"`, `"sync"` and their trade-offs; replaying from a checkpoint re-executes later nodes, including model and API calls | https://docs.langchain.com/oss/javascript/langgraph/checkpointers and https://reference.langchain.com/python/langgraph/types/Durability | Verified | The article's wording for `"sync"` (saved before the next step starts) follows the Python reference; the JavaScript page describes it slightly differently. |
| LangGraph guidance to make workflows deterministic and idempotent and wrap side effects in tasks | https://docs.langchain.com/oss/python/durable-execution | Partial | Read as a search-result excerpt of the docs page. A full fetch of that URL returned the persistence overview instead. |
| Claude Code checkpoints cover local file edits, not remote systems | https://code.claude.com/docs/en/how-claude-code-works | Verified | |
| Anthropic harness post: sessions start with no memory; compaction alone was not enough; the two failure modes; initializer session and one-feature sessions; feature list with every item failing, progress notes, init script, commits; start-of-session routine; test as a user would | https://anthropic.com/engineering/effective-harnesses-for-long-running-agents | Verified | Post dated Nov 26, 2025. |
| Five checks before an unattended run; caps on turns and spend | https://code.claude.com/docs/en/best-practices | Verified | |

The reconciliation example and its numbers are invented for illustration. The advice on approval expiry and self-contained approval requests is the article's own, not taken from a source.

## Agent sandboxing and permission models

| Claim in article | Source | Status | Notes |
|---|---|---|---|
| Codex: sandbox is the technical boundary, the approval policy decides when to stop and ask; `sandbox_mode` values; `approval_policy` values; auto-review sends eligible requests to a reviewer agent and does not change the boundary; Seatbelt, bubblewrap and a native Windows sandbox | https://learn.chatgpt.com/docs/sandboxing (redirect from https://developers.openai.com/codex/concepts/sandboxing) | Verified | Copy dated Dec 13, 2026. |
| Codex: network access off by default in `workspace-write`; cloud tasks in isolated containers with a networked setup phase and an offline agent phase; secrets only during setup | https://learn.chatgpt.com/docs/agent-approvals-security | Verified | Copy dated Dec 14, 2026. The page labels the cloud description "Codex Cloud (Legacy)", and the article says so. |
| Claude Code: permissions decide whether a command runs and the sandbox limits it while it runs; the two-file example; default write, network and read access; "isn't a security boundary"; run the agent in a container or VM to limit what it can reach; file tools, hooks and local MCP servers are outside the shell sandbox; macOS, Linux and WSL2 | https://code.claude.com/docs/en/sandboxing | Verified | Only quoted phrase taken from this page. |
| Claude Code permission rule format (`allow`, `ask`, `deny`); `deny` rules hold in every permission mode | https://code.claude.com/docs/en/best-practices | Verified | The example rules in the article are adapted, in the same format. |
| Anthropic computer use guidance: dedicated VM or container with minimal privileges | https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool | Verified | |

The four-action table is a worked illustration built from the documented defaults, not output from a real run. The advice on scoped, short-lived credentials is general practice and is not attributed to a source.

## Data files

`src/data/concepts.ts`, `src/data/plainEnglish.ts`, `src/data/learningPaths.ts`, `src/data/roadmaps.ts` and `supabase/migrations/20261214130000_seed_ai_concepts_computer_use_long_running_sandboxing.sql` carry the same three concepts. The migration was run against an in-memory Postgres (PGlite) loaded with the existing content schema and seed migrations, on its own and together with the `20261214120000` migration in both orders: it applied cleanly, was idempotent, and left no relationship or tool rows pointing at missing concepts. It has not been run against the live database.
