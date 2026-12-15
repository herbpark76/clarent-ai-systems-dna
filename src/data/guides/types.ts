/** Practical "Use AI for…" guides: avenues, tracks and lessons. */

export type AssistantId = 'chatgpt' | 'claude' | 'gemini' | 'copilot';
export type PhoneId = 'iphone' | 'android';
export type EmailId = 'gmail' | 'outlook';

export type ToolKind = 'assistant' | 'phone' | 'email';

export type ToolId = AssistantId | PhoneId | EmailId;

export interface HelpLink {
  label: string;
  url: string;
}

export interface ToolSection {
  /** Which picker this section follows. */
  kind: ToolKind;
  title: string;
  /** Steps per tool. A tool left out falls back to `fallback`. */
  steps: Partial<Record<ToolId, string[]>>;
  /** Shown for a tool with no steps of its own. */
  fallback?: string[];
  /** Plan, device or country a tool's steps need, shown beside them. */
  requires?: Partial<Record<ToolId, string>>;
  /** The tool maker's own help page for these steps. */
  help?: Partial<Record<ToolId, HelpLink>>;
  /** "Don't see this option?" advice, per tool. */
  notFound?: Partial<Record<ToolId, string>>;
  /**
   * Date these steps were last checked against the tool's official help page.
   * Only set it when the page was actually read and supports the steps; leave
   * it out otherwise (the page then says the steps aren't re-checked yet).
   */
  checked?: Partial<Record<ToolId, string>>;
}

/** One realistic run of the lesson's task: what was typed, what came back, and how to check it. */
export interface WorkedExample {
  /** One line setting the scene. */
  setup: string;
  /** Fictional source material (receipts, letters) so readers can check the answer themselves. */
  evidence?: { label: string; text: string }[];
  /** What the learner typed or pasted. */
  input: string;
  /** A typical answer (illustrative; real answers vary). */
  output: string;
  /**
   * 'good' = usable after a check; 'fix' = has a mistake a follow-up corrects;
   * 'check' = the AI can't settle it, so the reader checks outside the chat.
   */
  verdict: 'good' | 'fix' | 'check';
  /** What a careful reader checks or spots. */
  review: string[];
  /** The follow-up that fixes it, when verdict is 'fix'. */
  followUp?: { input: string; output: string };
  /** For 'check': what the reader did outside the chat to settle it. */
  outsideCheck?: string;
}

export interface GuidePrompt {
  label: string;
  text: string;
}

export interface GuideStep {
  title: string;
  body: string;
}

export interface GuideLesson {
  slug: string;
  title: string;
  /** One line: what the learner can do at the end. */
  win: string;
  minutes: number;
  youNeed: string[];
  /** Two or three sentences on why this matters. */
  why: string;
  /** Steps that are the same for every tool. */
  steps?: GuideStep[];
  /** Heading for `steps` (default "How to do it"). */
  stepsTitle?: string;
  /** Show `steps` after the tool-specific sections instead of before. */
  stepsAfterTools?: boolean;
  /** Steps that depend on the learner's phone, email or assistant. */
  toolSections?: ToolSection[];
  /** Optional reference table (e.g. plan prices). */
  table?: { caption: string; headers: string[]; rows: string[][]; note?: string };
  prompts: GuidePrompt[];
  example?: WorkedExample;
  /** Official pages behind the lesson's facts. */
  sources?: HelpLink[];
  /** What AI tends to get wrong here, and how to catch it. */
  checkWork: string[];
  privacy: string;
  tryIt: string;
  goDeeper?: { href: string; label: string };
  /**
   * Other lessons that help with the same job. Each href must be a real
   * lesson (`/guides/<track>/<lesson>`) or guide page; a test checks this.
   */
  related?: { href: string; label: string }[];
}

export interface GuideTrack {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  /** When the tool steps were last checked, e.g. "December 2026". */
  checked?: string;
  lessons: GuideLesson[];
}

export interface Avenue {
  id: string;
  title: string;
  /** What people actually say when they want this. */
  says: string;
  examples: string[];
  /** Where the tile goes. Missing = coming soon. */
  href?: string;
  icon: string;
}
