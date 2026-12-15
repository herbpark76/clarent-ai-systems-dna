---
slug: context-engineering-for-agents
title: Context Engineering: Deciding What the Model Sees at Every Step
category: Agents
description: How to choose what goes into an agent's context window on each step, from instructions and tools to retrieved data and history, and what to do when it fills up.
concepts: [context-engineering, context-windows, prompt-engineering, agents, memory, rag, tool-calling, agent-skills]
updated: 2026-12-14
---

**Context engineering** is the work of deciding what goes into a model's [context window](/articles/what-is-a-context-window) on each call: the instructions, the tool definitions, the documents and tool results, and the conversation so far. Anthropic's engineering team, in a September 2025 post, describes it as curating and maintaining the best set of tokens during inference, and calls it the natural progression of prompt engineering.

[Prompt engineering](/articles/what-is-prompt-engineering) asks how to word the instructions. Context engineering asks a wider question: of everything the model could see right now, what should it see? For one question and one answer, those are nearly the same job. For an agent that runs fifty steps and collects a tool result at each one, they are not, because most of what ends up in the window was never written by you.

If you only use chat assistants, the everyday version of this skill is in [How to ask for what you want](/guides/organize-your-life/how-to-ask): give the assistant the background it needs and leave out the rest.

## Why more context is not better

Two pieces of research explain why you can't just fill the window.

- **Position matters.** In the 2023 paper "Lost in the Middle", Liu and colleagues found that models did best when the relevant information sat at the beginning or end of a long input, and noticeably worse when it sat in the middle.
- **Length matters.** Chroma's "Context Rot" report (July 2025) tested 18 models and found that performance fell as the input grew, even on simple tasks. Adding a single distractor passage lowered accuracy. The authors conclude that how information is presented matters, not only whether it is present.

Anthropic's post draws the practical lesson: treat context as a finite resource with diminishing returns. It describes a model as having an attention budget that every extra token spends, and sets the goal as finding "the smallest set of high-signal tokens" that gets the result you want.

There is a cost side too. Every token in the window is billed on every call, so a bloated context is paid for again at each step.

## What is in the window

LangChain's documentation defines context engineering as giving the model the right information and tools in the right format, and says missing context is a more common cause of unreliable agents than a weak model. In practice you are managing five things:

1. **The system prompt.** Anthropic's advice is to aim for a middle level of detail: specific enough to guide behavior, without hardcoding brittle if-else rules. Start with a minimal prompt, test it, and add instructions for the failures you observe.
2. **Tool definitions.** Every tool's name, description and schema sits in the window on every call. Keep the set small and free of overlap. Anthropic's test: if a human engineer can't say which tool applies, the agent can't either.
3. **Examples.** A few varied, typical examples usually do more than a long list of edge-case rules.
4. **Retrieved knowledge.** Documents, search results and records.
5. **History.** Earlier messages and tool results. This is the part that grows without anyone deciding it should.

## Load up front or just in time

There are two ways to get knowledge into the window.

**Pre-loaded retrieval** is classic [RAG](/articles/what-is-rag): your code searches before the call and pastes the results in.

**Just-in-time retrieval** gives the agent lightweight identifiers, such as file paths, saved queries or links, plus tools to load what they point to when it is needed. The agent keeps a small window and pulls in detail on demand. Anthropic notes the trade-off: exploring at run time is slower, and it only works if the tools and guidance are good.

Many agents mix the two. Claude Code loads a project instruction file up front and uses file-search tools to fetch code as it goes. [Agent skills](/articles/agent-skills-and-reusable-instructions) apply the same idea to instructions: a one-line description stays in the window, and the full procedure is loaded only when a task calls for it.

## When the window fills up

Long tasks outgrow any window. Anthropic's post describes three techniques.

**Compaction.** Summarize the conversation so far and continue from the summary. What you keep matters: decisions, open problems and key details stay, and redundant tool output goes. The lightest version simply clears old tool results. As of December 2026, both large API vendors offer this on the server:

