---
slug: agent-skills-and-reusable-instructions
title: Agent Skills: Packaging Reusable Instructions with SKILL.md and AGENTS.md
category: Agents
description: How agent skills and instruction files give an agent your team's procedures, how progressive disclosure keeps them out of the context window, and how to vet them.
concepts: [agent-skills, context-engineering, coding-agents, agents, prompt-engineering, mcp, security]
updated: 2026-12-14
---

An **agent skill** is a folder of instructions, with optional scripts and reference files, that an agent loads only when a task calls for it. The format is an open specification published at agentskills.io. Anthropic introduced skills in October 2025 and released the format as an open standard in December 2025.

As of December 2026 the same `SKILL.md` format is read by Anthropic's Claude products, by OpenAI's Codex and ChatGPT (whose docs say their skills build on the open agent skills standard) and by GitHub Copilot.

Skills sit next to an older idea, the always-on instruction file. This article covers both and how to choose between them. If you have ever filled in your assistant's custom instructions or saved a prompt you reuse, you have done the everyday version. See [Pick your assistant and set it up](/guides/organize-your-life/pick-your-assistant) and [My AI playbook](/guides/playbook).

## Two kinds of reusable instructions

**Always-on files** are loaded into every session. The best known is `AGENTS.md`, which its own site describes as a "README for agents". It is plain Markdown with no required fields. In a repository with several of them, the file nearest the code being edited takes precedence, and an explicit instruction from the user overrides the file. The format is stewarded by the Agentic AI Foundation under the Linux Foundation, and as of December 2026 its site says more than 60,000 open-source projects use it. Individual tools have their own equivalents, such as `CLAUDE.md` for Claude Code and `.github/copilot-instructions.md` for GitHub Copilot, and several now read each other's files.

**Skills** are loaded on demand. The agent sees a one-line description of each skill and opens the full instructions only when a task matches.

The difference matters because of [context](/articles/context-engineering-for-agents). Claude Code's best-practices guide points out that every line of an always-on file takes some of the model's attention on every task, relevant or not. It recommends keeping that file to what the agent couldn't work out from the code, and moving team procedures into skills.

## What is in a skill

A skill is a directory with a required `SKILL.md` and optional subfolders:

```text
release-notes/
├── SKILL.md          # required: metadata + instructions
├── scripts/          # optional: code the agent can run
├── references/       # optional: longer documentation
└── assets/           # optional: templates and data files
```

`SKILL.md` starts with YAML frontmatter. The specification defines these fields:

| Field | Required | Rule |
|---|---|---|
| `name` | Yes | 1 to 64 characters: lowercase letters, numbers and hyphens. Must match the folder name. |
| `description` | Yes | 1 to 1,024 characters. Says what the skill does and when to use it. |
| `license` | No | A license name or a reference to a bundled file. |
| `compatibility` | No | Up to 500 characters on environment needs. |
| `metadata` | No | Extra key-value pairs. |
| `allowed-tools` | No | Pre-approved tools. Marked experimental, and support varies by agent. |

The Markdown body after the frontmatter is free-form: steps, examples, edge cases.

## Progressive disclosure

Skills are built to be read in stages. The specification gives these figures:

1. **Metadata**, about 100 tokens per skill. The name and description are loaded at startup for every installed skill.
2. **Instructions**, recommended under 5,000 tokens. The `SKILL.md` body is loaded when the skill is activated. Keep it under 500 lines.
3. **Resources**, as needed. Files in `scripts/`, `references/` and `assets/` are read or run only when the instructions call for them.

Anthropic's documentation adds that when a bundled script runs, only its output enters the context, not its code.

Because the description is all the agent sees at first, it decides whether the skill is ever used. The spec's own poor example is the three-word description "Helps with PDFs." A good one names the tasks and the trigger words a user would say.

