/**
 * Personal AI Playbook: saved prompts and workflows, kept only in this
 * browser's localStorage. No account, no server, no sync.
 */

export const PLAYBOOK_KEY = 'ai-systems-dna-playbook';

export const CATEGORIES = ['Everyday', 'Work', 'Money', 'Health', 'Home & family', 'Safety', 'Learning', 'Creative', 'Other'] as const;
export type Category = (typeof CATEGORIES)[number];

export const TRACK_CATEGORY: Record<string, Category> = {
  'organize-your-life': 'Everyday',
  'email-and-work': 'Work',
  'stay-safe': 'Safety',
  'money-and-shopping': 'Money',
  'home-and-family': 'Home & family',
  'health-and-fitness': 'Health',
  'learn-anything': 'Learning',
  create: 'Creative',
};

export interface PlaybookItem {
  id: string;
  title: string;
  text: string;
  category: Category;
  /** "track/lesson" or "workflow:<id>" it came from, if any. */
  source?: string;
  createdAt: string;
  updatedAt: string;
}

interface Stored {
  version: 1;
  items: PlaybookItem[];
}

const MAX_TITLE = 120;
const MAX_TEXT = 4000;

function isItem(x: unknown): x is PlaybookItem {
  const i = x as PlaybookItem;
  return !!i && typeof i.id === 'string' && typeof i.title === 'string' && typeof i.text === 'string'
    && (CATEGORIES as readonly string[]).includes(i.category);
}

export function loadPlaybook(storage: Pick<Storage, 'getItem'> | undefined = safeStorage()): PlaybookItem[] {
  try {
    const raw = storage?.getItem(PLAYBOOK_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Stored;
    return Array.isArray(parsed?.items) ? parsed.items.filter(isItem) : [];
  } catch {
    return [];
  }
}

export function savePlaybook(items: PlaybookItem[], storage: Pick<Storage, 'setItem'> | undefined = safeStorage()): boolean {
  try {
    storage?.setItem(PLAYBOOK_KEY, JSON.stringify({ version: 1, items } satisfies Stored));
    return !!storage;
  } catch {
    return false;
  }
}

export function clearPlaybook(storage: Pick<Storage, 'removeItem'> | undefined = safeStorage()) {
  try { storage?.removeItem(PLAYBOOK_KEY); } catch { /* storage unavailable */ }
}

function safeStorage(): Storage | undefined {
  try { return typeof localStorage === 'undefined' ? undefined : localStorage; } catch { return undefined; }
}

function newId() {
  return `p_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

export function makeItem(input: { title: string; text: string; category: Category; source?: string }, now = new Date()): PlaybookItem {
  const ts = now.toISOString();
  return {
    id: newId(),
    title: input.title.trim().slice(0, MAX_TITLE) || 'Untitled prompt',
    text: input.text.trim().slice(0, MAX_TEXT),
    category: input.category,
    source: input.source,
    createdAt: ts,
    updatedAt: ts,
  };
}

export function addItem(items: PlaybookItem[], item: PlaybookItem): PlaybookItem[] {
  return [item, ...items];
}

export function updateItem(items: PlaybookItem[], id: string, patch: Partial<Pick<PlaybookItem, 'title' | 'text' | 'category'>>, now = new Date()): PlaybookItem[] {
  return items.map((i) => (i.id === id
    ? {
      ...i,
      ...(patch.title !== undefined ? { title: patch.title.trim().slice(0, MAX_TITLE) || i.title } : {}),
      ...(patch.text !== undefined ? { text: patch.text.trim().slice(0, MAX_TEXT) } : {}),
      ...(patch.category ? { category: patch.category } : {}),
      updatedAt: now.toISOString(),
    }
    : i));
}

export function removeItem(items: PlaybookItem[], id: string): PlaybookItem[] {
  return items.filter((i) => i.id !== id);
}

/** True if an identical prompt (same text) is already saved. */
export function hasText(items: PlaybookItem[], text: string) {
  const t = text.trim();
  return items.some((i) => i.text === t);
}

export interface SensitiveHit {
  label: string;
}

/**
 * Flags text that looks like it holds something that shouldn't be stored:
 * ID numbers, card or account numbers, passwords, safe words. This is a
 * nudge, not a guarantee; prompts should use [placeholders] instead.
 */
export function detectSensitive(text: string): SensitiveHit[] {
  const hits: SensitiveHit[] = [];
  const t = text.toLowerCase();
  if (/\b\d{3}-\d{2}-\d{4}\b/.test(text)) hits.push({ label: 'something that looks like a Social Security number' });
  const digits = text.replace(/[\s-]/g, '');
  if (/\d{12,19}/.test(digits) && !/\b\d{3}-\d{2}-\d{4}\b/.test(text)) hits.push({ label: 'a long number that could be a card or account number' });
  if (/\b(password|passcode|pin)\s*(is|:|=)/.test(t)) hits.push({ label: 'a password or PIN' });
  if (/\bsafe ?word\s*(is|:|=)/.test(t)) hits.push({ label: 'your family safe word' });
  if (/\b(routing|account|policy|member|patient)\s*(number|no\.?|#)\s*(is|:|=)?\s*[a-z0-9-]*\d{4,}/.test(t)) hits.push({ label: 'an account, policy or member number' });
  return hits;
}

/** The reader's local date as YYYY-MM-DD (not UTC, so evening exports don't show tomorrow). */
function slugTime(d = new Date()) {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function toMarkdown(items: PlaybookItem[], now = new Date()): string {
  const lines = [`# My AI playbook`, '', `Exported ${slugTime(now)} from aisystems.clarenttech.com. ${items.length} saved prompt${items.length === 1 ? '' : 's'}.`, ''];
  for (const cat of CATEGORIES) {
    const inCat = items.filter((i) => i.category === cat);
    if (!inCat.length) continue;
    lines.push(`## ${cat}`, '');
    for (const i of inCat) {
      lines.push(`### ${i.title}`, '', i.text, '');
    }
  }
  return lines.join('\n');
}

export function toJson(items: PlaybookItem[], now = new Date()): string {
  return JSON.stringify({ app: 'AI Systems DNA playbook', version: 1, exportedAt: now.toISOString(), items }, null, 2);
}

export function exportFileName(ext: 'txt' | 'md' | 'json', now = new Date()) {
  return `ai-playbook-${slugTime(now)}.${ext}`;
}
