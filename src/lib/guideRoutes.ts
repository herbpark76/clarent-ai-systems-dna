import type { GuideTrack } from '../data/guides/types';
import type { Pathway } from '../data/guides/pathways';

/**
 * Every public practical-guide URL, in one place. The sitemap and the
 * prerendered (no-JavaScript) pages are both built from this list, so a page
 * can't be in one and missing from the other.
 */

/** Guide pages that aren't a track or a lesson. */
export const STATIC_GUIDE_PAGES = [
  '/guides',
  '/guides/first-5-minutes',
  '/guides/playbook',
  '/guides/family-safety-card',
] as const;

export function guideRoutes(tracks: readonly GuideTrack[], pathways: readonly Pathway[] = []): string[] {
  const routes = [
    ...STATIC_GUIDE_PAGES,
    ...pathways.map((p) => `/guides/${p.slug}`),
    ...tracks.flatMap((t) => [`/guides/${t.slug}`, ...t.lessons.map((l) => `/guides/${t.slug}/${l.slug}`)]),
  ];
  return [...new Set(routes)];
}

/** Lesson before and after this one in its track, for plain-HTML links. */
export function lessonNeighbours(track: GuideTrack, lessonSlug: string) {
  const i = track.lessons.findIndex((l) => l.slug === lessonSlug);
  return {
    prev: i > 0 ? track.lessons[i - 1] : null,
    next: i >= 0 && i < track.lessons.length - 1 ? track.lessons[i + 1] : null,
  };
}
