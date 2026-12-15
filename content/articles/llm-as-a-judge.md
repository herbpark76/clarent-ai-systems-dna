---
slug: llm-as-a-judge
title: LLM-as-a-Judge: Using Models to Grade Model Output
category: Evaluation
description: How to use one language model to grade another's output, which grading mode to pick, and how to check the judge first.
concepts: [evaluation, llms, prompt-engineering, monitoring, agent-evaluation]
updated: 2026-12-11
---

Some qualities of an AI answer can be checked with code: valid JSON, the right number, a required citation. Others can't. Is this summary faithful to its source? Is this answer better than last week's? For those, many teams hand the grading to another model. That pattern is called **LLM-as-a-judge**.

Zheng et al. (2023) compared strong LLM judges such as GPT-4 with human preferences on two benchmarks, MT-Bench and Chatbot Arena, and report over 80% agreement, which they describe as the same level of agreement found between humans. The same paper examines limits including position bias, verbosity bias and limited reasoning ability.

If you haven't built an evaluation set yet, start with [How to Evaluate AI Systems](/articles/how-to-evaluate-ai-systems). This article picks up once you've decided some outputs need model grading.

## Three ways to ask a judge

The MT-Bench tooling released with the Zheng paper offers single-answer grading and pairwise comparison, and some of its judge prompts add a reference answer. That gives three setups to choose from.

1. **Single-answer grading.** The judge sees one question and one answer and gives it a score. The MT-Bench project recommends this as its default mode. Use it when you want an absolute score you can track over time, such as "faithfulness on our test set".
2. **Pairwise comparison.** The judge sees two answers to the same question and says which is better, or calls a tie. Use it when you're choosing between two prompts or two models and only care which one wins.
3. **Reference-guided grading.** The judge also gets a reference answer and compares the output against it. The MT-Bench judge prompts do this for math questions. Use it whenever a correct answer exists, because it turns a matter of taste into a matter of checking.

Pairwise results tell you which option wins but don't give you a number to track over time. Pick the mode that answers the question you're asking.

## Write the rubric before the prompt

A judge's quality depends heavily on its rubric. Anthropic's evaluation guidance (as of December 2026) gives three tips for LLM-based grading: have detailed, clear rubrics; be empirical or specific, such as asking for only "correct" or "incorrect" or a 1 to 5 scale; and encourage reasoning by using a grader with thinking on, so it reasons before it produces a score.

In practice that means:

- **Grade one criterion at a time.** "Is it good?" invites a vague answer. "Is every claim supported by the provided sources?" can be checked.
- **Define each score level in words.** If a 3 and a 4 aren't described, the judge will invent its own line between them.
- **Prefer small scales.** Pass/fail or 1 to 5 is easier to verify than 1 to 100.
- **Ask for reasons, then the verdict.** G-Eval (Liu et al., 2023) combined chain-of-thought with a form-filling format and, with GPT-4 as the backbone, reports a Spearman correlation of 0.514 with human judgments on summarization, ahead of the earlier methods it compared against.
- **Return structured output.** A JSON object is easy to parse, aggregate and audit.

## A worked example

Say you run a support assistant that answers from help-center articles, and you want to grade faithfulness. A judge prompt might look like this:

```text
You are grading a support answer for faithfulness.

<sources>{retrieved_articles}</sources>
<question>{user_question}</question>
<answer>{assistant_answer}</answer>

Rubric:
- pass: every factual claim in the answer is stated in the sources.
- fail: at least one claim is missing from or contradicts the sources.
Ignore tone, length and formatting. Judge only faithfulness.

List each claim and whether the sources support it. Then return JSON:
{"claims": [{"text": "...", "supported": true|false}],
 "verdict": "pass" | "fail",
 "reason": "one sentence"}
```

A hypothetical output for an answer that invented a refund window:

```json
{
  "claims": [
    {"text": "Orders can be cancelled before they ship.", "supported": true},
    {"text": "Refunds are available for 60 days.", "supported": false}
  ],
  "verdict": "fail",
  "reason": "The sources do not state any refund window."
}
```

The claim list makes the judge reason before deciding, and gives a reviewer something concrete to check when they disagree with the verdict.

## The known biases

- **Position bias.** In pairwise mode, judges can favor an answer because of where it appears. Wang et al. (2023) found that simply changing the order of the responses could skew results, so that Vicuna-13B could beat ChatGPT on 66 of 80 tested queries with ChatGPT as the evaluator. Their fix includes aggregating results across different orders. Do the same: run every pair twice with the positions swapped, and treat disagreement as a tie or a case for a human.
- **Verbosity bias.** Judges can favor longer answers. Zheng et al. list verbosity bias among the limits they examine, and the MT-Bench pairwise judge prompts tell the judge not to let the length of the responses influence its evaluation. Say so in your rubric too, and spot-check whether long answers win more often than they should.
- **Self-preference.** A model may rate its own writing higher. Panickssery et al. (2024) describe self-preference as an evaluator scoring its own outputs higher than others' while human annotators consider them of equal quality, and link it to the model's ability to recognize its own text. G-Eval's authors also flag a possible bias toward LLM-generated text. The example code on Anthropic's evaluation page (as of December 2026) notes that it's generally best practice to grade with a different model from the one that produced the output.

One more option if a single judge worries you: Verga et al. (2024) report that a panel of smaller judges from different model families outperformed a single large judge across their settings, showed less intra-model bias, and cost over seven times less.

## Check the judge against humans first

Before you trust a judge's scores, measure it.

1. **Collect a labeled sample.** Have people who know the domain grade a set of real outputs with the same rubric the judge will use. Include clear passes, clear fails and borderline cases.
2. **Run the judge on the same sample.**
3. **Compare.** Count how often the judge and the humans agree, and look at the disagreements one by one. They usually point to a vague line in the rubric.
4. **Fix the rubric and repeat** until agreement is good enough for the decision you're making.
5. **Keep checking.** Re-validate when you change the judge model, the rubric or the kind of traffic you grade, and keep sending a sample of live judgments to human review as part of [monitoring](/concepts/monitoring).

Look hardest at the costly errors: a judge that passes wrong answers is worse than one that is slightly too strict.

## Common mistakes

- **Trusting scores you never validated.** Agreement in a paper is not agreement on your data.
- **One judge call grading five qualities at once.** Split criteria into separate rubrics.
- **Pairwise runs in one order only.** Always swap positions.
- **Grading a model with itself.** Use a different model as the judge where you can.
- **Scores with no reasons.** Without the reasoning you can't debug a wrong verdict.

## Key takeaways

- Use a model judge for qualities code can't check, and pick single, pairwise or reference-guided grading to match the question.
- Put the work into a specific rubric with defined levels, reasoning first and structured output.
- Design around position, verbosity and self-preference bias.
- Measure the judge against human labels before you rely on it, and keep measuring.

**Where to go next on the map:** [Evaluation](/concepts/evaluation) · [Prompt engineering](/concepts/prompt-engineering) · [Monitoring](/concepts/monitoring) · [LLMs](/concepts/llms)
