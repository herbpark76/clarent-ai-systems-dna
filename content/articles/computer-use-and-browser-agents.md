---
slug: computer-use-and-browser-agents
title: Computer-Use and Browser Agents: When AI Operates the Screen
category: Agents
description: How agents drive software through its user interface with screenshots, page structure or generated code, how well that works today, and the limits to put around it.
concepts: [computer-use, agents, tool-calling, agent-sandboxing, security, guardrails, mcp]
updated: 2026-12-14
---

A **computer-use agent** operates software through its user interface. It looks at the screen, decides on an action such as a click or a keystroke, and your code carries that action out and shows it the result. A **browser agent** does the same inside a web browser, often by reading the structure of the page instead of its pixels.

The appeal is reach. Plenty of software has no API: a supplier portal, a desktop accounting package, an internal tool nobody will rebuild. An agent that can use a screen can use all of it. The cost is speed, reliability and a new kind of risk, because everything on the screen becomes input to the model.

## How the loop works

It is the [tool-calling](/articles/how-tool-calling-works) loop with a screen in the middle.

Anthropic's computer use tool gives the model a set of 17 actions, including `screenshot`, `left_click`, `type`, `key`, `scroll` and `wait`. The model asks for actions, your application runs each one in an environment you provide, and returns the results. The documentation is explicit that the model never connects to that environment itself.

OpenAI's computer tool has the same shape. The model returns a `computer_call` holding an ordered list of actions, your harness executes them, and you send back a `computer_call_output` with a new screenshot. You repeat until no more calls come back. One detail from the docs is easy to miss: a call marked `completed` means the model has finished writing it, not that your code has run it.

Product details in this article are as of December 2026.

## Pixels, page structure or code

There are three ways to let a model drive an interface.

1. **Screenshots and coordinates.** This works on anything with a screen. It is also the slowest route, every screenshot is billed as image input, and coordinates can simply be wrong.
2. **Structured page snapshots.** In a browser you can hand the model the page's accessibility tree as text. The Playwright MCP server works this way: its docs say it uses accessibility snapshots instead of screenshots and gives each element a reference the model can act on, so no vision model is needed. For pages where the visuals matter, such as charts or canvas apps, it suggests adding a screenshot alongside.
3. **Generated automation code.** The model writes a short script against a browser or desktop automation library and a code tool runs it. OpenAI's guide lists this as one of its supported options.

Many products mix these. What matters to you is which one a given step uses, because that sets its cost and its failure modes.

## Use the most precise tool first

Claude Code's documentation calls computer use its broadest and slowest way to reach an app, and describes the order it tries things in: a dedicated [MCP](/articles/what-is-mcp) server if one exists, then a shell command, then a browser integration, and screen control only when none of those apply. It reserves screen control for native apps, simulators and tools without an API.

That order is a good default for any system:

- An API or MCP tool, if the system has one.
- A command-line tool.
- The page structure, for web work.
- The screen, for what is left.

## How well it works

The standard benchmark is OSWorld, published in 2024: 369 tasks on real web and desktop applications. At publication, people completed just over 72% of the tasks and the best model about 12%. The authors named two main causes: locating the right element on screen, and knowing how the application works.

Scores reported since then are far higher, but check which version a number refers to. In July 2025 the maintainers released OSWorld-Verified after fixing roughly 300 reported problems with tasks and evaluators.

Success rate is not the whole picture. A 2025 follow-up study, OSWorld-Human, found that even the highest-scoring agents took 2.7 to 4.3 times more steps than a person needs. Anthropic's documentation says plainly that latency may be too slow for interactive use, that scrolling and spreadsheet cells can be unreliable, and that the tool suits background tasks in trusted environments.

## Why the risk is different

A page can lie to an agent the way a phishing email lies to a person (the everyday version is in [Spot AI-written phishing emails](/guides/stay-safe/spot-phishing)). Text on a website, in a document or inside an image arrives in the model's context like any other input, and may contain instructions. This is indirect [prompt injection](/articles/prompt-injection-explained), and a computer-use agent meets it constantly.

The vendors' guidance agrees on the main precautions:

- **Isolate the environment.** Anthropic recommends a dedicated virtual machine or container with minimal privileges. OpenAI recommends an isolated browser or VM with a fresh profile.
- **Keep secrets out.** Anthropic warns that using the tool inside applications that need a login raises the risk. OpenAI says to keep credentials out of page text and screenshots.
- **Restrict where it can go.** Both recommend an allow list of sites.
- **Confirm consequential actions with a person.** Payments, accepting terms, sending data, destructive changes. OpenAI notes that typing sensitive data into a form already counts as sending it.
- **Treat the screen as untrusted.** OpenAI's guide makes the point that text on a page cannot grant permission for anything.
- **Set limits and verify.** Cap steps, time and cost, and check the real outcome yourself.

Anthropic also runs classifiers over what the tool returns, such as screenshots, to flag likely injections and steer the model to check with the user. Its docs say the other precautions still matter.

Desktop use deserves extra care. Claude Code asks you to approve each app per session and shows a stronger warning for terminals, the file manager and system settings. It also points out that this runs on your actual desktop, unlike its sandboxed shell. [Agent Sandboxing and Permission Models](/articles/agent-sandboxing-and-permissions) covers those layers.

## A worked example: a supplier portal with no API

Your team files purchase claims in a supplier's web portal. There is no API, so you build a browser agent. A sketch of the control loop:

```python
# Pseudocode: browser, model and ask_human are your own wrappers.
ALLOWED = {"portal.supplier.example"}
MAX_STEPS = 40

for step in range(MAX_STEPS):
    action = model.next_action(task, browser.snapshot())  # page structure, not pixels
    if action.done:
        break
    if action.url and host(action.url) not in ALLOWED:
        raise Blocked(action)                    # your code decides, not the page
    if action.label == "Submit claim":
        if not ask_human(action, browser.screenshot()):   # show the real form
            break
    browser.run(action)
else:
    escalate("step limit reached")

assert claim_status(claim_id) == "Submitted"     # verify the outcome yourself
```

The browser runs in a container with a fresh profile. Your harness performs the login, so the password never appears in the model's context. Navigation outside the allow list is refused by code. The one irreversible step waits for a person who sees the actual form. The run ends by checking the result instead of trusting the agent's report.

## What to watch for

- **Reaching for the screen first.** If an API, an MCP server or a command-line tool exists, use it.
- **Running in your own logged-in browser.** The agent inherits every session you have open.
- **Letting page content authorize actions.** "Click here to continue" is data.
- **No step or time limit.** Interface agents can loop on a pop-up for a long time.
- **Believing "done".** Read the result back from the system.
- **Quoting benchmark scores without the version.** OSWorld and OSWorld-Verified are different tests.

## Key takeaways

- Computer-use and browser agents reach software that has no API, at a cost in speed and reliability.
- Prefer page structure over pixels, and precise tools over both.
- Everything on screen is untrusted input.
- Run in an isolated environment, restrict sites, keep secrets out, and put a person on consequential actions.

**Where to go next on the map:** [Computer Use](/concepts/computer-use) · [Sandboxing & Permissions](/concepts/agent-sandboxing) · [Tool Calling](/concepts/tool-calling) · [Security](/concepts/security)
