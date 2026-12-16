// Bundles the TypeScript guide data (and the helpers the build scripts need)
// so plain Node can import it. Used by generate-sitemap.mjs and
// prerender-guides.mjs, so both work from the same lesson list.

import { build } from 'esbuild';
import { mkdirSync, writeFileSync, rmSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

export async function loadGuideData() {
  const outDir = join(ROOT, 'node_modules', '.cache', `guide-data-${process.pid}-${Date.now()}`);
  mkdirSync(outDir, { recursive: true });
  const src = (p) => JSON.stringify(join(ROOT, p));
  const entry = join(outDir, 'entry.ts');
  writeFileSync(
    entry,
    [
      `export { GUIDE_TRACKS } from ${src('src/data/guides/index.ts')};`,
      `export { ADULTS_60_PLUS } from ${src('src/data/guides/pathways.ts')};`,
      `export { LESSON_TAGS, TASK_CARDS } from ${src('src/data/guides/search.ts')};`,
      `export { ASSISTANT_START, FIRST_PROMPT, SAMPLE_IMAGE, VOICE_PROMPT } from ${src('src/data/guides/firstFiveMinutes.ts')};`,
      `export { buildIndex, searchLessons } from ${src('src/lib/guideSearch.ts')};`,
      `export { guideRoutes, lessonNeighbours } from ${src('src/lib/guideRoutes.ts')};`,
    ].join('\n'),
  );
  const outfile = join(outDir, 'guides.mjs');
  try {
    await build({ entryPoints: [entry], bundle: true, format: 'esm', platform: 'node', outfile, logLevel: 'silent' });
    return await import(pathToFileURL(outfile).href);
  } finally {
    rmSync(outDir, { recursive: true, force: true });
  }
}
