---
slug: agent-to-agent-protocol-a2a
title: Agent-to-Agent Protocols: How A2A Lets Agents Work Together
category: Protocols
description: What the Agent2Agent (A2A) protocol does, how it differs from MCP, and the core objects every A2A integration uses.
concepts: [agents, multi-agent-systems, apis]
updated: 2026-12-11
---

Once you have more than one [agent](/articles/what-are-ai-agents), you need a way for them to hand work to each other. If both agents live in your codebase, a function call will do. When the other agent was built by a different team, on a different framework, running on someone else's server, you need a shared protocol.

The **Agent2Agent (A2A) protocol** is that protocol. Its specification describes it as an open standard for communication between "independent, potentially opaque AI agent systems." Opaque is the key word. The remote agent keeps its internal workings, memory and tools hidden. You see what it says it can do, and what it sends back.

As of December 2026, the specification page lists 1.0.0 as the latest released version, and the project's changelog shows a 1.0.1 patch release dated 26 May 2026. The spec says patch numbers do not affect protocol compatibility, so the version clients and agents talk about is `1.0`. The project is open source under the Linux Foundation.

## A2A and MCP

The A2A docs put the split simply. [MCP](/articles/what-is-mcp) "connects agents to tools and resources." A2A "enables agent-to-agent collaboration."

Tools, in the docs' framing, are primitives with structured inputs and outputs, often stateless: a calculator, a database query, a weather lookup. Agents reason, plan, use several tools, keep state over longer interactions and hold multi-turn dialogues. The docs call MCP "vertical" (it deepens one agent) and A2A "horizontal" (it reaches agents across team or organization boundaries).

The two fit together. The spec's own example: a client agent asks a server agent to do a complex task over A2A, and the server agent uses MCP to reach the tools it needs to finish it.

## The core objects

**Agent Card.** A JSON document that describes an agent's identity, capabilities, skills, endpoints and authentication requirements. A2A servers MUST make one available. The standard location is `https://{server_domain}/.well-known/agent-card.json`, though clients can also find cards through registries or direct configuration.

**Task.** The unit of work, with a unique ID and a lifecycle. Apart from the default `TASK_STATE_UNSPECIFIED`, the states in the spec are `TASK_STATE_SUBMITTED`, `TASK_STATE_WORKING`, `TASK_STATE_INPUT_REQUIRED`, `TASK_STATE_AUTH_REQUIRED`, `TASK_STATE_COMPLETED`, `TASK_STATE_FAILED`, `TASK_STATE_CANCELED` and `TASK_STATE_REJECTED`. The last four are terminal. Input-required and auth-required are "interrupted" states where the agent waits on the client. A terminal task cannot restart; a follow-up starts a new task in the same `contextId`.

**Message.** One turn of communication, with a role (user or agent) and one or more parts.

**Part.** The smallest unit of content. A part holds text, a file (inline bytes or a URL), or structured JSON data.

**Artifact.** An output the agent produces, such as a document, image or structured data, built from parts. The spec is firm about the split: messages "SHOULD NOT be used to deliver task outputs." Results SHOULD be returned as artifacts.

## Bindings, streaming and push

The spec separates the data model and operations from how they travel. It defines three protocol bindings: **JSON-RPC 2.0** over HTTP(S), **gRPC** over HTTP/2, and **HTTP+JSON/REST**. Every binding offers the same operations (SendMessage, GetTask, CancelTask and so on). Agents MUST declare the bindings they support in their Agent Card, and an agent that supports several MUST give the same behavior on all of them.

There are three ways to follow a long task:

1. **Polling.** Call Get Task until the state changes.
2. **Streaming.** Send a streaming message or subscribe to a task, and receive status and artifact updates in real time. The JSON-RPC and REST bindings use Server-Sent Events. This requires `capabilities.streaming` to be true in the Agent Card.
3. **Push notifications.** Register a webhook, and the agent sends HTTP POST requests to it when the task changes. This requires `capabilities.pushNotifications` to be true.