There are two ways a skill starts. OpenAI's docs call them explicit invocation, where you name the skill in your prompt, and implicit invocation, where the model picks it because the task matches the description. For skills with side effects, turn the implicit route off. As of December 2026, Codex does this with `allow_implicit_invocation: false` in an optional `agents/openai.yaml` file, and Claude Code with `disable-model-invocation: true` in the skill's frontmatter.

The skill list itself has a budget. Codex's docs say that by default it spends up to 2% of the model's context window on the initial list, shortening descriptions and then leaving skills out, with a warning, if there are too many.

## Where skills live

Locations are set by each tool, not by the specification. As of December 2026:

| Tool | In the repository | Personal |
|---|---|---|
| Claude Code | `.claude/skills/` | `~/.claude/skills/` |
| Codex | `.agents/skills/` | `~/.agents/skills/` |
| GitHub Copilot | `.github/skills/`, `.claude/skills/` or `.agents/skills/` | `~/.copilot/skills/` or `~/.agents/skills/` |

Check the current docs before relying on a path. Anthropic also notes that custom skills don't sync between its own surfaces, so a skill uploaded in one product isn't automatically available in another.

## A worked example: a release-notes skill

Your team writes release notes the same way every time, and the agent keeps getting the format wrong. The folder is the one shown above. The `SKILL.md`:

```markdown
---
name: release-notes
description: Drafts release notes from pull requests merged since the last tag. Use when asked for release notes, a changelog entry or a summary of what shipped.
---

# Release notes

1. Run `scripts/merged_prs.sh` to list pull requests merged since the last tag.
2. Group them under Added, Changed and Fixed. Leave out dependency bumps.
3. Follow the wording rules in [references/style.md](references/style.md).
4. Write the draft to `RELEASE_NOTES.md`. Do not tag or publish anything.
```

The description says what the skill does and when to use it. The body is four steps. The style guide is read only at step 3, and the script gives the agent an exact list to work from. Publishing stays with a person.

The always-on file stays short and holds what every task needs:

```markdown
# AGENTS.md
- Install: `npm ci`. Check: `npm run typecheck && npm run lint && npm test`.
- Never edit a migration that has already been merged. Add a new one.
```

## Skills, instruction files and MCP

- **Always-on file:** facts every task needs, such as build and test commands and conventions.
- **Skill:** a procedure needed some of the time.
- **MCP server:** a connection to an external system or data source (see [What is MCP?](/articles/what-is-mcp)).

They combine. A skill can describe how your team uses a tool that an MCP server provides.

## Treat a skill like installed software

A skill is instructions plus code that your agent will follow with whatever access it has. Anthropic's documentation says to use skills only from sources you trust, and to audit everything in the folder, scripts included, if you can't be sure. It singles out skills that fetch content from external URLs, because fetched text can carry instructions of its own (see [Prompt Injection](/articles/prompt-injection-explained)).

Don't lean on `allowed-tools` as a security boundary while the spec marks it experimental. Limit what the agent itself can reach.

## What to watch for

- **Vague descriptions.** The skill never triggers, or triggers on everything. OpenAI's advice is to test prompts that should trigger it and similar prompts that should not.
- **Everything in one file.** Move long reference material into `references/` so it is loaded only when needed.
- **Duplicating the always-on file.** Write each rule in one place.
- **Scripts where instructions would do.** OpenAI suggests preferring instructions unless you need deterministic behavior or external tooling.
- **Unreviewed third-party skills.** Read them before you install them.

## Key takeaways

- A skill is a folder with a `SKILL.md` that an agent loads only when the task matches its description.
- Always-on files are for facts every task needs. Skills are for procedures needed sometimes.
- The description is the trigger, so write it carefully and test it.
- Review a skill the way you would review any code you are about to run.

**Where to go next on the map:** [Agent Skills](/concepts/agent-skills) · [Context Engineering](/concepts/context-engineering) · [MCP](/concepts/mcp) · [Coding Agents](/concepts/coding-agents)
