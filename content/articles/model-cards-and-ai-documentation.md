---
slug: model-cards-and-ai-documentation
title: Model Cards and AI Documentation: What to Write Down About Your Model
category: Evaluation
description: What a model card is, what the Hugging Face template asks for, and what a team building an LLM app should document.
concepts: [evaluation, guardrails, llms, deployment]
updated: 2026-12-11
---

Every model you ship comes with questions that someone will ask later. What is it for? What should nobody use it for? What data shaped it? How was it tested, and on whom? If the answers only live in the heads of the people who built it, they leave when those people do.

A **model card** is a short document that answers those questions in a standard place. This article covers where the idea came from, what goes into a card, and how to adapt it when you build on a model instead of training one.

## Where model cards came from

The term comes from a 2018 paper, "Model Cards for Model Reporting", by Margaret Mitchell and colleagues. The authors describe model cards as "short documents accompanying trained machine learning models that provide benchmarked evaluation in a variety of conditions". They also say cards should "disclose the context in which models are intended to be used" and the details of how the model was evaluated.

Two points from that paper still matter. First, evaluation should be reported across the groups and conditions relevant to the model's intended use. Second, the card exists to clarify intended uses and minimize use of the model in contexts it isn't well suited for.

A companion idea came earlier the same year. "Datasheets for Datasets", by Timnit Gebru and colleagues, borrows from electronics, where every component ships with a datasheet. The paper proposes that every dataset should document "its motivation, composition, collection process, recommended uses, and so on."

## What goes in a model card

A practical template to start from is the one Hugging Face maintains. On the Hugging Face Hub, a model card is the `README.md` file in a model repository: a Markdown file with a YAML metadata section at the top. As of December 2026, the template's main sections include:

1. **Model Details.** What the model is, who developed it, model type, language, license, and the base model if it was fine-tuned.
2. **Uses.** Split into direct use, downstream use (fine-tuned or plugged into a larger app), and **out-of-scope use**, which covers misuse and "uses that the model will not work well for."
3. **Bias, Risks, and Limitations**, with a Recommendations subsection. The annotated guide defines a bias as "a stereotype or disproportionate performance (skew) for some subpopulations", a risk as "a socially-relevant issue that the model might cause", and a limitation as "a likely failure mode".
4. **Training Details.** Training data, ideally linked to a dataset card, plus training procedure and hyperparameters.
5. **Evaluation.** Testing data, factors, metrics and results. The guidance says evaluation is ideally **disaggregated** by factors such as task, domain and population subgroup.
6. **Environmental Impact, Technical Specifications, Citation**, and a contact for questions about the card.

The YAML header is the machine-readable part. It holds fields like `license`, `language`, `datasets`, `base_model`, `tags` and `pipeline_tag`. As of December 2026, the Hub uses these to let people filter models, display the license and link to training datasets. Evaluation results can also go in the metadata in a structured form, which the Hub displays in a widget on the model page.

Hugging Face's annotated guide notes that a full card needs more than one role: a developer for the training procedure and results, a "sociotechnic" (someone skilled at analyzing how technology and society interact) for bias and risks, and a project organizer for details, uses and updates.

## Dataset cards

Hugging Face applies the same pattern to data. A dataset card is the `README.md` in a dataset repository, again with YAML metadata on top. As of December 2026, the template has sections for uses and out-of-scope use, dataset structure, curation rationale, source data, annotations, personal and sensitive information, and bias, risks and limitations. The model card template asks you to link training and testing data to a dataset card where you can.

## What to document if you build on a model

Many teams building LLM apps don't train a model. They call one through an API or host an open-weights model. You still need documentation, but the subject shifts from the model to the system around it. The model card sections translate well:

- **Model details** become the models you depend on, with exact versions, and where their own cards or documentation live.
- **Uses** become what your app is for, who uses it, and who is affected by its output.
- **Out-of-scope use** becomes the requests your app should refuse or route elsewhere. This is also the spec for your [guardrails](/articles/guardrails-keeping-ai-systems-safe-and-on-task).
- **Training data** becomes the data you add: retrieval sources, prompt templates, fine-tuning sets.
- **Evaluation** becomes your own test set and results, split by the factors that matter in your domain. See [How to Evaluate AI Systems](/articles/how-to-evaluate-ai-systems).
- **Contact** becomes the owner who answers questions and updates the document.

## A worked example

Say you run a support assistant for an internal IT helpdesk. A short system card in your repo might look like this. Everything here is hypothetical.

```markdown
---
system: it-helpdesk-assistant
owner: platform-team
models:
  - id: <provider-model-id>   # pinned version, not an alias
    card: <link to the provider's model card or docs>
data_sources: [it-kb-articles, it-runbooks]
last_reviewed: 2026-12-11
---

## Uses
Answers employee questions about IT policies and how-to steps,
citing KB articles. Users: employees. Affected: employees and IT staff.

## Out-of-scope use
Resetting credentials, granting access, legal or HR questions.
Guardrail: these are refused and routed to a ticket.

## Bias, risks, and limitations
May give outdated steps if a KB article is stale.
Tested in English only.

## Evaluation
Test set: real helpdesk questions, split by category and by
whether the answer exists in the KB. Results: <link to latest run>.
```

Keep it next to the code, so a model swap or a new data source lands in the same change as the doc update.

## Common mistakes

- **Leaving the placeholders.** As of December 2026, the Hugging Face template fills empty fields with "[More Information Needed]". A card full of those tells readers nothing, and suggests nobody checked.
- **One aggregate score.** Both the original paper and the Hugging Face guidance push for results broken down by factor. A single average hides where the model fails.
- **Skipping out-of-scope use.** It is where the card warns about misuse and about uses the model won't work well for. Leave it thin and readers have to guess.
- **Writing it once.** A card describes a specific version. When the model, prompt or data changes, the card is stale until someone updates it.
- **No owner.** Without a named contact, nobody fixes errors that readers find.

## Key takeaways

- A model card records what a model is for, what it shouldn't be used for, what it was trained on and how it was tested.
- The Hugging Face template pairs human-readable sections with YAML metadata that drives search and display on the Hub.
- Dataset cards apply the same idea to data.
- If you build on someone else's model, write a card for your system, and link to theirs.

**Where to go next on the map:** [Evaluation](/concepts/evaluation) · [Guardrails](/concepts/guardrails) · [LLMs](/concepts/llms) · [Deployment](/concepts/deployment)
