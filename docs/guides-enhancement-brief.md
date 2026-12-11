# AI Systems DNA — Practical Guides Enhancement Brief

## Instructions for Claude

Act as a senior product designer, full-stack engineer, instructional designer and AI literacy editor. Review the existing implementation before making changes. Improve the Guides experience at https://aisystems.clarenttech.com/guides in the repository https://github.com/herbpark76/clarent-ai-systems-dna.

The objective is to turn a useful collection of written tutorials into an accessible, practical learning and everyday reference platform. Preserve the existing visual identity, navigation, lesson URLs, tool preferences and completion tracking. Do not rewrite the application unnecessarily. Work in phases, test each phase, and report changes, limitations and evidence. Do not deploy or introduce paid services without approval.

## 1. Product positioning

**AI Systems DNA — The everyday owner's manual for artificial intelligence.**

Target ordinary people, not engineers. Teach people to understand AI, learn to use AI, and ultimately make AI useful in everyday life. Optimize for real outcomes rather than reading time or course completion alone.

The existing eight tracks are strong: Organize your life; Email and work; Stay safe from AI scams; Money and shopping; Home and family; Health and fitness; Learn anything; Create with AI. Retain them. Prioritize depth over adding dozens of articles.

## 2. Existing strengths and implementation context

Inspect `src/pages/GuidesPage.tsx`, `src/pages/GuideTrackPage.tsx`, `src/pages/GuideLessonPage.tsx`, `src/data/guides/`, `src/components/guides/ToolPicker.tsx` and `src/lib/guideProgress.ts`. Confirm the current implementation before modifying it.

Preserve the outcome-oriented lesson structure, copyable prompts, worked examples, good/fix/check verdicts, follow-up corrections, independent verification, privacy guidance, official help links, tool-specific instructions and progress tracking. The examples are a key differentiator: teach judgment, not just prompting. The writing lesson featuring Joan's community garden announcement is a good model for preserving a user's voice.

## 3. Phase 1 — Improve discovery, onboarding and content quality

### 3.1 Task-first guide discovery

Add a prominent section near the top of the Guides landing page: **What would you like AI to help you with today?**

Provide searchable task cards linking to existing lessons: deal with emails, understand a document, prepare for a doctor visit, save money, check for a scam, organize photos, fix something at home, learn something new. Implement deterministic keyword/synonym search initially, including phrases such as “my insurance company sent me a letter I don't understand.” Show relevant lessons, expected outcomes and duration. Preserve course browsing and featured-course navigation. Handle no matches gracefully. Do not require an AI API for this phase.

### 3.2 Your First 5 Minutes with AI

Create a standalone beginner pathway: choose an assistant; open it; ask a useful question; attach a safe sample photo; try a short voice conversation. Offer free-plan and device-specific alternatives, and a skip option for unavailable features. Introduce privacy before uploading or sharing information. Give the learner an immediate useful result and a clear next lesson. Do not require registration on AI Systems DNA.

### 3.3 Screenshots and demonstrations

Pilot annotated screenshots and optional 30–90 second demonstrations for high-friction tasks: attaching files/photos, starting voice, locating privacy settings and choosing an assistant. Use real, verified interfaces with device, plan and date labels; do not fabricate screenshots or claim a video exists when it does not. Provide alt text, captions/transcripts and text alternatives. If real assets cannot be captured, create an asset checklist and retain written steps until verified assets are available.

### 3.4 Content corrections and safety audit

- Scam guide: replace “real emergencies can wait two minutes” with advice to independently verify urgent requests and contact emergency services for immediate danger. Avoid unsupported claims that safe words stop most scams; always independently call back, even if the caller knows the word. Never collect or store the actual safe word.
- Privacy: temporary/incognito chats do not necessarily imply zero retention or confidentiality. Explain provider-specific retention and training controls; distinguish redaction from anonymity. Never imply that sensitive uploads are safe merely because a temporary mode is used.
- Children: verify provider age restrictions; distinguish an adult-operated demonstration from a child using an account. Do not suggest bypassing restrictions.
- Photos: verify backups before deletion; explain synchronized deletion, cloud versus local storage, and recovery limitations. Avoid guarantees of no data loss.
- Image generation: make text-rendering limitations model-dependent; show verified successful and unsuccessful examples rather than blanket claims.
- Health: distinguish education and appointment preparation from diagnosis or treatment; add appropriate emergency escalation and avoid delaying care. Treat medical information as sensitive.
- Finance/legal/home repair: emphasize independent checks and professional help where warranted; avoid unsafe DIY instructions and guarantees.
- Audit official source links, plan/device/country prerequisites and vendor instructions. Add per-instruction or per-tool verification dates where useful. Record evidence and mark unverified items honestly; never invent a verification date.

### 3.5 Search discoverability and accessibility

Investigate why the live page may expose little readable body content to non-JavaScript readers. This is a diagnostic concern, not proof of poor Google indexing. Evaluate existing prerendering/SSR and sitemap infrastructure before changing architecture. Ensure individual lesson URLs have unique titles/descriptions, canonical URLs, sitemap coverage, meaningful internal links and appropriate Article/Breadcrumb structured data. Verify rendered HTML and direct navigation; recommend Search Console inspection if access is unavailable.

Test mobile layouts, keyboard navigation, focus states, contrast, readable font sizes, screen-reader labels and reduced motion. Preserve existing links and progress data.

