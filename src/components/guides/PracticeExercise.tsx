import { useId, useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw, Dumbbell, Bot, FileText, User, Phone, MessageSquare, Mail } from 'lucide-react';
import type { PracticeContext, PracticeExercise as Exercise, PracticeQuestion } from '../../data/guides/practice';

const CONTEXT_STYLE: Record<PracticeContext['kind'], { icon: typeof Bot; cls: string }> = {
  doc: { icon: FileText, cls: 'border-white/15 bg-white/[0.04]' },
  email: { icon: Mail, cls: 'border-white/15 bg-white/[0.04]' },
  ai: { icon: Bot, cls: 'border-cyan-400/25 bg-cyan-500/[0.05]' },
  you: { icon: User, cls: 'border-white/15 bg-white/[0.03]' },
  caller: { icon: Phone, cls: 'border-amber-400/30 bg-amber-500/[0.06]' },
  text: { icon: MessageSquare, cls: 'border-amber-400/30 bg-amber-500/[0.06]' },
};

function ContextCard({ c }: { c: PracticeContext }) {
  const { icon: Icon, cls } = CONTEXT_STYLE[c.kind];
  return (
    <div className={`p-3 rounded-lg border ${cls}`}>
      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-white/60 mb-1">
        <Icon className="w-3.5 h-3.5" aria-hidden="true" /> {c.label}
      </div>
      <p className="text-sm text-white/85 leading-relaxed">{c.text}</p>
    </div>
  );
}

function Question({ q, n, onCorrect }: { q: PracticeQuestion; n: number; onCorrect: () => void }) {
  const [picked, setPicked] = useState<string | null>(null);
  const [checked, setChecked] = useState<string | null>(null);
  const name = useId();
  const result = checked ? q.choices.find((c) => c.id === checked) : null;
  const solved = !!result?.correct;

  return (
    <fieldset className="mb-6 last:mb-0">
      <legend className="text-sm font-bold text-white mb-2"><span className="text-white/55 mr-1">{n}.</span>{q.prompt}</legend>
      {q.context && <div className="space-y-2 mb-3">{q.context.map((c) => <ContextCard key={c.label} c={c} />)}</div>}
      <div className="space-y-2">
        {q.choices.map((c) => {
          const isPicked = picked === c.id;
          const showRight = solved && c.correct;
          return (
            <label
              key={c.id}
              className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer text-sm leading-relaxed transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-cyan-400 ${
                showRight ? 'border-emerald-400/50 bg-emerald-500/10 text-white'
                  : isPicked ? 'border-cyan-400/50 bg-cyan-500/[0.08] text-white'
                    : 'border-white/12 bg-white/[0.02] text-white/80 hover:bg-white/[0.05]'
              } ${solved ? 'cursor-default' : ''}`}
            >
              <input
                type="radio"
                name={name}
                value={c.id}
                checked={isPicked}
                disabled={solved}
                onChange={() => { setPicked(c.id); setChecked(null); }}
                className="mt-1 accent-cyan-400 flex-shrink-0"
              />
              <span>{c.text}</span>
            </label>
          );
        })}
      </div>

      <div aria-live="polite">
        {result && (
          <div className={`mt-3 flex gap-2 p-3 rounded-lg text-sm leading-relaxed ${result.correct ? 'bg-emerald-500/10 border border-emerald-400/30 text-emerald-50' : 'bg-rose-500/10 border border-rose-400/30 text-rose-50'}`}>
            {result.correct
              ? <CheckCircle2 className="w-4 h-4 text-emerald-300 flex-shrink-0 mt-0.5" aria-hidden="true" />
              : <XCircle className="w-4 h-4 text-rose-300 flex-shrink-0 mt-0.5" aria-hidden="true" />}
            <p><strong className="font-semibold">{result.correct ? 'Correct. ' : 'Not quite. '}</strong>{result.feedback}</p>
          </div>
        )}
      </div>

      {!solved && (
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            disabled={!picked || picked === checked}
            onClick={() => {
              setChecked(picked);
              if (q.choices.find((c) => c.id === picked)?.correct) onCorrect();
            }}
            className="px-4 py-2 rounded-lg bg-cyan-500/20 border border-cyan-400/40 text-sm font-semibold text-cyan-50 hover:bg-cyan-500/30 disabled:opacity-40 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            Check answer
          </button>
          {result && !result.correct && <span className="self-center text-xs text-white/60">Pick another answer and check again.</span>}
        </div>
      )}
    </fieldset>
  );
}

/** A local, deterministic practice exercise. Nothing is sent anywhere. */
export default function PracticeExercise({ exercise, done, onDone }: { exercise: Exercise; done: boolean; onDone: (done: boolean) => void }) {
  const [solved, setSolved] = useState<Set<string>>(new Set());
  const [resetKey, setResetKey] = useState(0);
  const allSolved = solved.size === exercise.questions.length;

  const markSolved = (id: string) => {
    setSolved((prev) => {
      const next = new Set(prev).add(id);
      if (next.size === exercise.questions.length) onDone(true);
      return next;
    });
  };

  return (
    <section className="mb-10 p-5 rounded-xl border border-violet-400/25 bg-violet-500/[0.04]" aria-labelledby="practice-heading">
      <h2 id="practice-heading" className="flex items-center gap-2 text-lg font-bold text-white mb-1">
        <Dumbbell className="w-5 h-5 text-violet-300" aria-hidden="true" /> Practice: {exercise.title}
      </h2>
      <p className="text-xs text-white/60 mb-1">
        Everything here is made up for practice. Nothing you pick is saved or sent anywhere, only whether you finished.
        {done && !allSolved && <span className="ml-1 text-emerald-300">You’ve completed this before.</span>}
      </p>
      <p className="text-sm text-white/75 leading-relaxed mb-4">{exercise.intro}</p>
      {exercise.context && <div className="space-y-2 mb-5">{exercise.context.map((c) => <ContextCard key={c.label} c={c} />)}</div>}

      {exercise.questions.map((q, i) => (
        <Question key={`${q.id}-${resetKey}`} q={q} n={i + 1} onCorrect={() => markSolved(q.id)} />
      ))}

      {allSolved && (
        <div className="mt-5 p-4 rounded-lg border border-emerald-400/30 bg-emerald-500/[0.08]" role="status">
          <p className="text-sm font-semibold text-emerald-200 mb-1">Practice complete</p>
          <p className="text-sm text-white/80 leading-relaxed">{exercise.wrapUp}</p>
        </div>
      )}

      {(solved.size > 0 || done) && (
        <button
          type="button"
          onClick={() => { setSolved(new Set()); setResetKey((k) => k + 1); }}
          className="mt-4 inline-flex items-center gap-1.5 text-xs text-white/60 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /> Start over
        </button>
      )}
    </section>
  );
}
