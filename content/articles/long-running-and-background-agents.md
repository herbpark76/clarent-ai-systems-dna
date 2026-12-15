---
slug: long-running-and-background-agents
title: Long-Running and Background Agents: Checkpoints, Handoffs and Human Approval
category: Agents
description: What changes when an agent works for hours instead of seconds, and how background runs, checkpoints, handoff notes and approval pauses keep the work safe to resume.
concepts: [long-running-agents, agents, orchestration, memory, planning, monitoring, agent-sandboxing]
updated: 2026-12-14
---

A **long-running agent** works on one task for longer than a single request can stay open, and often longer than one context window can hold. A **background agent** does that work while nobody is watching and reports back when it is finished or stuck.

A short agent run can keep everything in memory and start over if it fails. A long one can't. Over an hour or a day, four things will go wrong at some point:

1. **The connection drops.** HTTP requests time out long before the work is done.
2. **The process dies.** A deploy, a crash or a restart takes the agent's memory with it.
3. **The context window fills.** The model can no longer see how the task began.
4. **A person is needed.** The approval arrives three hours after the question.

Each has a standard answer. Product details below are as of December 2026 unless noted.

## Getting off the request: background runs

The first step is to stop holding a connection open. You submit the work, get an identifier back, and collect the result later.

OpenAI's Responses API calls this background mode. You set `background` to `true`, save the response ID, and poll while the status is `queued` or `in_progress`. You can cancel a run, and you can subscribe to webhooks instead of polling. The docs note one consequence for privacy reviews: background mode temporarily stores response data even when you have asked for it not to be stored.

Coding agents work the same way at a higher level. With GitHub's Copilot cloud agent you assign a task and come back to a pull request; as of late 2026 each session has a hard 59-minute limit.

If you expose your own agent to other systems, give it the same shape: start, status, cancel, result. The [A2A protocol](/articles/agent-to-agent-protocol-a2a) standardizes that lifecycle for agents that call each other.

## Surviving a crash: checkpoints

A **checkpoint** is the agent's state saved somewhere durable at a known point, so a new process can pick up from there.

LangGraph is a useful reference because its documentation spells out the trade-offs. A checkpointer saves a thread's state as the graph runs. The in-memory checkpointer loses everything on restart, so the docs point production systems to one backed by a database. You then choose how eagerly to save, from three durability modes:

- `"exit"` saves only when the run ends, whether it succeeds, fails or pauses for a person. Fastest, and a crash mid-run loses the work since the last exit.
- `"async"` saves in the background while the next step runs. A crash at the wrong moment can lose a checkpoint.
- `"sync"` saves before the next step starts. Most durable, with some overhead on every step.

Resuming means replaying from the last checkpoint, so some code may run twice. LangGraph's guidance is to make the workflow deterministic and idempotent, and to wrap side effects and non-deterministic calls in tasks, so their results are recorded once and reused. For writes to other systems, send an idempotency key so a repeated call does no harm.

Coding agents have a narrower kind of checkpoint. Claude Code snapshots the files it edits so you can rewind, but its docs are clear that actions on remote systems such as databases, APIs and deployments can't be undone that way.

## Surviving the context window: handoffs between sessions

[Compaction](/articles/context-engineering-for-agents) stretches one session. Very long tasks need several sessions, and each new one starts with no memory of the last.

Anthropic's engineering team described this problem in November 2025 after trying to have an agent build a full web application over many sessions. Compaction alone wasn't enough. Two failures kept appearing: the agent tried to do too much at once and ran out of context with a feature half built, or a later session looked at the existing progress and declared the job finished.

Their fix was to treat sessions like shifts with handoff notes:

- A first, **initializer** session sets up the environment: a feature list in which every item starts as failing, a progress log, a script that starts the app, and an initial commit.
- Every later session works on **one** feature, tests it the way a user would, commits, and updates the notes.
- Each session begins the same way: read the notes and the commit history, read the feature list, start the app, and run a basic test before touching anything new.

The general lesson is that the state of a long task has to live outside the model, in files, a database or version control, where the next session, or a person, can read it. [How AI Agents Remember](/articles/how-ai-agents-remember-memory-patterns) covers the memory side.

## Pausing for a person

In a short run, an approval is a prompt on screen. In a long run it has to be a durable pause: save the state, notify someone, and let the run sleep until they answer. [Workflows vs Agents](/articles/workflows-vs-agents) shows the mechanics in LangGraph and the OpenAI Agents SDK.

Three things matter more as the wait gets longer:

- **Ask at the right points.** Gate actions that are irreversible or leave your systems, not every read. [Agent Sandboxing and Permission Models](/articles/agent-sandboxing-and-permissions) covers how to decide.
- **Make the request self-contained.** The approver should see the exact action and the amounts, not a summary written three hours ago by the agent.
- **Decide what silence means.** Give every pending approval an expiry and a default, usually "do nothing and escalate".

## Limits and visibility

Before leaving any agent to run unattended, Claude Code's guide suggests checking five things: that it knows what done looks like, that it can check its own work, what it is allowed to touch, what stops it, and who signs off. For "what stops it", set a cap on turns, on spend and on wall-clock time, and decide what happens at each cap.

Then make the run observable. Write progress somewhere a person can read without opening a trace, and alert on runs that stop making progress (see [Observability for LLM Applications](/articles/observability-for-llm-apps)).

## A worked example: an overnight reconciliation run

A finance team has an agent reconcile a month of invoices against the ledger overnight. Its state lives in one record that the orchestrating code owns:

```json
{
  "run_id": "recon-2026-11",
  "status": "waiting_for_approval",
  "cursor": { "batch": 37, "of": 80 },
  "done": ["load_ledger", "match_exact", "match_fuzzy"],
  "pending_approval": {
    "action": "post_adjustments",
    "summary": "14 adjustments, total 2,310.55 USD",
    "idempotency_key": "recon-2026-11-post-1",
    "expires": "2026-12-02T17:00:00Z"
  },
  "notes": "Vendor 4471 uses a different PO format. See batch 12.",
  "budget": { "max_steps": 600, "used_steps": 212, "max_usd": 40, "used_usd": 11.8 }
}
```

If the process restarts, `cursor` and `done` say where to resume without repeating finished stages. The agent's `notes` survive into the next session. Posting to the ledger waits for a person, carries an idempotency key so a retry can't post twice, and expires if nobody answers. The budget stops a run that has gone wrong. The numbers are illustrative.

## Common mistakes

- **State only in the conversation.** When the process or the context goes, so does the task.
- **In-memory checkpoints in production.** They vanish on the first restart.
- **Side effects that can't be repeated.** A resume replays code, so make writes idempotent.
- **Approvals with no expiry.** A run that waits forever is a stuck run.
- **Trusting "all done".** Have each session prove its work with a test before the next one builds on it.
- **No caps.** Limit steps, spend and time.

## Key takeaways

- Long runs need a background job shape: start, status, cancel, result.
- Save state at known points, in durable storage, and make every step safe to repeat.
- Hand off between sessions with written artifacts, not memory.
- Treat human approval as a pause that can last hours, with an expiry.

**Where to go next on the map:** [Long-Running Agents](/concepts/long-running-agents) · [Orchestration](/concepts/orchestration) · [Memory](/concepts/memory) · [Monitoring](/concepts/monitoring)
