import type { Avenue, GuideTrack, AssistantId, PhoneId, EmailId, ToolKind } from './types';
import { ORGANIZE_YOUR_LIFE } from './organizeYourLife';
import { EMAIL_AND_WORK } from './emailAndWork';
import { MONEY_AND_SHOPPING } from './moneyAndShopping';
import { HEALTH_AND_FITNESS } from './healthAndFitness';
import { HOME_AND_FAMILY } from './homeAndFamily';
import { LEARN_ANYTHING } from './learnAnything';
import { CREATE } from './create';
import { STAY_SAFE } from './staySafe';

export * from './types';

/** Order here is the order on /guides. The first track is featured. */
export const GUIDE_TRACKS: GuideTrack[] = [
  ORGANIZE_YOUR_LIFE,
  EMAIL_AND_WORK,
  STAY_SAFE,
  MONEY_AND_SHOPPING,
  HOME_AND_FAMILY,
  HEALTH_AND_FITNESS,
  LEARN_ANYTHING,
  CREATE,
];

export function getTrack(slug: string | undefined): GuideTrack | undefined {
  return GUIDE_TRACKS.find((t) => t.slug === slug);
}

/** The ten avenues on /guides. Add a track, then give its avenue an href. */
/** Track slug for an avenue, when it has one. */
export function trackForAvenue(id: string): GuideTrack | undefined {
  return GUIDE_TRACKS.find((t) => t.slug === id);
}

export const AVENUES: Avenue[] = [
  {
    id: 'get-started',
    title: 'Get started',
    says: '"I\'ve never really used it."',
    examples: ['Pick an assistant', 'How to ask', 'What not to share'],
    href: '/guides/organize-your-life/pick-your-assistant',
    icon: 'Sparkles',
  },
  {
    id: 'organize-your-life',
    title: 'Organize your life',
    says: '"My photos, email and papers are a mess."',
    examples: ['Find photos faster', 'Tame your inbox', 'Weekly plan'],
    href: '/guides/organize-your-life',
    icon: 'FolderKanban',
  },
  {
    id: 'email-and-work',
    title: 'Email and work',
    says: '"I\'m drowning in email and meetings."',
    examples: ['Inbox triage', 'Meeting notes', 'Spreadsheets'],
    href: '/guides/email-and-work',
    icon: 'Briefcase',
  },
  {
    id: 'money-and-shopping',
    title: 'Money and shopping',
    says: '"Help me budget and compare things."',
    examples: ['Read a bill', 'Compare products', 'Simple budget'],
    href: '/guides/money-and-shopping',
    icon: 'Wallet',
  },
  {
    id: 'health-and-fitness',
    title: 'Health and fitness',
    says: '"Explain my results. Plan my workouts."',
    examples: ['Prepare for a doctor visit', 'Meal planning', 'Know the limits'],
    href: '/guides/health-and-fitness',
    icon: 'HeartPulse',
  },
  {
    id: 'home-and-family',
    title: 'Home and family',
    says: '"Plan our trip. Help with homework."',
    examples: ['Trip planning', 'Fridge-to-dinner recipes', 'Homework helper rules'],
    href: '/guides/home-and-family',
    icon: 'Home',
  },
  {
    id: 'learn-anything',
    title: 'Learn anything',
    says: '"I want to learn Spanish, or about wine."',
    examples: ['AI as a tutor', 'Practice conversations', 'Check the facts'],
    href: '/guides/learn-anything',
    icon: 'BookOpen',
  },
  {
    id: 'create',
    title: 'Create',
    says: '"I want to write, make images, start a side hustle."',
    examples: ['Writing help', 'Images and video', 'Small business toolkit'],
    href: '/guides/create',
    icon: 'Palette',
  },
  {
    id: 'stay-safe',
    title: 'Stay safe',
    says: '"Is this a scam? Is this real?"',
    examples: ['Spot AI scams', 'Deepfakes', 'Privacy settings'],
    href: '/guides/stay-safe',
    icon: 'ShieldCheck',
  },
  {
    id: 'how-ai-works',
    title: 'How AI works',
    says: '"What\'s actually going on inside?"',
    examples: ['LLMs', 'Tokens', 'Agents'],
    href: '/#learning-paths',
    icon: 'Network',
  },
];

export const TOOL_OPTIONS: Record<ToolKind, { id: AssistantId | PhoneId | EmailId; label: string }[]> = {
  assistant: [
    { id: 'chatgpt', label: 'ChatGPT' },
    { id: 'claude', label: 'Claude' },
    { id: 'gemini', label: 'Gemini' },
    { id: 'copilot', label: 'Copilot' },
  ],
  phone: [
    { id: 'iphone', label: 'iPhone' },
    { id: 'android', label: 'Android' },
  ],
  email: [
    { id: 'gmail', label: 'Gmail' },
    { id: 'outlook', label: 'Outlook' },
  ],
};

export const TOOL_KIND_LABELS: Record<ToolKind, string> = {
  assistant: 'AI assistant',
  phone: 'Phone',
  email: 'Email',
};
