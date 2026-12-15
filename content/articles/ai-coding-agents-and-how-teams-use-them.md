---
slug: ai-coding-agents-and-how-teams-use-them
title: AI Coding Agents: How They Work and How Teams Use Them
category: Agents
description: What a coding agent does in its loop, where it runs, what to give it so its work can be checked, and what the evidence says about productivity.
concepts: [coding-agents, agents, tool-calling, agent-skills, context-engineering, evaluation, security]
updated: 2026-12-14
---

An **AI coding agent** is an [agent](/articles/what-are-ai-agents) whose tools are a code repository and a shell. It reads files, edits them, runs commands and tests, and repeats until the task is done or it gets stuck. That is the difference from autocomplete or a chat window: those suggest code, and an agent acts on it.

Claude Code, OpenAI's Codex and GitHub Copilot's agent features are well-known examples. Product details below are dated December 2026 and change quickly.

## The loop and the harness

Claude Code's documentation describes the loop as three phases that blend together: **gather context**, **take action** and **verify results**. Asked to fix failing tests, an agent might run the suite, read the errors, search for the source files, edit them, and run the suite again.

Two parts make this work. The model decides the next step. The **harness** is the layer around the model that provides the tools and manages what the model sees. Tools usually cover file operations, search, command execution and web access. The harness is also where permissions, checkpoints and [context management](/articles/context-engineering-for-agents) live, so two products using the same model can behave very differently.

## Where the agent runs

- **Locally, in your terminal or editor.** The agent works on your machine with your files and tools, and you steer it as it goes.
- **In the cloud, in the background.** You hand over a task and get back a branch or pull request. GitHub's Copilot cloud agent, for example, works in an ephemeral environment powered by GitHub Actions. As of late 2026 its docs limit it to one repository, one branch and one pull request per task, with a hard cap of 59 minutes per session.
- **Headless, from a script or schedule.** The same loop runs in CI or on a timer with nobody watching.

Local runs give the agent your whole environment and give you quick feedback. Cloud runs give isolation and let several tasks go in parallel, but the environment has to be set up so the agent can build and test there.

## What you give it: instructions, checks and limits

Claude Code's best-practices guide makes a distinction that applies to any coding agent. Some instructions are read by the model, which usually follows them: your prompt, an instruction file, a skill. Others are enforced by the harness every time: hooks, deny rules, sandbox settings. If something must happen on every run, or must never happen, don't leave it to a sentence in a prompt.

**Instructions.** Keep the always-on file (`AGENTS.md`, `CLAUDE.md` or similar) short: how to build and test, where the code is misleading, decisions that aren't visible in the repository. Put longer procedures in [skills](/articles/agent-skills-and-reusable-instructions).

**A check it can run.** An agent stops when the work looks done. Give it something that returns pass or fail, such as a test file, a build, a linter or a script that compares output with a fixture, and it can find and fix its own mistakes before you see them. The everyday version of this habit is in [Spreadsheets without memorizing formulas](/guides/email-and-work/spreadsheets-without-formulas): test on three rows before you trust three thousand.

**Limits.** OpenAI's Codex documentation separates two controls. The sandbox is the technical boundary: which files the agent can change and whether its commands can use the network. The approval policy decides when it must stop and ask before crossing that boundary. As of December 2026, the default local mode, `workspace-write`, lets Codex edit inside the workspace with network access turned off. Claude Code has permission modes that range from asking before every edit to letting a classifier block only risky actions. It also keeps checkpoints of the files it edits so you can rewind. Its docs are clear that checkpoints cover local file changes only: actions on databases, APIs and deployments can't be undone that way.

## How teams use them

These patterns recur in vendor documentation:

1. **Issue to pull request.** Assign a well-scoped task to a background agent and review the result like any other pull request. GitHub lists bug fixes, test coverage, documentation and technical debt as typical work.
2. **Explore, plan, then code.** Have the agent read the code and propose a plan before it edits anything.
3. **Parallel sessions.** Give each task its own checkout, for example a git worktree, so edits don't collide.
4. **A second reviewer.** Ask a separate session or sub-agent to review the diff against the spec.
5. **Unattended runs.** Claude Code's guide suggests five questions before leaving an agent alone: does it know what done looks like, can it check its own work, what is it allowed to touch, what stops it (a turn or spend cap), and who signs off on the result.

## What the evidence says

Reports of large speedups are common. Careful measurement is mixed.

- **METR's 2025 trial.** In a randomized trial with 16 experienced open-source developers and 246 tasks in their own repositories, tasks took 19% longer when AI tools were allowed. The developers had expected a 24% speedup, and afterwards still believed they had been about 20% faster. The tools were those of early 2025.
- **METR's 2026 update.** A follow-up that began in August 2025 with 57 developers produced estimates that leaned toward a speedup, with confidence intervals that included no effect. METR called the data unreliable because of selection effects: many developers no longer wanted to do tasks without AI. It added that developers were probably helped more in early 2026 than in early 2025.
- **DORA's 2025 report.** Google's survey of nearly 5,000 technology professionals found about 90% using AI at work. Its main conclusion was that AI acts as an amplifier of the strengths and weaknesses an organization already has.

Self-reported speed is a poor guide. Measure outcomes on your own work, such as cycle time, review load and how often changes fail, before and after.

## A worked example: one task set up to be checkable

A team wants a bug fixed in the background. The repository's `AGENTS.md`:

```markdown
# AGENTS.md
## Checks
- Types: `npm run typecheck`
- Lint: `npm run lint`
- Tests: `npm test` (one file: `npx vitest run path/to/file.test.ts`)

## Rules
- Do not push to `main`. Open a pull request.
- Never edit a merged migration. Add a new one.
```

The task:

```text
Checkout fails for customers whose saved card has expired.
The code is in src/payments/. Write a failing test that
reproduces the bug, then fix it. Done means typecheck, lint
and tests all pass.
```

The agent runs in its own branch with network access off and a cap on turns. Branch protection, not the instruction file, is what actually blocks a push to `main`. A person reads the diff, including the new test, and approves the merge.

## Common mistakes

- **No runnable check.** Without one, "looks done" is the agent's only signal.
- **A long instruction file.** The rules that matter get lost among the ones that don't.
- **Prose for hard rules.** Use permissions, branch protection and the sandbox for anything that must never happen.
- **Lighter review for agent pull requests.** Read the diff, including any tests the agent changed.
- **Broad credentials in the agent's environment.** Give it only what the task needs (see [Prompt Injection](/articles/prompt-injection-explained)).
- **Judging by feel.** Developers in METR's trial felt faster when they were slower.

## Key takeaways

- A coding agent is a model in a loop of gathering context, acting and verifying, inside a harness that supplies tools and limits.
- Give it short instructions, a check it can run and tight permissions.
- Enforce hard rules in the harness and the repository, not in prose.
- Measure the effect on your own delivery instead of trusting impressions.

**Where to go next on the map:** [Coding Agents](/concepts/coding-agents) · [Agent Skills](/concepts/agent-skills) · [Tool Calling](/concepts/tool-calling) · [Security](/concepts/security)
