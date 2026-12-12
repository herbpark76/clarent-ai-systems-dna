import { describe, expect, it } from 'vitest';
import { GUIDE_TRACKS } from '../../data/guides';
import { CONCEPTS as concepts } from '../../data/concepts';
import { ADULTS_60_PLUS } from '../../data/guides/pathways';

describe('guide lesson links', () => {
  const ids = new Set(concepts.map((c) => c.id));
  it('every "go deeper" link points to a real concept page', () => {
    for (const t of GUIDE_TRACKS) for (const l of t.lessons) {
      if (!l.goDeeper) continue;
      const m = l.goDeeper.href.match(/^\/concepts\/([a-z-]+)$/);
      expect(m, `${t.slug}/${l.slug}`).not.toBeNull();
      expect(ids.has(m![1]), `${t.slug}/${l.slug} -> ${l.goDeeper.href}`).toBe(true);
    }
  });
  it('lesson slugs are unique within each track', () => {
    for (const t of GUIDE_TRACKS) expect(new Set(t.lessons.map((l) => l.slug)).size).toBe(t.lessons.length);
  });
  it('every pathway step points to a real lesson or guide page', () => {
    const lessons = new Set(GUIDE_TRACKS.flatMap((t) => t.lessons.map((l) => `/guides/${t.slug}/${l.slug}`)));
    const pages = new Set(['/guides/first-5-minutes', '/guides/family-safety-card', '/guides/playbook']);
    for (const sec of ADULTS_60_PLUS.sections) for (const st of sec.steps) {
      expect(lessons.has(st.href) || pages.has(st.href), st.href).toBe(true);
    }
  });
});