## 4. Phase 2 — Interactive learning and real demonstrations

Pilot interactive exercises in the ten most useful lessons. Suggested initial selection (adjust based on existing content and usage data): picking an assistant, asking well, privacy, inbox, photos, documents, scam calls, phishing, doctor visit preparation and product comparison.

Add a reusable practice component with fictional source evidence, an illustrative AI response, a question, answer choices, explanatory feedback and a retry option. Example: an insurance document says annual premium $2,400, deductible $5,000, due January 15. AI reports $200/month, deductible $500, correct due date. Ask which detail is wrong; explain that the deductible is $5,000 and important numbers must be checked against the original. Do not imply monthly billing is available merely because an annual cost can be divided by 12.

Provide downloadable fictional sample emails, PDFs and spreadsheets where relevant. Include actual before/after creative examples, simple scam role-play simulations, and a printable family safety card (without recording secrets). Prefer local, deterministic exercises before adding live AI coaching. Make examples clearly fictional or labeled verified demonstrations. Track practice completion separately from reading completion if appropriate.

## 5. Phase 3 — Personal AI Playbook

Build a lightweight personal library of reusable prompts and workflows. Start with local storage, using existing progress infrastructure where suitable. Allow users to save, edit, copy, categorize, remove and export prompts. Show completed lessons, saved prompts, skills practiced and suggested next lessons. Include starter workflows for weekly planning, explaining medical reports and comparing contractor quotes.

Do not store medical reports, financial documents, family safe words, passwords or other sensitive inputs by default. Explain local-device persistence and provide clear/delete controls. Do not introduce authentication or cloud sync until there is a justified need and approved privacy design. Avoid meaningless skill scores; distinguish completed practice from demonstrated mastery.

## 6. Phase 4 — Intelligent assistance (later, not initial scope)

Consider natural-language guide recommendations, personalized coaching and workflow suggestions only after validating the earlier phases. Evaluate cost, privacy, reliability, abuse prevention and accessibility before introducing model calls. Keep the free reference experience useful without AI coaching.

## 7. Track-specific improvements

| Track | Enhancement |
|---|---|
| Organize your life | First-time experience, voice demonstrations, safe photo workflows |
| Email and work | Fictional downloadable emails, documents and spreadsheets |
| Stay safe | Interactive scam simulations, printable family safety card |
| Money and shopping | Insurance comparisons, medical bills, contractor estimates |
| Home and family | Appliance troubleshooting, maintenance, pet care |
| Health and fitness | Emergency guidance, safe examples of AI limitations |
| Learn anything | Interactive quizzes, personalized study plans |
| Create with AI | Actual generated images and before/after creative examples |

## 8. Future editorial backlog

Consider these after improving existing lessons: insurance letters; contractor estimates; medical bills; helping aging parents; identifying objects from photos; understanding contracts; preparing for veterinarian appointments; appliance troubleshooting; major purchases; international travel; difficult conversations; car repair estimates; tax-season organization; selling unwanted items; starting a small business. Avoid duplicating existing lessons; extend or cross-link them where appropriate.

Create a curated **AI for Adults 60+** pathway using existing lessons, readable typography, clear instructions, voice, health literacy, family communication and scam prevention. Avoid patronizing language and assumptions about ability.

## 9. Relationship to Argolyn

AI Systems DNA can serve as an open educational resource and search-driven discovery channel. Argolyn can focus on structured practice, preparedness, security awareness and ongoing skills. Consider reusable content schemas and shared editorial standards, but do not merge products, authentication or databases as part of this project. Preserve independent product identities.

## 10. Acceptance criteria and delivery

- Existing guide URLs, navigation, prompts, tool tabs and progress continue working.
- Task search returns relevant existing lessons for representative plain-language queries, including synonyms and no-match cases.
- Beginner pathway is usable on mobile and desktop, with safe alternatives for unavailable features.
- All content corrections are applied or explicitly documented with reasons and evidence; vendor claims are sourced and verification dates truthful.
- Screenshot/video assets are genuine and accessible, or clearly listed as outstanding rather than fabricated.
- Interactive pilot exercises give correct feedback, support retries and work with keyboard and touch; fictional data is clearly labeled.
- Playbook, when implemented, supports save/edit/copy/delete/export and persists across reloads without collecting sensitive inputs by default.
- Lesson metadata, sitemap, canonical links and direct URL loading are verified; document any indexing checks requiring external access.
- Run existing tests, type checks, lint and production build; add targeted unit/browser tests for new features. Test representative iPhone/Android-sized and desktop viewports, keyboard navigation and regression journeys.
- No unapproved paid dependencies, new backend services or breaking migrations.

## 11. Execution and reporting

First inspect the repository and existing features; identify what is already implemented and avoid duplication. Present a concise gap analysis and implementation plan. Implement Phase 1 first, including the safety corrections. Keep phases 2–4 as separately scoped follow-up work unless explicitly authorized. Make small, reviewable changes and preserve existing behavior. Report changed files, user-facing changes, tests actually run and results, screenshots where available, remaining issues, decisions made and recommended next steps. Do not claim deployment, verification or test success without evidence.

## Review limitations

The originating review was based primarily on repository source, not a verified visual walkthrough of the live site. Vendor instructions, subscription requirements, links and search indexing were not independently audited in full. Treat the proposed layouts, pilot lesson selection and implementation sequencing as recommendations to validate against the current code and user needs.