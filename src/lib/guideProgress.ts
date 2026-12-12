import type { ToolKind } from '../data/guides/types';

const PROGRESS_KEY = 'ai-systems-dna-guide-progress';
const TOOLS_KEY = 'ai-systems-dna-my-tools';

export type ToolPrefs = Record<ToolKind, string>;

const DEFAULT_TOOLS: ToolPrefs = { assistant: 'chatgpt', phone: 'iphone', email: 'gmail' };

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? { ...fallback, ...JSON.parse(raw) } : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage unavailable */ }
}

/** Lesson key = "<track>/<lesson>". */
export function lessonKey(track: string, lesson: string) {
  return `${track}/${lesson}`;
}

export function loadGuideProgress(): Record<string, boolean> {
  return read<Record<string, boolean>>(PROGRESS_KEY, {});
}

export function setLessonDone(key: string, done: boolean): Record<string, boolean> {
  const progress = loadGuideProgress();
  if (done) progress[key] = true;
  else delete progress[key];
  write(PROGRESS_KEY, progress);
  return progress;
}

export function loadToolPrefs(): ToolPrefs {
  return read<ToolPrefs>(TOOLS_KEY, DEFAULT_TOOLS);
}

export function saveToolPref(kind: ToolKind, id: string): ToolPrefs {
  const prefs = { ...loadToolPrefs(), [kind]: id };
  write(TOOLS_KEY, prefs);
  return prefs;
}

/** Practice exercises are tracked separately from "marked done" reading progress. */
const PRACTICE_KEY = 'ai-systems-dna-guide-practice';

export function loadPracticeProgress(): Record<string, boolean> {
  return read<Record<string, boolean>>(PRACTICE_KEY, {});
}

export function setPracticeDone(key: string, done: boolean): Record<string, boolean> {
  const progress = loadPracticeProgress();
  if (done) progress[key] = true;
  else delete progress[key];
  write(PRACTICE_KEY, progress);
  return progress;
}

/** Clears "marked done" and practice progress (not tool preferences). */
export function clearAllProgress() {
  try {
    localStorage.removeItem(PROGRESS_KEY);
    localStorage.removeItem(PRACTICE_KEY);
  } catch { /* storage unavailable */ }
}
