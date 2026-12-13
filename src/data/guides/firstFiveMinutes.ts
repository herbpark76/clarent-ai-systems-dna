import type { AssistantId } from './types';

/**
 * "Your first session with AI": a short on-ramp for people who have never
 * really used an assistant. It hands off to the first three lessons of
 * "Organize your life with AI" rather than repeating them.
 *
 * Keep claims here general and stable; tool-specific menus belong in lessons,
 * where they carry a "checked" date.
 */

export const FIRST_FIVE_KEY = 'ai-systems-dna-first-five';

export interface AssistantScreenshot {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Plain-language note on when and how it was captured. Real captures only. */
  caption: string;
}

export interface AssistantStart {
  web: { label: string; url: string };
  screenshot?: AssistantScreenshot;
  appNote: string;
  ageNote: string;
  voiceNote: string;
}

export const ASSISTANT_START: Record<AssistantId, AssistantStart> = {
  chatgpt: {
    web: { label: 'chatgpt.com', url: 'https://chatgpt.com' },
    screenshot: {
      src: '/guides/screens/chatgpt-message-box-desktop.webp', width: 1045, height: 141,
      alt: 'ChatGPT’s message box. On the left is a plus button; clicking it opens a menu whose first item is "Add photos & files". On the right are a microphone button and a send arrow.',
      caption: 'Real screenshot, taken December 12, 2026 in Chrome on a computer with a paid account. Free plans look similar but may show fewer options, and the layout changes from time to time.',
    },
    appNote: 'Or install the free "ChatGPT" app by OpenAI from the App Store or Google Play.',
    ageNote: 'For ages 13 and up; under 18 needs a parent’s permission.',
    voiceNote: 'In the ChatGPT app, tap the voice button (a sound-wave icon) next to the message box.',
  },
  claude: {
    web: { label: 'claude.ai', url: 'https://claude.ai' },
    screenshot: {
      src: '/guides/screens/claude-message-box-desktop.webp', width: 932, height: 252,
      alt: 'Claude’s message box in an incognito chat, under the heading "You’re incognito". A plus button for attaching files is at the bottom left; a microphone button and a sound-wave voice button are at the bottom right.',
      caption: 'Real screenshot, taken December 12, 2026 in Chrome on a computer with a paid account. Free plans look similar but may show fewer options, and the layout changes from time to time.',
    },
    appNote: 'Or install the free "Claude" app by Anthropic from the App Store or Google Play.',
    ageNote: 'For adults 18 and over.',
    voiceNote: 'Look for the voice button (a sound-wave icon) next to the microphone by the message box. It’s in the Claude phone app, and on the web for many accounts.',
  },
  gemini: {
    web: { label: 'gemini.google.com', url: 'https://gemini.google.com' },
    screenshot: {
      src: '/guides/screens/gemini-message-box-desktop.webp', width: 921, height: 123,
      alt: 'Gemini’s message box reading "Ask Gemini", with a plus button on the left for adding files and a microphone button on the right.',
      caption: 'Real screenshot, taken December 12, 2026 in Chrome on a computer with a Google work account. Personal accounts look similar; the model name shown varies.',
    },
    appNote: 'Or install the "Google Gemini" app (on many Android phones it is already there).',
    ageNote: 'Signed in with a Google account; some features are for adults only.',
    voiceNote: 'Gemini Live, the back-and-forth voice mode, is in the phone app: tap the Live button by the message box.',
  },
  copilot: {
    web: { label: 'copilot.microsoft.com', url: 'https://copilot.microsoft.com' },
    appNote: 'Or install the free "Microsoft Copilot" app from the App Store or Google Play.',
    ageNote: 'For ages 13 and up.',
    voiceNote: 'In the Copilot app, tap the microphone or voice button by the message box.',
  },
};

/** The question in step 4: useful, harmless, and personal without being private. */
export const FIRST_PROMPT =
  'I have a cooked rotisserie chicken from the store, rice, a bag of spinach, an onion and some cheese. Suggest three easy dinners I could make in 30 minutes, with short steps for each.';

export const SAMPLE_IMAGE = {
  src: '/guides/samples/sample-recipe-card.png',
  alt: 'A handwritten-style recipe card for Weeknight Chili, serving 4 in 45 minutes, listing ground beef, onion, garlic, kidney beans, crushed tomatoes, chili powder, cumin, salt and pepper, marked "Fictional sample for practice".',
  prompt: 'Here is a photo of a recipe card. Turn it into a shopping list grouped by store aisle, and tell me what I’d need to change to make it vegetarian.',
};

export const VOICE_PROMPT = 'Ask out loud: "Give me three quick ideas for something fun to do this weekend that costs less than twenty dollars."';
