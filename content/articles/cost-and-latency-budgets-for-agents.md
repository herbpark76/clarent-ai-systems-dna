---
slug: cost-and-latency-budgets-for-agents
title: Cost and Latency Budgets for Agentic Systems
category: Integration
description: Why agent runs cost more and take longer than single calls, how to set a budget per task, and which levers reduce tokens, steps and waiting time.
concepts: [cost-and-latency, tokens, agents, monitoring, deployment, apis, orchestration]
updated: 2026-12-14
---

For a single model call, cost is [tokens](/articles/what-are-tokens) times price and latency is the wait for the first token plus the time to generate the rest. An agent multiplies both by the number of steps it takes, and it re-sends a growing history at every step.

A **budget** is a limit you set for one task, in steps, tokens or dollars, and seconds, together with a decision about what happens when the limit is reached. [Caching, Batching and Rate Limits](/articles/caching-batching-and-rate-limits) covers the levers on a single call. This article is about the whole run.

Vendor details are as of December 2026 and change often.

## Why agent cost grows faster than you expect

**Every step re-sends the conversation.** Claude Code's cost documentation describes the mechanism plainly: the full conversation goes out with every request, and each round of tool use is another request carrying the new results. If each step adds 2,000 tokens, step 30 sends about 60,000 tokens of input, and the run as a whole has sent about 930,000. Input grows with roughly the square of the number of steps unless something trims it.

**Reasoning is billed as output.** The same docs note that thinking tokens are charged as output tokens, and that the default thinking budget can be tens of thousands of tokens per request depending on the model.

**Sub-agents multiply contexts.** Each one has its own window and makes its own requests. Claude Code's docs put its agent teams at roughly seven times the tokens of a standard session when teammates run in plan mode.

**Idle time breaks the cache.** After a pause longer than the cache lifetime, the next request reprocesses the full context at the uncached rate.

**Retries and loops add up.** An agent stuck on a failing step pays for every attempt.

For a sense of scale, Anthropic reports that across enterprise deployments of Claude Code the average cost is around $13 per developer per active day, and under $30 for 90% of users. Your numbers will differ, which is the reason to measure.

## Where the time goes

Latency in an agent is mostly the number of model calls made one after another, times how long each takes, plus tool time.

OSWorld-Human, a 2025 study of computer-use agents, found that large model calls for planning and reflection made up most of the total time, and that later steps took about three times as long as early ones as the context grew. The agents studied also took 2.7 to 4.3 times more steps than the task needed.

OpenAI's latency guide recommends tracking time to first token, end-to-end time and tokens per second, and comparing the median (p50) with the slow tail (p95). For agents, add steps per task, because that is usually the largest factor.

## Set the budget per task

Decide four numbers before you tune anything:

1. **Maximum steps.** A cap on turns of the loop.
2. **Maximum spend.** Tokens or dollars for the whole run.
3. **Maximum wall-clock time.**
4. **Time to first feedback**, if a person is waiting.

Then decide what happens at each limit: stop and summarize, hand over to a person, or fall back to a cheaper fixed path. Most agent tools expose these caps. Claude Code, for example, has `--max-turns` and `--max-budget-usd`.

Set the numbers from the value of the task. The figure that matters is **cost per successful task**: the average cost of an attempt divided by the success rate. An agent that costs $0.40 a run and succeeds 85% of the time costs about $0.47 per success. [Evaluating AI Agents](/articles/evaluating-ai-agents) covers measuring that rate.

## The levers, in rough order

OpenAI's guide lists seven principles for latency. Most of them cut cost too. Applied to agents:

1. **Don't use a model where code will do.** If the answer is already known or a rule decides it, skip the call.
2. **Take fewer steps.** Combine steps that always happen together. Give the agent tools that return what it needs in one call.
3. **Send less per step.** Trim or summarize old tool results (see [Context Engineering](/articles/context-engineering-for-agents)). Claude Code's docs give the example of a hook that filters a log down to the matching lines before the model sees it, turning tens of thousands of tokens into hundreds. Sub-agents keep verbose output out of the main context, though their own requests still cost money.
4. **Cache the stable prefix.** Keep the system prompt and tool definitions unchanged at the top so they are read from cache on every step.
5. **Match the model and effort to the step.** Use a smaller model for simple sub-tasks and lower the reasoning effort where deep thinking isn't needed. Faster serving modes exist but charge a premium.
6. **Run independent calls in parallel.** This cuts waiting time, not cost.
7. **Take work off the clock.** If nobody is waiting, use batch or background processing. OpenAI's background mode offers 2-hour and 8-hour completion windows at 30% and 40% discounts on model tokens.
8. **Make the wait feel shorter.** Stream output and show progress (see [Streaming LLM Responses](/articles/streaming-llm-responses)).

Two of these pull against each other. A sub-agent can lower the main context and raise the total bill. Measure the whole run before and after.

## Measure per task, not per call

Per-call dashboards hide agent costs, because one task is many calls. For each run, log:

- steps, and which tools were called
- input, output and cached tokens
- cost and wall-clock time
- whether the task succeeded

Report cost per successful task and the p50 and p95 of time and steps. Break usage down by component where your tooling allows it. Claude Code's `/usage` view, for example, attributes usage to individual skills, sub-agents and MCP servers. [Observability for LLM Applications](/articles/observability-for-llm-apps) covers the plumbing.

## A worked example: a ticket-triage agent

A triage agent takes about 12 steps per ticket. Its system prompt and tool definitions are 6,000 tokens, each step adds about 3,000 tokens of tool results, and each step produces about 400 tokens of output. Prices here are illustrative: $3 per million input tokens, $15 per million output tokens, and cached input at one tenth of the input price. The small surcharge for writing to the cache is ignored.

| Version | Input tokens per run | Cost per run |
|---|---|---|
| Baseline: full history at every step | 270,000 | $0.88 |
| Old tool results trimmed so no step sends more than 15,000 tokens | 162,000 | $0.56 |
| Trimmed, with the 6,000-token prefix read from cache after step 1 | 162,000 | $0.38 |

Output is 4,800 tokens in every version, about 7 cents. Nearly all the money is input, and nearly all the saving comes from not re-sending old results.

At an 85% success rate, the last version costs about $0.45 per resolved ticket. The budget the team sets:

```yaml
budget:
  max_steps: 20
  max_cost_usd: 1.50
  max_seconds: 120
  on_limit: summarize_and_escalate
```

The caps sit well above the normal run, so they only catch runs that have gone wrong. When one is hit, the agent writes up what it found and a person takes over.

## Common mistakes

- **Estimating from one call.** Multiply by steps, and remember that context grows.
- **No cap on steps or spend.** One looping run can cost more than a day of normal traffic.
- **Changing the top of the prompt.** It invalidates the cache for everything after it.
- **The largest model at full effort for every step.** Route simple steps to something cheaper.
- **Adding sub-agents to save context without measuring the total.**
- **Tracking averages only.** Look at p95, where the slow and expensive runs are.
- **Cost per call instead of cost per successful task.**

## Key takeaways

- Agent cost and latency scale with steps, and input tokens grow as history accumulates.
- Set a per-task budget for steps, spend and time, and decide what happens at each limit.
- Take fewer steps, send less per step and cache what doesn't change.
- Judge changes by cost per successful task.

**Where to go next on the map:** [Cost & Latency](/concepts/cost-and-latency) · [Tokens](/concepts/tokens) · [Monitoring](/concepts/monitoring) · [Deployment](/concepts/deployment)
