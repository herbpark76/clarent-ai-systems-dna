# Practical guides: screenshot and video checklist

The brief asks for screenshots or short clips at the moments where beginners get stuck. None are included yet. They have to be captured on real devices with real accounts, and we won't fake them. This is the shot list for whoever captures them.

## Rules

- Capture on a real device, fresh from the official app or site, on a **test account** with no personal data visible (no real names, emails, contacts or chat history).
- Record the date, app version and device/OS for each asset. Put it in the caption and in `guides-verification-log.md`.
- Every image needs **alt text** describing what the person should look for (e.g. "The paperclip button is to the left of the message box"), not just "screenshot of ChatGPT".
- Crop to the area that matters and add at most one highlight (a circle or arrow). No mock-ups or redrawn UI presented as real.
- Videos: 15–30 seconds, no audio needed, with captions on screen. Also add a one-line text version below the clip.
- Format: PNG/WebP, max 1200 px wide, under 200 KB each. Store them in `public/guides/screens/<tool>/<topic>-<device>.webp`.
- Re-shoot when the "checked" date in the lesson changes.

## Priority 1: First 5 minutes and Lesson 1–3

| # | Moment | ChatGPT | Claude | Gemini | Copilot | Devices |
|---|---|---|---|---|---|---|
| 1 | Home screen with the message box and the attach (+ / paperclip) button | ☐ | ☐ | ☐ | ☐ | iPhone, Android, desktop web |
| 2 | Attaching a photo: the picker sheet, then the photo in the message box before sending | ☐ | ☐ | ☐ | ☐ | iPhone, Android |
| 3 | Starting voice: where the voice button is, and what the screen looks like while talking | ☐ | ☐ | ☐ (Gemini Live) | ☐ | iPhone, Android |
| 4 | Microphone permission prompt the first time | ☐ (one per OS is enough) | | | | iPhone, Android |
| 5 | Settings path to instructions / personal context / saved memories (L1) | ☐ | ☐ | ☐ | ☐ | desktop web |
| 6 | Privacy: training toggle (ChatGPT "Improve the model for everyone", Claude "Help improve our AI models", Gemini history settings) and Copilot activity history (L3) | ☐ | ☐ | ☐ | ☐ | desktop web |
| 7 | Starting a temporary / incognito chat (L3) | ☐ | ☐ | ☐ | n/a | desktop web |
| 8 | App store listing showing the correct publisher (to avoid copycat apps) | ☐ | ☐ | ☐ | ☐ | iPhone, Android |

## Priority 2: phone and email lessons

| # | Moment | Tool | Devices |
|---|---|---|---|
| 9 | Google Photos "Free up space" and the backup-complete check | Google Photos | Android, iPhone |
| 10 | iPhone Photos Duplicates album | iPhone | iOS |
| 11 | Scanning a document | Notes (iPhone), Drive (Android) | both |
| 12 | "Help me write" in Gmail | Gmail | desktop web |
| 13 | Copilot in new Outlook | Outlook | desktop |
| 14 | Subscriptions list | iPhone Settings, Google Play | both |
| 15 | Scam Detection setting | Google Phone app | Android |

## Where they go in the UI

Lesson tool sections already switch by assistant/phone/email. When assets exist, add an optional `media?: Partial<Record<ToolId, { src: string; alt: string; caption: string; captured: string }>>` to `ToolSection` and render it under the steps. Don't add the field until there are real assets to put in it.