- **Anthropic.** Context editing (beta) clears old tool results once the input passes a threshold, by default 100,000 input tokens while keeping the 3 most recent tool uses, and leaves a placeholder for each. Compaction (beta) replaces older turns with a summary the model writes, either at a token threshold you set or on demand.
- **OpenAI.** The Responses API takes a `context_management` entry with a `compact_threshold`. When the conversation crosses it, the server emits a compaction item, which the docs describe as encrypted and opaque, to carry forward. There is also a standalone `/responses/compact` endpoint.

Compaction loses information. Claude Code's documentation warns that instructions from early in a conversation can get lost when it compacts, and says persistent rules belong in the project instruction file. Clearing content also changes the start of the prompt, which invalidates the prompt cache from that point (see [Caching, Batching and Rate Limits](/articles/caching-batching-and-rate-limits)). Anthropic's `clear_at_least` setting exists so a clear only happens when it removes enough to be worth the new cache write.

**Structured notes.** The agent writes progress to a file or memory store outside the window and reads it back later. Anthropic's memory tool works this way: the model requests file operations in a `/memories` directory, and your application carries them out against storage you control. [How AI Agents Remember](/articles/how-ai-agents-remember-memory-patterns) covers the patterns.

**Sub-agents.** Hand a subtask to a separate agent with a clean window. It may read tens of thousands of tokens and return a summary of, in Anthropic's experience, often 1,000 to 2,000. See [Multi-Agent Systems](/articles/multi-agent-systems-and-handoffs) for what passes across that boundary.

As a rule of thumb from the same post, compaction suits long back-and-forth, notes suit work with clear milestones, and sub-agents suit research that can run in parallel.

## A worked example: a support agent on step 40

A support agent investigates tickets with log and account tools. By step 40 it holds dozens of tool results. A sketch of the function that assembles its context before each model call:

```python
# Pseudocode: these helpers are your own, not a library API.
BUDGET = 60_000  # tokens per call. A starting guess to tune.

def build_context(state):
    recent, older = split(state.tool_results, keep_last=3)
    parts = [
        SYSTEM_PROMPT,                    # stable and first, so it can be cached
        tools_for(state.ticket_type),     # only the tools this kind of ticket needs
        state.notes,                      # the agent's running summary of findings
        stubs(older),                     # "result cleared: call get_logs again to see it"
        recent,                           # the last three results in full
        state.customer_message,
    ]
    if count_tokens(parts) > BUDGET:
        state.notes = summarize(state.notes, older)
        state.tool_results = recent
        return build_context(state)
    return parts
```

Stable material goes first, and the tool list depends on the ticket type. Old results become stubs that say how to get them back. The notes survive every trim because your code owns them.

## How to tell whether it works

Treat a context change like a prompt change and test it (see [How to Evaluate AI Systems](/articles/how-to-evaluate-ai-systems)). Log tokens per call by source, test long sessions as well as first turns, and after a compaction check that the agent still follows the rules it was given at the start.

## Common mistakes

- **Pasting everything in case it helps.** Irrelevant text costs money and distracts the model.
- **Rules that live only in the conversation.** They disappear at the first compaction. Put them in the system prompt or instruction file.
- **Changing values near the top.** A timestamp in the first lines breaks the cache for everything after it.
- **Trusting memory files blindly.** Anthropic's docs say your handler must validate every path the model asks for. Treat what comes back from memory as input to check.

## Key takeaways

- Context engineering is choosing what the model sees on every call, including the parts you didn't write.
- More context can make results worse and always costs more.
- Keep the window small with scoped tools, just-in-time loading, compaction, notes and sub-agents.
- Keep rules that must survive in a place your code controls.

**Where to go next on the map:** [Context Engineering](/concepts/context-engineering) · [Context Windows](/concepts/context-windows) · [Memory](/concepts/memory) · [Agent Skills](/concepts/agent-skills)
