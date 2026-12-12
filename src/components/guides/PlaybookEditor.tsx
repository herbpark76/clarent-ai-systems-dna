import { useId, useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { CATEGORIES, detectSensitive, type Category, type SensitiveHit } from '../../lib/playbook';

export interface EditorValue {
  title: string;
  text: string;
  category: Category;
}

/** Add/edit form for a saved prompt, with a warning before saving anything that looks sensitive. */
export default function PlaybookEditor({
  initial, submitLabel, onSave, onCancel,
}: {
  initial: EditorValue;
  submitLabel: string;
  onSave: (v: EditorValue) => void;
  onCancel: () => void;
}) {
  const [v, setV] = useState(initial);
  const [hits, setHits] = useState<SensitiveHit[]>([]);
  const id = useId();
  const canSave = v.text.trim().length > 0;

  const trySave = (force: boolean) => {
    const found = detectSensitive(`${v.title}\n${v.text}`);
    if (found.length && !force) {
      setHits(found);
      return;
    }
    onSave(v);
  };

  const inputCls = 'w-full rounded-lg bg-white/[0.05] border border-white/15 px-3 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400';

  return (
    <form
      onSubmit={(e) => { e.preventDefault(); if (canSave) trySave(false); }}
      className="p-4 rounded-xl border border-cyan-400/25 bg-cyan-500/[0.04] space-y-3"
    >
      <div className="grid sm:grid-cols-[1fr_11rem] gap-3">
        <div>
          <label htmlFor={`${id}-title`} className="block text-xs font-semibold text-white/75 mb-1">Name</label>
          <input id={`${id}-title`} value={v.title} maxLength={120} onChange={(e) => { setV({ ...v, title: e.target.value }); setHits([]); }} placeholder="e.g. Explain a bill" className={inputCls} />
        </div>
        <div>
          <label htmlFor={`${id}-cat`} className="block text-xs font-semibold text-white/75 mb-1">Category</label>
          <select id={`${id}-cat`} value={v.category} onChange={(e) => setV({ ...v, category: e.target.value as Category })} className={`${inputCls} bg-[#101622]`}>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor={`${id}-text`} className="block text-xs font-semibold text-white/75 mb-1">Prompt</label>
        <textarea
          id={`${id}-text`}
          value={v.text}
          maxLength={4000}
          rows={5}
          onChange={(e) => { setV({ ...v, text: e.target.value }); setHits([]); }}
          placeholder="Use [brackets] for the parts you fill in each time, like [paste the letter here]."
          className={inputCls}
          aria-describedby={`${id}-hint`}
        />
        <p id={`${id}-hint`} className="text-[11px] text-white/55 mt-1">Save the reusable wording, not your private details. Use [placeholders] for names, numbers and documents.</p>
      </div>

      {hits.length > 0 && (
        <div role="alert" className="flex gap-2 p-3 rounded-lg border border-amber-400/40 bg-amber-500/10 text-sm text-amber-50">
          <AlertTriangle className="w-4 h-4 text-amber-300 flex-shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-semibold mb-1">This looks like it includes {hits.map((h) => h.label).join(', ')}.</p>
            <p className="text-amber-50/85">Your playbook is stored in this browser, where anyone using this device could see it. Replace it with a [placeholder] before saving.</p>
            <button type="button" onClick={() => trySave(true)} className="mt-2 text-xs underline underline-offset-2 text-amber-200 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 rounded">
              It’s not sensitive, save anyway
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        <button type="submit" disabled={!canSave} className="px-4 py-2 rounded-lg bg-cyan-500/20 border border-cyan-400/40 text-sm font-semibold text-cyan-50 hover:bg-cyan-500/30 disabled:opacity-40 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400">
          {submitLabel}
        </button>
        <button type="button" onClick={onCancel} className="px-4 py-2 rounded-lg border border-white/15 text-sm text-white/70 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400">
          Cancel
        </button>
      </div>
    </form>
  );
}
