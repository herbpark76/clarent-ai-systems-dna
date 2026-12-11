---
slug: mcp-authorization
title: MCP Authorization: How Clients Get Access to Remote MCP Servers
category: Protocols
description: How the Model Context Protocol uses OAuth 2.1 so clients can discover, request and present access tokens for remote MCP servers.
concepts: [mcp, security]
updated: 2026-12-11
---

A local [MCP](/articles/what-is-mcp) server on your laptop can read an API key from an environment variable. A remote MCP server can't. It needs to know who is calling, and the client needs a standard way to get a credential for a server it has never met.

The MCP specification answers this with an authorization flow built on OAuth 2.1. As of December 2026, the current spec version is 2026-07-28, and everything below describes that version. The spec uses **MUST** for hard requirements and **SHOULD** for strong recommendations, and this article keeps that distinction.

## When authorization applies

Authorization is optional in MCP. When an implementation supports it, the spec splits by transport:

- HTTP-based transports **SHOULD** follow the authorization spec.
- Implementations using stdio **SHOULD NOT** follow it, and instead get credentials from the environment.
- Other transports **MUST** follow established security practice for their protocol.

## The three roles

- The **MCP server** acts as an OAuth 2.1 resource server. It accepts requests that carry access tokens.
- The **MCP client** acts as an OAuth 2.1 client, making requests on behalf of a user (the resource owner).
- The **authorization server** talks to the user if needed and issues tokens for the MCP server. It can be hosted with the MCP server or run separately. The spec leaves its internals out of scope, but it **MUST** implement OAuth 2.1.

The spec builds on standards it names, including the OAuth 2.1 draft, RFC 8414 (Authorization Server Metadata), RFC 8707 (Resource Indicators) and RFC 9728 (Protected Resource Metadata).

## The flow, step by step

Say your client wants to call a server at `https://mcp.example.com`. Here is what happens, using the header shapes from the spec's own examples.

**1. The first request is rejected.** The client sends an MCP request with no token. The server answers:

```http
HTTP/1.1 401 Unauthorized
WWW-Authenticate: Bearer resource_metadata="https://mcp.example.com/.well-known/oauth-protected-resource",
                         scope="files:read"
```

**2. The client fetches protected resource metadata.** MCP servers **MUST** implement Protected Resource Metadata, and the document **MUST** list at least one entry in `authorization_servers`. The server **MUST** advertise it either through `resource_metadata` in the 401 header or at a well-known URI. Clients **MUST** support both: use the header URL when present, otherwise try the well-known path for the endpoint (for `/public/mcp`, that is `/.well-known/oauth-protected-resource/public/mcp`), then the root `/.well-known/oauth-protected-resource`.

**3. The client fetches authorization server metadata.** Authorization servers **MUST** offer OAuth 2.0 Authorization Server Metadata or OpenID Connect Discovery, and clients **MUST** support both. For an issuer with no path, the client tries `/.well-known/oauth-authorization-server` first, then `/.well-known/openid-configuration`. The `issuer` in the returned document **MUST** match the issuer used to build the URL exactly, or the client **MUST NOT** use it.

**4. The client gets a client ID.** The spec lists three options. Clients that support all of them **SHOULD** use this priority order:

1. Pre-registered client information, if the client has it for this server.
2. **Client ID Metadata Documents**, if the authorization server sets `client_id_metadata_document_supported`. The client ID is an HTTPS URL pointing to a JSON document with at least `client_id`, `client_name` and `redirect_uris`.
3. Dynamic Client Registration, if the server has a `registration_endpoint`. This is deprecated as of 2026-07-28 and kept for backwards compatibility.

If none works, the client prompts the user to enter client details.

**5. The client sends the user to authorize.** First it generates PKCE values and records the expected issuer. The authorization request carries `code_challenge` and the `resource` parameter, for example `&resource=https%3A%2F%2Fmcp.example.com`.

**6. The client exchanges the code.** The user approves and the browser returns to the client with an authorization code (and, if the server supports it, `iss`). The client checks `iss` against the issuer it recorded, then sends a token request with `code_verifier` and the same `resource` value. It gets back an access token, and possibly a refresh token.