## Authentication

A2A does not invent its own identity scheme. The spec says identity "is handled at the protocol layer, not within A2A semantics." The Agent Card declares the schemes in `securitySchemes` (API key, HTTP auth, OAuth 2.0, OpenID Connect, mutual TLS). The client gets credentials out of band and sends them in headers or metadata on every request. The server MUST authenticate every incoming request. Production deployments MUST use HTTPS or TLS.

## A worked example

Here is the spec's sample Agent Card, abridged to the fields you need first:

```json
{
  "name": "GeoSpatial Route Planner Agent",
  "description": "Provides advanced route planning, traffic analysis, and custom map generation services. This agent can calculate optimal routes, estimate travel times considering real-time traffic, and create personalized maps with points of interest.",
  "supportedInterfaces": [
    {"url": "https://georoute-agent.example.com/a2a/v1", "protocolBinding": "JSONRPC", "protocolVersion": "1.0"},
    {"url": "https://georoute-agent.example.com/a2a/json", "protocolBinding": "HTTP+JSON", "protocolVersion": "1.0"}
  ],
  "version": "1.2.0",
  "capabilities": {"streaming": true, "pushNotifications": true, "extendedAgentCard": true},
  "securitySchemes": {
    "google": {
      "openIdConnectSecurityScheme": {
        "openIdConnectUrl": "https://accounts.google.com/.well-known/openid-configuration"
      }
    }
  },
  "defaultInputModes": ["application/json", "text/plain"],
  "defaultOutputModes": ["application/json", "image/png"],
  "skills": [
    {
      "id": "route-optimizer-traffic",
      "name": "Traffic-Aware Route Optimizer",
      "tags": ["maps", "routing", "navigation", "directions", "traffic"]
    }
  ]
}
```

A client reads `supportedInterfaces` in order, picks the first binding it supports, and checks the security scheme before it sends anything.

The spec's basic task example uses the HTTP+JSON binding. The client sends a message:

```http
POST /message:send HTTP/1.1
Host: agent.example.com
Content-Type: application/a2a+json
Authorization: Bearer token

{
  "message": {
    "role": "ROLE_USER",
    "parts": [{"text": "What is the weather today?"}],
    "messageId": "msg-uuid"
  }
}
```

The agent returns a completed task with the answer as an artifact, not as a message:

```json
{
  "task": {
    "id": "task-uuid",
    "contextId": "context-uuid",
    "status": {"state": "TASK_STATE_COMPLETED"},
    "artifacts": [{
      "artifactId": "artifact-uuid",
      "name": "Weather Report",
      "parts": [{"text": "Today will be sunny with a high of 75°F"}]
    }]
  }
}
```

## When to use A2A

- **Use a plain API call** when the other side is a fixed service with a known request and response. You don't need task lifecycles to fetch a record.
- **Use MCP** when your agent needs a tool or data source: a database, a search index, a [function it can call](/articles/how-tool-calling-works).
- **Use A2A** when the other side is itself an agent that plans, may ask follow-up questions, may run for a long time, and is owned by someone who won't expose its internals.

## What to watch for

- **Sending results as messages.** Put outputs in artifacts. The spec warns that messages "MUST NOT be considered a reliable delivery mechanism for critical information."
- **Forgetting the version header.** Clients MUST send `A2A-Version` with each request. An empty value is read as 0.3.
- **Ignoring interrupted states.** A task in input-required or auth-required is waiting on you. Treat it as a conversation turn, not a failure.
- **Reusing finished tasks.** Messages sent to a terminal task fail. Start a new task in the same context.
- **Skipping capability checks.** Don't open a stream or register a webhook unless the Agent Card says the agent supports it.

A2A gives agents built by different teams a common way to find each other, agree on how to talk, and track work that takes more than one turn. Pair it with MCP for tools, and keep plain APIs for plain services.
