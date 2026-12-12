export const TEXT_SIZE_KEY = 'ai-systems-dna-text-size';
export const SIZES = [
  { id: 'normal', label: 'A', name: 'Normal text', pct: '100%' },
  { id: 'large', label: 'A+', name: 'Larger text', pct: '112.5%' },
  { id: 'xlarge', label: 'A++', name: 'Largest text', pct: '125%' },
] as const;
export type SizeId = (typeof SIZES)[number]['id'];

export function readSize(): SizeId {
  try {
    const v = localStorage.getItem(TEXT_SIZE_KEY);
    return SIZES.some((s) => s.id === v) ? (v as SizeId) : 'normal';
  } catch {
    return 'normal';
  }
}

/** Applies the saved text size to the page. Call once near the app root. */
export function applySavedTextSize() {
  const s = SIZES.find((x) => x.id === readSize());
  if (s && typeof document !== 'undefined') document.documentElement.style.fontSize = s.id === 'normal' ? '' : s.pct;
}

