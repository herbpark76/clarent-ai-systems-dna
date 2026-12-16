import { describe, it, expect } from 'vitest';
import { FIRST_FIVE_KEY } from '../../data/guides/firstFiveMinutes';
import {
  STEP_IDS, countDone, firstOpenStep, isFinished, loadSteps, markStep, nextOpenStep, sanitizeSteps, saveSteps,
} from '../firstSession';

function memoryStorage(initial: Record<string, string> = {}) {
  const data = new Map(Object.entries(initial));
  return {
    data,
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => { data.set(k, v); },
    removeItem: (k: string) => { data.delete(k); },
  };
}

describe('first session ticks', () => {
  it('reads what earlier versions of the page saved', () => {
    const s = memoryStorage({ [FIRST_FIVE_KEY]: JSON.stringify({ privacy: 'done', voice: 'skipped' }) });
    expect(loadSteps(s)).toEqual({ privacy: 'done', voice: 'skipped' });
  });

  it('ignores broken or unexpected storage', () => {
    expect(loadSteps(memoryStorage({ [FIRST_FIVE_KEY]: '{not json' }))).toEqual({});
    expect(loadSteps(memoryStorage({ [FIRST_FIVE_KEY]: '[1,2]' }))).toEqual({});
    expect(loadSteps(memoryStorage({ [FIRST_FIVE_KEY]: '"done"' }))).toEqual({});
    expect(sanitizeSteps({ privacy: 'done', ask: 'maybe', bogus: 'done' })).toEqual({ privacy: 'done' });
    expect(loadSteps(memoryStorage())).toEqual({});
    expect(loadSteps(null)).toEqual({});
  });

  it('survives storage that throws', () => {
    const throwing = {
      getItem: () => { throw new Error('blocked'); },
      setItem: () => { throw new Error('full'); },
      removeItem: () => { throw new Error('blocked'); },
    };
    expect(loadSteps(throwing)).toEqual({});
    expect(() => saveSteps({ privacy: 'done' }, throwing)).not.toThrow();
  });

  it('saves, and removes the key when everything is cleared', () => {
    const s = memoryStorage();
    saveSteps({ ask: 'done' }, s);
    expect(JSON.parse(s.data.get(FIRST_FIVE_KEY)!)).toEqual({ ask: 'done' });
    saveSteps({}, s);
    expect(s.data.has(FIRST_FIVE_KEY)).toBe(false);
  });

  it('marks and clears steps without changing the original', () => {
    const a = {};
    const b = markStep(a, 'ask', 'done');
    expect(a).toEqual({});
    expect(b).toEqual({ ask: 'done' });
    expect(markStep(b, 'ask', null)).toEqual({});
  });

  it('finds where to pick up', () => {
    expect(firstOpenStep({})).toBe('privacy');
    expect(firstOpenStep({ privacy: 'done', choose: 'skipped' })).toBe('open');
    const all = Object.fromEntries(STEP_IDS.map((id) => [id, 'done']));
    expect(firstOpenStep(all)).toBeNull();
  });

  it('moves on to the next open step, wrapping round', () => {
    expect(nextOpenStep({ privacy: 'done' }, 'privacy')).toBe('choose');
    expect(nextOpenStep({ voice: 'done', privacy: 'done' }, 'voice')).toBe('choose');
    const all = Object.fromEntries(STEP_IDS.map((id) => [id, 'skipped']));
    expect(nextOpenStep(all, 'ask')).toBeNull();
  });

  it('counts done steps and treats skipped steps as finished', () => {
    const steps = { privacy: 'done', choose: 'done', open: 'done', ask: 'done', photo: 'skipped', voice: 'skipped' } as const;
    expect(countDone(steps)).toBe(4);
    expect(isFinished(steps)).toBe(true);
    expect(isFinished({ privacy: 'done' })).toBe(false);
  });
});
