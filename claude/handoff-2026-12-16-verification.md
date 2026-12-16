# Handoff: guides verification and corrections, December 16, 2026

Lane: verification and corrections only (no new lessons, no features). Work ran on the evening of December 15 (US Central); every page date in the log is the fetch tool's stored-copy date, per the log's rules.

## Pull requests (all open against `main`, none merged)

| PR | Branch | Commit | Track |
|---|---|---|---|
| #51 | `claude/verify-organize-your-life-dec16` | d57ac60 | Organize your life: open items + emergency plan audit |
| #52 | `claude/verify-email-and-work-dec16` | 2be4826 | Email and work: open items + job-loss audit |
| #53 | `claude/verify-money-and-shopping-dec16` | d5a42c5 | Money and shopping: open items + energy-bill audit |
| #54 | `claude/verify-home-and-family-dec16` | 3a4c3af | Home and family: open items + move and party audit |
| #56 | `claude/verify-learn-anything-dec16` | bd8e081 | Learn anything: open items |
| #58 | `claude/verify-stay-safe-dec16` | df039b8 | Stay safe: open items + fake job offers audit |
| #59 | `claude/verify-health-and-fitness-dec16` | 662c107 | Health and fitness: open items + hospital-stay audit |
| #60 | `claude/verify-create-dec16` | 79757ac | Create with AI: open items |
| this PR | `claude/verification-handoff-2026-12-16` | see PR | Handoff file and the log's "Not yet checked" list |

Each track PR adds one "December 15, 2026 (evening)" section to `docs/guides-verification-log.md`, placed right after that track's earlier section, so the PRs don't touch the same lines. All eight were test-merged together on top of `main`, along with the other workers' open PRs #55 and #57: no conflicts, and typecheck, lint, tests (350) and build passed on the combined tree. PR #56 also changes one sentence in `homeAndFamily.ts` (the homework lesson), away from #54's edits.

## Corrected

- Outlook Copilot buttons (Organize, Tame your inbox): Summary by Copilot / Summarize; Draft / Draft with Copilot for a new message, per Microsoft's Welcome to Copilot in Outlook page. Checked date set.
- Claude learning (Learn anything tutor lesson; Home and family homework lesson): Claude's help page now says Learning is a skill (Customize > Skills > Browse skills). The lessons said it was Claude for Education only. Undated because the stored copy had no date.
- Android flagged-call step (Stay safe): Google's End call / Not a scam wording. The Android checked date moves to November 23 (older copy read).
- Small business (Create): market research wording follows SBA's current page, not the legacy copy.
- Job loss (Email and work): final paycheck timing depends on state law (DOL); "a fee-charging site is a scam" became "isn't your state's official site".
- Party (Home and family): prescribed epinephrine named alongside 911 (FDA).
- Fake job offers (Stay safe): what to do after giving an SSN or bank details (bank + IdentityTheft.gov).
- Hospital stay (Health): Medicare's daily status check and MOON notice; HHS's advice to talk to the discharge planner for any insurance.
- Move (Home and family): USPS's own third-party-site warning and FMCSA's in-state wording now back two lines that had no source.
- Bank CSV export (Money): "most bank apps" became "many banks", with a fallback.

## Verified (dates set where every step for a tool is confirmed)

iPhone People & Pets naming (iPhone photo checked date: December 13, 2026); Drive search in scans (Android scan checked date: October 10, 2026); Gemini Personal context on Android; Ready.gov texting tip; Play Store app path to Subscriptions; Eldercare Locator (no hours published, which matches the lesson); Poison Help 24/7 in 100+ languages; Microsoft file-upload page conflict resolved; OpenAI's text-in-images tips; SBA plan, structure and licensing claims.

## Left unverified (recorded in each track's section and in "Not yet checked")

- ChatGPT lesson 3 steps: OpenAI's help center refuses the fetch tool, and Claude in Chrome wasn't connected (tried several times; the user then said to go on without it). **Next step: open https://help.openai.com/en/articles/7730893-data-controls-faq and https://help.openai.com/en/articles/8914046-temporary-chat-faq in a browser.**
- Claude's styles-to-skills page: needs a dated read, then the Claude tutor steps can get a checked date.
- No official statement found: Claude upload plans, Copilot voice on the free app, Copilot image text, Apple call screening requirements, Google Photos "Delete from device" keeping the cloud copy, iPhone Files scans as PDF.
- Refuse the fetch tool: ready.gov/plan, DOE thermostat (English address), CareerOneStop layoff page.
- Hospital discharge appeal steps for non-Medicare insurance.

## Validation

On each branch: `npm run typecheck`, `npm run lint`, `npm test` (305 passed), `npm run build` (81 guide pages prerendered). `npm run build` regenerates `public/sitemap.xml` with the build day's lastmod dates. That file was reverted on every branch and isn't in any PR, so the committed sitemap still carries older dates until someone commits a regenerated one.

## Notes for reviewers

- Checked dates follow the log's December 14 rule (oldest page copy behind a tool's steps). Two dates moved earlier as a result (Android scan: October 10; Stay safe Android: November 23). That's intended, not a regression.
- News sites appear in the log only as context and are never used as sources (Claude Learning, Apple call screening, Claude free uploads).
