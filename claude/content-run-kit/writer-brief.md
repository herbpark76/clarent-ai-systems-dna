# Writer brief — AI Systems DNA deep-dive articles

Repo: /home/user/clarent-ai-systems-dna (READ ONLY for you; do not edit the repo, do not run git).
Site: practical explainers on how AI systems are built, run and governed. The readers are builders, technical leads and curious professionals.

## Voice (read these first and match them)
- content/articles/how-tool-calling-works.md and content/articles/guardrails-keeping-ai-systems-safe-and-on-task.md
- Plain, direct, second person ("you"). Short paragraphs, `##` headings, numbered steps, one worked example (code or JSON where it helps), a "Common mistakes" or "What to watch for" style section, a short close. No hype. 800–1100 words of body.
- Avoid AI tells: no "not X but Y" flourishes, no one-line dramatic closers, no "Let's dive in", no forced triads, few dashes (use commas or full stops), no "game-changer", "landscape", "delve", "robust", "seamless". Bold sparingly for key terms only.
- Frontmatter, exactly these keys (never wrap the title or description in quotes: the site parser shows them literally):
  ---
  slug: <slug>
  title: <Title>
  category: <given>
  description: <one sentence, ~20 words>
  concepts: [<ids from src/data/concepts.ts only>]
  updated: 2026-12-11
  ---
- No `track:` key. Links to other site articles may be written as /articles/<slug> (only slugs that exist in content/articles/). Do not add a "Sources" section to the article body; sources go in claims.md.

## Research rules (strict)
- Use only primary sources you actually open: specs, standards bodies' text, vendor/project documentation, papers (paper abstract pages on huggingface.co/papers/<arxiv id> count). No blogs or secondary summaries, no Wikipedia as a source.
- Network: only raw.githubusercontent.com, api.github.com, huggingface.co and similar hosts work. Fetch with `curl -sL <url>` in Bash (WebFetch fails on most hosts here). Many vendor docs live in GitHub repos; find the raw markdown path. Do NOT pass any GitHub token or use `gh` for other repos. If a source you want is blocked, leave out the claim it would support.
- Save every source you use under SRC_DIR as a text file (first line = URL + date fetched).
- No invented statistics, numbers, quotes, company examples or case studies. A worked example must be clearly hypothetical ("Say you run…"), and must not present numbers as measurements.
- Anything that changes fast (spec versions, product features, list rankings, default limits, prices) must be dated in the text: "as of December 2026".
- Don't name specific prices or rate-limit numbers unless the source states them, and date them if you do.

## Deliverables (in OUT_DIR)
1. draft.md: the full article with frontmatter.
2. quiz.json: {"slug": "<slug>", "questions": [5 items of {question, options[4], answer (0-based index), explanation}]}. Match content/quizzes/what-is-mcp.json. Every answer must be supported by the article text. Vary the answer index.
3. claims.md: a table of every checkable factual claim in draft.md (anything beyond general reasoning): claim | source file | source URL | verbatim supporting quote from the source.
4. A final reply to me of ≤150 words: sources used, anything you left out because you couldn't source it.
