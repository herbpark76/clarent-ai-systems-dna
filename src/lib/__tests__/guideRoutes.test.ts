import { describe, it, expect } from 'vitest';
import { GUIDE_TRACKS } from '../../data/guides';
import { ADULTS_60_PLUS } from '../../data/guides/pathways';
import { STATIC_GUIDE_PAGES, guideRoutes, lessonNeighbours } from '../guideRoutes';

const routes = guideRoutes(GUIDE_TRACKS, [ADULTS_60_PLUS]);
const lessons = GUIDE_TRACKS.flatMap((t) => t.lessons.map((l) => ({ t, l })));

describe('guide routes (sitemap and prerendered pages)', () => {
  it('lists every track, lesson, pathway and static page once', () => {
    expect(new Set(routes).size).toBe(routes.length);
    for (const p of STATIC_GUIDE_PAGES) expect(routes).toContain(p);
    expect(routes).toContain(`/guides/${ADULTS_60_PLUS.slug}`);
    for (const t of GUIDE_TRACKS) expect(routes).toContain(`/guides/${t.slug}`);
    for (const { t, l } of lessons) expect(routes).toContain(`/guides/${t.slug}/${l.slug}`);
    expect(routes.length).toBe(STATIC_GUIDE_PAGES.length + 1 + GUIDE_TRACKS.length + lessons.length);
  });

  it('uses lowercase, URL-safe paths without trailing slashes', () => {
    for (const r of routes) expect(r, r).toMatch(/^\/guides(\/[a-z0-9]+(-[a-z0-9]+)*)*$/);
  });

  it('track and pathway slugs do not collide with each other or static pages', () => {
    const top = [...STATIC_GUIDE_PAGES.slice(1), `/guides/${ADULTS_60_PLUS.slug}`, ...GUIDE_TRACKS.map((t) => `/guides/${t.slug}`)];
    expect(new Set(top).size).toBe(top.length);
  });

  it('finds previous and next lessons within a track', () => {
    const t = GUIDE_TRACKS[0];
    expect(lessonNeighbours(t, t.lessons[0].slug)).toEqual({ prev: null, next: t.lessons[1] });
    const last = t.lessons[t.lessons.length - 1];
    expect(lessonNeighbours(t, last.slug).next).toBeNull();
    expect(lessonNeighbours(t, 'not-a-lesson')).toEqual({ prev: null, next: null });
  });
});

describe('lesson page metadata', () => {
  // Titles become "<lesson> | <track> | AI Systems DNA"; the description is the lesson's "win".
  it('every lesson has a unique title', () => {
    const titles = lessons.map(({ l }) => l.title.trim().toLowerCase());
    const dupes = titles.filter((x, i) => titles.indexOf(x) !== i);
    expect(dupes).toEqual([]);
  });

  it('every lesson has a unique, non-trivial description', () => {
    const wins = lessons.map(({ l }) => l.win.trim());
    expect(wins.filter((x, i) => wins.indexOf(x) !== i)).toEqual([]);
    for (const { t, l } of lessons) expect(l.win.length, `${t.slug}/${l.slug}`).toBeGreaterThanOrEqual(40);
  });

  it('track titles and descriptions are unique', () => {
    expect(new Set(GUIDE_TRACKS.map((t) => t.title)).size).toBe(GUIDE_TRACKS.length);
    expect(new Set(GUIDE_TRACKS.map((t) => t.description)).size).toBe(GUIDE_TRACKS.length);
  });

  it('official source links are absolute https URLs', () => {
    for (const { t, l } of lessons) for (const s of l.sources ?? []) {
      expect(s.url, `${t.slug}/${l.slug}`).toMatch(/^https:\/\//);
    }
  });
});
