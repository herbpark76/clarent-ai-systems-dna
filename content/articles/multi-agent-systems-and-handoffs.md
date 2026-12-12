---
slug: multi-agent-systems-and-handoffs
title: "Multi-Agent Systems: Handoffs, Managers and When One Agent Is Enough"
category: Agents
description: How multiple AI agents split work through managers and handoffs, what context passes between them, and when one agent is better.
concepts: [multi-agent-systems, agents, orchestration, tool-calling, memory, guardrails]
updated: 2026-12-11
---

A **multi-agent system** is an application where more than one agent, each with its own instructions and tools, works on the same request. Usually that means a few specialists plus something that decides which one does what.

If you haven't decided whether you need an agent at all, start with [Workflows vs Agents](/articles/workflows-vs-agents). This article asks a narrower question: one agent or several, and how do several pass work between them?

## Two shapes: managers and handoffs

The OpenAI Agents SDK docs name the two patterns that come up most often.

**Agents as tools.** A manager agent keeps control of the conversation and calls specialist agents the way it would call any other tool. In the SDK you wrap a specialist with `Agent.as_tool()`. The docs recommend this when a specialist "should help with a bounded subtask but should not take over the user-facing conversation", and when you want one agent to own the final answer.

**Handoffs.** A triage agent routes the conversation to a specialist, and that specialist "becomes the active agent for the rest of the turn". Handoffs are presented to the model as tools too: a handoff to an agent named `Refund Agent` shows up as a tool called `transfer_to_refund_agent`.

You can combine them: a specialist reached by handoff can still call other agents as tools.

Google's Agent Development Kit (ADK) has a coordinator agent that delegates to the subagents in its `sub_agents` list. As of December 2026, each subagent gets a mode (`chat`, `task` or `single_turn`) that sets whether it can talk to the user and whether control returns to the coordinator automatically.

## What context passes at a handoff

In the OpenAI Agents SDK, the receiving agent sees the entire previous conversation history by default. You can change that with an **input filter**, a function that receives the history and returns a trimmed version. The SDK ships common filters, such as one that removes all tool calls from the history. You can also have the model attach a small structured payload, such as a reason or priority, through `input_type`. That payload goes to your `on_handoff` callback; it does not replace the receiving agent's input.

Two cautions from the same docs. First, compacting or filtering history is not redaction: tool arguments and results can survive inside summaries or ordinary messages, so "treat the receiving agent and its model provider as recipients of the forwarded history". Second, guardrails don't follow the conversation automatically. By default, input guardrails apply only to the first agent, and output guardrails only to the agent that produces the final output.

Agents as tools work the other way round. The specialist runs in a nested run, and "the parent run's conversation state is not inherited automatically". ADK's `task` and `single_turn` subagents each run in their own session branch, and when they run in parallel, each one "cannot see what its peer agents are doing".

Every boundary trades giving the next agent too much (cost, leakage) against too little (it asks again, or guesses).

## Agents across services: A2A

When the other agent belongs to another team or vendor, the **Agent2Agent (A2A) protocol** is one option. Its specification covers "independent, potentially opaque AI agent systems" that work together "without needing access to each other's internal state, memory, or tools".

1. **Agent Card.** A JSON document an A2A server publishes describing its identity, capabilities, skills, endpoint and authentication requirements. One discovery route is a well-known URL, `https://{server_domain}/.well-known/agent-card.json`.
2. **Task.** The unit of work. Tasks are stateful, have a server-generated ID and move through a lifecycle that can pause for more input and ends in a state such as completed, failed or canceled.

As of December 2026, the specification lists 1.0.0 as the latest released version, and the repository README describes A2A as an open source project under the Linux Foundation, contributed by Google.

## What it costs and how it fails

- **More calls and tokens.** Each agent makes its own model calls, and forwarding the full history at a handoff pays for it again.
- **Lost context.** An aggressive filter or an isolated subagent can drop a fact the user already gave.
- **Agents bouncing between each other.** In the OpenAI SDK a handoff updates the current agent and re-runs the loop, so `max_turns` still applies and raises `MaxTurnsExceeded` when exceeded.
- **Unclear responsibility.** When an answer is wrong, you need to know which agent gave it.

## Tracing and evaluating

The OpenAI Agents SDK traces runs by default, recording LLM generations, tool calls, handoffs and guardrails as spans within one trace, so you can see which agent did what. Its orchestration guide suggests that evaluations check the final answer, the tools selected, their arguments, and "which agent received each handoff". Turn failures from traces into test cases.

## A worked example: a travel assistant

Take a travel chat assistant. A triage agent hands off to a bookings specialist, which answers the customer directly. The bookings agent calls a policy agent as a tool, because policy checks are a bounded subtask. The code is a sketch using the OpenAI Agents SDK; `get_booking` and `change_booking` stand for your own function tools.

```python
from pydantic import BaseModel
from agents import Agent, Runner, handoff
from agents.extensions import handoff_filters

class HandoffReason(BaseModel):
    reason: str

policy_agent = Agent(name="Policy agent",
    instructions="Answer fare-rule and change-fee questions from the policy text.")

bookings_agent = Agent(name="Bookings agent",
    instructions="Help customers view and change bookings.",
    tools=[get_booking, change_booking,
           policy_agent.as_tool(tool_name="check_policy",
                                tool_description="Check fare rules for a booking change.")])

async def log_reason(ctx, data: HandoffReason):
    print("handoff:", data.reason)

triage_agent = Agent(name="Triage agent",
    instructions="Work out what the customer needs and hand off.",
    handoffs=[handoff(bookings_agent, on_handoff=log_reason,
                      input_type=HandoffReason,
                      input_filter=handoff_filters.remove_all_tools)])

# inside an async function, e.g. your request handler
result = await Runner.run(triage_agent, "Can I move my flight to Friday?", max_turns=12)
```

The filter strips tool items, including the handoff call, from the bookings agent's input, the logged reason helps in traces, and the turn limit (a guess to tune) caps loops.

Do you need triage at all? If bookings is the only specialist, one bookings agent with a policy tool does the same job with fewer calls and one owner for every answer.

## When one agent is enough

Prefer one agent with more tools when one set of instructions covers the job, when you want guardrails in one place, and when you can't yet measure whether a split helps. The OpenAI docs do favor specialized agents that excel at one task, so split when one prompt would hold conflicting instructions, or when a specialist needs tools or data the others shouldn't see.

## What to watch for

- **Forwarding everything by default.** Decide what each specialist needs and filter the rest.
- **Assuming guardrails carry over.** Check which agents your input and output checks actually run on.
- **No loop limit.** Cap turns and decide what happens at the cap.

## Key takeaways

- Use agents as tools when one agent should own the answer, and handoffs when the specialist should take over.
- Treat every handoff as a data transfer and choose what history goes across.
- Start with one agent and split only where tracing and evaluation show it helps.

**Where to go next on the map:** [Multi-Agent Systems](/concepts/multi-agent-systems) · [Orchestration](/concepts/orchestration) · [Memory](/concepts/memory) · [Guardrails](/concepts/guardrails)
