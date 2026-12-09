import stats from 'virtual:content-stats';
import { CONCEPTS } from '../data/concepts';
import { PLAIN_ENGLISH, lessonSlugFor, usesPlainWording } from '../data/plainEnglish';

/**
 * One place for every time estimate on the site, all worked out from the
 * actual content:
 *
 *   article  = words in the Deep Dive / 200 words per minute
 *   quiz     = 15 seconds per question
 *   overview = words on the lesson page itself / 200 words per minute
 *   lesson   = overview + article + quiz
 *   path     = sum of its lessons
 */
const WORDS_PER_MINUTE = 200;
const SECONDS_PER_QUIZ_QUESTION = 15;

const CONCEPTS_BY_ID = Object.fromEntries(CONCEPTS.map((c) => [c.id, c]));

function countWords(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

function minutesForWords(words: number): number {
  return words > 0 ? Math.max(1, Math.round(words / WORDS_PER_MINUTE)) : 0;
}

/** Minutes to read a Deep Dive article (0 if the article doesn't exist). */
export function articleMinutes(slug: string): number {
  return minutesForWords(stats.articleWords[slug] ?? 0);
}

/** Minutes to take an article's quiz (0 if it has none). */
export function quizMinutes(slug: string): number {
  const questions = stats.quizQuestions[slug] ?? 0;
  return questions > 0 ? Math.max(1, Math.round((questions * SECONDS_PER_QUIZ_QUESTION) / 60)) : 0;
}

/** "5 min read" */
export function articleReadTimeLabel(slug: string): string {
  return `${articleMinutes(slug)} min read`;
}

/** Shortest and longest read among the given articles, in minutes. */
export function articleMinutesRange(slugs: string[]): { min: number; max: number } | null {
  const minutes = slugs.map(articleMinutes).filter((m) => m > 0);
  if (minutes.length === 0) return null;
  return { min: Math.min(...minutes), max: Math.max(...minutes) };
}

export interface LessonTime {
  /** The lesson page itself. */
  overview: number;
  /** The linked Deep Dive, if the lesson has one. */
  article: number;
  /** The quiz at the end of that Deep Dive, if it has one. */
  quiz: number;
  /** overview + article + quiz */
  total: number;
}

/** Time for one lesson. `pathId` matters because paths can use different wording and Deep Dives. */
export function lessonTime(conceptId: string, pathId?: string | null): LessonTime {
  const concept = CONCEPTS_BY_ID[conceptId];
  if (!concept) return { overview: 0, article: 0, quiz: 0, total: 0 };

  const plain = PLAIN_ENGLISH[conceptId];
  const plainWording = usesPlainWording(pathId) ? plain : undefined;
  const pageText = [
    plain?.plain, plain?.analogy, plain?.example,
    concept.description,
    plainWording?.whyPlain ?? `${concept.whyItMatters} ${concept.whyShouldICare}`,
    (plainWording?.mistakesPlain ?? concept.commonMistakes).join(' '),
  ].filter(Boolean).join(' ');

  const slug = lessonSlugFor(conceptId, pathId);
  const overview = minutesForWords(countWords(pageText));
  const article = slug ? articleMinutes(slug) : 0;
  const quiz = slug ? quizMinutes(slug) : 0;
  return { overview, article, quiz, total: overview + article + quiz };
}

/** Total time for a list of lessons (a learning path or a goal roadmap). */
export function lessonsTotalMinutes(conceptIds: string[], pathId?: string | null): number {
  return conceptIds.reduce((sum, id) => sum + lessonTime(id, pathId).total, 0);
}
