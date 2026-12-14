# Practical guides: verification log

What was checked, against what, and when. A lesson shows "Checked against the official help page on …" only for the tool sections listed as **verified** below; everything else shows "These steps haven't been re-checked against an official help page yet."

Rules for keeping this honest:

- Only add a date when the official page was actually opened and read that day.
- "Verified" means the official page matches what the lesson says. "Partial" means the page supports part of it, or the feature varies by region, account, or rollout. "Unverified" means it hasn't been checked yet, or the page couldn't be read.
- When a menu changes, fix the lesson, update the `checked` date in the guide data, and add a row here.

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

## December 12, 2026 (night): re-review follow-up

A second ChatGPT review confirmed 8 of last round's 11 fixes and found 3 partly fixed; the gaps were in quizzes and reusable prompts that hadn't been updated. Re-checked:

| Finding | Source | Result |
|---|---|---|
| Cooling-Off Rule excludes repair or maintenance visits you requested (extra work sold beyond the request is covered); Monday→Thursday holds only in a week with no federal holiday | https://consumer.ftc.gov/articles/buyers-remorse-ftcs-cooling-rule-may-help | Confirmed. The contractor lesson now says "check whether you can cancel" and lists the exclusions. |
| Contact a company using a number or website you know is real, not one in the message | https://consumer.ftc.gov/articles/how-recognize-and-report-spam-text-messages | Confirmed. The prepare-a-document lesson no longer says to call the number printed on the letter. |
| iCloud exception applies to Delete from device too | https://support.apple.com/en-us/108782 | Confirmed. The photo lesson intro, steps, practice and try-it now carry the exception. |
| EOB may not subtract direct payments: the quiz answer must subtract them | CMS EOB guide (above) | Quiz answer updated. |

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

## Not yet checked (do next)

- ChatGPT custom instructions/memory path (L1). The help page couldn't be read.
- Every lesson outside Organize your life that names a specific menu path. These show the "not re-checked yet" line until someone checks them.
- Older editorial sources (TechCrunch, Yahoo Tech, Google blog) are context only, not step sources. Swap them for official pages where possible.