**7. The client calls the server with the token.**

```http
POST /mcp HTTP/1.1
Host: mcp.example.com
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
Content-Type: application/json
Accept: application/json, text/event-stream
MCP-Protocol-Version: 2026-07-28
Mcp-Method: tools/list
```

The spec's example continues with a JSON-RPC `tools/list` body, omitted here.

## PKCE and the resource parameter

Clients **MUST** implement PKCE and **MUST** use the `S256` method when technically capable. They also **MUST** verify PKCE support first: if `code_challenge_methods_supported` is missing from the authorization server's metadata, the client **MUST** refuse to proceed.

The `resource` parameter binds a token to one server. Clients **MUST** include it in both the authorization and token requests, set to the server's canonical URI, such as `https://mcp.example.com/mcp`. They **MUST** send it even if the authorization server doesn't support it.

## Token rules

- The token goes in the `Authorization: Bearer` header on every HTTP request (**MUST**).
- Tokens **MUST NOT** appear in the URI query string.
- Servers **MUST** validate that a token was issued for them as the audience, and return 401 for invalid or expired tokens.
- Clients **MUST NOT** send a server any token other than one issued by that server's authorization server.
- **No token passthrough.** If your MCP server calls an upstream API, it may act as an OAuth client there, using a separate token issued by the upstream authorization server. It **MUST NOT** forward the token it received from the MCP client.

## Scopes and step-up

Servers **SHOULD** put a `scope` in the 401 challenge. For the first authorization, clients **SHOULD** use that scope, or else all of `scopes_supported` from the resource metadata.

If a token later lacks a permission, the server **SHOULD** answer with 403 and `error="insufficient_scope"`:

```http
HTTP/1.1 403 Forbidden
WWW-Authenticate: Bearer error="insufficient_scope",
                         scope="files:write",
                         resource_metadata="https://mcp.example.com/.well-known/oauth-protected-resource",
                         error_description="File write permission required for this operation"
```

A client acting for a user **SHOULD** re-authorize with the union of its previous scopes and the new ones, so it doesn't lose permissions it already had. It should retry only a few times, then treat the failure as permanent.

## Security considerations

The spec's security page covers these (the confused deputy attack is described in more detail in MCP's security best practices guide):

- **Token theft.** Clients and servers **MUST** store tokens securely. Authorization servers **SHOULD** issue short-lived access tokens and **MUST** rotate refresh tokens for public clients.
- **Transport.** Authorization server endpoints **MUST** use HTTPS, and redirect URIs **MUST** be `localhost` or HTTPS.
- **Mix-up attacks.** An attacker that controls one authorization server may try to get the client to send it a code or token issued by a different, honest one. The recorded issuer and the `iss` check in step 6 are the mitigation.
- **Open redirection.** Authorization servers **MUST** match redirect URIs exactly against registered values. Clients **SHOULD** use and verify `state`.
- **Confused deputy.** An MCP server that proxies a third-party API with a single static client ID can be tricked: a consent cookie from an earlier login lets an attacker's dynamically registered client skip the consent screen and receive the code. The guide says MCP proxy servers **MUST** implement per-client consent, checking a per-user registry of approved client IDs before starting the third-party authorization flow.

## What to watch for

- **Skipping the issuer checks.** Both the metadata `issuer` match and the `iss` check exist to stop mix-ups. Implement them.
- **Accepting any valid-looking token.** Check the audience. A token for another service should fail.
- **Reusing credentials across authorization servers.** Clients that use pre-registered or dynamically registered credentials **MUST** key them by the authorization server's issuer and re-register when the authorization server changes. (Client ID Metadata Document client IDs are portable and need no re-registration.)
- **Asking for every scope up front.** The spec asks clients to request only the scopes they need and step up later. It is the same instinct as the [guardrails](/articles/guardrails-keeping-ai-systems-safe-and-on-task) you put around a model: limit what can go wrong.

If you are building a server for a business system, read this alongside [MCP for Domain Tools](/articles/mcp-for-domain-tools). A valid token gets a request through the door. Your server still decides what that user may see.
