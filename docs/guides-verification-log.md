# Practical guides: verification log

What was checked, against what, and when. A lesson shows "Checked against the official help page on …" only for the tool sections listed as **verified** below; everything else shows "These steps haven't been re-checked against an official help page yet."

Rules for keeping this honest:

- Only add a date when the official page was actually opened and read that day.
- "Verified" means the official page matches what the lesson says. "Partial" means the page supports part of it, or the feature varies by region, account, or rollout. "Unverified" means it hasn't been checked yet, or the page couldn't be read.
- When a menu changes, fix the lesson, update the `checked` date in the guide data, and add a row here.
- The fetch tool often returns a stored copy of a page and says when the copy was taken. From December 14, 2026, the `checked` date is the date of the page copy that was read (the oldest one, when a tool's steps rest on several pages), not the day the check was run. A page opened directly in a browser counts as that day.

## December 11, 2026 (Phase 1 audit)

### Assistant settings and privacy (Organize your life, lessons 1 and 3)

| Claim in lesson | Source | Status | Notes |
|---|---|---|---|
| ChatGPT: turn off training at Settings > Data Controls > "Improve the model for everyone" | https://help.openai.com/en/articles/7730893-data-controls-faq | Verified | |
| ChatGPT temporary chats are kept up to 30 days and aren't used for training | https://help.openai.com/en/articles/8914046-temporary-chat-faq | Verified | |
| ChatGPT custom instructions / memory steps (L1) | https://help.openai.com/en/articles/8096356 | **Unverified** | Page wouldn't load for the fetch tool. L1 ChatGPT is deliberately left without a checked date. |
| Claude: Settings > Your Claude > Instructions (older layout: Account, "Instructions for Claude") | https://support.claude.com/en/articles/10185728 | Verified | Step wording kept general because the layout is changing. |
| Claude training toggle is called "Help improve our AI models" | https://privacy.claude.com/en/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings | Verified | Lesson previously used an older name. Fixed. |
| Claude incognito chats are kept 30 days by default and not used for training | https://support.claude.com/en/articles/12260368 | Verified | |
| Gemini: Settings (Settings & help on phone) > Personal context > Add > Submit; not for under-18s; must be signed in | https://support.google.com/gemini/answer/16413516 | Verified | |
| Gemini history/training setting names; chats kept about two months even with history off | https://support.google.com/gemini/answer/13278892 | Verified | **Changed:** the lesson said 72 hours. Google changed this in Nov 2026. Fixed. |
| Copilot (new app): Settings > Personalization > Saved memories | https://support.microsoft.com/en-au/privacy/microsoft-copilot/activity-history | Verified | |
| Copilot (new app) doesn't train on prompts, responses or files | https://support.microsoft.com/en-au/privacy/microsoft-copilot/activity-history | Verified | **Changed:** the lesson told people to switch off a training toggle that only the old app has. Rewritten. The old-app toggle is kept in "If you don't see this". |
| Copilot privacy controls page | https://support.microsoft.com/privacy/microsoft-copilot/privacy-controls | Partial | Applies to the older Copilot app only. Linked as help for L1 with that caveat. |
| "Temporary/incognito chat" is more private, not secret | The OpenAI, Claude and Gemini pages above | Verified | **Changed:** several lessons said temp chats "aren't saved". Every privacy note now uses one shared, accurate line. |

### Email (Organize your life, lesson 4)

| Claim | Source | Status | Notes |
|---|---|---|---|
| Outlook Copilot needs M365 Personal/Family (subscriber) or Copilot Pro; works with Outlook.com, Gmail, Yahoo, iCloud accounts in new Outlook; not classic Outlook for Windows | https://support.microsoft.com/en-us/outlook/sharing-copilot-in-outlook | Verified | **Changed:** the lesson implied Microsoft accounts only. |
| Gmail "Help me write" and suggested replies: US only, 8 languages; summaries vary | https://support.google.com/mail/answer/16831098 | Partial | Steps match. Availability of summaries for personal accounts is inconsistent across Google pages, so the lesson says it may not appear. |

### Phone storage, photos and scanning (Organize your life, lessons 5 and 7)

| Claim | Source | Status | Notes |
|---|---|---|---|
| Google Photos "Free up space"; deleted items stay in trash 30 days | https://support.google.com/photos/answer/6128858, https://support.google.com/photos/answer/6128843 | Verified | 30 days, not 60 (fixed in an earlier round, re-confirmed). |
| iPhone Duplicates album in Photos | https://support.apple.com/102260 | Partial | The album path is confirmed. The page doesn't describe the merge screen, so the lesson keeps that step general. |
| iPhone: scan documents in Notes/Files | https://support.apple.com/108963 | Verified | Steps rewritten to match. |
| Android/Google Drive scan | https://support.google.com/a/users/answer/9308884 | Verified | Steps rewritten to match. |
| "Check the backup before you remove anything" | The Google Photos pages above | Verified | New step. Deleting from a device usually can't be undone once the trash empties. |

### Stay safe

| Claim | Source | Status | Notes |
|---|---|---|---|
| Family safe word makes voice-clone scams much harder (not "stops most") | https://consumer.ftc.gov/scams/family-emergency-scams, https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes | Verified | **Changed:** overclaim removed. Lessons now say to hang up and call back even if the caller knows the word, and to call 911 if someone may be in danger. |
| iPhone call recording: iOS 18.1+, saved in Notes | https://support.apple.com/en-us/121583 | Partial | Version and save location confirmed. Button wording and regions aren't on the page. |
| Google Phone app Scam Detection: More > Settings > Scam Detection, off by default | https://support.google.com/phoneapp/answer/15654065 | Verified | |
| Reporting: FTC, IC3 | https://reportfraud.ftc.gov/, https://www.ic3.gov/ | Verified | |

### Money, shopping, home, family, create

| Claim | Source | Status | Notes |
|---|---|---|---|
| Find subscriptions on iPhone | https://support.apple.com/en-us/118428 | Verified | |
| Find subscriptions on Google Play | https://support.google.com/googleplay/answer/7018481 | Verified | |
| Google Lens for identifying things | https://support.google.com/websearch/answer/1325808 | Verified | |
| Advertising rules (sponsored reviews) | https://www.ftc.gov/business-guidance/advertising-marketing | Verified | |
| Age rules: ChatGPT 13+ (parental permission under 18) | https://help.openai.com/en/articles/8313401-is-chatgpt-safe-for-all-ages | Verified | |
| Age rules: Copilot 13+ | https://support.microsoft.com/en-US/microsoft-copilot/microsoft-copilot-age-limits-and-parental-controls | Partial | The article covers the older app. |
| Age rules: Claude 18+; Gemini 13+ (younger via Family Link) | Provider terms/help | Partial | Stated per provider policy. Not re-read today. |
| Image tools: text in images varies by model; Claude doesn't make images | Provider help pages | Partial | Wording softened so it doesn't depend on one model version. |
| Health lessons: 911 for sudden or severe symptoms, 988 for a mental health crisis | Standard US emergency numbers | Verified | New first step in "Prepare for appointments", plus escalation lines. |

### Free plans (First 5 minutes page)

| Claim | Status | Notes |
|---|---|---|
| All four assistants have a free plan with image upload (with daily limits) | Verified (Dec 11) | Limits vary and change, so the page gives no numbers. |
| Voice: ChatGPT and Copilot apps; Claude voice in the phone app; Gemini Live in the phone app | Verified (Dec 11) | The page says voice is easiest in the phone app and offers a skip. |

## December 12, 2026

| Claim | Source | Status | Notes |
|---|---|---|---|
| EOB is not a bill; compare it with the provider's bill | https://www.cms.gov/files/document/printable-explanation-benefits-eob.pdf | Verified | New lesson: Check a medical bill |
| Surprise billing protections; good faith estimate; dispute if ≥ $400 over; help line 1-800-985-3059 | https://www.cms.gov/medical-bill-rights | Verified | New lesson: Check a medical bill |
| Internal appeal within 180 days; insurer decides in 30 days (not yet received) / 60 days (received); urgent ≤ 4 business days; external review | https://www.healthcare.gov/appeal-insurance-company-decision/internal-appeals/ | Verified | New lesson: Insurance letters |
| Licensed and insured; 3 written estimates; signed contract before work; no cash/wire; scam signs (door-to-door, leftover materials, pressure, pay up front) | https://www.consumer.ftc.gov/articles/0242-hiring-contractor, https://consumer.ftc.gov/features/pass-it-on/home-repair-scams | Verified (search excerpts) | New lesson: Hire a contractor. The full FTC article page refused the fetch tool; the claims come from FTC pages' own text in search results. |
| Cooling-Off Rule: 3 business days to cancel if signed away from the seller's place of business | https://consumer.ftc.gov/articles/how-save-money-heating-and-cooling-your-home | Verified | New lesson: Hire a contractor ("may" apply) |
| ASPCA Animal Poison Control (888) 426-4435, 24/7, fee may apply | https://www.aspca.org/pet-care/animal-poison-control | Verified | New lesson: Vet visit |
| Claude web composer shows a voice (sound-wave) button | Screenshot in Chrome, paid account | Partial | First 5 minutes now says voice is in the phone app "and on the web for many accounts". Not confirmed on a free web account. |
| Poultry safe minimum 165°F; beef/pork/veal/lamb steaks, chops and roasts 145°F with a 3-minute rest | https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/safe-temperature-chart | Verified | Used in the "Cook from what you have" practice question. |

## December 15, 2026 (night): new lesson, Compare health insurance plans by what you'd really pay

New lesson in Money and shopping (`money-and-shopping/compare-health-insurance-plans`), from the brief's section 7 ("Insurance comparisons"). It sits beside the December 12 insurance-letter and medical-bill entries so that the eight new-lesson PRs of December 15 each touch a different part of this file. Each source below was opened on December 15 (US Central time) with the fetch tool, which returns the page's text as a summary with quotes rather than the raw page. "Page copy" is the date of the stored copy the tool returned (UTC); "no date" means the tool showed none. The lesson has no per-tool step sections, so no `checked` date is shown on the site. Plans, premiums and the surgery in the worked example and practice question are made up.

| Claim in lesson | Source | Page copy | Status | Notes |
|---|---|---|---|---|
| Premium is the monthly bill even if you don't use care; out-of-pocket costs include the deductible; think about both; you pay less in network; HealthCare.gov's plan view says whether each plan covers your doctors and drugs in network; four metal categories show how you and the plan share costs and have nothing to do with quality of care | https://www.healthcare.gov/choose-a-plan/comparing-plans/ | Dec 15 | Verified | The page shows no date; it was written for 2027 enrollment. The lesson gives no enrollment dates and tells readers to get them from the source. |
| Deductible: what you spend for covered services and drugs before the plan pays anything (free preventive services excluded); copays and coinsurance are paid each time you get care; out-of-pocket maximum is the most you'll spend for covered services in a year, then the plan pays 100%; compare estimated total yearly costs, not just premiums; deductibles, copays and coinsurance can add more than the premium | https://www.healthcare.gov/choose-a-plan/your-total-costs/ | Dec 15 | Verified | |
| Bronze, Silver, Gold, Platinum share costs differently; categories have nothing to do with quality of care; income-based extra savings come only with a Silver plan | https://www.healthcare.gov/choose-a-plan/plans-categories/ | Dec 15 | Verified | The page's percentage table isn't repeated in the lesson. |
| Out-of-pocket maximum: the most you pay for covered services in a plan year; after it the plan pays 100% of covered in-network benefits; premiums, uncovered services and out-of-network care don't count toward it | https://www.healthcare.gov/glossary/out-of-pocket-maximum-limit/ | no date | Verified | The page also lists 2026 and 2027 Marketplace limits; the lesson doesn't state them because they change every year. |
| SHIPs give people with Medicare and their families free counseling to choose a plan, review coverage and understand costs; Medicare.gov links to a tool to find health and drug plans; 1-800-MEDICARE (1-800-633-4227), TTY 1-877-486-2048 | https://www.medicare.gov/talk-to-someone | no date | Verified | The page doesn't say "unbiased" and doesn't name "Plan Finder", so the lesson uses neither word. |
| "Total = 12 × premium + what you pay for care, up to the out-of-pocket maximum" | HealthCare.gov total-costs and glossary pages above | n/a | Verified (arithmetic) | The worked example's totals were recomputed: $3,720 + $9,200 = $12,920; $5,040 + $6,800 = $11,840; difference $1,080. Practice: $12,600 vs $10,800. |
| Get enrollment deadlines from HealthCare.gov, a state Marketplace, an employer or Medicare.gov; use a job-based plan's own provider directory and drug list | none | n/a | General advice | Not from a single official page. |

Still unverified in this section:

- Job-based plan rules and enrollment windows: they vary by employer and no employer-plan page was read. The lesson sends readers to their benefits office.

## December 12, 2026 (evening): outside review follow-up

An outside review (ChatGPT, Dec 12) flagged deadline, privacy and clarity issues. Each consequential finding was re-checked against the official source before changing the site.

| Finding | Source checked | Result |
|---|---|---|
| Uninsured/self-pay dispute needs the first bill dated within 120 calendar days, plus the $400 threshold | https://www.cms.gov/initiatives/your-patient-rights/medical-bill-rights/get-help/dispute-bill | Confirmed. Added to the medical bill lesson. |
| EOB may not subtract payments made directly to the provider | https://www.cms.gov/files/document/printable-explanation-benefits-eob.pdf | Confirmed. Added "already paid" to the steps, prompt and worked example. |
| Original Medicare appeal deadline | https://www.medicare.gov/providers-services/claims-appeals-complaints/appeals/original-medicare | The page says to use the date on your Medicare Summary Notice and gives no number. The site now says that; it doesn't state "120 days". |
| ChatGPT temporary chats can use existing memories when Personalized; saving turns it into a regular chat | https://help.openai.com/en/articles/8914046-temporary-chat-in-chatgpt | Confirmed. Privacy lesson updated, with how to start one. |
| Rating an answer (thumbs up/down) can make the whole conversation eligible for training even with training off | https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt (search excerpt; the page itself refused the fetch tool) | Confirmed from OpenAI's own page text. Added beside the switch. |
| Gemini Temporary chat: next to New chat on the web; personal accounts only | https://support.google.com/gemini/answer/13275745 | Confirmed. Added. |
| Google Photos "Free up space" on iPhone deletes device photos; with iCloud Photos, deletions sync everywhere | https://support.google.com/photos/answer/6128843?co=GENIE.Platform%3DiOS, https://support.apple.com/en-us/108782 | Confirmed. Warning added next to the Free up space step. |
| FTC contractor warning signs are "pay everything up front or accept only cash"; some states limit down payments | https://consumer.ftc.gov/articles/how-avoid-home-improvement-scam | Confirmed. The worked example no longer claims B "matches" two signs. |
| Cooling-Off Rule: Saturday counts; midnight of the third business day; exclusions; cancel in writing, postmarked, certified mail | https://consumer.ftc.gov/articles/buyers-remorse-ftcs-cooling-rule-may-help | Confirmed. Added as its own step. |
| After paying a scammer: contact the gift card issuer, wire service, payment app or crypto exchange used | https://consumer.ftc.gov/articles/what-do-if-you-were-scammed | Confirmed. Family safety card updated. |

## December 15, 2026 (night): new lesson, Lock down your most important accounts

New lesson in Stay safe (`stay-safe/secure-your-accounts`). The phishing lesson has one line on two-step verification; this lesson covers passwords, password managers, two-step methods, codes and updates in full, and links back to it. It's placed here, away from the other new-lesson sections and from the ends of the track tool-path sections (where the December 16 re-check PRs add theirs), so that all of these PRs merge cleanly. Each source below was opened on December 15 (US Central time) with the fetch tool, which returns the page's text as a summary with quotes rather than the raw page. "Page copy" is the date of the stored copy the tool returned (UTC); "unknown" means the tool said the copy date was unknown. The lesson names no menu in a specific app, so no `checked` date is shown on the site. The password and messages in the worked example and practice question are made up.

| Claim in lesson | Source | Page copy | Status | Notes |
|---|---|---|---|---|
| Strong password: at least 16 characters, random (mixed-case letters, numbers and symbols, or a passphrase of 5 to 7 random words), unique (one account only); a good password manager creates, stores and fills in passwords so you remember one | https://www.cisa.gov/secure-our-world/require-strong-passwords | unknown | Verified | The address https://www.cisa.gov/secure-our-world/use-strong-passwords failed for the fetch tool; this is the page that loaded. The page doesn't mention passkeys, so the lesson doesn't either (the search tags include "passkey" only so people searching for it land here). The page shows no date. |
| Turn on MFA for every account that offers it; Settings may be called Account Settings, Settings & Privacy or similar; the option may be called two-factor authentication, two-step authentication or similar | https://www.cisa.gov/secure-our-world/turn-mfa | unknown | Verified | The page is part of the Secure Our World campaign on cisa.gov; the lesson attributes it to CISA's Secure Our World guidance. |
| Turn on automatic updates; install all updates, especially web browsers and antivirus; install critical updates as soon as possible rather than "Remind me later" | https://www.cisa.gov/secure-our-world/update-software | unknown | Verified | The page doesn't cover fake update pop-ups, so the lesson doesn't. |
| Start with the most sensitive accounts (bank, credit cards, email, social media, tax filing sites, payment apps), then others such as shopping; security key strongest, then authenticator app (code or push), text or email codes better than nothing; SIM swap risk; don't share a verification code with someone if you didn't contact them first | https://consumer.ftc.gov/articles/use-two-factor-authentication-protect-your-accounts | Dec 14 | Verified | Page last modified October 11, 2024. |
| Avoid common phrases, song lyrics or movie quotes; choose a reputable password manager by reading expert reviews and give it a strong password; avoid security questions with answers that are easy to find; if needed, use random, long answers that are unique to the site | https://consumer.ftc.gov/articles/password-checklist | Dec 15 | Verified | Page last modified May 8, 2026. The FTC page says "at least 15 characters"; the lesson uses CISA's 16, the stricter figure. |
| Contact the company using a number or website you know is real | https://consumer.ftc.gov/articles/how-recognize-and-report-spam-text-messages | not re-read | Verified earlier | Confirmed December 12 (see that section). Not re-read today. |
| Keep security answers in a password manager; don't ask an assistant to invent or check a password; a notes app isn't a password manager | none | n/a | General advice | Not from an official page. |

Still unverified in this section:

- Passkeys: no official U.S. government page about them was read, so the lesson doesn't describe them.

## December 12, 2026 (night): re-review follow-up

A second ChatGPT review confirmed 8 of last round's 11 fixes and found 3 partly fixed; the gaps were in quizzes and reusable prompts that hadn't been updated. Re-checked:

| Finding | Source | Result |
|---|---|---|
| Cooling-Off Rule excludes repair or maintenance visits you requested (extra work sold beyond the request is covered); Monday→Thursday holds only in a week with no federal holiday | https://consumer.ftc.gov/articles/buyers-remorse-ftcs-cooling-rule-may-help | Confirmed. The contractor lesson now says "check whether you can cancel" and lists the exclusions. |
| Contact a company using a number or website you know is real, not one in the message | https://consumer.ftc.gov/articles/how-recognize-and-report-spam-text-messages | Confirmed. The prepare-a-document lesson no longer says to call the number printed on the letter. |
| iCloud exception applies to Delete from device too | https://support.apple.com/en-us/108782 | Confirmed. The photo lesson intro, steps, practice and try-it now carry the exception. |
| EOB may not subtract direct payments: the quiz answer must subtract them | CMS EOB guide (above) | Quiz answer updated. |

## December 14, 2026 (tool-path re-check): ChatGPT custom instructions and memory (Organize your life, lesson 1)

OpenAI's help center refuses the fetch tool (the reason this item was left open on December 11). Both pages were opened directly in Chrome on December 14 and read in full.

| Instruction in lesson | Official page | Page copy | Status | Notes |
|---|---|---|---|---|
| "Open Settings, then Personalization (on the phone app it may say Customize ChatGPT)" | https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions | Live (page says "Updated: 14 hours ago") | Verified | Web and desktop: Settings > Personalization. iOS and Android: Settings > Customize ChatGPT. |
| "Make sure 'Enable customization' is on, then fill in the custom instructions" | same page | Live | **Corrected** | That switch is the phone-app step. On web and desktop the page now says: under Custom instructions, select ChatGPT; if prompted, select Enable custom instructions; enter text in ChatGPT instructions; Save. Step split by device. |
| "Memory is in the same place" | https://help.openai.com/en/articles/8590148-memory-faq (title: Memory in ChatGPT; "Updated: 13 days ago") | Live | **Corrected** | The page gives one path: Settings > Personalization > Memory. On the phone that is not where custom instructions are, so the step now gives the Memory path on its own. |
| "you can review or delete what it saved" | same page | Live | Verified | Correcting, deleting, "Don't mention this again" and turning Memory off are all described. Available controls "can vary by plan, region, platform, and workspace settings". |
| Don't see this option: "Older apps put custom instructions directly in the Settings menu" | both pages | Live | **Replaced** | Not on either page. Replaced with two things the pages do say: memory controls vary (examples named on the page: Reference saved memories, Reference chat history), and the custom-instruction limit is 1,500 characters on Free and Go, 5,000 on paid plans. |

Date set in `organizeYourLife.ts`: ChatGPT December 14, 2026 (lesson 1, "Where to save your 'about me'"). The Claude, Gemini and Copilot dates in that section stay at December 11; they were not re-read today.

Help link updated to the page's current address; "OpenAI: Memory in ChatGPT" added to the lesson's sources.

Still unverified here: nothing for ChatGPT. The page warns that memory controls differ by account, so a reader may see fewer switches than the lesson names.

## December 15, 2026 (tool-path re-check): Organize your life, remaining lessons

The rest of Organize your life, which wasn't part of the December 14 pass (only lesson 1's ChatGPT steps were). Each page below was opened on December 15 with the fetch tool, which returns the page's text as a summary with quotes rather than the raw page. Where the tool served a stored copy, its date is given. OpenAI pages weren't re-read (the fetch tool can't open them and no browser was connected), so the ChatGPT dates stay as they were. A checked date was moved to December 15 only when every step for that tool or phone was confirmed.

| Claim in lesson | Source | Copy read | Status | Notes |
|---|---|---|---|---|
| Claude: Settings, Your Claude, Instructions; older layout under Account, "Instructions for Claude" (Pick your assistant) | https://support.claude.com/en/articles/10185728 | No date given | Verified | The old notFound line said "Profile (or Account)" and "personal preferences"; it now says Account, as the page does. |
| Claude memory: "Generate memory from chats" in Settings, Your Claude (older layout: Settings, Memory); Manage next to Your memory to view, edit or delete | https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context | No date given | Verified | Replaces the vaguer "has its own setting in Settings". Memory is on by default on Free, Pro, Max and Ultra. The page says Claude Mobile uses Settings, Capabilities for the switch; the lesson doesn't give phone steps. Claude checked date: December 15. |
| Gemini Personal context: Settings, Personal context (or gemini.google.com/saved-info), Add, Submit; not for under-18s; must be signed in | https://support.google.com/gemini/answer/16413516 | Stored copy, Dec 13 | Verified (computer) | The page gives computer steps only, so the "(Settings & help on the phone)" note is replaced with the computer path. |
| Gemini past chats: Settings (phone: Menu, profile picture), Personal Intelligence, Memory; 18+, personal account, rolling out to the app | https://support.google.com/gemini/answer/16598469 | Stored copy, Dec 9 | Verified | The lesson said "in the same area" as Personal context; Google puts it under Personal Intelligence. The page also says Keep Activity must be on, while Google's activity page (below) calls that setting Gemini History. Gemini checked date: December 15. |
| Copilot: Settings, Personalization, Saved memories; Manage to review or delete; turning it off keeps existing memories | https://support.microsoft.com/privacy/microsoft-copilot/privacy-controls | Stored copy, Dec 15 | Verified | Applies to the updated app (August 18, 2026). The page says Copilot saves memories from chats on its own and doesn't describe a "Remember that…" command or "What do you know about me?", so those two steps are replaced with the Manage step. Copilot checked date: December 15. |
| Claude training: Settings, Privacy, "Help improve our AI models" (web and phone) | https://privacy.claude.com/en/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings | Stored copy, Dec 14 | Verified | Off means new chats aren't used for training; data already used isn't removed. |
| "Incognito chats are not used for training" | https://support.claude.com/en/articles/12260368 | No date given | Verified | The page states it without tying it to the setting, so the lesson's "even when this is on" is the plain reading. Incognito chats are kept 30 days by default and aren't saved to history or memory. |
| Gemini training: Settings, Gemini History, uncheck "Chat content including text & uploads", Turn off; chats kept about two months with history off | https://support.google.com/gemini/answer/13278892 | Stored copy, Dec 13 | Verified | The lesson's "Help train generative AI models with" wording isn't on the page, and the checkbox label now ends "uploads". The page's heading still says "attachments". The fallback now says to turn off history in Gemini History; the page doesn't mention Keep Activity, so the lesson notes that some Google pages still use that name. |
| Copilot training: the updated app doesn't train foundation models on prompts, responses or files | https://support.microsoft.com/en-au/privacy/microsoft-copilot/activity-history | Stored copy, Dec 13 | Verified | |
| Gmail: AI Overview thread summaries, Suggested Replies, Help me write; free personal accounts: Help me write and Suggested Replies US only, summaries worldwide, English plus seven languages, web, iOS and Android; AI Inbox for Google AI Plus, Pro, Ultra in US English | https://support.google.com/mail/answer/16831098 | Stored copy, Dec 13 | Verified | The requires line now says summaries are listed worldwide, replacing "its own page is inconsistent". AI Inbox is described as "top priorities and topics to catch up on", replacing "to-dos like bills and appointments". |
| Gmail Help me write: Compose or reply, prompt bar at the bottom (or the Help me write icon), Create | https://support.google.com/mail/answer/13955415 | Stored copy, Dec 7 | Verified (computer) | "Pencil with a sparkle" wasn't on the page and is removed. The page gives no phone steps. Gmail checked date: December 15. |
| Outlook Copilot: Microsoft 365 Personal, Family (owner only), Premium or Pro; works for Gmail, Yahoo, iCloud accounts in Outlook; not in classic Outlook for Windows | https://support.microsoft.com/en-us/outlook/sharing-copilot-in-outlook | Stored copy, Dec 15 | Partial | The page doesn't list Copilot Pro, so the requires line now names Premium and Pro instead. Button names (Summary by Copilot, Draft with Copilot) aren't on the page, so Outlook still has no checked date. |
| iPhone Duplicates: Collections, Utilities, Duplicates; iOS 16 or later; no album means none found | https://support.apple.com/102260 | Stored copy, Dec 13 | Verified | |
| iPhone Merge: tap Merge, then Merge [number] Items | https://support.apple.com/guide/iphone/merge-duplicate-photos-and-videos-iph1978d9c23/ios (read in search results) | Search result text | Verified | "Photos keeps the best version and combines the details" wasn't on either Apple page read and is removed. |
| iPhone full-sentence search needs Apple Intelligence: iPhone 15 Pro, 15 Pro Max, or iPhone 16 or later | https://support.apple.com/guide/iphone/search-for-photos-and-videos-iph392d77d5f/ios (read in search results) | Search result text | Verified | |
| iPhone Optimize Storage path and iOS 26 difference; deleting with iCloud Photos on deletes everywhere; keep separate backups | https://support.apple.com/en-us/108782 | Stored copy, Dec 14 | Verified | Naming people and pets (step 2) wasn't re-read, so the iPhone section stays undated. |
| Google Photos Free up space (Android): profile photo or initial, "Free up space on this device"; removes only backed-up device copies | https://support.google.com/photos/answer/6128843 | Stored copy, Dec 8 | Verified | |
| Google Photos "Delete from device" keeps the Google Photos copy; trash deletes everywhere | https://support.google.com/photos/answer/6128858?co=GENIE.Platform%3DAndroid | Stored copy, Sep 25 | Partial | The copy read confirms More, then Delete from device, and that trash removes items from every device with backup on. It doesn't say outright that the Google Photos copy stays. The iCloud warning for iPhone users isn't on this Android page. Android checked date stays December 11. |
| Ask Photos: 18+, launched location, Face Groups and location estimates on; opt in from Search | https://support.google.com/photos/answer/15318661 | Stored copy, Nov 29; requirements also read in search results | Verified | Replaces "personal Google account … mobile app only", which the page doesn't say. |
| iPhone scanning in Files and Notes (More or Attachment, Scan Documents, Auto mode, Keep Scan, Done, Save) | https://support.apple.com/108963 | Stored copy, Dec 15 | Partial | Steps match. The page doesn't say scans are saved as PDF, so the iPhone checked date stays December 11. |
| Drive scanning (Android): Camera at bottom right, Done, file name, .pdf or .jpg, Location, Save | https://support.google.com/a/users/answer/9308884 | Stored copy, Oct 10 | Partial | Steps match. The page doesn't say Drive search finds text in scans, so the Android checked date stays December 11. |
| iPhone call recording: More, then Call Recording; both people hear a notice; Notes, Call Recordings folder; Summary with Apple Intelligence (iPhone 15 Pro or later); not available in many countries, including the EU | https://support.apple.com/guide/iphone/record-and-transcribe-a-call-iph57c6590e9/ios | Stored copy, Dec 15 | Verified | The lesson said "the record button on the call screen" and "everyone on the call"; both now follow Apple's wording. The short Apple article (121583) has no steps, so the help link points to the User Guide page. |
| Notes audio recording: Attachment button, Record Audio; transcript in the note | https://support.apple.com/guide/iphone/record-and-transcribe-audio-iphbe11247b5/ios, https://support.apple.com/en-us/118442 (both read in search results) | Search result text | Verified | iPhone checked date for the meetings lesson: December 15. |
| Google Meet "Take notes for me": needs an eligible Google Workspace edition or Google AI plan | https://support.google.com/meet/answer/14754931 | Read in search results | Verified | **Replaces the Google blog post** as the source. The page doesn't name which Google AI plans, so the table says "eligible Google AI plans" instead of "Pro and Ultra". |
| Zoom: free Workplace Basic includes summaries for 3 hosted meetings a month; paid plans unlimited | https://zoom.com/en/products/ai-assistant/features/ai-note-taking/features/ai-meeting-summary | No date given | Verified | The table said "not the free plan"; that's no longer accurate. This is a Zoom product page, not a help article; no Zoom help article was found that gives the number. |
| Teams intelligent recap needs a Microsoft Copilot or Teams Premium license | https://support.microsoft.com/en-us/teams/meetings/meeting-recap-app-teams | Read in search results | Verified | The table's "Copilot recap" and "Microsoft 365 Copilot" are now "Intelligent recap" and "Microsoft Copilot or Teams Premium license". |

Read and found no tool-specific menu path: How to ask for what you want, Get a letter or bill ready to ask AI about, From brain dump to weekly plan, Spend less time on household admin, Build your 5-minute daily routine.

Still unverified in this track:

- ChatGPT training and memory steps in lesson 3 (OpenAI's help center needs a browser).
- Outlook's Copilot button names.
- Naming people and pets in iPhone Photos (not re-read).
- That Google Photos' "Delete from device" keeps the cloud copy, and the iCloud warning for iPhone users (the Android page read doesn't say either).
- That iPhone scans save as PDF, and that Drive search finds text in scans.
- Gemini Personal context steps on the phone.

## December 15, 2026 (evening): Organize your life, open items and safety audit

Works through the "Still unverified" list above and audits the household emergency plan lesson (added December 15) against brief section 3.4. Pages were opened on the evening of December 15 (US Central) with the fetch tool, which returns a summary with quotes. "Stored copy" dates are the tool's, in UTC; "no date" means the tool showed none. Claude in Chrome was not connected (tried several times), so no help center was opened in a browser.

| Open item | Source | Copy read | Result | What changed |
|---|---|---|---|---|
| ChatGPT training and Temporary Chat steps (lesson 3) | https://help.openai.com/en/articles/7730893-data-controls-faq, https://help.openai.com/en/articles/8914046-temporary-chat-faq | Stored copies, date unknown | Still unverified | The tool served old copies with no date. The Temporary Chat copy still describes the feature as rolling out "this week" and doesn't mention Personalized or Unpersonalized, so it predates the December 12 live reading and can't confirm or contradict it. The data-controls copy matches the web path (profile icon, Settings, Data Controls, "Improve the model for everyone") but gives older phone paths (iOS: three dots; Android: three lines). Nothing changed; the ChatGPT checked date stays December 11. Needs a browser. |
| Outlook Copilot button names (Tame your inbox) | https://support.microsoft.com/en-us/outlook/welcome-to-copilot-in-outlook | No date (page metadata: updated November 26, 2026) | **Corrected** | Summary: "Summary by Copilot" box at the top of the thread in new Outlook, Summarize in classic Outlook (matched). Drafting: the page describes a new message, Copilot icon in the toolbar, then Draft (new Outlook) or Draft with Copilot (classic), then Generate. The lesson said to start a reply and choose Draft with Copilot; it now follows the page. The page doesn't describe drafting a reply, so the lesson no longer does. Help link now points to this page; the plans page moved to the lesson's sources. Outlook checked date: December 15, 2026 (the plans page copy is also December 15). |
| Naming people and pets in iPhone Photos (Find photos faster) | https://support.apple.com/en-us/108795 | Stored copy, Dec 14 (page published January 16, 2026) | Verified | Collections, People & Pets, tap the thumbnail, Name This Person (or Name This Pet from a photo), Done. Step now names the buttons. Every iPhone step in the section is now confirmed, so the iPhone checked date is set to December 13, 2026, the oldest copy behind it (Duplicates page, 102260). Apple page added to sources. |
| Google Photos "Delete from device" keeps the cloud copy; iCloud warning for iPhone users | https://support.google.com/photos/answer/6128858?co=GENIE.Platform%3DiOS | No date | Still partial | The iPhone version gives the same steps (More, Delete from device) but, like the Android copy, doesn't say the Google Photos copy stays, and never mentions iCloud. The iCloud warning rests on Apple's page (108782: deleting with iCloud Photos on deletes everywhere). No change; Android checked date stays December 11. |
| iPhone scans save as PDF (Get your documents in order) | https://support.apple.com/guide/iphone/scan-text-and-documents-iphd81075862/ios | Stored copy, Dec 14 | Still unverified | That page is about Preview ("create a PDF by scanning"), not Notes or Files. Only news sites (Macworld, MacRumors) say Files scans save as PDF. No change; iPhone checked date stays December 11. |
| Drive search finds text in scans | https://support.google.com/a/users/answer/9308649 | Stored copy, Nov 21 | Verified (Workspace guide) | "Search for text in PDFs and images you've stored in Google Drive", including scanned documents. This is the Google Workspace Learning Center, the same audience as the scanning page the lesson already cites. Step reworded to attribute it ("Google says…"), page added to sources. With every Android step now confirmed, the Android checked date is set to October 10, 2026, the oldest copy behind it (the scanning page). |
| Gemini Personal context on the phone (Pick your assistant) | https://support.google.com/gemini/answer/16413516?co=GENIE.Platform%3DAndroid | No date | Verified (Android) | Android app: Menu, profile picture or initial, Personal context, Add, Submit. Added to step 1. The iPhone tab showed no steps, so the lesson gives none for iPhone. Gemini checked date stays December 15. |
| ready.gov/plan (household emergency plan) | https://www.ready.gov/plan | n/a | Still unverified | Failed at the site again. |
| "A short text may get through when a call won't" | https://ready.gov/kids/make-a-plan; https://www.fcc.gov/fcc-fema-emergency-tips (search excerpt; the FCC page and its consumer guide failed at the site) | Stored copy, date unknown (page last updated June 9, 2023) | Verified | The Ready.gov family page, already the lesson's source, says "Text, don't talk": phone lines may be tied up and texting leaves them open for emergency workers. It also suggests meeting places in the house, the neighborhood and outside town, which closes the December 15 note that this rested on a search excerpt. The FCC excerpt says texts may go through when calls may not, and to keep calls brief. The lesson already says to call 911 for life-threatening emergencies. No text change. |

Brief 3.4 audit, Make a household emergency plan: meets it. Generator advice follows CPSC (outdoors, 20 feet, never in a garage, never refuel while running); CO and smoke alarms with monthly tests; 911 for life-threatening emergencies; local evacuation routes left to local officials; no documents or ID numbers in the chat; the privacy line says temporary chats aren't zero retention; the worked example catches an unsafe generator answer, candles and a water-math error. No change.

Still unverified in this track:

- ChatGPT training and Temporary Chat steps in lesson 3 (needs a browser; the fetch tool only has undated, older copies).
- That Google Photos' "Delete from device" keeps the cloud copy (not stated on either version of Google's page).
- That iPhone Files scans save as PDF (no Apple page found that says so).
- https://www.ready.gov/plan (fails at the site).

