import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { CONCEPTS } from '../../data/concepts';
import { CONCEPT_EVIDENCE, conceptsWithEvidence, supportedConcepts } from '../conceptEvidence';

const ROOT = join(__dirname, '..', '..', '..');
const block = (file: string) =>
  readFileSync(join(ROOT, file), 'utf-8').match(/\/\/ <concept-evidence>\n[\s\S]*?\/\/ <\/concept-evidence>/)?.[0];

describe('concept evidence', () => {
  it('is the same in the newsletter function as in the site', () => {
    const site = block('src/lib/conceptEvidence.ts');
    expect(site).toBeTruthy();
    expect(block('supabase/functions/process-newsletter/index.ts')).toBe(site);
  });

  it('covers every concept on the map, in map order', () => {
    expect(CONCEPT_EVIDENCE.map((c) => c.id)).toEqual(CONCEPTS.map((c) => c.id));
  });

  it('lists every concept id in each of the function prompts', () => {
    const fn = readFileSync(join(ROOT, 'supabase/functions/process-newsletter/index.ts'), 'utf-8');
    const list = CONCEPTS.map((c) => c.id).join(', ');
    expect(fn.split(list).length - 1).toBe(3);
  });

  it('drops tags the text does not back up', () => {
    const dwarfPlanet = {
      title: 'PhD student used an AI model to spot a possible dwarf planet in public telescope archives',
      summary: 'She asked the assistant to compare thousands of archived sky images and flag objects that moved.',
      tags: ['astronomy'],
    };
    expect(supportedConcepts(dwarfPlanet, ['rag', 'search'])).toEqual([]);

    const tracker = { title: 'Build a shared campaign tracker in a spreadsheet', summary: 'Rest easy: the sheet updates itself.' };
    expect(supportedConcepts(tracker, ['apis', 'tool-calling'])).toEqual([]);
  });

  it('keeps tags the text does back up, in the suggested order, three at most', () => {
    const archive = {
      title: 'Reader built a searchable archive of handwritten family letters',
      summary: 'The assistant answers questions from the scanned letters and cites its sources. It uses embeddings and an agent.',
    };
    expect(supportedConcepts(archive, ['RAG ', 'planning', 'embeddings'])).toEqual(['rag', 'embeddings']);
    expect(supportedConcepts(archive, ['agents', 'rag', 'embeddings', 'rag'])).toEqual(['agents', 'rag', 'embeddings']);
  });

  it('treats an empty pick as "none", and no pick as "use the text"', () => {
    const release = { title: 'Lab releases Nova 3, a faster mid-tier model', summary: 'Benchmark scores rose and the API price fell.' };
    expect(supportedConcepts(release, [])).toEqual([]);
    expect(supportedConcepts(release, null)).toEqual(['llms', 'evaluation', 'apis']);
    expect(supportedConcepts({ title: 'Scientists grow mouse embryos outside the womb' }, null)).toEqual([]);
  });

  it('does not read everyday words as concepts', () => {
    const text = {
      title: 'A workflow for trip planning',
      summary: 'Search for flights, then rest. The model railway club tested nothing. Safety first.',
    };
    expect(conceptsWithEvidence(text)).toEqual([]);
  });
});
