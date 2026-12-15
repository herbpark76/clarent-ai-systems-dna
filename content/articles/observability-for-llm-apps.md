---
slug: observability-for-llm-apps
title: Observability for LLM Applications: Traces, Metrics and What to Log
category: Evaluation
description: How to trace, measure and log LLM and agent applications using OpenTelemetry's GenAI conventions, without leaking prompts or user data.
concepts: [monitoring, evaluation, tool-calling, agents, deployment, tokens, cost-and-latency]
updated: 2026-12-11
---

A normal web service fails in ways you can see: an error code, a timeout. An LLM application can return HTTP 200 in under a second and still give the user a wrong answer. **Observability** is how you find out afterwards what happened inside a request, and LLM apps need a few things ordinary request logging doesn't capture.

## Why LLM apps need their own observability

Four things make these systems harder to watch:

1. **Output is non-deterministic.** The same prompt can produce different answers, so you need a record of what the model was asked and what it returned.
2. **One user request becomes many steps.** An agent may call the model, run a tool, call the model again, then run two more tools. When the answer is wrong you need to see which step went wrong.
3. **Cost is measured in tokens.** Spend depends on how many [tokens](/articles/what-are-tokens) go in and out of each call, and a looping agent can multiply that quietly.
4. **Quality drifts.** A model update or a prompt edit can make answers worse with no error anywhere.

## Traces, spans, metrics and events

OpenTelemetry's vocabulary is a useful baseline.

- A **trace** shows "the path a request takes in your application".
- A **span** "represents a unit of work or operation". Spans nest: each has a parent span ID, except the root. Each carries **attributes**, key-value pairs of metadata.
- A **metric** is "a measurement of a service captured at runtime", such as a duration or a count.
- A **log** is a timestamped record. An **event** is a specific kind of log, and a span event marks "a meaningful, singular point in time" inside a span.

## The OpenTelemetry GenAI conventions

Semantic conventions are agreed attribute and metric names. As of December 2026 the generative AI conventions live in their own repository, `open-telemetry/semantic-conventions-genai`, having moved out of the main semantic conventions repo. The conventions are marked **Development** status, the earliest of OpenTelemetry's maturity levels, where breaking changes are expected and a component "MAY be removed without prior notice". Treat attribute names as likely to change and pin the version your instrumentation uses.

The span types you will see most:

- **Inference spans** for a model call, with `gen_ai.operation.name` set to a value such as `chat`. The span name should be `{gen_ai.operation.name} {gen_ai.request.model}` and the span kind `CLIENT`.
- **Tool execution spans**, named `execute_tool {gen_ai.tool.name}`, kind `INTERNAL`. The spec encourages you to instrument your own tool calls by hand where automatic instrumentation doesn't reach.
- **Agent spans**, named `invoke_agent {gen_ai.agent.name}`, wrapping everything one in-process agent does (remote agent calls have their own client span). There is also `invoke_workflow` for control flow your application defines.

The attributes you will lean on most:

- `gen_ai.operation.name` and `gen_ai.provider.name` (required), for example `chat` and `anthropic`.
- `gen_ai.request.model` (what you asked for) and `gen_ai.response.model` (what answered). Comparing them reveals silent model changes.
- `gen_ai.usage.input_tokens` and `gen_ai.usage.output_tokens`, plus `gen_ai.response.finish_reasons` and `error.type`.
- `gen_ai.agent.name`, `gen_ai.tool.name` and `gen_ai.conversation.id` to tie steps together.

For metrics, `gen_ai.client.inference.duration` is a histogram of model call time in seconds. Token usage is counted by `gen_ai.client.inference.usage.input_tokens` and `gen_ai.client.inference.usage.output_tokens`, counters the spec calls "a proxy for cost approximation". There are matching durations for tools (`gen_ai.execute_tool.duration`) and agents (`gen_ai.invoke_agent.duration`).

## A worked example: one traced request

Say you run an order-support agent and a user asks whether their order has shipped. The trace might look like this (all values hypothetical):

```text
invoke_agent Order Assistant        INTERNAL
├── chat example-model              CLIENT   decides to call a tool
├── execute_tool get_order_status   INTERNAL
└── chat example-model              CLIENT   writes the final answer
```

The attributes on the first `chat` span might be:

```json
{
  "gen_ai.operation.name": "chat",
  "gen_ai.provider.name": "anthropic",
  "gen_ai.request.model": "example-model",
  "gen_ai.response.model": "example-model-2026-10-01",
  "gen_ai.conversation.id": "conv_123",
  "gen_ai.usage.input_tokens": 812,
  "gen_ai.usage.output_tokens": 46
}
```

If the user got a wrong shipping date, you open this trace and check the tool span first. Did `get_order_status` fail or return stale data, or did the second model call misread a correct result? Without the tree you would be guessing. The loop itself is explained in [how tool calling works](/articles/how-tool-calling-works).

## Prompts, completions and privacy

The conventions treat prompts and outputs as sensitive. Instrumentations "SHOULD NOT capture them by default" and should offer an opt-in. The content attributes include `gen_ai.system_instructions`, `gen_ai.input.messages`, `gen_ai.output.messages`, and for tools `gen_ai.tool.call.arguments` and `gen_ai.tool.call.result`. If configured by environment variable, the switch is `OTEL_INSTRUMENTATION_GENAI_CAPTURE_CONTENT`, with `NO_CONTENT` as the default.

The spec describes three patterns: record nothing, record content on spans (for example in pre-production), or upload content to separate storage and put only a reference on the span. It recommends the third for production where telemetry volume or sensitive data is a concern, since separate storage allows separate access controls. In practice:

1. Keep content capture off in production unless you need it.
2. Redact or mask personal data before it reaches any exporter, and test the redaction.
3. Give prompt storage tighter access and shorter retention than operational telemetry.

## What to alert on

Alert on signals that need a person now:

- **Error rate** on inference and tool spans, grouped by `error.type`.
- **Latency** from the duration histograms, especially at high percentiles.
- **Token spend** rising faster than traffic, often a loop or a prompt that grew.
- **Calls per agent run**, from `gen_ai.invoke_agent.inference_calls` and `gen_ai.invoke_agent.tool_calls`. A sudden rise suggests an agent stuck retrying.
- **Finish reasons** shifting toward values such as `length` or `content_filter`, which mean answers were cut short.
- **Response model changes** you didn't make.

## Linking traces to evaluation

Evaluation tells you whether an answer was any good. The conventions include a `gen_ai.evaluation.result` event, with attributes such as `gen_ai.evaluation.name`, `gen_ai.evaluation.score.value` and `gen_ai.evaluation.score.label`, that should be parented to the span being evaluated. You can then filter for low-scoring answers, open the trace behind each, and add those cases to your test set. How to build that test set is covered in [how to evaluate AI systems](/articles/how-to-evaluate-ai-systems).

## Common mistakes

- **Summing tokens across every span.** Agent and inference spans can report the same tokens. The spec warns not to sum `gen_ai.usage.*` without filtering by operation name, and recommends the token metrics for totals because they "aren't affected by trace sampling".
- **Putting user IDs on metrics.** Each unique attribute combination is a separate series. OpenTelemetry's metrics SDK caps these (2000 by default) and folds the excess into an overflow point. Keep IDs on spans.

## Key takeaways

- Trace every request as a tree of agent, model and tool spans, using the `gen_ai.*` names. Pin a version, since as of December 2026 they are still in Development.
- Use metrics for duration, tokens and calls per run, and alert on changes.
- Keep prompt capture opt-in, redacted and separately stored.
- Attach evaluation results to traces so a bad answer leads straight to its cause.
