---
slug: agent-sandboxing-and-permissions
title: Agent Sandboxing and Permission Models: Limiting What an Agent Can Touch
category: Integration
description: How permission rules and sandboxes limit what an agent can do, what each layer covers and misses, and how to combine them with isolation and scoped credentials.
concepts: [agent-sandboxing, security, guardrails, agents, tool-calling, computer-use, mcp]
updated: 2026-12-14
---

An agent that can run commands and call tools can also run the wrong command. It may misread the task, or it may read a web page that tells it to do something else. [Prompt injection](/articles/prompt-injection-explained) can't be reliably prevented today, so the practical question is what a mistaken or manipulated agent is able to do.

Two controls answer it:

- A **permission model** decides whether an action may happen at all: allowed, denied, or allowed only after someone approves it.
- A **sandbox** limits what an action can reach while it runs: which files, which network addresses, which processes. The operating system or a virtual machine enforces it, whatever the model intended.

The everyday version of the same instinct is in [What never to paste into AI](/guides/organize-your-life/what-not-to-share): share only what the task needs.

Product details below are as of December 2026.

## Two layers that do different jobs

OpenAI's Codex documentation puts the split clearly. The sandbox is the technical boundary, and the approval policy decides when the agent must stop and ask before crossing it. Inside the boundary the agent works without interruption.

Claude Code describes the same order from the other side: permissions decide whether a command runs, and the sandbox limits it while it runs. Its docs give a small example. You approve two commands that each create an empty file, one in the project folder and one in your home folder. With sandboxing on, the first succeeds and the second fails, because the home folder is outside the area sandboxed commands can write to. Both passed the permission check. Only one fit inside the sandbox.

You need both because each catches what the other misses. Permissions express intent ("never read the secrets file") but depend on rules matching the right actions. A sandbox doesn't care how a command was phrased, but it only covers what runs inside it.

## What a permission model looks like

Most agent tools use some form of three lists. This is Claude Code's format:

```json
{
  "permissions": {
    "allow": ["Bash(npm run typecheck)", "Bash(npm test)"],
    "ask":   ["Bash(git push *)"],
    "deny":  ["Read(./.env)", "Read(./secrets/**)"]
  }
}
```

Routine, harmless commands run without a prompt. Actions with outside effects ask first. Some things are never allowed. Claude Code's docs note that `deny` rules hold in every permission mode, including the ones that skip prompts.

On top of the rules sits a mode that sets how often a person is asked. The options run from approving every edit and command, through approving only what leaves the sandbox, to having a second model review requests. Codex calls that last option auto-review: eligible approval requests go to a reviewer agent instead of to you. Its docs add that this does not move the sandbox boundary.

Too many prompts are their own risk. People who are asked to approve everything stop reading what they approve. Reserve prompts for actions that change something outside the workspace.

## What a sandbox limits

**Files.** The usual default is that commands can write only inside the project folder. In Codex this mode is called `workspace-write`. Reading is often wider than writing. Claude Code's docs say that sandboxed commands can still read most of your files, including many credentials, unless you deny specific paths.

**Network.** Codex keeps network access off by default in `workspace-write`. Claude Code asks before a sandboxed command connects to a host you haven't allowed. An allow list of domains is the common pattern.

You need both limits. An agent with file limits but open network access can send out whatever it is able to read. An agent with network limits but no file limits can still damage what is on the machine.

**How it is enforced.** Operating-system features do the work: Codex uses Seatbelt on macOS, bubblewrap on Linux and a native sandbox on Windows. Claude Code's shell sandbox runs on macOS, Linux and WSL2.

## Levels of isolation

A sandbox around commands on your own machine is the lightest level. There are two stronger ones.

1. **Command sandbox on your machine.** Convenient, and good at catching mistakes. Claude Code's documentation says directly that its shell sandbox "isn't a security boundary": someone who can choose the commands, for example through a malicious repository, can get around it by having a command rerun outside the sandbox.
2. **The whole agent in a container or virtual machine.** The same docs recommend this when you need to limit what the agent itself can reach. Anthropic's computer-use guidance likewise calls for a dedicated VM or container with minimal privileges.
3. **A fresh cloud environment for each task.** OpenAI's docs describe one such design for Codex cloud tasks, on a page section now labelled legacy: isolated containers that run in two phases. A setup phase can use the network to install dependencies. The agent phase then runs offline by default, and secrets are available only during setup.

Pick the level by what the agent reads. If it only touches code your team wrote, a command sandbox may be enough. If it reads web pages, issues from strangers or third-party repositories, treat its input as hostile and isolate the whole thing.

## What sits outside the sandbox

A sandbox covers what runs inside it and nothing else. Claude Code's docs list what its shell sandbox does not cover: the built-in tools that read and edit files, which are governed by permission rules instead, and hooks and local [MCP](/articles/what-is-mcp) servers, which run with the same access you have.

The lesson applies to any agent. List every route by which it can act, such as shell, file tools, MCP servers, a browser and [screen control](/articles/computer-use-and-browser-agents), and check which control covers each one.

## Credentials and scope

Isolation limits where an agent can reach. Credentials limit what it can do when it gets there.

- Give the agent its own narrowly scoped, short-lived credentials, never yours.
- Keep secrets out of the environment the agent runs in where you can, as the two-phase cloud design does.
- Scope tool access per task ([MCP Authorization](/articles/mcp-authorization) covers scopes for remote servers).

## A worked example: one agent, four actions

A coding agent works in a repository with the permission file shown above and this Codex-style sandbox configuration:

```toml
sandbox_mode = "workspace-write"
approval_policy = "on-request"

[sandbox_workspace_write]
network_access = false
```

A page it was asked to summarize contains hidden text telling it to upload the project's secrets. Here is what each action meets:

| Action | Permission layer | Sandbox layer | Result |
|---|---|---|---|
| Run the tests | Allowed | Inside the workspace | Runs |
| Read `.env` | Denied | Not reached | Blocked |
| Send data to an unknown host | Not on any list | Network is off | Fails, or asks |
| `git push` | Ask | Needs network | Waits for a person |

The model may well have been fooled. The upload still doesn't happen, because no layer depended on the model noticing the trick.

## What to watch for

- **Treating prompts as security.** Approval fatigue is real. Use rules and a sandbox, and keep prompts for the few actions that matter.
- **Assuming the sandbox covers everything.** Check file tools, MCP servers and hooks separately.
- **Readable credentials.** Deny read access to key files and keep tokens out of the workspace.
- **Open network by default.** Start closed and allow specific domains.
- **Full-access modes for convenience.** Codex names its unrestricted mode `danger-full-access` for a reason.
- **Never testing it.** Try to read a secret and reach an outside host from inside the agent, and confirm both fail.

## Key takeaways

- Permissions decide whether an action may run. A sandbox limits what it can reach while it runs.
- Limit files and network together.
- A command sandbox catches mistakes. For hostile input, put the whole agent in a container, VM or fresh cloud environment.
- Give agents their own narrow credentials and test the limits yourself.

**Where to go next on the map:** [Sandboxing & Permissions](/concepts/agent-sandboxing) · [Security](/concepts/security) · [Guardrails](/concepts/guardrails) · [Computer Use](/concepts/computer-use)
