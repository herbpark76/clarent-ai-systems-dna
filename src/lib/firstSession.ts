/**
 * Ticks for "Your first session with AI" (/guides/first-5-minutes), kept in
 * this browser only. Same storage key and shape as before, so existing ticks
 * carry over: `{ "privacy": "done", "voice": "skipped", ... }`.
 */
import { FIRST_FIVE_KEY } from '../data/guides/firstFiveMinutes';

export const STEP_IDS = ['privacy', 'choose', 'open', 'ask', 'photo', 'voice'] as const;
export type StepId = (typeof STEP_IDS)[number];
export type StepState = 'done' | 'skipped';
export type StepMap = Partial<Record<StepId, StepState>>;

type Storage = Pick<globalThis.Storage, 'getItem' | 'setItem' | 'removeItem'>;

function defaultStorage(): Storage | null {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage;
  } catch {
    return null;
  }
}

/** Keep only known steps with a known state; anything else in storage is ignored. */
export function sanitizeSteps(value: unknown): StepMap {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  const out: StepMap = {};
  for (const id of STEP_IDS) {
    const v = (value as Record<string, unknown>)[id];
    if (v === 'done' || v === 'skipped') out[id] = v;
  }
  return out;
}

export function loadSteps(storage: Storage | null = defaultStorage()): StepMap {
  try {
    const raw = storage?.getItem(FIRST_FIVE_KEY);
    return raw ? sanitizeSteps(JSON.parse(raw)) : {};
  } catch {
    return {};
  }
}

export function saveSteps(steps: StepMap, storage: Storage | null = defaultStorage()): void {
  try {
    if (Object.keys(steps).length === 0) storage?.removeItem(FIRST_FIVE_KEY);
    else storage?.setItem(FIRST_FIVE_KEY, JSON.stringify(sanitizeSteps(steps)));
  } catch { /* storage full or blocked: ticks just won't persist */ }
}

/** Set or clear one step, returning a new map. */
export function markStep(steps: StepMap, id: StepId, state: StepState | null): StepMap {
  const next = { ...steps };
  if (state) next[id] = state;
  else delete next[id];
  return next;
}

/** The first step not yet done or skipped, or null when all are. */
export function firstOpenStep(steps: StepMap): StepId | null {
  return STEP_IDS.find((id) => !steps[id]) ?? null;
}

/** The open step after `id`, wrapping to an earlier one, or null when none is left. */
export function nextOpenStep(steps: StepMap, id: StepId): StepId | null {
  const i = STEP_IDS.indexOf(id);
  const order = [...STEP_IDS.slice(i + 1), ...STEP_IDS.slice(0, i)];
  return order.find((s) => !steps[s]) ?? null;
}

export function countDone(steps: StepMap): number {
  return STEP_IDS.filter((id) => steps[id] === 'done').length;
}

export function isFinished(steps: StepMap): boolean {
  return STEP_IDS.every((id) => steps[id]);
}
