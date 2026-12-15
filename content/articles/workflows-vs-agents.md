---
slug: workflows-vs-agents
title: "Workflows vs Agents: Choosing How Much Control to Give the Model"
category: Agents
description: How to choose between a single LLM call, a fixed workflow and an agent, and the controls that keep each one in check.
concepts: [orchestration, agents, planning, tool-calling, evaluation, guardrails, long-running-agents]
updated: 2026-12-11
---

Once you know what an agent is (see [What are AI Agents?](/articles/what-are-ai-agents)), the harder question is how much of your system should be one. Every design answers one question: **who decides the next step**, your code or the model?

There are three broad positions:

1. **A single LLM call.** One prompt in, one answer out.
2. **A workflow.** Several LLM calls in an order your code fixes. LangGraph's documentation describes workflows as having "predetermined code paths".
3. **An agent.** The model picks the next action in a loop, based on what the last action returned.

Move down that list only when the step above can't do the job. Each move buys flexibility and costs you predictability, latency and spend.

## The workflow patterns

Anthropic's agents cookbook and the LangGraph docs describe the same five patterns. The cookbook notes that they "trade off cost or latency for potentially improved task performances", so each one has to earn its extra calls.

**Prompt chaining.** Each call works on the previous call's output. LangGraph suggests it for "well-defined tasks that can be broken down into smaller, verifiable steps". Its example puts a plain code check after the first call and ends the chain early if the check passes. Gates like that let you test each step on its own.

**Routing.** One call classifies the input, then code sends it down a specialized path. Use it when different kinds of input need their own specialized prompt or process.

**Parallelization.** Independent calls run at the same time. LangGraph names two forms: splitting a task into subtasks for speed, and running the same task several times to compare outputs for confidence.

**Orchestrator-workers.** One call breaks the task into subtasks, workers handle them, and the results are combined. Unlike parallelization, the subtasks are decided at run time. The cookbook warns against it when latency is critical or the subtasks are predictable, and notes it takes N+1 calls.

**Evaluator-optimizer.** One call generates, another critiques, and the loop repeats until the output passes. The cookbook's signs of a good fit: responses improve with feedback, and the model can give useful feedback itself.

The last two hand the model some control but stay workflows, because your code owns the outer structure.

## When an agent is worth it

LangGraph describes agents as suited to situations "where problems and solutions are unpredictable". The OpenAI Agents SDK docs state the trade-off: orchestrating via code is "more deterministic and predictable, in terms of speed, cost and performance", while orchestrating via the LLM suits open-ended tasks. They also say you can mix and match the two.

An agent is worth its cost when you can't list the steps in advance because each depends on what the last one found, when the number of steps varies a lot between cases, and when a slower, pricier answer is acceptable.

It isn't worth it when a router plus a few fixed branches covers nearly every case, when you need tight latency, or when you can't yet measure whether it gets the right answer. In that last case, build the evaluation first (see [How to Evaluate AI Systems](/articles/how-to-evaluate-ai-systems)).

## Controls that keep the loop in check

**Turn and step limits.** As of December 2026, the OpenAI Agents SDK runner takes a `max_turns` argument and raises `MaxTurnsExceeded` when a run goes past it, or, if you register a `max_turns` error handler, returns a controlled final output instead. The cookbook's evaluator-optimizer example is a `while True` loop that exits only on a pass. In production, cap the rounds and decide what happens at the cap.

**Human approval.** The Agents SDK lets you mark a tool with `needs_approval`. When the model calls it, the run pauses, you approve or reject, and the run resumes from a saved `RunState`. LangGraph's `interrupt()` does the same inside a graph node. Gate actions that change things, not reads.

**Checkpoints.** When LangGraph interrupts, it saves graph state through a checkpointer, and its docs say production should use a persistent one, such as one backed by a database. Note that on resume, the node runs again from the beginning, so any side effect before `interrupt()`, like an API write, should be idempotent.

**Explicit state.** Keep the facts the system depends on in a typed record your code owns, not only in the model's message history. LangGraph workflows pass a declared `State` object between nodes. Explicit state can be logged, tested and resumed.

## A worked example: support tickets with one open-ended step

Say you run support for a software product. Most tickets are routine; a few are odd technical faults.

You start with a workflow:

1. **Route.** One call classifies the ticket as billing, account, how-to or technical fault.
2. **Draft.** Routine tickets go to fixed prompts with the right reference material. A code check confirms the draft has the required fields.
3. **Review.** A person approves the reply before it is sent.

Only the technical-fault branch uses an agent, because its steps can't be written down ahead of time. It gets read-only tools, a turn limit and a required output shape. The code below is a sketch: `run_investigation_agent` and `draft_reply` stand for your own helpers, not a library API.

```python
# Pseudocode. run_investigation_agent is your own wrapper, e.g. around the
# Agents SDK Runner, returning None if the turn limit is hit.
ticket = {"id": "T-1042", "route": "technical_fault",
          "findings": None, "draft_reply": None, "status": "investigating"}

findings = run_investigation_agent(
    ticket,
    tools=[search_logs, get_customer_config, search_incidents],  # read-only
    max_turns=15,
    output_schema={"likely_cause": str, "evidence": list, "confidence": str},
)
if findings is None:                      # turn limit hit
    ticket["status"] = "needs_engineer"
else:
    ticket["findings"] = findings
    ticket["draft_reply"] = draft_reply(ticket)   # back to a fixed step
    ticket["status"] = "awaiting_approval"
```

The agent handles one bounded subtask and returns structured findings. Code takes over again for drafting and approval. This is close to what the OpenAI docs call "agents as tools", for when a specialist "should help with a bounded subtask but should not take over the user-facing conversation". Here plain code plays the manager. The limit of 15 is a starting guess you would tune against your own test cases.

## Common mistakes

- **Starting with an agent.** Build the workflow first. Swap in an agent only at the step where you can show the workflow fails.
- **Uncapped loops.** Every loop, evaluator-optimizer included, needs a maximum and a fallback.
- **State hidden in the transcript.** If the message history is the only record of progress, you can't cleanly resume, audit or test it.
- **Approval on everything.** Asking a person to approve every call invites approving without reading. Gate writes and outbound messages.
- **Testing only the final answer.** The OpenAI docs suggest also checking which tools the model selected and the arguments it supplied.

## Key takeaways

- Choose the least model control that solves the task: one call, then a workflow, then an agent.
- Use an agent for the step whose path you can't predict, and bound it with turn limits, approvals, checkpoints and explicit state.

**Where to go next on the map:** [Orchestration](/concepts/orchestration) · [Planning](/concepts/planning) · [Evaluation](/concepts/evaluation) · [Guardrails](/concepts/guardrails)
