import { useEffect, useState } from 'react';

const KEY = 'ai-systems-dna-text-size';
const SIZES = [
  { id: 'normal', label: 'A', name: 'Normal text', pct: '100%' },
  { id: 'large', label: 'A+', name: 'Larger text', pct: '112.5%' },
  { id: 'xlarge', label: 'A++', name: 'Largest text', pct: '125%' },
] as const;
type SizeId = (typeof SIZES)[number]['id'];

function readSize(): SizeId {
  try {
    const v = localStorage.getItem(KEY);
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

/**
 * Three-step text size control. Scales everything sized in rem (nearly all
 * text on the site) and remembers the choice in this browser.
 */
export default function TextSizeControl({ className = '' }: { className?: string }) {
  const [size, setSize] = useState<SizeId>(readSize);

  useEffect(() => {
    const s = SIZES.find((x) => x.id === size)!;
    document.documentElement.style.fontSize = s.id === 'normal' ? '' : s.pct;
    try { localStorage.setItem(KEY, size); } catch { /* storage unavailable */ }
  }, [size]);

  return (
    <div role="group" aria-label="Text size" className={`inline-flex items-center gap-1 ${className}`}>
      <span className="text-xs text-white/60 mr-1" aria-hidden="true">Text size</span>
      {SIZES.map((s, i) => (
        <button
          key={s.id}
          type="button"
          aria-pressed={size === s.id}
          aria-label={s.name}
          onClick={() => setSize(s.id)}
          className={`min-w-[2.25rem] h-9 px-2 rounded-lg border font-semibold leading-none focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
            size === s.id ? 'border-cyan-400/60 bg-cyan-500/15 text-white' : 'border-white/15 bg-white/[0.03] text-white/70 hover:text-white'
          }`}
          style={{ fontSize: `${0.8 + i * 0.15}rem` }}
        >
          {s.label}
        </button>
      ))}
    </div>
  );
}
