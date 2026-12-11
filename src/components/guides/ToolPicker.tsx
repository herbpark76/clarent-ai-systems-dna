import { TOOL_OPTIONS, TOOL_KIND_LABELS, type ToolKind } from '../../data/guides';
import type { ToolPrefs } from '../../lib/guideProgress';

/** A row of pill buttons for one tool kind (assistant, phone or email). */
export function ToolTabs({
  kind, value, onChange, size = 'md',
}: {
  kind: ToolKind;
  value: string;
  onChange: (id: string) => void;
  size?: 'sm' | 'md';
}) {
  const pad = size === 'sm' ? 'px-2.5 py-1 text-[11px]' : 'px-3 py-1.5 text-xs';
  return (
    <div className="flex flex-wrap gap-1.5" role="group" aria-label={`Choose your ${TOOL_KIND_LABELS[kind].toLowerCase()}`}>
      {TOOL_OPTIONS[kind].map((opt) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(opt.id)}
            className={`${pad} rounded-full border font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
              active
                ? 'border-cyan-400/60 bg-cyan-500/15 text-cyan-200'
                : 'border-white/15 bg-white/[0.03] text-white/70 hover:text-white hover:border-white/25'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

/** "Your tools" panel: phone, email and assistant in one place. */
export default function ToolPicker({
  prefs, onChange,
}: {
  prefs: ToolPrefs;
  onChange: (kind: ToolKind, id: string) => void;
}) {
  const kinds: ToolKind[] = ['phone', 'email', 'assistant'];
  return (
    <div className="p-4 rounded-xl border border-white/[0.08] bg-white/[0.02]">
      <div className="text-xs font-semibold text-white mb-1">Your tools</div>
      <p className="text-[11px] text-white/60 mb-3">Lessons show the steps for what you pick. You can change this any time.</p>
      <div className="grid gap-3 sm:grid-cols-3">
        {kinds.map((kind) => (
          <div key={kind}>
            <div className="text-[10px] font-semibold uppercase tracking-widest text-white/55 mb-1.5">{TOOL_KIND_LABELS[kind]}</div>
            <ToolTabs kind={kind} value={prefs[kind]} onChange={(id) => onChange(kind, id)} size="sm" />
          </div>
        ))}
      </div>
    </div>
  );
}
