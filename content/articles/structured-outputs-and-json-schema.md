---
slug: structured-outputs-and-json-schema
title: Structured Outputs: Getting Reliable JSON from LLM APIs
category: Integration
description: Why parsing free-text model output breaks, how schemas and structured outputs fix it, and what to keep validating yourself.
concepts: [apis, tool-calling, llms, guardrails, prompt-engineering]
updated: 2026-12-11
---

Sooner or later, every AI feature hands its answer to ordinary code. A ticket router needs a category, and code can't read "Sure! Here's what you asked for", so you need the model to return data in a fixed shape, usually JSON. This article covers the options, the parts of **JSON Schema** you need, and the checks you still run afterwards.

## Why parsing free text breaks

The first attempt is usually a prompt: "Reply only with JSON containing name and email." That works most of the time, which is the trouble. Anthropic's documentation lists what goes wrong without enforcement: parsing errors from invalid JSON syntax, missing required fields, inconsistent data types, and schema violations that need error handling and retries.

In practice that means a sentence before the opening brace, a trailing comma, or `"2"` where your code expected the number `2`. Each is rare, but across thousands of calls a day rare failures become a steady stream of exceptions.

## Three ways to get structured output

1. **Prompt for JSON.** Describe the format in the prompt and parse the result. It costs nothing and guarantees nothing.
2. **Use a tool schema.** Define a tool whose `input_schema` is the shape you want. The model fills in the arguments as JSON, the same mechanism described in [How Tool Calling Works](/articles/how-tool-calling-works). Without strict mode, the arguments are still the model's best effort.
3. **Use constrained decoding.** Some providers offer a mode where the model's output is restricted, token by token, to text that matches your schema. Anthropic calls this **structured outputs** and offers it in two forms as of December 2026: JSON outputs, where the schema goes in `output_config.format`, and strict tool use, where you set `strict: true` on a tool definition. OpenAI's cookbook describes a feature with the same name, also turned on with `strict: true`, and notes that unlike its older JSON mode it constrains the shape of the JSON as well as its validity.

JSON outputs control what the model says. Strict tool use controls how it calls your functions. You can use both in one request.

As of December 2026, Anthropic's docs also say several newer Claude models reject forced tool calls with a 400 error. They point you to `auto` tool choice with strict tool use instead, or to structured outputs when you need a response in a fixed JSON shape.

## JSON Schema basics

JSON Schema is the language all of these options use to describe the shape. The examples here follow the 2020-12 draft of the spec. Five keywords do most of the work:

- **`type`** says what kind of value is allowed: `object`, `array`, `string`, `number`, `integer`, `boolean` or `null`. It can also be an array of types, such as `["string", "null"]`.
- **`properties`** lists the fields of an object and gives each its own schema.
- **`required`** lists the fields that must be present. Leaving it out means no field is required, which surprises people.
- **`enum`** restricts a value to a fixed list.
- **`additionalProperties`** controls fields you didn't list. Setting it to `false` rejects anything extra.

Two keywords look like rules but aren't. `description` is documentation, though the model reads it. `format` (for example `"email"`) is an annotation by default in 2020-12. Under the default format vocabulary, the spec says validators that can check formats must have that checking turned off unless you enable it.

## A worked example: ticket triage

Say you run a support inbox and want each incoming message turned into a record your routing code can act on. Here is the schema:

```json
{
  "type": "object",
  "properties": {
    "category": {
      "type": "string",
      "enum": ["billing", "shipping", "returns", "other"],
      "description": "The main topic of the customer's message"
    },
    "priority": {
      "type": "string",
      "enum": ["low", "normal", "urgent"]
    },
    "order_number": {
      "type": ["string", "null"],
      "description": "Order number if the customer gives one, e.g. SO-104233, otherwise null"
    },
    "summary": {
      "type": "string",
      "description": "One sentence describing what the customer wants"
    }
  },
  "required": ["category", "priority", "order_number", "summary"],
  "additionalProperties": false
}
```

Every field is required, and `order_number` allows `null` for "not given" instead of being optional, so the shape never changes. Categories are an `enum`, so your router never sees "Shipping issue". And `additionalProperties: false` stops the model adding fields your code doesn't expect.

With Anthropic's JSON outputs (as of December 2026), you send this as the `schema` inside `output_config.format`, alongside `"type": "json_schema"`, and the JSON comes back in the response's text block. To use it as a tool instead, put it in a tool's `input_schema` and set `strict: true`.

## What providers support, and what they don't

Constrained decoding supports a subset of JSON Schema. As of December 2026, Anthropic's docs list these limits, shared by JSON outputs and strict tool use:

- Supported: the basic types, `enum` and `const`, `anyOf` and `allOf` (with exceptions), `$ref` and `$defs`, `required`, a list of string formats, and `minItems` of 0 or 1.
- Not supported, among others: recursive schemas, `oneOf`, `not`, numeric constraints like `minimum` and `maximum`, string length limits, and external `$ref`.
- `additionalProperties` must be `false` on every object.

An unsupported feature gets a 400 error with details. Most of Anthropic's SDK helpers can move unsupported constraints into the field's description and, in helpers that validate responses, check the response against your original schema. Very complex schemas can also fail to compile, so flatten nested structures where you can. Other providers' structured output modes may support a different subset, so check their docs.

## Validate on your side anyway

Constrained decoding makes the JSON parse in most cases. It doesn't make it correct. As of December 2026, Anthropic's docs name cases where output may not match your schema:

- **Refusals.** A safety refusal comes back with `stop_reason: "refusal"` and a 200 status, and the output might not match the schema.
- **Truncation.** If the response hits `max_tokens`, the JSON may be incomplete. Check `stop_reason` before parsing.
- **Enum casing.** Values can differ from your enum only in capitalization, with no error. Compare enum values case-insensitively.

The schema also says nothing about meaning. A well-formed `order_number` can still belong to someone else's order. Run your own validator (a library such as Pydantic or Zod) against the full schema, including constraints the provider dropped, then apply business rules like any other untrusted input. This is the same principle as in [Guardrails](/articles/guardrails-keeping-ai-systems-safe-and-on-task).

## Common mistakes

- **Forgetting `required`.** Without it every field is optional, and you get partial objects.
- **Too many optional fields.** As of December 2026, Anthropic's docs say optional fields reorder to the end of the output and add compilation cost. Prefer required fields with nullable types.
- **Asking for reasoning in a field.** A property that asks for step-by-step reasoning can trigger a refusal on Claude. Ask for a short explanation instead.
- **Using objects as dictionaries.** With `additionalProperties: false`, the model can only return keys you list. For unknown keys, use an array of key and value pairs.
- **Trusting `format`.** A field marked `"format": "email"` isn't checked by a 2020-12 validator unless you turn format checking on.

## Key takeaways

- Prompted JSON is fragile. Constrained decoding makes output match the schema in most cases.
- Learn `type`, `properties`, `required`, `enum` and `additionalProperties`, and check which other keywords your provider supports.
- Check `stop_reason`, validate in your own code, and apply business rules after parsing.
