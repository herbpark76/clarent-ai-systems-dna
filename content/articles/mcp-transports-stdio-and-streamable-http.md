---
slug: mcp-transports-stdio-and-streamable-http
title: MCP Transports: stdio and Streamable HTTP
category: Protocols
description: How MCP messages actually travel between client and server over stdio and Streamable HTTP, per the 2026-07-28 specification.
concepts: [mcp, apis, deployment]
updated: 2026-12-11
---

The [Model Context Protocol](/articles/what-is-mcp) defines what a client and server say to each other: tool calls, resource reads, prompts. A **transport** defines how those messages get from one side to the other. The spec calls a transport a binding: it covers framing, delivery, metadata and cancellation, while protocol semantics are identical on every transport.

This article follows the current released spec. As of December 2026 that is revision **2026-07-28**, the version the docs label as latest and the one the schema sets as `LATEST_PROTOCOL_VERSION`. The docs also list a Draft version, which is not a released revision. Older tutorials may not match this revision.

## The message layer

Every MCP message is JSON-RPC 2.0, and JSON-RPC messages **MUST** be UTF-8 encoded. There are requests (with an `id` and a `method`), responses (a `result` or `error` carrying the same `id`) and notifications.

Two things about the 2026-07-28 model shape both transports:

- **Clients send requests, servers send responses.** Servers do not initiate JSON-RPC requests and clients do not send JSON-RPC responses. When a server needs input from the client, such as an elicitation, it returns an `InputRequiredResult` and the client retries the original request with the answers.
- **The protocol is stateless.** The old `initialize` handshake is gone. Every request carries its protocol version and client capabilities in `_meta`, under keys such as `io.modelcontextprotocol/protocolVersion`.

## stdio: a local subprocess

With stdio, the client launches the MCP server as a subprocess. The server reads JSON-RPC messages from `stdin` and writes them to `stdout`. The rules are short:

1. Each message is a single JSON-RPC request, notification or response, written one per line. Messages are delimited by newlines, and **MUST NOT** contain embedded newlines.
2. The server **MUST NOT** write anything to its `stdout` that is not a valid MCP message.
3. The server **MAY** write UTF-8 strings to `stderr` for any logging purposes. The client **MAY** capture, forward, or ignore that output and **SHOULD NOT** assume `stderr` output indicates error conditions.
4. The client **MUST NOT** write anything to the server's `stdin` that is not a valid MCP message.

There is no header layer: all metadata sits in the message body. To cancel a request, the client **MUST** send a `notifications/cancelled` notification referencing the request's ID.

To shut down, the client **SHOULD** close the server's input stream, wait for it to exit, and force termination if it does not exit within a reasonable time. If the server exits unexpectedly, the client **SHOULD** restart it.

## Streamable HTTP: a remote endpoint

With Streamable HTTP, the server is an independent process that can handle multiple client connections. It **MUST** provide a single HTTP endpoint path, the **MCP endpoint**, that supports POST, for example `https://example.com/mcp`.

Every JSON-RPC message from the client **MUST** be a new HTTP POST to that endpoint, with an `Accept` header listing both `application/json` and `text/event-stream`. The body is a single request or notification. For a request, the server **MUST** return either `Content-Type: application/json` (one JSON object) or `Content-Type: text/event-stream` (an SSE stream scoped to that request), and the client **MUST** support both. An SSE stream may carry related notifications, such as progress updates, before the final response, which **SHOULD** terminate the stream. An accepted notification gets `202 Accepted` with no body.

Each request POST also carries headers that mirror fields from the body, so load balancers and gateways can route without parsing the body:

- `MCP-Protocol-Version`, required on every POST, which **MUST** match the version in the body's `_meta`.
- `Mcp-Method`, required for all requests.
- `Mcp-Name`, required for `tools/call`, `resources/read` and `prompts/get`.

Here is the spec's own `tools/call` example:

```http
POST /mcp HTTP/1.1
Host: example.com
Content-Type: application/json
Accept: application/json, text/event-stream
MCP-Protocol-Version: 2026-07-28
Mcp-Method: tools/call
Mcp-Name: get_weather

{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "get_weather",
    "arguments": {
      "location": "Seattle, WA"
    },
    "_meta": {
      "io.modelcontextprotocol/protocolVersion": "2026-07-28",
      "io.modelcontextprotocol/clientInfo": {
        "name": "ExampleClient",
        "version": "1.0.0"
      },
      "io.modelcontextprotocol/clientCapabilities": {}
    }
  }
}
```

The body stays the source of truth. If a required header is missing or a header disagrees with the body, a server that processes the body **MUST** return `400 Bad Request` with JSON-RPC error `-32020` (`HeaderMismatch`).

Cancellation on HTTP is closing the request's SSE response stream, which the server **MUST** treat as cancellation of that request. For long-lived change notifications, such as a tool list changing, the client sends a `subscriptions/listen` request and the server keeps that response stream open.

### Security

The spec lists three protections. Servers **MUST** validate the `Origin` header on all incoming connections to prevent DNS rebinding attacks, and respond with 403 Forbidden if it is present and invalid. When running locally, servers **SHOULD** bind only to localhost (127.0.0.1) rather than all network interfaces (0.0.0.0). Servers **SHOULD** implement proper authentication for all connections. MCP defines a separate authorization framework for HTTP-based transports.

## What changed in 2026-07-28

If you built against 2025-03-26 through 2025-11-25, these are gone from Streamable HTTP:

- **Sessions.** The `Mcp-Session-Id` header and protocol-level sessions are removed. Servers that need cross-call state use explicit, server-minted handles passed as ordinary tool arguments.
- **The GET stream.** Clients no longer open a standalone SSE stream with GET. `subscriptions/listen` replaces it.
- **Resumability.** `Last-Event-ID` and SSE event IDs are removed. If a response stream breaks, the request is lost and clients **MUST** re-issue it with a new request ID.
- **Server-sent requests** on SSE streams, replaced by the multi round-trip pattern.

A server that supports only this revision **SHOULD** answer GET or DELETE with `405 Method Not Allowed`. The older HTTP+SSE transport from 2024-11-05 is formally Deprecated: new implementations **SHOULD NOT** adopt it.

## Custom transports

Clients and servers **MAY** implement custom transports, but **MUST** preserve the JSON-RPC message format, the message patterns, and the per-request metadata model. Custom transports that run over a reliable bidirectional byte stream, such as a Unix domain socket or TCP, **SHOULD** reuse the stdio framing.

## Choosing a transport

Say you are building a server that reads files in a developer's project. One user, one machine, launched by their client: use stdio, with no port to expose.

Now say the server fronts a shared internal system that many people's clients reach. That is Streamable HTTP, deployed like any web service, with authentication and Origin checks. With no protocol sessions there is no session ID to pin a client to one instance, and the mirrored headers let your gateway route by method or tool name. See also [MCP for domain tools](/articles/mcp-for-domain-tools).

## Common mistakes

- **Printing logs to stdout on stdio.** The spec forbids anything on `stdout` that is not a valid MCP message. Log to `stderr`.
- **Binding a local HTTP server to 0.0.0.0** or skipping Origin checks.
- **Relying on sessions or resumable streams** that 2026-07-28 removed.
- **Headers that drift from the body**, which earns a `HeaderMismatch`.

Pick the transport by where the server runs and who reaches it. The messages, and what your [tools](/articles/how-tool-calling-works) do, stay the same either way.
