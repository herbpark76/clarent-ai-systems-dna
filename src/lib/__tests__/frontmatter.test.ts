import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseFrontmatter } from '../frontmatter';

const fm = (lines: string[]) => parseFrontmatter(['---', ...lines, '---', 'Body'].join('\n')).meta;

describe('parseFrontmatter', () => {
  it('reads an unquoted title that contains a colon', () => {
    expect(fm(['title: Prompt Injection: How It Works']).title).toBe('Prompt Injection: How It Works');
  });

  it('strips double quotes around a value', () => {
    expect(fm(['title: "Workflows vs Agents: Choosing How Much Control"']).title).toBe(
      'Workflows vs Agents: Choosing How Much Control',
    );
  });

  it('strips single quotes around a value', () => {
    expect(fm(["title: 'What''s in a Token?'"]).title).toBe("What's in a Token?");
  });

  it('keeps quotes that are part of the text', () => {
    expect(fm(['title: The "right" amount of context']).title).toBe('The "right" amount of context');
    expect(fm(['title: "Lost in the Middle" explained']).title).toBe('"Lost in the Middle" explained');
  });

  it('unescapes quotes inside a double-quoted value', () => {
    expect(fm(['title: "Why \\"done\\" is not done"']).title).toBe('Why "done" is not done');
  });

  it('strips quotes from list items', () => {
    expect(fm(['concepts: ["rag", \'agents\', search]']).concepts).toEqual(['rag', 'agents', 'search']);
  });

  it('no published article title or description is shown wrapped in quotes', () => {
    const dir = join(process.cwd(), 'content', 'articles');
    for (const file of readdirSync(dir).filter((f) => f.endsWith('.md'))) {
      const { meta } = parseFrontmatter(readFileSync(join(dir, file), 'utf-8'));
      for (const value of [meta.title, meta.description]) {
        expect(/^["'].*["']$/.test(value), `${file}: ${value}`).toBe(false);
      }
      expect(meta.title.length, file).toBeGreaterThan(0);
    }
  });
});
