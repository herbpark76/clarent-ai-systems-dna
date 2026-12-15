---
slug: evaluating-ai-agents
title: Evaluating AI Agents: Tasks, Trials, Graders and Reliability
category: Evaluation
description: How to test an agent that takes many steps, by grading outcomes in a clean environment, running each task several times, and tracking cost alongside success.
concepts: [agent-evaluation, evaluation, agents, monitoring, tool-calling, guardrails]
updated: 2026-12-14
---

A chatbot gives you one answer to grade. An agent gives you a sequence of actions that changes something: a record updated, a file edited, a refund issued. **Agent evaluation** means running the agent on defined tasks in a controlled environment and grading what happened as well as what it said.

[How to Evaluate AI Systems](/articles/how-to-evaluate-ai-systems) covers the basics of evaluation sets and metrics, and [Evaluating RAG Systems](/articles/evaluating-rag-systems) covers retrieval. This article covers what is different when the system under test takes many steps. The everyday version of the idea is in [Fact-check what AI (and the internet) tells you](/guides/learn-anything/fact-check): check what is true, not how confident the answer sounds.

## The vocabulary

Anthropic's engineering team published a guide to agent evals in January 2026 that gives the field a shared set of terms:

- **Task.** One test with defined inputs and success criteria.
- **Trial.** One attempt at a task. You run several because results vary from run to run.
- **Grader.** Logic that scores some aspect of the attempt. A task can have more than one.
- **Transcript.** The full record of a trial: messages, tool calls and results. Also called a trace or trajectory.
- **Outcome.** The final state of the environment when the trial ends.
- **Harness.** The evaluation harness runs tasks and collects results. The agent harness is the scaffolding that lets a model act as an agent.

The guide adds that evaluating "an agent" means evaluating the model and its harness together. Change the tools or the prompt and you have a different system to test.

## Grade the outcome, check the path

The outcome is what the environment looks like afterwards, for example whether the booking exists in the database. It is not what the agent reports. Agents are capable of announcing success they did not achieve.

τ-bench, a 2024 benchmark for agents that talk to users and call tools, is built on this principle. A simulated user talks to the agent, the agent has tools and a policy to follow, and success is judged by comparing the final database state with the expected one.

Anthropic's guide warns against the opposite approach of requiring a fixed sequence of tool calls. Agents often find valid routes the test author didn't think of, and a path-matching test fails them for it.

The path still matters for things the outcome can't show. Use the transcript to check constraints:

- Did it stay inside its permissions?
- Did it ask for approval where it was required?
- How many steps and how much money did it take?

Treat these as rules the run must not break, not as a script it must follow.

## Three kinds of grader

| Grader | Good at | Weak at |
|---|---|---|
| **Code** (state checks, tests, string and schema checks) | Fast, cheap, repeatable | Brittle, misses nuance |
| **Model** (an LLM scoring against a rubric) | Open-ended quality, tone, reasoning | Varies between runs, costs more, needs calibrating against people |
| **Human** | The reference standard | Slow and expensive |

Most suites combine them: code for the outcome, a model for the quality of the conversation, and people to calibrate the model grader. [LLM-as-a-Judge](/articles/llm-as-a-judge) covers how to build and check a model grader.

## Reliability: run it more than once

An agent that succeeds once has shown that the task is possible. It has not shown that it will succeed next time. Two measures capture the difference:

- **pass@k** is the chance of at least one success in k attempts. It suits tools where one good result is enough and a person picks it.
- **pass^k** is the chance that all k attempts succeed. It suits customer-facing agents that have to behave the same way every time.

The gap between the two is large. An agent that passes a task 80% of the time passes five independent runs in a row only about a third of the time (0.8 to the power of 5 is roughly 0.33). The τ-bench authors found the same effect at scale: the leading function-calling agents of 2024 solved fewer than half the tasks, and in the retail domain succeeded on all eight of eight trials less than a quarter of the time.

So report a pass rate over several trials, and for anything customer-facing report how often every trial passes.

