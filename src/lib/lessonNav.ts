import { LEARNING_PATH_DEFS, type LearningPathDef } from '../data/learningPaths';
import type { ProgressStatus } from '../data/roadmaps';

export interface LessonPosition {
  path: LearningPathDef;
  index: number;
  total: number;
  prevId: string | null;
  nextId: string | null;
}

/** Where a concept sits inside a learning path, or null if it isn't part of it. */
export function getLessonPosition(pathId: string | null, conceptId: string): LessonPosition | null {
  if (!pathId) return null;
  const path = LEARNING_PATH_DEFS.find((p) => p.id === pathId);
  if (!path) return null;
  const index = path.conceptIds.indexOf(conceptId);
  if (index === -1) return null;
  return {
    path,
    index,
    total: path.conceptIds.length,
    prevId: index > 0 ? path.conceptIds[index - 1] : null,
    nextId: index < path.conceptIds.length - 1 ? path.conceptIds[index + 1] : null,
  };
}

/** URL for a lesson inside a path. */
export function lessonUrl(conceptId: string, pathId: string): string {
  return `/concepts/${conceptId}?path=${encodeURIComponent(pathId)}`;
}

/** The lesson a learner should open when they click "Start" or "Continue" on a path. */
export function startLessonUrl(pathId: string, progress: Record<string, ProgressStatus>): string {
  const path = LEARNING_PATH_DEFS.find((p) => p.id === pathId);
  if (!path) return '/';
  const next = path.conceptIds.find((id) => progress[id] !== 'completed') ?? path.conceptIds[0];
  return lessonUrl(next, pathId);
}

/** True when every lesson in the path is marked done. */
export function isPathComplete(pathId: string, progress: Record<string, ProgressStatus>): boolean {
  const path = LEARNING_PATH_DEFS.find((p) => p.id === pathId);
  return !!path && path.conceptIds.every((id) => progress[id] === 'completed');
}

/** The next path to suggest after finishing one: the first later path that isn't finished yet. */
export function nextPathAfter(pathId: string, progress: Record<string, ProgressStatus>): LearningPathDef | null {
  const index = LEARNING_PATH_DEFS.findIndex((p) => p.id === pathId);
  if (index === -1) return null;
  const later = [...LEARNING_PATH_DEFS.slice(index + 1), ...LEARNING_PATH_DEFS.slice(0, index)];
  return later.find((p) => !isPathComplete(p.id, progress)) ?? null;
}
