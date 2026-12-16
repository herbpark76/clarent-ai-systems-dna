# Handoff: Guides Phase 1 (brief sections 3.1, 3.2, 3.5)

Date: December 15–16, 2026 (America/Chicago). Brief: `docs/guides-enhancement-brief.md`.

Lane: discovery, onboarding, search discoverability and accessibility. I didn't write lessons or edit lesson text. Other workers own content (open PRs #51–#54 touch only the verification log and track data files, so there's no overlap).

## Status

| Section | Already on main | This work | PR | Branch | Commit |
|---|---|---|---|---|---|
| 3.1 Task-first discovery | Task cards, plain-language synonym search, outcomes and minutes, no-match help, `?q=` | Typos, phrases, rarer-word weighting, exact-word tie-break, beginner answers, screen reader status, Enter → results, Show more, results above the task buttons | #55 | `claude/guides-task-search-phase1` | `9987c1b` |
| 3.2 First 5 minutes | Whole pathway at `/guides/first-5-minutes` (privacy first, choose, open, ask, photo, voice, skips, next lessons, no sign-up) | Keyboard focus after Done/Skip/Undo, step-specific button names, resume link, clear ticks, 44px buttons, photo-privacy and voice-alternative lines, logic in a tested lib | #57 | `claude/guides-first-session-phase1` | `6e64937` |
| 3.5 Discoverability and a11y | Prerendered HTML per guide URL with title, canonical, OG, Article/Course/Breadcrumb JSON-LD; sitemap | One route list for sitemap and prerender (build fails on mismatch, duplicate removed), no-JS task list on hub, no-JS breadcrumb/worked example/sources/prev-next, `<main>`, skip link, nav and text-size names, progress-strip labels, focus outline | #62 | `claude/guides-seo-a11y-phase1` | `0d5e721` |

Nothing merged and nothing pushed to main. The three PRs are independent (each branches from main), and merged together locally without conflicts (358 tests pass, build OK). Merge order doesn't matter; #55 first makes the hub's no-JS task links better, since the prerender uses the live search code.

## Files changed

**#55 (3.1):** `src/lib/guideSearch.ts`, `src/components/guides/GuideTaskSearch.tsx`, `src/data/guides/search.ts` (adds `BEGINNER_LESSONS`, rewords the scam card query; `LESSON_TAGS` untouched), `src/lib/__tests__/guideSearch.test.ts`.

**#57 (3.2):** `src/lib/firstSession.ts` (new), `src/lib/__tests__/firstSession.test.ts` (new), `src/pages/FirstFiveMinutesPage.tsx`.

**#62 (3.5):** `src/lib/guideRoutes.ts` (new), `src/lib/__tests__/guideRoutes.test.ts` (new), `scripts/load-guide-data.mjs` (new), `scripts/generate-sitemap.mjs`, `scripts/prerender-guides.mjs`, `src/components/NavBar.tsx`, `src/components/guides/TextSizeControl.tsx`, `src/index.css`, `src/pages/GuidesPage.tsx`, `GuideTrackPage.tsx`, `GuideLessonPage.tsx`, plus `id="main-content"` in `FirstFiveMinutesPage.tsx`, `PathwayPage.tsx`, `PlaybookPage.tsx`, `FamilySafetyCardPage.tsx`.

## Validation (each branch, and all three merged)

- `npm run typecheck`, `npm run lint`: clean.
- `npm test`: #55 342, #57 313, #62 313, combined 358 (main had 305).
- `npm run build`: OK; prerender writes 81 pages, matching the 81 guide URLs in the sitemap.
- Chrome 375×812 (touch) and 1280×900, via puppeteer-core in a scratch folder (not added to the repo):
  - Search: typing, status text, Enter focus, Show more, no-match, no horizontal overflow.
  - First session: button names, 44px buttons, focus after Done/Undo/finish, ticks persist, resume, clear.
  - Keyboard: skip link, menu button state, focus outline.
- axe-core at 375px on 6 guide pages:
  - Before: 1 critical (unnamed menu button), 1 serious (text-size label mismatch), 2 moderate (no main landmark, content outside landmarks).
  - After: none.
  - No-JS prerendered HTML: no WCAG A/AA violations.
- Live site (WebFetch, no JS, Dec 15):
  - Lesson pages already serve readable content with a unique title and canonical.
  - The hub lacked the task section, which #62 adds.

## Risks and open items

- **Search Console:** no access. After merge, run URL Inspection on `/guides`, a track and two lessons, and resubmit the sitemap.
- **Long descriptions:** 8 of 68 lesson "win" lines (used as meta descriptions) are over 160 characters. That's content, so I didn't change it.
- **Stale sitemap in git:** `public/sitemap.xml` in the repo is out of date. Vercel regenerates it on each build. I didn't commit it, to avoid conflicts.
- **Local preview:** `vite preview` serves the SPA shell, not `dist/guides/<path>/index.html`. Check no-JS output with a plain static server. Vercel serves the prerendered files (confirmed live).
- **Running the app locally:** it needs `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` to boot. Placeholder values are fine; content falls back to `src/data`.
- **Site-wide focus outline (#62):** it now shows on keyboard focus on non-guide pages too.
- **Search tuning (#55):** spelling correction can occasionally pick the wrong word, and the page shows what it searched for. New lessons still need `LESSON_TAGS`; tests catch missing ones.
- **New copy for content owners (#57):** two short lines, a photo-privacy reminder and the keyboard microphone key as a voice alternative. Both are general, with no vendor claims.
- **Not in this lane:** 3.3 (screenshots and video) and 3.4 (content audit) belong to other workers.

## Suggested next steps

1. Review and merge #55, #57 and #62.
2. Run Search Console checks after deploy.
3. Ask content owners to shorten the 8 long lesson descriptions.
4. A small component-test setup (jsdom plus Testing Library, free dev dependencies) would let the browser checks above run in CI. It needs approval because it adds dependencies.