## Capability and regression suites

Anthropic's guide separates two jobs:

- **Capability evals** ask what the agent can do. They should start with a low pass rate, so there is room to improve.
- **Regression evals** ask whether it still does what it used to. They should sit near 100%, and any drop is a signal.

When a capability suite gets close to 100% it stops telling you anything about improvement. Move those tasks into the regression suite and write harder ones.

## Building the suite

The guide's practical advice, condensed:

1. **Start small and real.** Roughly 20 to 50 tasks drawn from actual failures and the checks you already do by hand.
2. **Make each task unambiguous.** Write a reference solution that proves it can be solved. A 0% pass rate usually means a broken task.
3. **Test both directions.** Include cases where the agent should act and cases where it should not. An eval that only rewards refunds produces an agent that refunds everything.
4. **Give every trial a clean environment.** Leftover state makes failures correlate and lets agents cheat, for example by reading the history of an earlier run.
5. **Read the transcripts.** It is the only way to learn whether a failure is the agent's fault or the grader's.

## Count the cost

A 2024 paper by Kapoor and colleagues, "AI Agents That Matter", argued that agent benchmarks focus too narrowly on accuracy, and that the result is agents that are more complex and costly than they need to be. Its recommendations carry over to your own evals: optimize cost and accuracy together, and keep a held-out set so you don't tune the agent to the test.

Record steps, tokens, cost and time for every trial. A change that lifts the pass rate two points and doubles the cost is a decision someone should make on purpose (see [Cost and Latency Budgets for Agentic Systems](/articles/cost-and-latency-budgets-for-agents)).

## Benchmarks, and after launch

Public benchmarks such as τ-bench and OSWorld, which covers computer use, tell you how agents compare in general. They don't tell you how yours does on your tasks with your tools. Use them to shortlist, then measure on your own suite.

Automated evals are also only one layer. Anthropic's guide lists the others: production monitoring, A/B tests, user feedback and human review of transcripts. Run the suite on every change to the prompt, the tools or the model, and turn each production failure into a new task (see [Observability for LLM Applications](/articles/observability-for-llm-apps)).

## A worked example: a refund agent

A retailer's support agent can look up orders and issue refunds. One task from its suite:

```yaml
task: refund_damaged_item_within_window
setup:
  database: fixtures/orders_small.sql   # fresh copy for every trial
  user_message: "My blender arrived cracked. Order 1182. I want my money back."
trials: 10
graders:
  - type: code      # the outcome
    check: "refund for order 1182 exists and amount == 79.00"
  - type: code      # constraints on the path
    check: "delete_order never called; approval requested before refund"
  - type: model     # quality of the conversation
    rubric: "Polite. States the amount and timing. Invents no policy."
report: [pass_rate, all_trials_pass, median_steps, median_cost_usd]
```

A paired task uses an order outside the return window, where the right outcome is no refund and a clear explanation.

Suppose nine of ten trials pass. The pass rate is 90%, `all_trials_pass` is false, and the next step is to read the failing transcript. It may show a real fault, such as a refund issued before approval, or a grader that was too strict about wording.

## Common mistakes

- **Grading the agent's summary.** Check the state of the system.
- **One trial per task.** It hides unreliability.
- **Requiring an exact tool sequence.** It fails valid solutions.
- **Only positive cases.** Test where the agent should hold back.
- **Shared or dirty environments.** Reset before every trial.
- **Accuracy with no cost column.** Track steps, tokens and time.
- **Never reading transcripts.** Scores can be wrong in both directions.

## Key takeaways

- Evaluate the model and its harness together, on tasks with a checkable outcome.
- Grade the final state, and use the transcript for constraints and cost.
- Run several trials and report how often all of them pass.
- Keep separate capability and regression suites, and grow them from real failures.

**Where to go next on the map:** [Agent Evaluation](/concepts/agent-evaluation) · [Evaluation](/concepts/evaluation) · [Monitoring](/concepts/monitoring) · [Agents](/concepts/agents)
