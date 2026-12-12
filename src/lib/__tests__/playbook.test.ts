import { describe, expect, it } from 'vitest';
import {
  addItem, detectSensitive, hasText, loadPlaybook, makeItem, removeItem, savePlaybook, toJson, toMarkdown, updateItem, PLAYBOOK_KEY,
} from '../playbook';
import { STARTER_WORKFLOWS } from '../../data/guides/workflows';

function memoryStorage() {
  const m = new Map<string, string>();
  return {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => { m.set(k, v); },
    removeItem: (k: string) => { m.delete(k); },
    raw: m,
  };
}

describe('playbook storage', () => {
  it('saves, reloads, edits and deletes', () => {
    const s = memoryStorage();
    let items = addItem([], makeItem({ title: 'Explain a bill', text: 'Explain this bill: [paste]', category: 'Money' }));
    items = addItem(items, makeItem({ title: 'Plan', text: 'Plan my week', category: 'Everyday' }));
    expect(savePlaybook(items, s)).toBe(true);

    const loaded = loadPlaybook(s);
    expect(loaded.map((i) => i.title)).toEqual(['Plan', 'Explain a bill']);

    const edited = updateItem(loaded, loaded[1].id, { text: 'Explain this bill simply: [paste]', category: 'Everyday' });
    expect(edited[1].text).toBe('Explain this bill simply: [paste]');
    expect(edited[1].category).toBe('Everyday');
    expect(edited[1].createdAt).toBe(loaded[1].createdAt);

    const removed = removeItem(edited, edited[0].id);
    expect(removed).toHaveLength(1);
    savePlaybook(removed, s);
    expect(loadPlaybook(s)).toHaveLength(1);
  });

  it('survives corrupt or foreign data', () => {
    const s = memoryStorage();
    s.setItem(PLAYBOOK_KEY, '{not json');
    expect(loadPlaybook(s)).toEqual([]);
    s.setItem(PLAYBOOK_KEY, JSON.stringify({ version: 1, items: [{ id: 'x', title: 't', text: 'ok', category: 'Nope' }, null] }));
    expect(loadPlaybook(s)).toEqual([]);
  });

  it('trims, limits length and gives untitled items a name', () => {
    const item = makeItem({ title: '   ', text: `  ${'a'.repeat(5000)}  `, category: 'Other' });
    expect(item.title).toBe('Untitled prompt');
    expect(item.text.length).toBe(4000);
  });

  it('detects duplicates by text', () => {
    const items = addItem([], makeItem({ title: 'a', text: 'Same text', category: 'Other' }));
    expect(hasText(items, ' Same text ')).toBe(true);
    expect(hasText(items, 'Other text')).toBe(false);
  });
});

describe('export', () => {
  const items = [
    makeItem({ title: 'Weekly plan', text: 'Plan my week: [list]', category: 'Everyday' }),
    makeItem({ title: 'Quotes', text: 'Compare these quotes', category: 'Home & family' }),
  ];
  it('markdown groups by category', () => {
    const md = toMarkdown(items, new Date('2026-12-12T12:00:00Z'));
    expect(md).toContain('# My AI playbook');
    expect(md).toContain('## Everyday');
    expect(md).toContain('### Weekly plan');
    expect(md.indexOf('## Everyday')).toBeLessThan(md.indexOf('## Home & family'));
  });
  it('json round-trips the items', () => {
    const parsed = JSON.parse(toJson(items));
    expect(parsed.items).toHaveLength(2);
    expect(parsed.items[0].title).toBe('Weekly plan');
  });
});

describe('sensitive input check', () => {
  it.each([
    ['My SSN is 123-45-6789', 'Social Security'],
    ['card 4111 1111 1111 1111', 'card or account'],
    ['my password is hunter22', 'password'],
    ['our safe word is pineapple', 'safe word'],
    ['policy number: LM-77812345', 'policy'],
  ])('flags %s', (text, label) => {
    expect(detectSensitive(text).map((h) => h.label).join(' ')).toContain(label);
  });

  it.each([
    'Explain this letter: [paste the letter here]',
    'My mom turns 75 on Saturday. 8 people, about $150.',
    'Plan my week. Dentist Thursday 3:30.',
    'Never type your safe word into a website.',
  ])('does not flag ordinary prompt: %s', (text) => {
    expect(detectSensitive(text)).toEqual([]);
  });

  it('starter workflow prompts are clean templates', () => {
    for (const wf of STARTER_WORKFLOWS) for (const p of wf.prompts) expect(detectSensitive(p.text), p.label).toEqual([]);
  });
});
