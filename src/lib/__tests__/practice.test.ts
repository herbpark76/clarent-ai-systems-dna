import { describe, expect, it } from 'vitest';
import { existsSync } from 'fs';
import { join } from 'path';
import { GUIDE_TRACKS } from '../../data/guides';
import { PRACTICE } from '../../data/guides/practice';
import { LESSON_RESOURCES } from '../../data/guides/samples';

const lessonKeys = new Set(GUIDE_TRACKS.flatMap((t) => t.lessons.map((l) => `${t.slug}/${l.slug}`)));

describe('practice exercises', () => {
  it('every lesson has a practice exercise', () => {
    for (const k of lessonKeys) expect(PRACTICE[k], k).toBeDefined();
  });

  it('cover the 10 pilot lessons from the brief', () => {
    const pilot = [
      'organize-your-life/pick-your-assistant', 'organize-your-life/how-to-ask', 'organize-your-life/what-not-to-share',
      'organize-your-life/tame-your-inbox', 'organize-your-life/find-any-photo', 'organize-your-life/documents-in-order',
      'stay-safe/screen-calls-and-texts', 'stay-safe/spot-phishing', 'health-and-fitness/prepare-for-appointments',
      'money-and-shopping/compare-products',
    ];
    for (const k of pilot) expect(PRACTICE[k], k).toBeDefined();
  });

  for (const [key, ex] of Object.entries(PRACTICE)) {
    describe(key, () => {
      it('belongs to a real lesson', () => expect(lessonKeys.has(key)).toBe(true));

      it('has questions, each with exactly one correct answer and feedback on every choice', () => {
        expect(ex.questions.length).toBeGreaterThan(0);
        for (const q of ex.questions) {
          expect(q.choices.filter((c) => c.correct).length, q.id).toBe(1);
          expect(q.choices.length).toBeGreaterThanOrEqual(2);
          for (const c of q.choices) expect(c.feedback.length, `${q.id}/${c.id}`).toBeGreaterThan(10);
          expect(new Set(q.choices.map((c) => c.id)).size).toBe(q.choices.length);
        }
        expect(new Set(ex.questions.map((q) => q.id)).size).toBe(ex.questions.length);
      });

      it('never asks the learner to type a secret', () => {
        const text = JSON.stringify(ex).toLowerCase();
        expect(text).not.toMatch(/type (your|the) (safe word|password)/);
      });
    });
  }
});

describe('lesson practice files', () => {
  it('attach only to real lessons, and every file exists', () => {
    for (const [key, list] of Object.entries(LESSON_RESOURCES)) {
      expect(lessonKeys.has(key), key).toBe(true);
      for (const r of list) {
        if (r.kind === 'file') expect(existsSync(join(process.cwd(), 'public', r.href)), r.href).toBe(true);
      }
    }
  });
});