## December 14, 2026 (tool-path re-check): Email and work

How to read the dates in this section: the fetch tool often returns a stored copy of a help page and says when that copy was taken. The "Page copy" column is that date (UTC). "Live" means the page was opened directly on December 14 (OpenAI's help center refuses the fetch tool, so those pages were opened in Chrome). This track has no per-tool step sections, so no `checked` dates are shown on the site; the evidence is recorded here.

| Instruction in lesson | Official page | Page copy | Status | Notes |
|---|---|---|---|---|
| Spreadsheets: "Copilot in Excel needs Microsoft 365 Premium, or a Personal or Family plan with AI credits" | https://support.microsoft.com/en-us/excel/copilot/frequently-asked-questions-about-copilot-in-excel | Dec 14 | Verified | The page also lists commercial Copilot and eligible business subscriptions; "or a work account with Copilot" added. |
| Spreadsheets: "Look for the Copilot ... button in the toolbar" (Excel) | https://support.microsoft.com/en-us/office/foundations-experiences/copilot-dab/the-copilot-dynamic-action-button-in-word-excel-and-powerpoint | Dec 14 | **Corrected** | Since mid-2026 the Copilot button sits in a corner of the document on Windows, Mac and web; right-click > Move to ribbon puts it back. Step rewritten. |
| Spreadsheets: "Gemini in Google Sheets comes with Google's paid AI plans and many work accounts" | https://support.google.com/docs/answer/14356410 | Live | Verified | "Requires an eligible Google Workspace or Google AI plan." |
| Spreadsheets: "Look for the ... Gemini button in the toolbar" (Sheets) | same page | Live | **Corrected** | "At the top right, click Ask Gemini." Step now names the button. |
| Long documents: "All four assistants accept PDFs and documents" (ChatGPT) | https://help.openai.com/en/articles/8555545-file-uploads-faq | Live | Verified | Document uploads on Free and paid plans; + > Add photos & files; PDF and DOCX listed. |
| Same claim (Claude) | https://support.claude.com/en/articles/8241126-upload-files-to-claude | Live | Verified | PDF, DOCX, TXT and more; PDFs up to 1,000 pages. The page doesn't say which plans. |
| Same claim (Gemini) | https://support.google.com/gemini/answer/14903178 | Dec 13 | Verified | Add files > Upload files; documents and spreadsheets; must be signed in. The page says "most file types" without naming PDF. |
| Same claim (Copilot) | https://support.microsoft.com/en-us/microsoft-365-copilot/file-upload-in-microsoft-copilot | Dec 14 | Partial | PDF and Word formats are listed, but the page covers work or school accounts and Microsoft 365 Personal, Family and Premium. It doesn't cover the free Copilot. The step now says limits differ by plan and tells readers to paste the text if a file is refused. |

Read and found no tool-specific menu path: Write clearer emails ("your assistant's personal instructions" points to the Organize your life lesson, checked separately), Prepare for meetings and Job search ("voice mode", no menu named; the voice buttons are checked in the Learn anything section).

Sources added: four official file-upload pages on the long-documents lesson; Microsoft's Copilot button page and Google's Sheets page on the spreadsheets lesson.

Still unverified in this track:

- Whether the free Copilot accepts document uploads (Microsoft's page doesn't cover it).
- Which Claude plans can upload files (the page doesn't say).

## December 15, 2026 (evening): Email and work, open items and safety audit

Works through this track's open items (above and in the December 15 open-items section) and audits Get organized after a job loss (added December 15) against brief section 3.4. Pages were opened on the evening of December 15 (US Central) with the fetch tool; "stored copy" dates are the tool's, in UTC.

| Open item | Source | Copy read | Result | What changed |
|---|---|---|---|---|
| Which Claude plans can upload files (Get through long documents) | https://support.claude.com/en/articles/8241126-upload-files-to-claude; https://support.claude.com/en/articles/8602283-about-free-claude-usage (search excerpt) | No date ("Updated over a week ago") | Still unverified | The upload page names no plans except an Enterprise size rule ("your limit may be 30MB or lower" if the organization checks uploads). The free-usage article excerpt is about session limits only. Free-plan uploads are stated only by news sites (Engadget, TechRadar), which the log doesn't count. The lesson already says limits differ by plan; no change. |
| Microsoft's file-upload topic: snippet and stored copy disagreed | https://support.microsoft.com/en-us/topic/file-upload-in-microsoft-copilot-8b7bf432-9576-4b16-9dee-6c19a4169e62 | Stored copy, Dec 15 (page metadata: updated November 10, 2026) | Resolved | A fresh copy agrees with the earlier stored copy: the page covers Copilot for work or school and Copilot in Microsoft 365 Personal, Family, Premium and Pro, gives no file counts or sizes, and sends free-app users to a separate article. The 20-file / 50 MB snippet isn't on the current page. The lesson gives no Copilot numbers; no change. |
| CareerOneStop "Recover after a layoff" | https://www.careeronestop.org/ResourcesFor/WorkersLaidOff/recover-after-a-layoff.aspx | n/a | Still unverified | Refused the fetch tool again (robots). The lesson keeps using the Unemployment Benefits Finder help page. |

Brief 3.4 audit, Get organized after a job loss:

| Finding | Change | Source |
|---|---|---|
| The lesson listed the final paycheck as a date to track but never said its timing depends on state law, or where to turn if it doesn't arrive. | Added to the first step: federal law doesn't require immediate payment, some states do; if the regular payday has passed unpaid, contact the state labor department or the Wage and Hour Division. Source added. | https://www.dol.gov/general/topic/wages/lastpaycheck (no date given): "Employers are not required by federal law to give former employees their final paycheck immediately"; "Some states, however, may require immediate payment." |
| "A site that asks for [a fee] is a scam" went one step past CareerOneStop's statement that no official program charges a fee. | Now: "a site that asks for one isn't your state's official site." | CareerOneStop help page (December 15 row above) |
| Everything else meets 3.4: deadlines checked against the notice, state site and HealthCare.gov; the worked example catches wrong COBRA and Marketplace windows and a false "not taxed" claim; 988 and 911; no investment or tax advice in the budget prompt; no logins or SSNs in the chat. | None | |

Still unverified in this track:

- Which Claude plans can upload files (no official page names plans).
- CareerOneStop's "Recover after a layoff" page (refuses the fetch tool).

## December 14, 2026 (tool-path re-check): Money and shopping

How to read the dates in this section: the fetch tool often returns a stored copy of a help page and says when that copy was taken. The "Page copy" column is that date (UTC). This track has no per-tool step sections, so no `checked` dates are shown on the site; the evidence is recorded here.

| Instruction in lesson | Official page | Page copy | Status | Notes |
|---|---|---|---|---|
| Subscriptions lesson: "On iPhone: Settings, your name, Subscriptions" | https://support.apple.com/en-us/118428 | Dec 14 | Verified | Matches Apple's steps 1 and 2. Page published September 29, 2026. |
| Subscriptions lesson: "On Android: Google Play Store, your profile picture, Payments & subscriptions" | https://support.google.com/googleplay/answer/7018481 | Dec 13 | **Corrected** | The page no longer gives that path. Every Android step starts with "go to subscriptions in Google Play", a link to play.google.com/store/account/subscriptions. The lesson now leads with that address and keeps the Play Store app path only as a hedged fallback ("usually"), because it isn't on the page. |
| Same page: Settings > Google > Manage your Google Account > Payments & subscriptions | same page | Dec 13, Dec 7 | Unverified | One copy of the page showed a "Find a subscription" section with this path; two other copies (US and UK English) had no such section. Not added to the lesson. |

Read and found no tool-specific menu path: Build a simple budget, Compare products, Understand financial paperwork, Plan a savings goal, Check a medical bill, Insurance letters. "If your assistant has web search turned on" (Compare products) names no menu. The shared temporary-chat privacy line in these lessons was verified on December 11 and 12 and wasn't re-read today.

Still unverified in this track:

- The Play Store app path to subscriptions (profile picture > Payments & subscriptions): not on Google's help page today.
- "Most bank apps can export a month of transactions as a spreadsheet (CSV)": general, varies by bank, no single official page.

## December 15, 2026 (evening): Money and shopping, open items and safety audit

Works through this track's open items (above, in the December 15 open-items section, and the DOE address from the energy-bill lesson) and audits Understand your energy bill and lower it (added December 15) against brief section 3.4. Pages were opened on the evening of December 15 (US Central) with the fetch tool or read in search results, as noted.

| Open item | Source | Copy read | Result | What changed |
|---|---|---|---|---|
| The Subscriptions item inside the Play Store app's Payments & subscriptions menu (Find and cut forgotten subscriptions) | https://support.google.com/googleplay/answer/7018481 (read in search results) | Search result text | Verified | Google's own page text, in its "Restart or resubscribe" steps: open the Google Play app, tap your Profile icon at the top right, tap Payments & subscriptions, then Subscriptions. The fetch tool's copies on December 14 and 15 showed only the play.google.com link, so this rests on Google's wording in a search excerpt. The step now gives the full app path without "usually"; the web address stays first. |
| Settings > Google > Manage your Google Account > Payments & subscriptions | same page (search excerpt, "Find a subscription") | Search result text | Still not added | A search excerpt shows a "Find a subscription" section starting from the Settings app, but cuts off after "Manage your Google Account". The lesson doesn't need a third route. |
| "Most bank apps can export a month of transactions as a spreadsheet (CSV)" (Build a simple budget) | none | n/a | **Reworded** | No official page covers every bank, so the claim is now "Many banks let you download a month of transactions as a spreadsheet (CSV file)…; if yours doesn't, copy the list from your statement." General advice, not attributed. |
| DOE thermostat page at its English address (energy-bill lesson) | https://www.energy.gov/energysaver/thermostats | n/a | Still unverified | Failed at the site again. The lesson keeps linking the Spanish-locale address whose English text was read on December 15. |

Brief 3.4 audit, Understand your energy bill and lower it: meets it. The worked example's arithmetic checks out (410 kWh more, about 41%, about $58 at $0.142); the heat-pump caution and the "as much as 10%" wording follow DOE; space heaters follow CPSC; assistance and shutoff rules are left to the state and the utility; the utility-scam advice follows the FTC; savings estimates are called guesses and checked against later bills; no account numbers in the chat. No change.

Still unverified in this track:

- DOE's thermostat page at its English address (refuses the fetch tool; content read at the Spanish-locale address).

## December 14, 2026 (tool-path re-check): Home and family

How to read the dates in this section: the fetch tool often returns a stored copy of a help page and says when that copy was taken. The "Page copy" column is that date (UTC). "Live" means the page was opened directly on December 14 (OpenAI's help center refuses the fetch tool, so those pages were opened in Chrome). This track has no per-tool step sections, so no `checked` dates are shown on the site; the evidence is recorded here.

| Instruction in lesson | Official page | Page copy | Status | Notes |
|---|---|---|---|---|
| Homework lesson: "ChatGPT has Study mode (the + menu, then Study and learn)" | https://help.openai.com/en/articles/11780217-using-study-mode-in-chatgpt | Live | **Corrected** | The page says: type @study and select Study, or select + and search for Study; chatgpt.com/studymode on the web. Step rewritten. |
| Homework lesson: "Gemini has Guided Learning (under Tools in the message box)" | https://support.google.com/gemini/answer/16448384 (Computer and Android versions) | Dec 5, Dec 6 | **Corrected** | Add files > Guided Learning; on a computer, Add files > More tools > Guided Learning. |
| Homework lesson: "Claude offers a learning mode" | https://www.anthropic.com/news/introducing-claude-for-education | Dec 14 | **Corrected** | Anthropic describes learning mode as part of Claude for Education. No help page describes one for personal accounts. The step now says so and points to the tutor prompt. |
| Age rule: ChatGPT 13+, parental consent under 18 | https://help.openai.com/en/articles/8313401-is-chatgpt-safe-for-all-ages | Live | Verified | Also on the page: for children under 13 in education settings, an adult must run the interaction. The lesson already says to operate the account yourself. |
| Age rule: Gemini 13+ on a teen's own account | https://support.google.com/gemini/answer/13278668 | Dec 9 | Verified | 13 (or the applicable age in your country) for personal and school accounts; 18 for work accounts. |
| Age rule: Gemini under 13 only if a parent turns it on through Family Link | https://support.google.com/families/answer/16109150 | Dec 1 | Verified | "A parent must enable access" for a supervised account. |
| Age rule: Copilot 13+ | https://support.microsoft.com/en-US/microsoft-copilot/microsoft-copilot-age-limits-and-parental-controls | Live | Partial | 13, or higher in some countries (added to the lesson). The article says it applies to the older Copilot app and points new-app users to a privacy overview; an age article for the new app wasn't looked for today. |
| Age rule: Claude 18+ | https://support.claude.com/en/articles/8114491-get-started-with-claude | Live | Verified | "You must be at least 18 years old to use our services." Replaces the December 11 "not re-read today" note. |

Sources added to the homework lesson: Google (two pages), Claude, OpenAI study mode, Gemini learning tools.

Read and found no tool-specific menu path: Plan a trip, Cook from what you have, Troubleshoot things around the house, Family schedule, Hire a contractor, Prepare for a vet visit.

Still unverified in this track:

- Copilot's age rule for the new app (the only Microsoft article covers the older app).
- "A photo of the fridge works with most assistants" is general, with no menu path; image upload was checked for the First 5 minutes page on December 11, not again today.

## December 15, 2026 (evening): Home and family, open items and safety audit

Works through this track's open items (above, in the move/party section and the backlog notes) and audits Plan a move and Plan a party or family gathering (both added December 15) against brief section 3.4. Pages were opened on the evening of December 15 (US Central) with the fetch tool; "stored copy" dates are the tool's, in UTC.

| Open item | Source | Copy read | Result | What changed |
|---|---|---|---|---|
| Whether USPS warns about look-alike change-of-address sites (Plan a move) | https://faq.usps.com/articles/Knowledge/Change-of-Address-The-Basics | No date | Verified | USPS: "There are third party websites that will charge you fees of $40.00 or more to submit your change of address." The page also confirms the $1.25 online fee and says to use USPS.com for all change-of-address activities. The "start from usps.com" line is now attributed to USPS's warning, and the page is added to sources. |
| In-state moving rules (Plan a move) | https://www.fmcsa.dot.gov/consumer-protection/protect-your-move/who-regulates-local-movers | Stored copy, Nov 23 (page last updated October 26, 2023) | Verified | FMCSA: for a move within the same state, check with your state, county or local consumer affairs agency or state moving association; each state has its own rules. The lesson's unsourced "your state's consumer protection office" now follows FMCSA's wording, with the page added to sources. (USA.gov's state consumer office directory, https://www.usa.gov/state-consumer, doesn't mention movers.) |
| Eldercare Locator hours (Help an aging parent) | https://eldercare.acl.gov/home | Stored copy, Dec 15 (last modified November 30, 2026) | Closed | The page still lists no hours: 1-800-677-1116, call or text, plus chat and email. The lesson gives no hours, which matches. No change. |
| "A photo of the fridge works with most assistants" | none | n/a | General advice | Unchanged. It names no menu, and image upload on all four free plans was checked on December 11 (First 5 minutes). |

Brief 3.4 audit:

| Lesson | Finding | Change | Source |
|---|---|---|---|
| Plan a party or family gathering | The allergy step said to call 911 for a severe reaction but didn't mention epinephrine, which the FDA's own page names as emergency treatment. | Added: if the person carries prescribed epinephrine (such as an auto-injector), they may need it right away. 911 stays first. | https://www.fda.gov/food/buy-store-serve-safe-food/food-allergies-what-you-need-know (read December 15; "evaluate the need for emergency treatment such as epinephrine") |
| Plan a party or family gathering | Otherwise meets 3.4: FDA buffet times and temperatures, "never take allergen-free from AI", no guest names next to allergies, venue terms from the contract. | None | |
| Plan a move | Meets 3.4 after the two sourcing fixes above: FMCSA registration lookup and red flags, written estimates only, AI doesn't judge a mover's honesty, no ID or account numbers in the chat. | None beyond the rows above | |

Still unverified in this track: nothing new. The fridge-photo line stays general advice.

## December 14, 2026 (tool-path re-check): Learn anything

How to read the dates in this section: the fetch tool often returns a stored copy of a help page and says when that copy was taken. The "Page copy" column is that date (UTC). A lesson's `checked` date is the oldest page copy behind that tool's steps, not the day the check was run. "Live" means the page was opened directly on December 14 (OpenAI's help center refuses the fetch tool, so those pages were opened in Chrome).

| Instruction in lesson | Official page | Page copy | Status | Notes |
|---|---|---|---|---|
| ChatGPT tutor mode: "+ next to the message box, then Study and learn" | https://help.openai.com/en/articles/11780217-using-study-mode-in-chatgpt | Live | **Corrected** | The page says: type @study at the start of your message and select Study, or select + and search for Study. "Study and learn" isn't on the page. Steps rewritten. |
| ChatGPT: chatgpt.com/studymode; @study | same page | Live | Verified | chatgpt.com/studymode is given for the web. Added from the page: study mode isn't available in projects or custom GPTs. |
| Gemini: "In the message box, open Tools and choose Guided Learning" | https://support.google.com/gemini/answer/16448384 (Computer and Android versions) | Dec 5, Dec 6 | **Corrected** | Computer: Add files > More tools > Guided Learning. Android: Add files > Guided Learning. Sign-in required; gradual release in the mobile app. Steps and a "You'll need" line rewritten to match. |
| Gemini on iPhone: where Guided Learning sits | same article, iPhone version | Sep 16 | Partial | The only iPhone copy the tool returned is from September and matches Android; a search excerpt of the same page shows it under More. The step hedges ("may sit under More"). |
| Gemini: "can make quizzes and flashcards" | same article | Dec 5 | Removed | Not confirmed in the part of the page read. Replaced with a description the page supports. |
| Claude: "offers a learning mode ... choose it from the options in the message box" | https://www.anthropic.com/news/introducing-claude-for-education; https://support.anthropic.com/en/articles/10181068 | Dec 14; unknown | **Corrected, not dated** | Anthropic describes learning mode as part of Claude for Education. The styles help page lists Normal, Concise, Formal and Explanatory, with no learning style. No help page describes a learning mode on personal accounts, so the step no longer points at the message box. No `checked` date: the only source is an announcement, and the styles page copy had no date. |
| Copilot: tutor prompt only | n/a | n/a | Not dated | No menu path to check. Microsoft's Study and Learn agent is for Microsoft 365 Education accounts (seen in search excerpts of support.microsoft.com, not opened), so it isn't added. |
| Voice mode: "sound-wave or microphone button next to the message box" in all four phone apps | https://help.openai.com/en/articles/20001274-chatgpt-voice; https://support.claude.com/en/articles/11101966-use-voice-mode; https://support.google.com/gemini/answer/15274899; https://support.microsoft.com/en-gb/topic/using-copilot-voice-with-microsoft-copilot-efad42fc-d593-49c6-98bf-5ed94c881c32 | Live; Live; Dec 6; Nov 24 | **Corrected** | ChatGPT, Claude and Copilot: a Voice button in the message box (the microphone beside it is dictation in ChatGPT and Claude). Gemini: tap Live at the bottom; not in the web app. Microsoft's page says Copilot Voice depends on subscription and region. |
| Privacy: "Voice chats may be stored like text chats" | Claude, Gemini and Copilot pages above | Live; Dec 6; Nov 24 | Verified for three | Claude saves the transcript in chat history and doesn't keep audio by default; Gemini gives a transcript when a Live chat ends; Copilot keeps a transcript with your history. Not confirmed for ChatGPT in the part of the page read. |

Dates set in `learnAnything.ts`: ChatGPT December 14, 2026; Gemini December 5, 2026. Claude and Copilot keep the "not re-checked yet" line.

Sources swapped: the Yahoo/Lifehacker and TechCrunch articles are replaced by OpenAI's and Google's help pages and Anthropic's Claude for Education announcement. Four official voice pages added to the language-practice lesson.

Still unverified in this track:

- Claude: no official help page for a learning mode on personal accounts.
- Gemini Guided Learning on iPhone: no recent copy of the iPhone help page.
- Copilot voice on the free plan: Microsoft's page says it depends on subscription and region without listing which.

## December 15, 2026 (evening): Learn anything, open items

Works through this track's open items (above and in the December 15 open-items section) plus the Poison Help hours left open by the photo-identification lesson. Pages were opened on the evening of December 15 (US Central) with the fetch tool. This track's new lessons were already audited on December 15 (editorial review of the backlog lessons), so there is no separate 3.4 table here.

| Open item | Source | Copy read | Result | What changed |
|---|---|---|---|---|
| Claude learning mode on personal accounts (Use AI as a tutor; also Help kids learn with AI) | https://support.claude.com/en/articles/10181068-configure-and-use-styles | Stored copy, date unknown | **Corrected, not dated** | The page now reads "Styles are moving to skills". It says Learning, "formerly a default style, is now available as a skill": Customize > Skills, select +, Browse skills, search for "Learning", install it, and activate it in any conversation. It names no plan limits. Until the migration reaches an account, existing styles stay available, and the styles menu is removed once it's complete. The lesson said learning mode was only part of Claude for Education and pointed personal accounts to the tutor prompt. The Claude steps now give the Learning skill path, with the styles menu and the tutor prompt as fallbacks, and the page is the Claude help link and a source. The homework lesson's Use a study mode step gets the same fix. No `checked` date: the tool couldn't say when its copy was taken. This replaces the December 14 reading of an older copy of the same page, which listed Normal, Concise, Formal and Explanatory. The page doesn't say how to switch the skill on inside a chat beyond "activate it", so the step says "turn it on in your chat". News reports from August 2025 said the Learning style was opened to all Claude.ai users; they aren't used as sources. |
| Copilot voice on the free plan (Practice a new language by talking) | https://support.microsoft.com/en-gb/topic/using-copilot-voice-with-microsoft-copilot-efad42fc-d593-49c6-98bf-5ed94c881c32 | No date (page: last updated October 2026, metadata updated November 18, 2026) | Still unverified | Copilot Voice is listed for "Work or school and personal accounts", and the page applies to "All Microsoft Copilot experiences" including free Copilot Chat, but it also says "Voice features require an eligible Microsoft subscription" and points to a separate page for which subscriptions qualify. The lesson's "can depend on your plan and region" matches; no change. |
| Poison Help hours (Find out what something is from a photo) | https://poisonhelp.hrsa.gov/ | No date (page last modified December 11, 2024) | Verified | "Poison Help is available 24/7 in over 100 languages"; 1-800-222-1222, toll-free. The step now says it answers 24/7 in over 100 languages. The page doesn't mention cost beyond "toll-free" or confidentiality, so the lesson states neither. |

Still unverified in this track:

- Copilot voice on the free Copilot app (Microsoft's wording is ambiguous).
- A dated copy of Claude's styles-to-skills page (the Claude tutor steps stay undated until one is read).

## December 14, 2026 (tool-path re-check): Stay safe

How to read the dates in this section: the fetch tool often returns a stored copy of a help page and says when that copy was taken. The "Page copy" column is that date (UTC). A lesson's `checked` date is the oldest page copy behind that tool's steps, not the day the check was run, so the site never claims a page was current on a day nobody saw it. "Live" means the page was opened directly on December 14.

| Instruction in lesson | Official page | Page copy | Status | Notes |
|---|---|---|---|---|
| iPhone: Settings > Apps > Phone > Screen Unknown Callers > Ask Reason for Calling (other options: Never, Silence) | https://support.apple.com/en-us/111106 | Dec 14 | Verified | Path and option names match. |
| iPhone: what Ask Reason for Calling does (answers without ringing, asks name and reason, then rings and shows the answer) | https://support.apple.com/guide/iphone/screen-and-block-calls-iphe4b3f7823/ios | Dec 14 | Verified | Step reworded to match Apple's description. |
| iPhone: unknown senders and spam in Messages | https://support.apple.com/en-us/125068, https://support.apple.com/en-us/124159 | Dec 11, Dec 12 | **Corrected** | The lesson said both are sorted automatically. Apple says Screen Unknown Senders is off by default in iOS 26 (Messages > Filter > Manage Filtering); only Filter Spam is on by default. Steps now say to turn it on. |
| iPhone requirement: "iOS 26 or later (iPhone 11 and newer). No Apple Intelligence needed." | https://www.apple.com/ios/feature-availability/ | Dec 14 | **Corrected** | Call Screening is limited to listed languages and regions (English (United States) is listed). The lesson now says that. "iPhone 11 and newer" and "No Apple Intelligence needed" were removed: no Apple support page read today states either. |
| iPhone fallback: iOS 18 uses Silence Unknown Callers in the same place | https://support.apple.com/guide/iphone/iphe4b3f7823/18.0/ios/18.0 | Live | Verified | Settings > Apps > Phone > Silence Unknown Callers. The Silence option on newer versions is confirmed on 111106. |
| Android: Phone app > More > Settings > Scam Detection; off by default; beeps | https://support.google.com/phoneapp/answer/15654065 | Dec 6 | Verified | The beep also repeats every few minutes; added. |
| Android requirement: "Pixel phones in supported countries, expanding to some Samsung phones" | same page | Dec 6 | **Corrected** | The page says Google Pixel only and lists models and countries; Samsung isn't mentioned. Requirement and "Don't see this option?" rewritten. |
| Android: Google Messages > profile picture > Messages settings > Protection & Safety > Spam and scam protection | https://support.google.com/messages/answer/9327903 | Dec 9 | **Corrected** | The lesson said "Protection & Safety (or Spam protection)". The page gives one path and three choices (Enhanced, Standard, No protection), with Standard on by default. |
| Android requirement: "Message protection: Google Messages in 20+ countries" | same page | Dec 9 | **Corrected** | No country count on the page; it says the option appears if it's available on your device. Claim removed. |
| Pixel: Settings > Security & privacy > More security & privacy > Scam Detection > Message scams; on by default | https://support.google.com/pixelphone/answer/16704479 | Live | Verified | Toggle name added to the step. Regions and languages are listed on the page; the lesson doesn't repeat them. |
| Privacy: on-device processing | 124159 (Messages spam), 15654065 (calls), 9327903 (texts), Apple Newsroom Oct 2025 (call screening) | Dec 12, Dec 6, Dec 9, Dec 14 | Partial | Google's statements are on its help pages. Apple's help page confirms on-device spam detection for Messages; the on-device statement for call screening is only in Apple's announcement, so the lesson attributes it ("Apple says"). Added that Google Messages sends links to Google for safety checks. |
| Fake images lesson: reverse image search with Google Lens | https://support.google.com/websearch/answer/1325808 | Dec 12 | Verified | Results can include websites with the same or a similar image. "Where an image first appeared" was an overclaim; reworded. |

Dates set in `staySafe.ts`: iPhone December 11, 2026; Android December 6, 2026 (oldest page copy behind each tool's steps).

Sources swapped: the Google blog post is replaced by the three Google help pages above. Apple's help pages are now the step sources; the Apple Newsroom post stays, labeled as an announcement, because it is the only Apple page with the on-device statement for call screening.

Not a menu path, so not dated: two-step verification in the phishing lesson (it names no menu), and the FTC and IC3 reporting links (checked December 11).

Still unverified in this track:

- Whether call screening needs Apple Intelligence, and which iPhone models get it. No Apple support page read today says.
- The "Hang up or don't reply" warning step on Android is general advice, not taken from a help page.

## December 15, 2026 (evening): Stay safe, open items and safety audit

Works through this track's open items (above and in the December 15 open-items section) and audits Spot fake job offers and recruiter scams (added December 15) against brief section 3.4. Pages were opened on the evening of December 15 (US Central) with the fetch tool; "stored copy" dates are the tool's, in UTC.

| Open item | Source | Copy read | Result | What changed |
|---|---|---|---|---|
| Android "Hang up or don't reply" step (Let your phone screen scam calls and texts) | https://support.google.com/phoneapp/answer/15654065 | Stored copy, Nov 23 | **Corrected** | Google: when the likelihood of a scam is high, Scam Detection "alerts you with notification, sound, and vibration"; tap Not a scam to dismiss, or End call in the notification or at the bottom of the call screen. The step now uses Google's buttons for calls; "don't reply or tap its links" for a flagged message stays as general advice. Because the copy behind this step is older than the December 6 copy read before, the Android checked date moves to November 23, 2026 under the oldest-copy rule. |
| Whether iPhone call screening needs Apple Intelligence, and which models | https://support.apple.com/guide/iphone/screen-and-block-calls-iphe4b3f7823/ios (both parts of the page) | Stored copy, Dec 14 | Still partial | The User Guide page names no models, iOS version, Apple Intelligence or region requirement; it only says Siri answers in the iPhone's default language. Several news sites (CNET, Engadget, TechRadar, Macworld) say it doesn't need Apple Intelligence and works on any iPhone that runs iOS 26; the log doesn't count them. The lesson makes neither claim; no change. |

Brief 3.4 audit, Spot fake job offers and recruiter scams:

| Finding | Change | Source |
|---|---|---|
| The lesson tells readers not to hand over a Social Security number or bank details, but said nothing about what to do if they already had. | Added to the Report it step: call your bank and go to IdentityTheft.gov, the FTC's site for reporting identity theft and getting a recovery plan. Source added. | https://www.identitytheft.gov/ (stored copy, Dec 15; the page's own description: report identity theft and get a recovery plan; site tags point to the FTC) |
| Otherwise meets 3.4: "don't pay to get a job" and the fake-check and task-scam warnings follow the FTC; an assistant's "looks legitimate" is treated as an opinion and the worked example settles it outside the chat; no SSN, bank details or ID photos in the chat. | None | |

Still unverified in this track:

- An Apple statement on whether call screening needs Apple Intelligence, and which iPhone models get it (news sites only).

## December 14, 2026 (tool-path re-check): Health and fitness

All five lessons were read in full for tool-specific menu paths and settings instructions: Prepare for a doctor visit, Understand test results and medical paperwork, Plan meals, Build a workout habit, Track how you feel. None names a menu, button or setting in a specific app, and the track has no per-tool step sections, so there was nothing to confirm against a vendor page and no `checked` date to set.

| Item | Source | Status | Notes |
|---|---|---|---|
| "Check your assistant's settings on training" (doctor-visit privacy note) | The per-assistant training settings are in Organize your life, lesson 3 | Not re-read today | Checked December 11 (see above). The health lesson only points to the setting and names no path. |
| Shared temporary-chat line ("keeps it out of your history and memory, but the company may still keep a copy for weeks") | OpenAI, Claude and Gemini pages listed under December 11 and 12 | Not re-read today | Wording unchanged. |
| 911 and 988 | Standard US emergency numbers | Not re-read today | Unchanged from December 11. |

No lesson text changed in this track.

Still unverified in this track: nothing tool-specific. The two privacy lines above rest on the December 11 and 12 checks.

## December 15, 2026 (evening): Health and fitness, open items and safety audit

Works through the open items from the hospital-stay lesson (December 15 new-lessons section) and audits Coordinate care after a hospital stay against brief section 3.4. Pages were opened on the evening of December 15 (US Central) with the fetch tool; "stored copy" dates are the tool's, in UTC.

| Open item | Source | Copy read | Result | What changed |
|---|---|---|---|---|
| Medicare's inpatient/outpatient status web page (the Spanish-locale address refused the tool on December 15) | https://www.medicare.gov/what-medicare-covers/what-part-a-covers/inpatient-or-outpatient-hospital-status | Stored copy, Dec 15 | Verified | You're an outpatient under observation "even if you spend the night in the hospital"; you or your caregiver should ask about status each day you stay; the hospital must give a Medicare Outpatient Observation Notice (MOON) if you're in observation for more than 24 hours. The page says status may affect SNF coverage but doesn't spell out the 3-day rule, which stays sourced to the Medicare fact sheet. Added the daily-check and MOON sentences, and the page to sources. |
| Discharge concerns for people without Medicare | https://www.hhs.gov/answers/health-care/how-can-i-complain-about-poor-medical-care/index.html | Stored copy, Nov 19 (last reviewed July 31, 2026) | Partial | HHS: "Talk to the hospital discharge planner (often a social worker)" if you don't think you're ready to leave; the planner takes your concerns to the doctor. For Medicare and Medicare managed-care plans, the Important Message explains the appeal, appeals are free and generally resolved in two to three days, and the hospital can't discharge you until the appeal is completed. The page gives no appeal steps for other insurance. The step now says to talk to the discharge planner whatever the insurance (HHS), and, with other insurance, to ask the hospital and the insurer how to appeal (general advice). Page added to sources. |

Brief 3.4 audit, Coordinate care after a hospital stay: meets it. 911 comes first for chest pain, breathing trouble, stroke signs or sudden severe symptoms; AI never changes a medicine, dose or time; the pharmacist reviews the list; the worked example catches a kept STOP medicine, a moved dose and dropped warning signs; the patient's consent and no names, Medicare or record numbers in the chat. No change beyond the rows above.

Still unverified in this track:

- Appeal steps for people with private insurance or Medicaid (no official page read covers them; the lesson gives only the HHS discharge-planner advice and says to ask the hospital and insurer).

## December 14, 2026 (tool-path re-check): Create with AI

How to read the dates in this section: the fetch tool often returns a stored copy of a help page and says when that copy was taken. The "Page copy" column is that date (UTC). "Live" means the page was opened directly on December 14 (OpenAI's help center refuses the fetch tool, so that page was opened in Chrome). This track has no per-tool step sections and names no menu paths, so no `checked` dates are shown on the site; the vendor claims in the image lesson are recorded here.

| Claim in lesson | Official page | Page copy | Status | Notes |
|---|---|---|---|---|
| ChatGPT makes images from a description | https://help.openai.com/en/articles/9275245-chatgpt-free-tier-faq | Live | Verified | "Create images in ChatGPT" is listed for the Free tier, with separate limits. |
| Gemini makes images from a description | https://support.google.com/gemini/answer/14286560 | Nov 25 | Verified | Enter a prompt, or open the sidebar and choose Images. Age limits on the page: 13 to generate, 18 to generate and edit. Added to the lesson. |
| Copilot makes images from a description | https://support.microsoft.com/en-us/microsoft-copilot/using-image-generation-in-microsoft-copilot | Dec 14 | Verified | "Type a prompt that describes what you want." The page doesn't state plan, sign-in or age requirements. |
| "Claude doesn't make images" | https://support.claude.com/en/articles/9002504-can-claude-produce-images | Live | **Corrected** | The page says Claude "doesn't generate photos or illustrations the way image-generation tools do" but can build diagrams, charts and interactive visuals. Lesson reworded. |
| "How well they handle words in an image varies by tool and version" | Gemini page above | Nov 25 | Partial | Google describes its current models as having accurate or reliable text rendering. No equivalent statement was read for ChatGPT or Copilot, so the lesson's model-dependent wording (brief 3.4) stays, along with "check every letter". |

Read and found no tool-specific instruction: Improve your writing, Small-business writing (FTC link checked December 11), Social posts, Use AI-made content honestly.

Still unverified in this track:

- Text rendering quality in ChatGPT and Copilot images (no official statement read; the lesson makes no claim either way).
- Copilot image generation limits on the free plan (not on Microsoft's page).

## December 15, 2026 (evening): Create with AI, open items

Works through this track's open items (above) and the SBA note left open by the small-business lesson. Pages were opened on the evening of December 15 (US Central) with the fetch tool; "stored copy" dates are the tool's, in UTC. This track's new lesson (small business) was audited on December 15, so there is no separate 3.4 table here.

| Open item | Source | Copy read | Result | What changed |
|---|---|---|---|---|
| Text rendering in ChatGPT images (Make images for real uses) | https://openai.com/academy/image-generation | Stored copy, Dec 12 (page dated April 10, 2026) | Verified (OpenAI Academy, not the help center) | OpenAI says text "works best when instructions are very specific": put it in quotes or all caps, keep it short, and for heavy in-image text consider polishing in design tools. That supports the lesson's model-dependent wording and its "add the text yourself" advice. The Check every word step now gives OpenAI's tips (short, in quotes, polish heavy text in a design tool), and the page is added to sources. News reviews of newer OpenAI image models describe much better text; the lesson keeps "check each letter" either way. |
| Text rendering in Copilot images | https://support.microsoft.com/en-us/microsoft-copilot/using-image-generation-in-microsoft-copilot | Stored copy, Dec 14 (updated October 30, 2026) | Still unverified | The page says nothing about text inside generated images. The lesson makes no Copilot-specific claim; no change. |
| SBA step descriptions came from SBA's legacy copy of its 10-steps page (Take the first steps toward a small business) | https://www.sba.gov/business-guide/10-steps-start-your-business (modified November 23, 2026) and four current SBA step pages: market research, business plan, business structure, licenses and permits | No date given for the 10-steps page or the step pages (licenses page metadata: modified December 1, 2026) | Verified, one **correction** | The current 10-steps page still shows only step names, so each claim was checked on its own current SBA page instead. Business plan: "Your business plan is the foundation of your business" (matches). Structure: it "affects how much you pay in taxes" and "your personal liability" (matches). Licenses: "requirements and fees vary based on your business activities, location, and government rules" (matches). Market research: the current page says it "blends consumer behavior and economic trends to confirm and improve your business idea" and helps you find customers; the lesson's "gathering information about potential customers and the businesses already operating in your area" came from the legacy copy, so it now follows the current wording. The four step pages are added to sources. |

Still unverified in this track:

- Text rendering in Copilot images (Microsoft's page doesn't address it).

## December 15, 2026: open items from the December 14 tool-path re-checks

This section closes or narrows the "Still unverified" items listed in the December 14 track sections above. Each page below was opened on December 15 with the fetch tool, which returns the page's text as a summary with quotes rather than the raw page; where the tool said it served a stored copy, the copy's date is given. Claude in Chrome and the desktop app's browser weren't connected in this session, so no help center was opened in a browser. Lessons changed only where a page confirmed something.

| Open item | Source | Copy read | Result | What changed |
|---|---|---|---|---|
| Android Google Lens steps (Find out what something is from a photo) | https://support.google.com/websearch/answer/1325808?co=GENIE.Platform%3DAndroid | Stored copy, Dec 10 | Verified | The Android version of the page: open the Google app or Chrome app, tap the Google Lens icon in the search bar, point the camera and tap the Search button or upload a photo, scroll to results, "Ask about this image" to refine. Needs the latest Google app or the Chrome app. Steps and requirement line updated, help link points to the Android version, Android checked date set to December 15, 2026. |
| Gemini Guided Learning on iPhone (Use AI as a tutor) | https://support.google.com/gemini/answer/16448384?co=GENIE.Platform%3DiOS and the same page with `co=GENIE.Platform%3DDesktop` | iPhone: stored copy, Nov 16. Computer: no date given | Verified | iPhone: Add Files, then Guided Learning at the bottom; no "More" step. Computer: Add Files, More tools, Guided Learning (unchanged). Sign-in required; still rolling out in the mobile app. The "(on iPhone it may sit under More)" hedge is removed and the Gemini checked date is December 15, 2026. The Help kids learn lesson's wording already matched. |
| Google Play app path to subscriptions (Find and cut forgotten subscriptions) | https://support.google.com/googleplay/answer/7018481?co=GENIE.Platform%3DAndroid, https://support.google.com/googleplay/answer/2476088?co=GENIE.Platform%3DAndroid | No date given | Partial | The cancel page still only links to play.google.com/store/account/subscriptions, which the lesson already gives first. Google's Subscribe page confirms that the Play Store app has a profile icon at the top right with a Payments & subscriptions menu. No official page read names the Subscriptions item inside it (only community posts do), so the lesson keeps "usually" and now says "profile icon", Google's wording. Subscribe page added as a source. |
| Copilot's age rule for the updated app (Help kids learn with AI) | https://support.microsoft.com/en-us/privacy/microsoft-copilot/young-people | Stored copy, Dec 12 | Verified | Applies to the updated Copilot app released August 18, 2026, personal Microsoft accounts: at least 13, higher in some countries or regions. The lesson's "13+, or older in some countries" already matched; this page is added as the first Copilot source and the older-app page is labeled as such. |
| Whether the free Copilot accepts uploads (Get through long documents) | https://support.microsoft.com/en-gb/microsoft-365-copilot/learning/changes-microsoft-copilot-app | Stored copy, Dec 12 | Verified | Free personal-account users can chat, create images, upload files and more, "subject to available capacity and limits"; no numbers given. The step now says the free app takes uploads within limits Microsoft doesn't publish, instead of pointing to the Microsoft 365 file page. |
| Same claim, Microsoft's file-upload topic | https://support.microsoft.com/en-us/topic/file-upload-in-microsoft-copilot-8b7bf432-9576-4b16-9dee-6c19a4169e62 | Stored copy, Dec 15 | Conflicting | A search-result snippet of this page listed free Copilot Chat with 20 files per chat and 50 MB per file; the stored copy read said the page covers licensed and Microsoft 365 plans only and gives no numbers. Because the two disagree, the lesson states no Copilot file numbers. |
| Copilot image limits on the free plan (Make images for real uses) | Copilot app updates page above | Stored copy, Dec 12 | Verified (no numbers exist publicly) | Image creation is free within unpublished limits; at a limit you upgrade or come back later. The Make images lesson now says free plans cap images and Microsoft doesn't publish Copilot's free limits. |
| Which Claude plans allow file uploads (Get through long documents) | https://support.claude.com/en/articles/8241126-upload-files-to-claude, https://claude.com/pricing | Upload page: "updated this week"; pricing: stored copy, Dec 15 | Still unverified | The upload page lists file types and limits (20 files per chat, 500 MB per file, 1000 PDF pages) and the + button, Add files or photos, but names no plans, neither limiting uploads nor saying all plans have them. The pricing page doesn't list uploads. The lesson already says limits differ by plan; no change. |
| Claude learning mode on personal accounts (Use AI as a tutor) | https://claude.com/pricing, https://claude.com/solutions/education, support.claude.com search | Pricing: stored copy, Dec 15 | Still unverified | Learning mode appears only under the Education plan. No support article on a learning mode for Free, Pro or Max was found. The lesson's wording (Claude for Education; tutor prompt on personal accounts) stays. |
| Copilot voice on the free plan (Practice a new language by talking) | https://support.microsoft.com/en-gb/topic/using-copilot-voice-with-microsoft-copilot-efad42fc-d593-49c6-98bf-5ed94c881c32 | Stored copy, Nov 24 (page says last updated October 2026) | Still unverified | Copilot Voice is listed for work or school and personal accounts, but the page also says voice features "require an eligible Microsoft subscription" and doesn't say whether that includes the free app. The lesson's "can depend on your plan and region" stays. |
| Whether iPhone call screening needs Apple Intelligence, and which models (Let your phone screen scam calls and texts) | https://support.apple.com/en-us/111106, https://www.apple.com/ios/feature-availability/ | Support page: stored copy, Dec 15 (published September 14, 2026). Availability page: stored copy, Dec 14 | Partial | Neither page ties call screening to Apple Intelligence: the support page doesn't mention it, and the availability page files Call Screening under Phone, with no footnote, apart from the Apple Intelligence features. Neither lists iPhone models. The support page confirms the path (Settings > Apps > Phone > Screen Unknown Callers: Never, Ask Reason for Calling or Silence), that roaming calls aren't screened, and that calling emergency services turns screening off for 24 hours. The lesson makes no Apple Intelligence or model claim, so it is unchanged; the iOS 26 requirement and the Messages steps weren't re-read, so the iPhone checked date stays December 11. |

Still unverified after this pass:

- Which Claude plans can upload files (no official page names plans).
- Claude learning mode on personal accounts (only offered under Claude for Education on official pages).
- Copilot voice on the free plan (Microsoft's wording is ambiguous).
- iPhone models for call screening, and an explicit Apple statement that it doesn't need Apple Intelligence.
- The "Subscriptions" item inside the Play Store app's Payments & subscriptions menu (community posts only).
- Microsoft's file-upload topic page: snippet and stored copy disagree on scope and numbers.

## December 14, 2026: backlog lessons (car repair estimate, contracts, major purchases)

Three new lessons in Money and shopping. Each source below was opened on December 14 with the fetch tool, which returns the page's text as a summary with quotes rather than the raw page. Several pages came from a stored copy fetched December 13–14. Company names, prices and contract terms in the worked examples and practice questions are made up and labeled that way.

| Claim in lesson | Source | Status | Notes |
|---|---|---|---|
| Written estimate naming the condition, parts and expected labor charge; signed copy; shop contacts you before work beyond a set amount of time or money; ask about a diagnostic charge; ask for replaced parts; repair order lists repairs, parts, costs, labor and odometer reading; no standard warranty on repairs; follow the owner's-manual maintenance schedule | https://consumer.ftc.gov/articles/auto-repair-basics | Verified | New lesson: Check a car repair estimate. The page says state law "may require" several of these; the lesson uses the same wording and points to the state attorney general. Page last modified January 2022. |
| You don't have to use the dealer for repairs or maintenance to keep a warranty in effect (unless the warranty provides the work free); keep service records | https://consumer.ftc.gov/articles/auto-warranties-and-auto-service-contracts | Verified | Lesson says "repairs or maintenance you pay for" to cover the exception. |
| Recall lookup by license plate or 17-character VIN; contact a dealership to fix the recalled part for free | https://www.nhtsa.gov/recalls | Verified | The lookup doesn't show recalls already repaired or, usually, ones more than 15 years old. The lesson doesn't promise a free fix for those. |
| Cooling-Off Rule: three business days; home, workplace, dormitory or seller's temporary location; not sales made entirely online, by mail or by phone, deals after negotiations at the seller's permanent place of business, or real estate, insurance and securities | https://consumer.ftc.gov/articles/buyers-remorse-ftcs-cooling-rule-may-help | Verified | Re-read today for the new contract lesson. The page doesn't say "there is no general right to cancel", so the lesson says "don't count on a few days to change your mind" instead. |
| Federal law doesn't require dealers to give you three days to return a car; Buyers Guide on every used car; "as is" means the dealer won't pay for problems after the sale; spoken promises are hard to enforce; pay an independent mechanic to inspect, even a certified car; compare financing from dealers, banks and credit unions by total cost; add-ons such as gap insurance or VIN etching are optional | https://consumer.ftc.gov/buying-used-car-dealer | Verified | Used in the contract and major purchase lessons. Some states do give a cancellation right; the lessons say to check. |
| Free trials and auto-renewals: find how and when to cancel, uncheck pre-checked boxes, put the deadline on your calendar, watch statements, dispute the charge with your card company if you aren't refunded | https://consumer.ftc.gov/getting-out-free-trials-auto-renewals-negative-option-subscriptions | Verified | |
| Free and low-cost legal help: Legal Services Corporation finder (low incomes), LawHelp.org (low to moderate incomes) | https://www.usa.gov/legal-aid | Verified | Page updated November 17, 2025. |
| Before buying, check a warranty's length, what's covered and who to contact; extended warranties and service contracts cost extra and may cover the same repairs as the included warranty; ask who backs it, deductibles and how claims work | https://consumer.ftc.gov/articles/warranties, https://consumer.ftc.gov/node/77440 | Verified | The second address is the FTC's extended warranties article by its node number. The fetch tool returned its text but no page title. |
| Search product recalls; report unsafe products at SaferProducts.gov | https://www.cpsc.gov/Recalls | Verified | |
| Yellow EnergyGuide label shows estimated annual energy cost and a comparison range for similar models | https://www.ftc.gov/system/files/ftc_gov/pdf/R611004EnergyLabelingANPR.pdf | Verified | This is an FTC rulemaking notice, not a consumer page, so the lesson doesn't link to it. A consumer-facing FTC or ENERGY STAR page would be a better source. |

## December 15, 2026 (night): new lesson, Check your credit report and fix mistakes

New lesson in Money and shopping (`money-and-shopping/check-your-credit-report`), chosen as an everyday money task that no existing lesson covers. It's placed here, away from the other new-lesson sections and from the ends of the track tool-path sections (where the December 16 re-check PRs add theirs), so that all of these PRs merge cleanly. Each source below was opened on December 15 (US Central time) with the fetch tool, which returns the page's text as a summary with quotes rather than the raw page. "Page copy" is the date of the stored copy the tool returned (UTC); "no date" means the tool showed none. The lesson has no per-tool step sections, so no `checked` date is shown on the site. The companies, amounts and dates in the worked example and practice question are made up.

| Claim in lesson | Source | Page copy | Status | Notes |
|---|---|---|---|---|
| The only ways to order free reports: AnnualCreditReport.com, 1-877-322-8228, or the mail-in request form; check each bureau's report once a week for free; Equifax, Experian and TransUnion collect the information; imposter sites pretend to be associated; AnnualCreditReport.com and the bureaus won't email asking for your Social Security number or account information; check that information is accurate, complete and up to date; mistakes can be a sign of identity theft | https://consumer.ftc.gov/articles/free-credit-reports | Dec 15 | Verified | Page last modified November 16, 2026. The weekly program is described as permanently extended. |
| Dispute with each bureau that has the mistake; include name and address, each mistake and why, copies (not originals) of supporting documents, and a copy of the report with mistakes circled; certified mail with return receipt, or online or by phone; keep records; bureau has 30 days to investigate; may stop a dispute it calls frivolous or irrelevant if it tells you why; results in writing and a free copy if something changed; also write to the business that supplied the information, which must note the dispute if it keeps reporting it; sample letters | https://consumer.ftc.gov/articles/disputing-errors-your-credit-reports | Dec 15 | Verified | Page last modified July 15, 2026. The worked example's wrong "15 days" is corrected to the page's 30 days. |
| Credit freeze: nobody can open a new account in your name, including you; free to place and lift; contact all three bureaus; doesn't affect your credit score. Initial fraud alert lasts one year, renewable; contact one bureau | https://consumer.ftc.gov/articles/what-know-about-credit-freezes-and-fraud-alerts | no date | Verified | Page last modified September 30, 2025. Extended alerts (seven years, after an identity theft report) aren't in the lesson. |
| "A freeze doesn't close your existing cards" (practice feedback) | Same FTC freeze page | no date | Partial | The page says a freeze stops new accounts being opened. It doesn't discuss existing accounts; the practice line is a plain reading of that. |
| Don't paste or upload a report; type only the creditor and what's wrong; never type a Social Security number into a chat | none | n/a | General advice | Privacy guidance consistent with the site's shared privacy line. |

Still unverified in this section: nothing the lesson states as fact. IdentityTheft.gov wasn't opened, so the lesson sends readers to the existing "What to do if you think you've been scammed" lesson instead of naming it.

## December 15, 2026: editorial review of the 11 backlog lessons (brief section 3.4)

The 11 lessons added December 14 were read in full against section 3.4 of the brief (safety, verification, professional help, no guarantees) and against the existing lessons' structure: why, steps, prompts, a worked example with review and outside check, sources, check-your-work, privacy, try it, related. All 11 already had every part, including a flawed AI answer that the review corrects. Where a lesson already met the brief, it's listed as reviewed with no change. New sources were opened December 15 with the fetch tool, or read in search results where noted.

| Lesson | Finding | Change | Source |
|---|---|---|---|
| Troubleshoot an appliance before you call for repair | The gas-leak advice ("don't touch switches", call from outside) had no source in the lesson or the log. | Wording now follows CPSC: leave right away, don't operate lights, electrics or your phone before you're outside, then call the gas company or 911. CPSC source added. | https://www.cpsc.gov/Newsroom/News-Releases/2026/CPSC-Issues-Winter-Weather-Safety-Tips-to-Prevent-Fires-and-Carbon-Monoxide-Poisoning (read in search results; the same advice is in CPSC's 2025 releases) |
| Help an aging parent stay on top of things | The worked example starts with missed bills, but the lesson never said that a change in memory or bill-paying is worth a doctor's visit (brief: health escalation without diagnosis). | New step: missing one payment is common, but trouble keeping up with bills, repeated questions or new confusion are worth raising with a doctor, since some causes can be treated. Don't ask AI the cause. A matching check-your-work line was added. | https://www.nia.nih.gov/health/memory-loss-and-forgetfulness/memory-problems-forgetfulness-and-aging (stored copy, Nov 16): talk with a doctor about noticeable memory changes; medication side effects and depression are among the causes; "Missing a monthly payment" is listed under normal aging and "Problems taking care of monthly bills" under dementia. |
| Take the first steps toward a small business | "Be wary of anyone who promises income" had no source, and "an hour with a lawyer or an accountant is money well spent" read as a guarantee. | The warning now quotes the FTC's test (guaranteed income, large returns, a "proven system"), with the FTC page added. "Money well spent" is now "often worth paying for". | https://consumer.ftc.gov/articles/when-business-offer-or-coaching-program-scam (read in search results) |
| Think through a major purchase | The EnergyGuide claim rested on an FTC rulemaking PDF that the lesson couldn't link (noted in the December 14 log). | Added ENERGY STAR's consumer page as the linked source. The lesson text is unchanged. | https://www.energystar.gov/products/ask-the-experts/whats-difference-between-energy-guide-and-energy-star (read in search results): the yellow EnergyGuide label, managed by the FTC, estimates annual energy use and operating cost. |
| Get ready for an international trip | The review mentioned six-month rules, then said August 3 is "less than three months" after May 20, without connecting the two. | One clause added: "so the passport could fail a rule like that." | None needed |
| Check a car repair estimate before you approve it | Meets 3.4: safety first, a second written estimate instead of an AI price, no DIY. | None | |
| Understand a contract before you sign | Meets 3.4: no "safe to sign" verdicts, a lawyer for higher-stakes contracts with free legal aid named, and the privacy line says temporary chats aren't zero retention. | None | |
| Get organized for tax season | Meets 3.4: no tax forms or numbers in chat, IRS.gov or a preparer for rules, dated VITA figure, scam signs from the IRS. | None | |
| Sell things you no longer need | Meets 3.4: recall check, price from sold listings, FTC scam signs, tax note from IRS. | None | |
| Find out what something is from a photo | Meets 3.4: never eat or take something on a photo match, Poison Help number, no identifying people. | None | |
| Prepare for a difficult conversation | Meets 3.4: safety check first with the DV hotline, 988 and 911, and "it isn't a therapist". | None | |

Still open from the December 14 backlog sections (not editorial; unchanged here):

- The SBA step descriptions come from SBA's legacy copy of its 10-steps page.
- Eldercare Locator and Poison Help hours weren't on the pages read, so the lessons give none.

## December 15, 2026 (night): new lesson, Quiz yourself so it sticks

New lesson in Learn anything (`learn-anything/quiz-yourself`), from the brief's section 7 ("Interactive quizzes, personalized study plans"). The tutor lesson asks an assistant to quiz you during a lesson; this one is about quizzing from your own notes, spacing review over weeks, and checking the answer key, and links back to it. It's placed here, away from the other new-lesson sections and from the ends of the track tool-path sections (where the December 16 re-check PRs add theirs), so that all of these PRs merge cleanly. The source below was opened on December 15 (US Central time) with the fetch tool, which returns the page's text as a summary with quotes rather than the raw page; the copy is dated by the tool (UTC). The lesson has no per-tool step sections, so no `checked` date is shown on the site. The student, notes and assistant answers in the worked example and practice question are made up.

| Claim in lesson | Source | Page copy | Status | Notes |
|---|---|---|---|---|
| A U.S. Department of Education practice guide found strong evidence for using quizzes to re-expose learners to key content, and for prompts that get learners to pose and answer deep "why/how" questions; moderate evidence for spacing learning over time (review after a delay of several weeks to several months); minimal evidence for using quizzes to identify content still to be learned | https://ies.ed.gov/ncee/wwc/PracticeGuide/1 | Dec 16 (00:26 UTC, the evening of Dec 15 Central) | Verified | IES practice guide "Organizing Instruction and Study to Improve Student Learning", released September 2007. IES is part of the Department of Education. The guide was written for classroom teaching; the lesson applies its study recommendations to adults learning on their own and says "practice guide on how people learn", not that it studied AI. The evidence levels are stated as the guide rates them, including "minimal" for the misses list. |
| "Answering questions from memory has better evidence behind it" than re-reading | Same guide | Dec 16 | Partial | The guide rates quizzing as strong evidence; the summary read didn't compare it with re-reading directly. The lesson's wording rests on the quizzing recommendation. |
| Ribosomes build proteins; mitochondria release energy from food (cellular respiration); chloroplasts are in plant cells, not animal cells | none | n/a | General knowledge | Used only in the fictional notes. |
| Follow your school's or course's rules about using AI | none | n/a | General advice | Links to the honest-use lesson. |

Still unverified in this section:

- Any comparison of quizzing with re-reading beyond the guide's own evidence ratings (see the Partial row).

## December 14, 2026: backlog lessons (tax season, selling unwanted items)

Two new lessons in Money and shopping. Each source below was opened on December 14 with the fetch tool, which returns the page's text as a summary with quotes rather than the raw page. Several pages came from a stored copy fetched December 13–14. People, items and messages in the worked examples and practice questions are made up.

| Claim in lesson | Source | Status | Notes |
|---|---|---|---|
| Documents to gather (W-2s, 1099s for unemployment, dividends, retirement, gig work and interest, Form 1095-A); the IRS online account shows W-2s, certain 1099s, past-return details such as AGI, and payments; "almost everyone can file electronically for free" with IRS Free File, only through IRS.gov; for 2026, a 1099-K is sent for over $20,000 in more than 200 transactions; income must be reported with or without a form | https://www.irs.gov/individuals/get-ready-to-file-your-taxes | Verified | New lesson: Get organized for tax season. Page last updated November 10, 2026. |
| VITA: people who generally make about $70,244 or less, people with disabilities, limited English speakers; TCE particularly for people 60 and older; site locator and 800-906-9887 | https://www.irs.gov/individuals/free-tax-return-preparation-for-qualifying-taxpayers | Verified | Page last updated October 19, 2026. The dollar figure changes each year, so the lesson dates it ("the IRS's figure in December 2026"). The page also says the IRS sets no program-wide limit and sites may set their own. |
| Keep supporting records 3 years in most cases, longer in listed situations; keep copies of filed returns; check whether an insurer or creditor needs records longer | https://www.irs.gov/businesses/small-businesses-self-employed/how-long-should-i-keep-records | Verified | Page last updated June 30, 2026. |
| The IRS normally makes first contact by mail; emails and texts only when you opt in; a social media direct message is never from the IRS; warning signs (unexpected, rushes, threatens, asks for personal or financial information, demands payment now) | https://www.irs.gov/help/how-to-know-its-the-irs | Verified | Page last updated October 22, 2026. The page says the IRS or private collection agencies may phone about account matters, so the lesson doesn't say "the IRS never calls". |
| A paid preparer must have a PTIN | https://www.irs.gov/tax-professionals/choosing-a-tax-professional | Verified | The page doesn't list preparer warning signs, so the lesson doesn't either. |
| A loss on a personal item can't be deducted and creates no tax liability; a profit is taxable; a 1099-K for personal items sold at a loss still has to be reported so it's zeroed out | https://www.irs.gov/businesses/what-to-do-with-form-1099-k | Verified | Used in both lessons. Page last updated November 23, 2026. |
| Seller scams: fake payment notices and refund requests, check overpayment, verification codes; many sites recommend a local buyer and cash; don't accept a mobile payment from someone you don't know; never deposit a check for more than the selling price; report at ReportFraud.ftc.gov | https://consumer.ftc.gov/consumer-alerts/2022/07/selling-stuff-online-heres-how-avoid-scam | Verified | New lesson: Sell things you no longer need. FTC alert published July 27, 2022. |
| Banks must make deposited funds available quickly; a fake check can take weeks to discover and you repay the bank | https://consumer.ftc.gov/articles/how-spot-avoid-and-report-fake-check-scams | Verified | Page last modified August 13, 2026. |
| "Selling recalled products is unlawful"; allowed once the remedy has been applied, and the listing should say so; many platforms prohibit recalled products | https://www.cpsc.gov/About-CPSC/Division-of-Field-Operations/FAQs-For-Buying-and-Selling-Products-Online | Verified | The FAQ doesn't separately address individuals selling used items; the lesson repeats the general statement. |
| Search recalls at CPSC.gov/Recalls | https://www.cpsc.gov/Recalls | Verified | |

## December 14, 2026: backlog lessons (international travel, appliance troubleshooting, identifying things from photos)

Two new lessons in Home and family and one in Learn anything. Each source below was opened on December 14 with the fetch tool, which returns the page's text as a summary with quotes rather than the raw page. Several pages came from a stored copy fetched December 12–14. The appliance brand, manual and error codes in the examples are made up.

| Claim in lesson | Source | Status | Notes |
|---|---|---|---|
| Some countries, especially in Europe, require a passport valid for at least 6 more months after your travel dates; passports for children under 16 last 5 years; country pages list the Travel Advisory level, entry, exit and visa requirements, passport validity, local laws, vaccine and health information and embassy contacts; some countries require a visa or electronic travel authorization; STEP emails embassy alerts and helps the embassy reach you; make copies of documents; some U.S.-legal medicines aren't legal abroad, bring labeled bottles and copies of prescriptions; children traveling without both parents may need a notarized letter; International Driving Permit; the U.S. government doesn't pay costs abroad; U.S. health insurance including Medicare and Medicaid usually doesn't cover care abroad; consider travel medical insurance with evacuation | https://travel.state.gov/en/international-travel/planning/checklist.html | Verified | New lesson: Get ready for an international trip. Page last updated August 11, 2025. |
| Consult a physician 6 to 8 weeks before the trip; keep medicines in original labeled containers | https://travel.state.gov/en/international-travel/planning/personal-needs/age-65.html | Verified | This page says Medicare and Medicaid "do not cover" costs abroad; the lesson uses the checklist's "usually". Page last updated August 11, 2025. |
| Carbon monoxide: early symptoms are flu-like (headache, fatigue, shortness of breath, nausea, dizziness); when the alarm sounds, move outside to fresh air and call emergency services, the fire department or 911; don't try to find the source; don't re-enter until responders allow it; don't operate the appliance until it's serviced by trained personnel | https://www.cpsc.gov/safety-education/safety-guides/carbon-monoxide/carbon-monoxide-fact-sheet | Verified | New lesson: Troubleshoot an appliance. |
| Clean the dryer lint filter before and after each cycle; check that the vent isn't damaged, crushed or restricted; uncleaned lint filters and vents raise the fire risk | https://www.usfa.fema.gov/downloads/pdf/publications/clothes_dryer_fire_safety_flyer.pdf | Verified | |
| Search product recalls | https://www.cpsc.gov/Recalls | Verified | |
| Federal law bars a manufacturer from requiring specific parts or services to keep warranty coverage unless they're provided free (or the FTC grants a waiver); check a warranty's length, coverage and contact | https://consumer.ftc.gov/articles/warranties | Verified | The lesson says "generally" and tells readers to ask the manufacturer if unsure. |
| iPhone Visual Look Up: select a photo, tap the Info button, tap the icon on or below the photo (dog icon for animals, leaf icon for plants and flowers); iOS 15 or later; no star on the Info button means it isn't available for that photo | https://support.apple.com/en-us/104962 | Verified | New lesson: Find out what something is from a photo. Apple page published September 15, 2025. The iPhone steps carry a checked date. "Not available in every region or language" is from Apple's iPhone User Guide page text in search results. |
| Google "Search with an image" on a computer: google.com, the "Search by image" icon, upload a file | https://support.google.com/websearch/answer/1325808 | Partial | The page as read gave computer steps only. The Android steps in the lesson (Google app, camera icon) were **not** confirmed, so they carry no checked date and the page shows the "not re-checked yet" line. |
| Poison Help line 1-800-222-1222 (toll-free); don't wait for signs of poisoning before calling; call 911 if the person is not breathing | https://poisonhelp.hrsa.gov/what-can-you-do/index.html | Verified | Hours and confidentiality weren't on the page read, so the lesson doesn't state them. |

## December 15, 2026 (night): new lesson, Make a home maintenance calendar

New lesson in Home and family (`home-and-family/home-maintenance-calendar`), from the brief's section 7 ("Appliance troubleshooting, maintenance, pet care"); troubleshooting already has its own lesson. It's placed here, away from the other new-lesson sections and from the ends of the track tool-path sections (where the December 16 re-check PRs add theirs), so that all of these PRs merge cleanly. Each source below was opened on December 15 (US Central time) with the fetch tool, which returns the page's text as a summary with quotes rather than the raw page. "Page copy" is the date of the stored copy the tool returned (UTC); "unknown" means the tool said the copy date was unknown. The lesson has no per-tool step sections, so no `checked` date is shown on the site. The house in the worked example and practice question is made up.

| Claim in lesson | Source | Page copy | Status | Notes |
|---|---|---|---|---|
| Smoke alarms on every level and inside each bedroom; CO alarms on every level and outside sleeping areas; test the alarms every month; replace batteries at least once a year or use sealed 10-year batteries; a professional inspects all fuel-burning heating (furnaces, boilers, fireplaces, wood stoves), chimneys, flues and vents every year | https://cpsc.gov/Newsroom/News-Releases/2026/Keep-Warm-and-Safe-This-Winter-Tips-for-Using-Generators-Furnaces-and-Space-Heaters | Dec 15 | Verified | CPSC news release dated January 23, 2026. Re-read today (first used in the energy-bill and emergency-plan lessons). |
| The test button checks circuitry, not sensor accuracy; alarms have a replacement age in the product literature; newer alarms have an end-of-life signal; heating system professionally inspected yearly, including chimneys and flues; when a CO alarm sounds: move outside to fresh air, call emergency services, the fire department or 911, don't re-enter until responders allow | https://www.cpsc.gov/safety-education/safety-guides/carbon-monoxide/carbon-monoxide-fact-sheet | Dec 16 (01:14 UTC, the evening of Dec 15 Central) | Verified | The page shows no date. The practice question's "don't look for the source" was confirmed on this page on December 14 (see that section). |
| Clean or replace AC filters every month or two in the cooling season; more often with constant use, dusty conditions or fur-bearing pets; dirty filters reduce airflow and efficiency | https://www.energy.gov/energysaver/maintaining-your-air-conditioner | unknown | Verified | The page also gives a 5% to 15% energy saving; the lesson doesn't use the figure. No date on the page. |
| Clean the lint filter before and after each cycle; check the vent behind the dryer isn't damaged, crushed or restricted; outdoor vent cover opens when the dryer runs; dryer installed and serviced by a professional | https://www.usfa.fema.gov/downloads/pdf/publications/clothes_dryer_fire_safety_flyer.pdf | Dec 15 | Verified | No date on the flyer. |
| Furnace filter and water heater intervals come from the manual or the manufacturer's site; gas, wiring and the inside of a furnace are for a licensed professional; leave first if you smell gas (pointing to the appliance lesson, which cites CPSC) | none | n/a | General advice | No official page read today gives a furnace-filter or water-heater interval, so the lesson gives none. |

Still unverified in this section:

- USFA's smoke alarm page and DOE's furnace and water-heater pages failed for the fetch tool, so smoke alarm advice rests on CPSC's release and the lesson states no furnace-filter or water-heater interval.

## December 14, 2026: backlog lessons (aging parents, difficult conversations, starting a small business)

Two new lessons in Home and family and one in Create with AI. Each source below was opened on December 14 with the fetch tool, which returns the page's text as a summary with quotes rather than the raw page. Several pages came from a stored copy, one of them (NIA) fetched November 19. People and numbers in the worked examples and practice questions are made up.

| Claim in lesson | Source | Status | Notes |
|---|---|---|---|
| Keep important papers and copies of legal documents in one place and make sure a trusted person knows where; a caregiver needs advance permission (often a signed form) to talk with doctors, insurers, banks or a lawyer, which is different from naming a health care proxy; what a durable power of attorney for finances, a durable power of attorney for health care and a living will each do; no lawyer needed for advance directives and most states provide forms free; you may want a lawyer for a power of attorney, joint account or trust; the local bar association can point to free legal aid; review plans at least once a year and after major life events | https://www.nia.nih.gov/health/advance-care-planning/getting-your-affairs-order-checklist-documents-prepare-future | Verified | New lesson: Help an aging parent stay on top of things. NIA content reviewed February 1, 2023. |
| Medicare can't share account information such as claims or billing without written permission; give it by mailing an authorization form or in the Medicare account; the person can be a spouse, family member or caregiver | https://www.medicare.gov/basics/get-started-with-medicare/using-medicare/5-tips-for-using-medicare | Verified | The form is "Authorization to Disclose Personal Health Information (CMS-10106)" according to Medicare.gov's forms page text in search results; the lesson just says "Medicare's authorization form". |
| Eldercare Locator: a public service of the Administration for Community Living connecting older adults and families to services; 1-800-677-1116, call or text | https://eldercare.acl.gov/home | Verified | Hours weren't on the page read, so the lesson gives none. |
| National Domestic Violence Hotline: 1-800-799-7233, text START to 88788, free and confidential support 24/7; call 911 in immediate danger | https://www.thehotline.org/get-help/ | Verified | New lesson: Prepare for a difficult conversation. |
| 988: text, call or chat, 24/7, free and confidential support for people in suicidal crisis or emotional distress | https://www.samhsa.gov/mental-health/988 | Verified | |
| SBA launch steps: location, business structure, name, registration, federal and state tax IDs, licenses and permits, business bank account, business insurance; SBA and partners offer free or low-cost counseling; SCORE: free counseling and workshops from volunteer mentors; SBDCs: one-on-one and low-cost training | https://www.sba.gov/business-guide/10-steps-start-your-business | Verified | New lesson: Take the first steps toward a small business. Page last modified November 23, 2026. |
| Market research comes first; the business plan is "the foundation of your business"; structure affects taxes and personal liability; licenses and permits "vary by industry, state, location, and other factors" | https://legacy.sba.gov/business-guide/10-steps-start-your-business | Partial | The descriptions of each step came from SBA's legacy copy of the page; the current page as read showed only the step names. The lesson links to the current page. |
| An EIN is free from the IRS ("Beware of websites that charge for an EIN"); form a corporation or LLC with the state before applying | https://www.irs.gov/businesses/small-businesses-self-employed/get-an-employer-identification-number | Verified | Page last updated October 16, 2026. The page doesn't say whether a sole proprietor needs an EIN, so the lesson says "if you need an EIN". |

## December 15, 2026 (night): new lesson, Make a care plan for your pet

New lesson in Home and family (`home-and-family/make-a-pet-care-plan`), from the brief's section 7 ("pet care"). The existing vet-visit lesson covers preparing for an appointment; this one covers day-to-day care, sitters, emergencies and a common household poison, and links to it. This section follows the December 14 backlog section on aging parents, difficult conversations and small business, so that the eight new-lesson PRs of December 15 each touch a different part of this file. Each source below was opened on December 15 (US Central time) with the fetch tool, which returns the page's text as a summary with quotes rather than the raw page. "Page copy" is the date of the stored copy the tool returned (UTC); "no date" means the tool showed none. The lesson has no per-tool step sections, so no `checked` date is shown on the site. The pets, people, clinic and medicine (given a letter) in the worked example and practice question are made up.

| Claim in lesson | Source | Page copy | Status | Notes |
|---|---|---|---|---|
| ASPCA Animal Poison Control Center (888) 426-4435; available 24/7, 365 days a year; a consultation fee may apply; call if you think your pet ingested something potentially poisonous | https://www.aspca.org/pet-care/animal-poison-control | Dec 15 | Verified | Re-read today (first checked December 12 for the vet-visit lesson). The ASPCA is a nonprofit, not a government agency; it runs the line. |
| Xylitol can be poisonous to dogs; found in sugar-free gum, breath mints, sugar-free candy, baked goods, cough syrup, chewable vitamins, mouthwash, toothpaste, some peanut and nut butters, and more; may be listed as birch sugar or wood sugar; use only pet toothpaste; check nut butters; if a dog may have eaten it, call your vet, an emergency clinic or an animal poison control center right away | https://www.fda.gov/consumers/consumer-updates/paws-xylitol-its-dangerous-dogs | Dec 15 | Verified | Content current as of December 17, 2025. The page's timing and symptom details aren't in the lesson, which only says to call. |
| Collars and tags with up-to-date contact information; microchip ("one of the best ways" to be reunited); leash or carrier near the exit; pet's name and your contact details on the carrier; vaccination records (rabies and others) and prescription medicines in the kit; plan where you and your pet will stay if you evacuate; practice evacuating with pets | https://www.cdc.gov/healthy-pets/emergency-preparedness/index.html | Dec 15 | Verified | Last reviewed April 9, 2024. CDC's separate pet disaster kit page and Ready.gov's pets page failed for the fetch tool, so the lesson lists only what this page says (no food or water amounts). |
| Save the original pet food packaging until the food is eaten; the lot number identifies the plant and production date; report complaints through the Safety Reporting Portal | https://www.fda.gov/animal-veterinary/report-problem/how-report-pet-food-complaint | Dec 15 | Verified | Content current as of July 20, 2026. |
| Keep address, door codes and travel dates out of the chat; copy medicine lines word for word | none | n/a | General advice | |

Still unverified in this section:

- Ready.gov's pets page and CDC's pet disaster kit page (both failed for the fetch tool). The lesson doesn't give food or water amounts for a pet kit.

## December 15, 2026: new everyday lessons (plan a move, plan a party or event)

Two new lessons in Home and family. Each source below was opened on December 15 with the fetch tool, which returns the page's text as a summary with quotes rather than the raw page. The "Page copy" column is the date of the stored copy the tool returned (UTC); "no date" means the tool showed none. Neither lesson has per-tool step sections, so no `checked` dates are shown on the site. Companies, prices, guests and dishes in the worked examples and practice questions are made up.

| Claim in lesson | Source | Page copy | Status | Notes |
|---|---|---|---|---|
| Change of address online: $1.25 identity verification fee; card billing address must match the old or new address; verify at a Post Office with acceptable ID if online verification fails; standard forwarding lasts 12 months; allow at least 7 to 10 business days after approval | https://www.usps.com/manage/forward.htm | Dec 15 | Verified | New lesson: Plan a move. The fee is dated in the lesson ("in December 2026") because it changes: search results showed $1.05 and $1.10 on older third-party pages. |
| Permanent change of address forwards primarily First-Class Mail for 12 months and Periodicals for 60 days; generally not USPS Marketing Mail or Package Services Mail | https://faq.usps.com/articles/Knowledge/Mail-Forwarding-Options | no date | Verified | The lesson says "most package mail generally isn't forwarded". The page names Package Services Mail only, not every package product. |
| "Start from usps.com, not an ad in search results" | none | n/a | General advice | Neither USPS page read warns about look-alike sites. Kept as a general safety line, not attributed to USPS. |
| Not all post offices forward government checks, so tell the IRS directly; ways: new address on the return, Form 8822, signed letter, phone; "generally, it takes 45-days" to process | https://www.irs.gov/taxtopics/tc157 | Dec 15 | Verified | Page last reviewed November 10, 2026. Form 8822 itself (Rev. February 2021, seen in search results only) still says 4 to 6 weeks; the lesson uses the topic page's newer figure. |
| Interstate movers and brokers must give you "Your Rights and Responsibilities When You Move"; check FMCSA registration, insurance and complaints; avoid movers without a U.S. DOT number in their ads; get a signed written estimate, "do not accept verbal estimates"; don't sign blank documents | https://www.fmcsa.dot.gov/protect-your-move/tips-for-success | Dec 14 | Verified | Page last updated October 8, 2026. The page is about moves between states; the lesson says in-state moves follow state rules and points to the state consumer protection office (general advice, not from this page). |
| Red flags: estimate by phone or online without an on-site inspection; no written estimate or cost set after loading; cash or large deposit; blank documents; no booklet; no local address or registration information on the website; phone answered "Movers"; rental truck on moving day | https://www.fmcsa.dot.gov/protect-your-move/red-flags | Dec 14 | Verified | Page last updated November 4, 2024. The lesson lists six of the page's eleven flags. |
| Keep important papers with you rather than on the truck; first-night box | none | n/a | General advice | Not from an official page. |
| Buffet: small platters swapped in rather than adding food to a filled dish; hot food 140°F or warmer; cold food 40°F or colder; discard perishables out more than 2 hours unless kept hot or cold, 1 hour above 90°F; leftovers refrigerated within 2 hours; backup hot dishes in a 200 to 250°F oven | https://www.fda.gov/food/buy-store-serve-safe-food/serving-safe-buffets | Dec 14 | Verified | New lesson: Plan a party or family gathering. Content current as of March 5, 2024. |
| Nine major food allergens: milk, eggs, fish, crustacean shellfish, tree nuts, peanuts, wheat, soybeans, sesame; sesame must be labeled on packaged foods from January 1, 2023; always check the label, even on foods you usually buy | https://www.fda.gov/food/food-allergies/faster-act-sesame-ninth-major-food-allergen | Dec 14 | Verified | Content current as of April 12, 2024. |
| Severe allergic reactions can start mild and become life-threatening in a short time; stop eating, evaluate the need for emergency treatment such as epinephrine, seek medical attention | https://www.fda.gov/food/buy-store-serve-safe-food/food-allergies-what-you-need-know | Dec 15 | Verified | Content current as of August 16, 2024. "Call 911" is the standard US emergency number, as in the other health lessons; the FDA page says "seek medical attention". |
| Hummus is usually made with tahini, a sesame paste | none | n/a | General knowledge | Used in the worked example and practice question to show why a label beats an AI answer. Not from an FDA page; the lesson tells readers to check the label and ask the guest. |

Still unverified in this section:

- Whether USPS warns about look-alike change-of-address sites (not on the two pages read).
- In-state moving rules: they vary by state, and no state page was read. The lesson only says to ask the state consumer protection office.
## December 15, 2026: new everyday lessons (energy bills, household emergency plan)

One new lesson in Money and shopping and one in Organize your life. Each source below was opened on December 15 with the fetch tool, which returns the page's text as a summary with quotes rather than the raw page. The "Page copy" column is the date of the stored copy the tool returned (UTC); "unknown" means the tool said the copy date was unknown. Neither lesson has per-tool step sections, so no `checked` dates are shown on the site. The utility, bills, household and numbers in the worked examples and practice questions are made up.

| Claim in lesson | Source | Page copy | Status | Notes |
|---|---|---|---|---|
| Save "as much as 10% a year on heating and cooling" by turning the thermostat back 7°F to 10°F for 8 hours a day; winter around 68°F to 70°F while awake; summer as high as is comfortable; programmable thermostats generally not recommended for heat pumps, because a setback in heating mode can make the unit run inefficiently | https://www.energy.gov/es/energysaver/thermostats | unknown | Verified | New lesson: Understand your energy bill and lower it. The English address (energy.gov/energysaver/thermostats) refused the fetch tool. The address read is a Spanish-locale path that served the English page text, so the lesson links the page that was actually read. The page shows no date. |
| LIHEAP helps with heating or cooling bills and energy-crisis services, and in some places electric bills; each state or territory sets its own eligibility; apply through the state or territory office, online or in person depending on the office. WAP helps pay for energy-saving home improvements; eligibility by income or receipt of benefits such as TANF or SSI; contact the state WAP office. Each state sets its own shutoff policy, which may depend on weather, age, disability and the utility | https://www.usa.gov/help-with-energy-bills | Dec 14 | Verified | Page last updated January 13, 2026. The page gives no phone number, so the lesson gives none. |
| To apply for weatherization, contact your state weatherization administrator | https://www.energy.gov/cmei/scep/wap/how-apply-weatherization-assistance | Dec 14 | Verified | Page last updated June 10, 2026. The page as read gave no income thresholds and didn't say services are free, so the lesson states neither. |
| Real utilities won't demand immediate payment to avoid same-day disconnection, or ask for payment by wire, cryptocurrency, payment app or gift card; hang up and use the number on your bill or the company's website; top search results can be paid ads from impersonators; report to the utility, ReportFraud.ftc.gov and the state attorney general | https://consumer.ftc.gov/articles/scammers-pretend-be-your-utility-company | Dec 14 | Verified | Page last modified September 15, 2026. |
| Space heaters at least three feet from drapes, furniture, bedding and other combustibles; plug directly into a wall outlet, never an extension cord or power strip; turn off when sleeping. Generators outdoors only, at least 20 feet from the home; never inside a home, basement, shed or garage; never refuel while running. CO alarms on every level and outside sleeping areas; smoke alarms on every level and inside each bedroom; test monthly | https://cpsc.gov/Newsroom/News-Releases/2026/Keep-Warm-and-Safe-This-Winter-Tips-for-Using-Generators-Furnaces-and-Space-Heaters | Dec 14 | Verified | CPSC news release dated January 23, 2026. Used in both lessons. |
| Heat pump backup (auxiliary) heat, air filters and fridge-door tips in the worked examples | none | n/a | General advice | Framed as things to ask the installer about or check in the manual, not as facts from a source. |
| Kit: water one gallon per person per day for several days, for drinking and sanitation; at least a several-day supply of non-perishable food; battery-powered or hand-crank radio; flashlight; first aid kit; extra batteries; whistle; prescription medicines; copies of insurance, ID and bank records; cash; phone with chargers and a backup battery. Replace expired items; rethink the kit every year | https://www.ready.gov/kit | unknown | Verified | New lesson: Make a household emergency plan. The page shows no date. The lesson's "3-day" example is the family's own choice; Ready.gov says "several days" and the lesson doesn't claim a number of days from it. |
| Replace stored water that wasn't commercially bottled every six months | https://www.ready.gov/water | unknown | Verified | No date on the page. |
| Pick an out-of-town contact (may be easier to reach in a disaster); choose safe, familiar, accessible places to reunite; hold regular household meetings to review and practice | https://ready.gov/kids/make-a-plan | unknown | Verified | Ready.gov's family page, last updated June 9, 2023. The main page, https://www.ready.gov/plan, failed to load for the fetch tool twice, so the lesson cites the family page instead. "One near home and one farther away" rests on a search excerpt of this same family page ("Consider places in your house, in your neighborhood, and outside of your city or town"), which the fetched summary didn't repeat; the lesson offers it as a suggestion, not a quote. |
| Gather financial, personal, household and medical information; keep important documents in a safe deposit box, an external drive or the cloud; keep a small amount of cash at home because ATMs and cards may not work; the Emergency Financial First Aid Kit (FEMA and Operation HOPE) | https://ready.gov/financial-preparedness | unknown | Verified | Last updated November 17, 2022. |
| "A short text may get through when a call won't" | FCC and Ready.gov text in search results (fcc.gov/fcc-fema-emergency-tips; a Ready.gov toolkit PDF) | n/a | Partial | The FCC page, its node address and the FCC/FEMA tips PDF all refused the fetch tool. The claim rests on the agencies' own wording seen in search excerpts. The lesson hedges it ("may"). |
| Candles add fire risk; keep the fridge closed during an outage | none | n/a | General advice | Used in the worked example's follow-up. Not from an official page read today. |

Still unverified in this section:

- https://www.ready.gov/plan (main planning page) could not be read.
- The texting tip: FCC pages refused the fetch tool (search excerpts only).
- The DOE thermostat page's English address refused the fetch tool; its content was read at the Spanish-locale address.

## December 15, 2026 (night): new lesson, Know when to skip AI and get help now

New lesson in Health and fitness (`health-and-fitness/when-to-get-help-now`), from the brief's section 7 ("Emergency guidance, safe examples of AI limitations"). The other health lessons each carry a one-line 911/988 step; this lesson gives the official warning signs in full and an example of an assistant answering "wait and see". It's placed here, away from the other new-lesson sections and from the ends of the track tool-path sections (where the December 16 re-check PRs add theirs), so that all of these PRs merge cleanly. Each source below was opened on December 15 (US Central time) with the fetch tool, which returns the page's text as a summary with quotes rather than the raw page. "Page copy" is the date of the stored copy the tool returned (UTC); "unknown" or "no date" means the tool gave none. The lesson has no per-tool step sections, so no `checked` date is shown on the site. The people in the worked example and practice question are made up.

| Claim in lesson | Source | Page copy | Status | Notes |
|---|---|---|---|---|
| Major heart attack symptoms: chest pain or discomfort; feeling weak, light-headed or faint; pain or discomfort in the jaw, neck or back; in one or both arms or shoulders; shortness of breath. Women more likely to also have unusual or unexplained tiredness and nausea or vomiting. Call 911 immediately, for yourself or someone else | https://www.cdc.gov/heart-disease/about/heart-attack.html | Dec 15 | Verified | Page last reviewed October 26, 2023; displayed date October 24, 2024. |
| Stroke signs (sudden trouble walking, dizziness, loss of balance or coordination; sudden trouble seeing; sudden numbness or weakness in face, arm or leg, especially on one side; sudden confusion, trouble speaking or understanding speech; sudden severe headache with no known cause); B.E. F.A.S.T. (Balance, Eyes, Face, Arms, Speech, Time); call 911 right away; note the time symptoms first appear; don't drive or let someone drive you | https://www.cdc.gov/stroke/signs-symptoms/index.html | Dec 15 | Verified | Page last reviewed May 19, 2026. |
| Poison Help 1-800-222-1222 connects you to your local poison center; call if someone may have been poisoned; don't wait for signs of poisoning; if the person is not breathing, call 911 | https://poisonhelp.hrsa.gov/what-can-you-do/index.html | no date | Verified | Page last modified January 9, 2025. The page says "toll-free" but not free of charge, confidential or 24/7, so the lesson states none of those for Poison Help. |
| 988: text, call or chat; 24/7, free and confidential support for people in suicidal crisis or emotional distress; also mental health and substance use | https://www.samhsa.gov/mental-health/988 | unknown | Verified | Re-read today. The page doesn't say whether you can call on someone else's behalf, so the lesson doesn't say. 911 for immediate danger is the standard US emergency number, as in the other health lessons. |
| "Not sure? Treat it as an emergency: call 911, or your doctor's office or nurse line if you've been told to use it" | none | n/a | General advice | Standard escalation advice, not from one of the pages above. |
| Text-to-911 | https://www.911.gov/calling-911/text-to-911/ | n/a | Not used | The page showed a maintenance notice, so nothing about texting 911 is in the lesson. |

Still unverified in this section:

- Texting 911 (911.gov was under maintenance; FCC pages have refused the fetch tool before). The lesson only says "call".

## December 15, 2026: new everyday lessons (fake job offers, after a job loss, after a hospital stay)

One new lesson each in Stay safe, Email and work, and Health and fitness. Each source below was opened on December 15 with the fetch tool, which returns the page's text as a summary with quotes rather than the raw page. The "Page copy" column is the date of the stored copy the tool returned (UTC); "unknown" or "no date" means the tool gave none. None of the three lessons has per-tool step sections, so no `checked` dates are shown on the site. People, companies, messages, dates and medicines (given letters, not names) in the worked examples and practice questions are made up.

| Claim in lesson | Source | Page copy | Status | Notes |
|---|---|---|---|---|
| Don't pay for the promise of a job; never bank on a "cleared" check (it will bounce and the bank will want the money back); search the company or person with "scam", "review" or "complaint"; talk to someone you trust; reshipping goods is never a real job; work-from-home offers promising a lot of money for little work in a short time are almost certainly a scam; report at ReportFraud.ftc.gov and to the state attorney general | https://consumer.ftc.gov/articles/job-scams | Dec 14 | Verified | New lesson: Spot fake job offers and recruiter scams. Page modified August 13, 2026. "Honest employers don't ask you to pay to get hired" paraphrases the page's rule; the fuller wording ("Honest employers, including the federal government, will never ask you to pay to get a job") was seen in a search excerpt of the same page. |
| Task scams: unexpected text, WhatsApp or Telegram message offering "optimization" or "product boosting" work; app shows fake growing earnings and may pay a small amount ($5 to $20) to build trust; then asks you to deposit your own money, usually crypto; never pay to get paid; don't trust anyone who pays for ratings or likes | https://consumer.ftc.gov/consumer-alerts/2025/08/how-spot-and-avoid-task-scams | Dec 15 | Verified | FTC alert, August 14, 2025. The lesson says "a few dollars" rather than a figure. |
| Don't give bank or Social Security numbers to a recruiter you haven't verified; employers need them for payroll and tax forms after you accept an offer from a company you've checked; find the careers page yourself | none | n/a | General advice | Not from the FTC pages read. Framed as practical advice. |
| Unemployment insurance is run jointly by the Department of Labor and the states; file with the state where you worked; keep filing each week you're unemployed; CareerOneStop and state or federal UI programs never charge a fee to file | https://cloudfront.careeronestop.org/LocalHelp/UnemploymentBenefits/unemployment-benefits-finder-help.aspx | unknown | Verified | New lesson: Get organized after a job loss. CareerOneStop is sponsored by the Department of Labor. CareerOneStop's "Recover after a layoff" page refused the fetch tool (robots), so nothing from it is used. |
| Unemployment compensation generally counts as income; you can choose federal withholding (Form W-4V); you may need estimated payments; Form 1099-G shows the amount | https://irs.gov/taxtopics/tc418 | no date | Verified | Page last reviewed November 24, 2026. The page gives no withholding rate, so the lesson doesn't state one (older IRS tax tips seen in search results say 10%). |
| COBRA: at least 60 days to elect, counted from when coverage ends or the election notice is provided, whichever is later; 45 days after electing to make the first payment; up to 18 months for termination (other than gross misconduct) or reduced hours; applies to private-sector employers with 20 or more employees; Marketplace plan must be selected within 60 days of losing job-based coverage | https://www.dol.gov/agencies/ebsa/about-ebsa/our-activities/resource-center/faqs/cobra-continuation-health-coverage-workers | no date | Verified | The 102% figure on this page is in the disability-extension answer only, so it comes from the worker's guide below. The lesson doesn't mention the 20-employee rule. |
| COBRA premium cannot exceed 102% of the plan's total cost (employee and employer share plus 2%); you're responsible for the full cost; at least 60 days to decide; 18 months for job loss; other options include a spouse's plan, a parent's plan if under 26, and the Marketplace | https://dol.gov/agencies/ebsa/about-ebsa/our-activities/resource-center/publications/an-employees-guide-to-health-benefits-under-cobra | no date | Verified | |
| Losing job-based coverage for any reason, "even if you quit or get fired", qualifies for a Marketplace Special Enrollment Period; apply within 60 days of losing it; coverage can start the first day of the month after; applying shows eligibility for savings, Medicaid or CHIP; COBRA usually 18 months at the full premium plus a small fee | https://www.healthcare.gov/have-job-based-coverage/if-you-lose-job-based-coverage/ | Dec 15 | Verified | The worked example counts 60 days from March 31 to May 30 (30 days in April, 30 in May). |
| 988: text, call or chat; free, confidential support 24/7 for people in suicidal crisis or emotional distress | https://www.samhsa.gov/mental-health/988 | unknown | Verified | Re-read today for the job-loss lesson. 911 is the standard emergency number. |
| Discharge checklist: write down all prescription and over-the-counter medicines, vitamins and supplements, including changes made during the stay, review them with staff and share the list; ask about complications to watch for; write down names and numbers to call; follow-up appointments; equipment and home health care and who arranges them; daily tasks needing help; staff should show caregivers special tasks and caregivers practice them; caregivers pick up prescriptions before discharge; bring instructions, a health summary and the drug list to follow-ups | https://www.medicare.gov/publications/11376-your-discharge-planning-checklist.pdf | Dec 14 | Verified | New lesson: Coordinate care after a hospital stay. CMS product 11376, December 2025. The checklist is for "patients and their caregivers"; "useful whatever your insurance" is the lesson's own framing, not a Medicare statement. |
| Fast appeal: "An Important Message from Medicare about Your Rights" within 2 days of admission and before discharge; ask for it if you didn't get it; follow its directions no later than the day of scheduled discharge; a BFCC-QIO reviews; if you ask in time you can stay while waiting and won't pay for the stay except coinsurance or deductibles | https://www.medicare.gov/providers-services/claims-appeals-complaints/appeals/fast-appeals | Dec 15 | Verified | The page shows no date. |
| You're an inpatient only once a doctor formally admits you; even after an overnight stay in a regular bed you might be an outpatient, so ask; observation time doesn't count toward the 3-day inpatient stay needed for skilled nursing facility coverage | https://medicare.gov/media/11101 | no date | Verified | Medicare fact sheet "Medicare Hospital Benefits", CMS product 11435, December 2025. The Medicare status page in Spanish-locale form refused the fetch tool (robots), so this fact sheet is the source. The lesson doesn't mention the MOON notice, which the fact sheet doesn't cover. |
| Call 911 for chest pain, trouble breathing, signs of a stroke or sudden severe symptoms; ask the pharmacist to review the medicine list; with other insurance, ask the hospital how to raise a concern about discharge | none | n/a | General advice | Standard emergency escalation, as in the other health lessons. Not from the Medicare pages. |

Still unverified in this section:

- CareerOneStop's "Recover after a layoff" page and Medicare's inpatient/outpatient status web page (both refused the fetch tool); the lesson uses the CareerOneStop help page and the Medicare fact sheet instead.
- Appeal rights for people without Medicare: not covered by any page read; the lesson tells them to ask the hospital.

## December 15, 2026 (night): new lesson, Read a medicine label and avoid doubling up

New lesson in Health and fitness (`health-and-fitness/read-a-medicine-label`), under the brief's section 7 ("safe examples of AI limitations") and section 8's health-literacy aim. It's placed here, away from the other new-lesson sections and from the ends of the track tool-path sections (where the December 16 re-check PRs add theirs), so that all of these PRs merge cleanly. Each source below was opened on December 15 (US Central time) with the fetch tool, which returns the page's text as a summary with quotes rather than the raw page. "Page copy" is the date of the stored copy the tool returned (UTC); "no date" means the tool showed none. The lesson has no per-tool step sections, so no `checked` date is shown on the site. Product names and labels in the worked example and practice question are made up; the active ingredients are real generic names, and no amounts or doses are given anywhere in the lesson.

| Claim in lesson | Source | Page copy | Status | Notes |
|---|---|---|---|---|
| Drug Facts sections: Active ingredient(s) and amount per dosage unit; Purpose(s); Use(s); Warning(s) (when not to use, when to ask a doctor, interactions and side effects, when to stop, pregnancy or breastfeeding, keep from children); Directions (how much, how, how often, how long); Other information (storage, certain ingredients); Inactive ingredients. Many OTC medicines have similar brand names with different active ingredients; read the label each time; if you still have questions, ask your doctor or pharmacist | https://www.fda.gov/drugs/information-consumers-and-patients-drugs/otc-drug-facts-label | Dec 13 | Verified | Content current as of September 2, 2026. The older address (fda.gov/drugs/understanding-over-counter-medicines/otc-drug-facts-label) and FDA's "Take a look" page failed for the fetch tool. FDA's sample-label page (fda.gov/drugs/special-features/sample-drug-facts-label, same copy date) says manufacturers sometimes change products; that is the source for "manufacturers sometimes change products". |
| Over 600 prescription and nonprescription medicines contain acetaminophen; don't take more than one OTC medicine containing acetaminophen; don't combine prescription and OTC acetaminophen unless a health professional advises it; check the Drug Facts label or the prescription container; short forms APAP, Acetaminoph, Acetaminop, Acetamin, Acetam; tell the pharmacist about all medicines and supplements and ask whether it's safe | https://www.fda.gov/consumers/consumer-updates/dont-double-acetaminophen | Dec 15 | Verified | Page title is now "Don't Overuse Acetaminophen"; content current as of February 1, 2024. The page's maximum adult daily amount isn't in the lesson, on purpose: the lesson gives no doses. |
| Take-back first (including prepaid mail-back envelopes); flush only medicines on the FDA flush list; otherwise mix (don't crush) with dirt, cat litter or used coffee grounds, seal in a plastic bag, trash, scratch out personal information | https://www.fda.gov/drugs/safe-disposal-medicines/disposal-unused-medicines-what-you-should-know | no date | Verified | Content current as of October 31, 2024. |
| Poison Help 1-800-222-1222; don't wait for signs; not breathing: 911 | https://poisonhelp.hrsa.gov/what-can-you-do/index.html | no date | Verified | Read today for this lesson and the emergency-signs lesson. |
| "For a child, follow the label's directions for the child's age and weight, or ask the pharmacist or the child's doctor; don't ask AI for a dose" | none | n/a | General advice | The FDA label page says Directions give how much to take; it doesn't use the words "age and weight". Kept as safety advice. |
| Acetaminophen is a pain reliever/fever reducer, dextromethorphan a cough suppressant, doxylamine an antihistamine | none | n/a | General knowledge | Used only to make the fictional labels realistic. |

Still unverified in this section: nothing the lesson states as fact.

## Not yet checked (do next)

- ChatGPT custom instructions/memory path (L1): done December 14, 2026 (see that section).
- Lessons outside Organize your life that name a specific menu path: re-checked December 14, 2026 in PRs #29 to #35, one section per track once each merges. Each section ends with its own "Still unverified" list; those lists are the open items.
- OpenAI's help center refuses the fetch tool. Its pages have to be opened in a browser (Claude in Chrome was used on December 14).
- Organize your life, other lessons: re-checked December 15, 2026 (see that section). The meetings lesson now cites Google Meet's help page instead of the Google blog post.
- Editorial sources (TechCrunch, Yahoo Tech, Google blog) in the other seven tracks are swapped for official pages in PRs #29 and #30. Apple's Newsroom post remains in Stay safe as context for one on-device claim.
- December 15, 2026 (evening) verification pass: every track's "Still unverified" list and the December 15 open-items list were worked through in PRs #51 to #54, #56 and #58 to #60 (one per track; each adds a "December 15, 2026 (evening)" section right after that track's earlier section). Still open after that pass, in priority order:
  - ChatGPT steps in Organize your life lesson 3 (training switch, Temporary Chat): needs a browser; the fetch tool only returns undated, older copies of OpenAI's help center.
  - Claude's styles-to-skills page (the Claude Learning skill): read only in an undated copy, so the Claude tutor steps carry no checked date.
  - Which Claude plans can upload files; Copilot voice on the free app; Copilot image text rendering; Apple's call screening requirements; whether Google Photos "Delete from device" keeps the cloud copy; iPhone Files scans saving as PDF: no official page states them.
  - Pages that refuse the fetch tool: ready.gov/plan, DOE's thermostat page at its English address, CareerOneStop's "Recover after a layoff".
  - Appeal steps after a hospital stay for people without Medicare.
