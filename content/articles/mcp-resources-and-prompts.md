---
slug: mcp-resources-and-prompts
title: Beyond Tools: MCP Resources and Prompts
category: Protocols
description: MCP servers expose tools, resources and prompts. Here is who controls each, how resources and prompts work, and when to use them.
concepts: [mcp, tool-calling, context-windows, prompt-engineering, apis, security]
updated: 2026-12-11
---

If you have built or used an MCP server, you have almost certainly worked with tools. The protocol defines two other server primitives, **resources** and **prompts**, and they solve problems that tools handle badly. This article assumes you know the basics from [What is MCP?](/articles/what-is-mcp) and covers how the other two work, as of December 2026. Everything here follows the MCP specification version 2026-07-28, the latest published version at the time of writing.

## Who decides when each one is used

The specification sorts the three primitives by who is in control:

| Primitive | Control | Spec's examples |
|---|---|---|
| Prompts | User-controlled | Slash commands, menu options |
| Resources | Application-controlled | File contents, git history |
| Tools | Model-controlled | API POST requests, file writing |

The control column is a good guide when you design a server. A tool is something the model can discover and invoke on its own. A resource is context that the host application attaches and manages. A prompt is something a person explicitly picks. The spec notes that "user-controlled" refers to who decides when a prompt is used, and the prompt's content is still defined by the server.

None of this fixes a user interface. For all three, the spec says implementations are free to expose them through any interface pattern that suits their needs.

## Resources: data with an address

A resource is data that gives a model context: a file, a database schema, a configuration, a record. Every resource is identified by a URI. The spec defines `https://`, `file://` and `git://` as standard schemes and allows custom schemes that conform to RFC 3986. It also says servers should use `https://` only when the client can fetch the resource from the web itself, without going through the server.

A server that supports resources declares a `resources` capability, which can advertise two optional features: `listChanged` and `subscribe`. The client then works with a small set of methods:

1. **List.** `resources/list` returns the available resources, each with a `uri`, a `name`, and optional `title`, `description`, `icons`, `mimeType`, `size` and `annotations`. It supports pagination.
2. **Read.** `resources/read` takes a URI and returns `contents`. Each item carries either `text` or a base64 `blob`. A server may return several items for one read, such as the files in a directory.
3. **Templates.** `resources/templates/list` returns parameterized resources described by RFC 6570 URI templates, such as `file:///{path}`. Template arguments can be auto-completed through the completion API.
4. **Watch.** In this version, clients open a `subscriptions/listen` stream and say in its `notifications` filter what they want. If the server declared `listChanged`, setting `resourcesListChanged: true` gets them `notifications/resources/list_changed`. If it declared `subscribe`, listing URIs under `resourceSubscriptions` gets them `notifications/resources/updated` when one of those resources changes. The schema says this replaces the former `resources/subscribe` method.

Annotations are hints for the client. `audience` says whether content is meant for the `user`, the `assistant` or both, `priority` runs from 0.0 to 1.0, and `lastModified` is an ISO 8601 timestamp. A host can use them to decide what to put in a limited context window.

## A worked example: reading a resource

Say you run a server that exposes your team's runbooks under a custom `runbook://` scheme. The host wants to attach the refund runbook to a conversation. Here is the request. The spec's own examples leave out `_meta`, but every request in this version must carry the protocol version and client capabilities, so they are shown in full:

```json
{
  "jsonrpc": "2.0",
  "id": 2,
  "method": "resources/read",
  "params": {
    "_meta": {
      "io.modelcontextprotocol/protocolVersion": "2026-07-28",
      "io.modelcontextprotocol/clientInfo": { "name": "ExampleClient", "version": "1.0.0" },
      "io.modelcontextprotocol/clientCapabilities": {}
    },
    "uri": "runbook://payments/refund-failures"
  }
}
```

And the response:

```json
{
  "jsonrpc": "2.0",
  "id": 2,
  "result": {
    "resultType": "complete",
    "contents": [
      {
        "uri": "runbook://payments/refund-failures",
        "mimeType": "text/markdown",
        "text": "# Refund failures\n1. Check the payment provider status page.\n2. ..."
      }
    ],
    "ttlMs": 60000,
    "cacheScope": "private"
  }
}
```

`resultType`, `ttlMs` and `cacheScope` are new in this version. The response's own `_meta`, where servers should identify themselves with `io.modelcontextprotocol/serverInfo`, is optional and left out here. `ttlMs` tells the client how long it may treat the result as fresh, and `cacheScope: "private"` means it must not share the cached copy across authorization contexts. If the runbook did not exist, the server must return a JSON-RPC error with code `-32602`, never an empty `contents` array.

## Prompts: workflows a person picks

A prompt is a server-defined template that a user chooses to run. The spec's own example of how clients surface them is slash commands. The flow has two steps:

1. **List.** `prompts/list` returns each prompt's `name`, optional `title`, `description`, `icons` and `arguments`. Each argument has a name, an optional description and an optional `required` flag.
2. **Get.** `prompts/get` sends the prompt name and argument values. The server returns `messages`, each with a `role` of `user` or `assistant` and a content block. Content can be text, image, audio, a `resource_link` to a resource, or an embedded resource.

A prompts capability can declare `listChanged`, and clients opt into `notifications/prompts/list_changed` on a `subscriptions/listen` stream. Prompt arguments can be auto-completed through the same completion API as resource templates.

## Tool, resource or prompt?

Ask who should decide that this thing gets used.

- **The model, mid-task** → tool. Anything that acts, or needs computed inputs, belongs here. The spec says there should always be a human in the loop with the ability to deny tool invocations.
- **The application or the user, as background** → resource. Reference material, schemas and documents that a host might attach or let a user pick from a list.
- **The user, as a deliberate starting point** → prompt. A repeatable workflow, such as "review this contract" or "draft a release note", packaged with the right instructions and resources.

The lines can cross. A tool may return a `resource_link`, and the spec notes such links are not guaranteed to appear in `resources/list`. A prompt can embed resources directly in its messages.

## Security notes from the spec

- Servers must validate all resource URIs and must sanitize file paths to prevent directory traversal when serving `file://` resources.
- Access controls should be implemented for sensitive resources, and permissions should be checked before operations.
- Implementations must validate all prompt inputs and outputs to prevent injection attacks or unauthorized access to resources.
- The list of resources or prompts may vary by the authorization on the request, but must not vary per connection or as a side effect of other requests.

## Common mistakes

- **Wrapping every read in a tool.** If the content is reference material a person would pick from a list, a resource lets the host show and cache it.
- **Using `https://` for data only your server can reach.** The spec says servers should use that scheme only for content the client can fetch from the web itself. Use a custom scheme instead.
- **Empty contents for missing resources.** That is ambiguous. Return the `-32602` error.
- **Following older tutorials.** Guides written for earlier versions use `resources/subscribe` and an `initialize` handshake. In 2026-07-28, subscriptions go through `subscriptions/listen` and every request carries its own `_meta`.
- **Treating prompt content as trusted.** A prompt's messages come from the server and go into the model's context. Read third-party prompts before you let users run them.

## Closing

Tools get the attention because they let a model act. Resources give hosts a clean way to pull in context, and prompts give users reusable starting points. When you design your next server, decide who should be in control of each capability first, and the choice of primitive follows from that.
