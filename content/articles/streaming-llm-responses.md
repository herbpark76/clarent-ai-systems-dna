---
slug: streaming-llm-responses
title: Streaming LLM Responses: Server-Sent Events, Deltas and Partial Output
category: Integration
description: How streaming LLM APIs deliver a response piece by piece over server-sent events, and how to assemble, render and recover it.
concepts: [apis, deployment, tool-calling]
updated: 2026-12-11
---

A normal API call to a language model waits until the whole answer is written, then sends it back in one piece. For a long answer, your user stares at a spinner and your HTTP connection sits idle the whole time.

**Streaming** changes the shape of the response. In the Claude Messages API you set `"stream": true` on the request, and the response arrives incrementally as **server-sent events** (SSE). This article covers why you would do that, what the events look like and what your code must do with them.

## Why stream

For people: the model produces output a piece at a time (see [What are tokens](/articles/what-are-tokens)), so if you show each piece as it arrives, the user starts reading almost immediately instead of waiting for the last word.

For networks, which is what the docs stress: Anthropic's error documentation warns against setting a large `max_tokens` value without streaming or the Message Batches API, because "some networks might drop idle connections after a variable period of time", and it recommends streaming or batches for long-running requests, "especially those over 10 minutes". As of December 2026, the docs also say the SDK requires streaming for requests with large `max_tokens` values, to avoid HTTP timeouts. In the docs' words, the SDK's `.stream()` call "keeps the HTTP connection alive with server-sent events".

## How it works over HTTP

SSE is a plain HTTP response that stays open and carries a sequence of events. In the Claude API, each event has a named event type and a JSON payload. The SSE line names the event (for example `event: message_stop`) and the `data` line repeats that name in its `type` field.

Every stream follows the same flow:

1. `message_start`, carrying a `Message` object with empty `content`.
2. One or more content blocks. Each has a `content_block_start`, any number of `content_block_delta` events, and a `content_block_stop`. Each block has an `index` matching its position in the final message's `content` array.
3. One or more `message_delta` events with top-level changes, including the `stop_reason`.
4. A final `message_stop`.

`ping` events can appear anywhere in between. The docs also say new event types may be added, so your code should handle unknown types gracefully.

## A worked example

This is the documented response to a request that says "Hello":

```text
event: message_start
data: {"type": "message_start", "message": {"id": "msg_1nZdL29xx5MUA1yADyHTEsnR8uuvGzszyY", "type": "message", "role": "assistant", "content": [], "model": "claude-opus-5-5", "stop_reason": null, "stop_sequence": null, "usage": {"input_tokens": 25, "output_tokens": 1}}}

event: content_block_start
data: {"type": "content_block_start", "index": 0, "content_block": {"type": "text", "text": ""}}

event: ping
data: {"type": "ping"}

event: content_block_delta
data: {"type": "content_block_delta", "index": 0, "delta": {"type": "text_delta", "text": "Hello"}}

event: content_block_delta
data: {"type": "content_block_delta", "index": 0, "delta": {"type": "text_delta", "text": "!"}}

event: content_block_stop
data: {"type": "content_block_stop", "index": 0}

event: message_delta
data: {"type": "message_delta", "delta": {"stop_reason": "end_turn", "stop_sequence":null}, "usage": {"output_tokens": 15}}

event: message_stop
data: {"type": "message_stop"}
```

Notice that `stop_reason` is `null` in `message_start` and only arrives in `message_delta`. The `usage` counts in `message_delta` are cumulative, so replace your running total with them rather than adding them up.

## The delta types

Each `content_block_delta` carries a `delta` whose type tells you which field of the block it extends:

- `text_delta` adds to the `text` of a text block.
- `input_json_delta` adds to the `input` of a `tool_use` block, as a string in `partial_json`.
- `thinking_delta` adds to the `thinking` field of a thinking block, and a `signature_delta` arrives just before that block's `content_block_stop`. The signature is used to verify the thinking block's integrity.

Some blocks arrive whole with no deltas, such as `redacted_thinking` blocks and server tool results like `web_search_tool_result`.

## Assembling tool input

Tool calls (see [How tool calling works](/articles/how-tool-calling-works)) are where streaming needs the most care. The `input_json_delta` fragments are partial JSON strings, while the final `tool_use.input` is always an object. You can't parse a fragment like `{"location": "San Fra` on its own. The documented approach is to append the strings for that block's `index` and parse once `content_block_stop` arrives, or to let the SDK helpers do it.

By default the API buffers each key and value of the input until it is complete, then sends it in chunks, so you may see pauses while the model writes a long value. Setting `eager_input_streaming: true` on a tool turns on fine-grained tool streaming, which skips that buffering and validation. The trade-off, per the docs, is that you might receive partial or invalid JSON, and a `max_tokens` stop can cut a parameter off midway. Guard the parse. If it fails, don't run the tool; report the failure back to the model in the tool result.

## Let the SDK do the bookkeeping

The docs recommend the client SDKs for streaming and note that a direct integration has to handle every event itself. In Python, `client.messages.stream(...)` gives you `stream.text_stream` for printing text as it arrives, and `stream.get_final_message()` (TypeScript: `stream.finalMessage()`) to collect all events into the complete `Message`. Use the second when you only stream to keep a long request alive.

## Errors in the middle of a stream

Once a stream has started, the API has already returned HTTP 200, so a failure arrives as an `error` event instead of a status code. The documented example is an `overloaded_error`, which would normally be an HTTP 529:

```text
event: error
data: {"type": "error", "error": {"type": "overloaded_error", "message": "Overloaded"}}
```

If you use the SDK, your code doesn't receive this event: the SDK ends the stream, the code reading it gets an error instead, and the SDK doesn't retry the request. Check the error's `type`, since a branch on HTTP status won't catch it. A dropped connection is different: no error event arrives at all. For PHP the docs say a server-closed connection can end the stream with no error and advise checking that `message_stop` arrived, which is a sensible check in any client.

To recover, the docs describe capture and resume: save what you received and send a continuation request. For Claude 4.5 models and earlier, put the partial text in an assistant message. For Claude 4.6 and later, send a user message containing the partial response and an instruction to continue. Tool use and thinking blocks can't be partially recovered; you resume from the most recent text block.

## What to watch for in the UI

- **Partial markdown.** A delta can end halfway through a code fence or a table row. Render in a way that tolerates unclosed syntax, or re-render the whole accumulated text on each update.
- **Cancelling.** Give users a stop button that closes the stream, and keep whatever text already arrived so they can still read or copy it.

## Other providers

The pattern is not unique to Claude. In OpenAI's OpenAPI spec on GitHub, setting `stream` to true on Chat Completions returns server-sent events whose chunks have `object` set to `chat.completion.chunk`, each with a `delta` per choice, and on normal completion the final frame is `data: [DONE]`. The event names differ, so keep parsing code provider-specific.

## Common mistakes

- Treating `usage` in `message_delta` as an increment instead of a running total.
- Parsing `partial_json` fragments one by one.
- Assuming a stream that stopped without `message_stop` finished normally.
- Crashing on an event type your code has never seen.

Streaming takes more code than a single request, and the SDKs handle most of it. Once you know the event flow, the rest is bookkeeping.
