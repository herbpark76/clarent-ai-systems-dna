import { describe, expect, it } from 'vitest';
import { CONCEPTS, EDGES } from '../../data/concepts';

// These mirror the constants in src/components/ConceptMap.tsx.
const VB_W = 1260;
const VB_H = 720;
const NODE_W = 130;
const NODE_H = 48;
const MIN_GAP = 8;

describe('concept map layout', () => {
  it('no two concept nodes overlap or touch', () => {
    const clashes: string[] = [];
    for (let i = 0; i < CONCEPTS.length; i++) {
      for (let j = i + 1; j < CONCEPTS.length; j++) {
        const a = CONCEPTS[i];
        const b = CONCEPTS[j];
        const gap = Math.max(Math.abs(a.x - b.x) - NODE_W, Math.abs(a.y - b.y) - NODE_H);
        if (gap < MIN_GAP) clashes.push(`${a.id} / ${b.id} (gap ${gap}px)`);
      }
    }
    expect(clashes).toEqual([]);
  });

  it('every node sits fully inside the map', () => {
    for (const c of CONCEPTS) {
      expect(c.x - NODE_W / 2, c.id).toBeGreaterThanOrEqual(0);
      expect(c.x + NODE_W / 2, c.id).toBeLessThanOrEqual(VB_W);
      expect(c.y - NODE_H / 2, c.id).toBeGreaterThanOrEqual(0);
      expect(c.y + NODE_H / 2, c.id).toBeLessThanOrEqual(VB_H);
    }
  });

  it('every edge connects two real concepts', () => {
    const ids = new Set(CONCEPTS.map((c) => c.id));
    for (const e of EDGES) {
      expect(ids.has(e.from), `${e.from} -> ${e.to}`).toBe(true);
      expect(ids.has(e.to), `${e.from} -> ${e.to}`).toBe(true);
    }
  });
});
