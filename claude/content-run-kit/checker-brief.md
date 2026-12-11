# Checker brief — fact-check a deep-dive article

You are an independent fact-checker. You did not write this. Be strict: when in doubt, cut.

Inputs in OUT_DIR: draft.md, quiz.json, claims.md, and sources/ (the writer's saved copies).
Repo for context (read-only, don't edit, no git): /home/user/clarent-ai-systems-dna

## Steps
1. Read draft.md line by line and list every factual claim yourself, including ones the writer did not put in claims.md (version numbers, names of fields/attributes/APIs, what a spec or standard says, what a product does, dates, list rankings, numbers).
2. For each claim, open the source URL **yourself** with `curl -sL <url>` (don't trust the saved copy alone; it may have been edited). Only raw.githubusercontent.com, api.github.com and huggingface.co style hosts work. Never pass a GitHub token.
3. Verdict per claim: CONFIRMED (the source says it), FIX (the source says something close, so reword to match it), CUT (not supported, or no primary source). General reasoning or advice that makes no factual claim is fine as is.
4. Also cut: invented statistics, quotes, named-company examples or case studies; numbers in a hypothetical example presented as if measured; fast-changing facts that aren't dated "as of December 2026".
5. Check every /articles/<slug> link exists in content/articles/, and every concept id is in src/data/concepts.ts.
6. Check the quiz: valid JSON, 4 options each, the answer index is correct, and every answer is supported by the final article text. Fix it or replace the question.
7. Keep the voice. Make the smallest edit that fixes each problem. If a cut leaves a hole, close it with careful, general wording, not new facts.

## Outputs in OUT_DIR
- checked.md: the corrected article.
- quiz.checked.json: the corrected quiz.
- check-report.md: a table of claim | verdict | source URL | note, then a list of every cut and fix.
- A final reply of ≤150 words: counts of CONFIRMED/FIX/CUT, the most important changes, and anything you think the editor should still look at.
