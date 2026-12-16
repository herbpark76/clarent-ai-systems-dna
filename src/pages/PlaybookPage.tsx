import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, BookMarked, Check, CheckCircle2, Copy, Download, Dumbbell, HardDrive, Pencil, Plus, Search, Trash2, Undo2,
} from 'lucide-react';
import NavBar from '../components/NavBar';
import TextSizeControl from '../components/guides/TextSizeControl';
import PlaybookEditor, { type EditorValue } from '../components/guides/PlaybookEditor';
import { GUIDE_TRACKS } from '../data/guides';
import { PRACTICE } from '../data/guides/practice';
import { STARTER_WORKFLOWS } from '../data/guides/workflows';
import { clearAllProgress, lessonKey, loadGuideProgress, loadPracticeProgress } from '../lib/guideProgress';
import {
  CATEGORIES, addItem, clearPlaybook, exportFileName, hasText, loadPlaybook, makeItem, removeItem, savePlaybook, toJson, toMarkdown, updateItem,
  type Category, type PlaybookItem,
} from '../lib/playbook';
import { setPageMeta } from '../lib/seo';

function download(name: string, text: string, type: string) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function CopyBtn({ text }: { text: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => { try { await navigator.clipboard.writeText(text); setOk(true); setTimeout(() => setOk(false), 1800); } catch { /* blocked */ } }}
      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold border border-white/15 bg-white/[0.04] text-white/75 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
    >
      {ok ? <Check className="w-3.5 h-3.5 text-emerald-300" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5" aria-hidden="true" />}
      <span aria-live="polite">{ok ? 'Copied' : 'Copy'}</span>
    </button>
  );
}

const btn = 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400';

export default function PlaybookPage() {
  const [items, setItemsState] = useState<PlaybookItem[]>(loadPlaybook);
  const [progress, setProgress] = useState(loadGuideProgress);
  const [practice, setPractice] = useState(loadPracticeProgress);
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [filter, setFilter] = useState<Category | 'All'>('All');
  const [query, setQuery] = useState('');
  const [undo, setUndo] = useState<{ item: PlaybookItem; index: number } | null>(null);
  const [confirmClear, setConfirmClear] = useState<'prompts' | 'progress' | null>(null);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    setPageMeta({
      title: 'My AI playbook | AI Systems DNA',
      description: 'Save, edit and export the AI prompts and workflows you use most, and see your progress through the practical guides. Stored only in your browser.',
      path: '/guides/playbook',
    });
  }, []);

  const setItems = (next: PlaybookItem[], msg?: string) => {
    setItemsState(next);
    const ok = savePlaybook(next);
    setNotice(ok ? (msg ?? '') : 'Your browser isn’t letting this site save data, so changes will be lost when you leave.');
  };

  const allLessons = useMemo(() => GUIDE_TRACKS.flatMap((t) => t.lessons.map((l) => ({ track: t, lesson: l, key: lessonKey(t.slug, l.slug) }))), []);
  const doneCount = allLessons.filter((l) => progress[l.key]).length;
  const practiceKeys = Object.keys(PRACTICE);
  const practiceDone = practiceKeys.filter((k) => practice[k]).length;

  const suggestions = useMemo(() => {
    const started = GUIDE_TRACKS.filter((t) => t.lessons.some((l) => progress[lessonKey(t.slug, l.slug)]));
    const pool = (started.length ? started : [GUIDE_TRACKS[0]]).flatMap((t) => {
      const next = t.lessons.find((l) => !progress[lessonKey(t.slug, l.slug)]);
      return next ? [{ track: t, lesson: next }] : [];
    });
    const unpracticed = allLessons.find((l) => progress[l.key] && PRACTICE[l.key] && !practice[l.key]);
    return { next: pool.slice(0, 3), practice: unpracticed };
  }, [progress, practice, allLessons]);

  const visible = items.filter((i) => (filter === 'All' || i.category === filter)
    && (!query.trim() || `${i.title} ${i.text}`.toLowerCase().includes(query.trim().toLowerCase())));

  const savedCount = (wf: (typeof STARTER_WORKFLOWS)[number]) => wf.prompts.filter((p) => hasText(items, p.text)).length;

  return (
    <div className="min-h-screen bg-[#080c14] text-white font-sans antialiased">
      <NavBar />
      <main id="main-content" className="pt-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <Link to="/guides" className="inline-flex items-center gap-1.5 text-xs text-white/60 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded">
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" /> All practical guides
          </Link>
            <TextSizeControl />
          </div>
          <h1 className="flex items-center gap-3 text-3xl sm:text-4xl font-bold mb-3">
            <BookMarked className="w-8 h-8 text-cyan-300" aria-hidden="true" /> My AI playbook
          </h1>
          <p className="text-white/70 mb-4">Your go-to prompts and routines in one place, so you don’t have to remember them.</p>
          <p className="flex gap-2 text-xs text-white/60 mb-10 p-3 rounded-lg border border-white/10 bg-white/[0.03]">
            <HardDrive className="w-4 h-4 flex-shrink-0 text-white/60" aria-hidden="true" />
            <span>Saved only in this browser on this device. Nothing is sent to us, and there’s no account. Clearing your browser data deletes it, so export a copy if you want to keep it. Save prompt wording, not private details.</span>
          </p>

          <div aria-live="polite" className="sr-only">{notice}</div>
          {notice.includes('isn’t letting') && <p className="mb-4 text-sm text-amber-200">{notice}</p>}

          {/* Progress */}
          <section aria-labelledby="progress-heading" className="mb-12">
            <h2 id="progress-heading" className="text-xl font-bold mb-4">Your progress</h2>
            <div className="grid sm:grid-cols-2 gap-3 mb-4">
              <div className="p-4 rounded-xl border border-white/10 bg-white/[0.03]">
                <div className="flex items-center gap-2 text-sm text-white/70"><CheckCircle2 className="w-4 h-4 text-emerald-300" aria-hidden="true" /> Lessons marked done</div>
                <div className="text-2xl font-bold mt-1">{doneCount} <span className="text-sm font-medium text-white/55">of {allLessons.length}</span></div>
              </div>
              <div className="p-4 rounded-xl border border-white/10 bg-white/[0.03]">
                <div className="flex items-center gap-2 text-sm text-white/70"><Dumbbell className="w-4 h-4 text-violet-300" aria-hidden="true" /> Practice exercises completed</div>
                <div className="text-2xl font-bold mt-1">{practiceDone} <span className="text-sm font-medium text-white/55">of {practiceKeys.length}</span></div>
              </div>
            </div>
            <p className="text-xs text-white/55 mb-4">"Done" means you marked a lesson read, and "completed" means you worked through its practice questions. Neither is a test score. The real test is using it on your own stuff.</p>

            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 mb-6 text-sm">
              {GUIDE_TRACKS.map((t) => {
                const n = t.lessons.filter((l) => progress[lessonKey(t.slug, l.slug)]).length;
                return (
                  <li key={t.slug} className="flex items-center justify-between gap-3">
                    <Link to={`/guides/${t.slug}`} className="text-white/80 hover:text-white underline-offset-2 hover:underline">{t.title}</Link>
                    <span className="text-xs text-white/55 tabular-nums">{n}/{t.lessons.length}</span>
                  </li>
                );
              })}
            </ul>

            <h3 className="text-sm font-bold text-white/85 mb-2">Suggested next</h3>
            <ul className="space-y-2">
              {suggestions.practice && (
                <li>
                  <Link to={`/guides/${suggestions.practice.track.slug}/${suggestions.practice.lesson.slug}#practice-heading`} className="group flex items-center gap-3 p-3 rounded-xl border border-violet-400/25 bg-violet-500/[0.05] text-sm hover:bg-violet-500/[0.1] focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-300">
                    <Dumbbell className="w-4 h-4 text-violet-300" aria-hidden="true" />
                    <span><span className="text-white/60">Practice: </span>{suggestions.practice.lesson.title}</span>
                    <ArrowRight className="w-4 h-4 ml-auto text-white/40 group-hover:text-white" aria-hidden="true" />
                  </Link>
                </li>
              )}
              {suggestions.next.map(({ track, lesson }) => (
                <li key={`${track.slug}/${lesson.slug}`}>
                  <Link to={`/guides/${track.slug}/${lesson.slug}`} className="group flex items-center gap-3 p-3 rounded-xl border border-white/10 bg-white/[0.03] text-sm hover:bg-white/[0.06] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400">
                    <span className="text-white/60 text-xs">{track.title}</span>
                    <span className="font-semibold">{lesson.title}</span>
                    <ArrowRight className="w-4 h-4 ml-auto text-white/40 group-hover:text-white" aria-hidden="true" />
                  </Link>
                </li>
              ))}
              {!suggestions.next.length && !suggestions.practice && <li className="text-sm text-white/60">You’ve finished every course you started. Pick a new one from the <Link to="/guides" className="text-cyan-300 underline">guides</Link>.</li>}
            </ul>
          </section>

          {/* Starter workflows */}
          <section aria-labelledby="workflows-heading" className="mb-12">
            <h2 id="workflows-heading" className="text-xl font-bold mb-1">Starter workflows</h2>
            <p className="text-sm text-white/60 mb-4">Short routines for things that come up again and again. Save the prompts, then fill in the [brackets] each time.</p>
            <div className="space-y-4">
              {STARTER_WORKFLOWS.map((wf) => {
                const saved = savedCount(wf);
                const all = saved === wf.prompts.length;
                return (
                  <article key={wf.id} className="p-5 rounded-xl border border-white/10 bg-white/[0.02]">
                    <h3 className="text-lg font-bold">{wf.title}</h3>
                    <p className="text-xs text-white/55 mb-3">{wf.when}</p>
                    <ol className="list-decimal pl-5 space-y-1 text-sm text-white/75 mb-3">{wf.steps.map((s) => <li key={s}>{s}</li>)}</ol>
                    {wf.prompts.map((p) => (
                      <div key={p.label} className="mb-2 rounded-lg border border-white/[0.08] bg-white/[0.02]">
                        <div className="flex items-center justify-between gap-2 px-3 py-1.5 border-b border-white/[0.06]">
                          <span className="text-xs font-semibold text-white/75">{p.label}</span>
                          <CopyBtn text={p.text} />
                        </div>
                        <p className="px-3 py-2 text-sm text-white/70 whitespace-pre-wrap">{p.text}</p>
                      </div>
                    ))}
                    <p className="text-xs text-amber-100/80 mb-3">{wf.caution}</p>
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        disabled={all}
                        onClick={() => {
                          let next = items;
                          for (const p of [...wf.prompts].reverse()) {
                            if (!hasText(next, p.text)) next = addItem(next, makeItem({ title: `${wf.title}: ${p.label}`, text: p.text, category: wf.category, source: `workflow:${wf.id}` }));
                          }
                          setItems(next, `Saved "${wf.title}" to your playbook.`);
                        }}
                        className={`${btn} ${all ? 'border-emerald-400/30 text-emerald-200' : 'border-cyan-400/40 bg-cyan-500/15 text-cyan-50 hover:bg-cyan-500/25'}`}
                      >
                        {all ? <><Check className="w-3.5 h-3.5" aria-hidden="true" /> In your playbook</> : <><Plus className="w-3.5 h-3.5" aria-hidden="true" /> Save to my playbook</>}
                      </button>
                      <span className="text-xs text-white/55">Learn more: {wf.lessons.map((l, i) => (
                        <span key={l.href}>{i > 0 && ', '}<Link to={l.href} className="text-cyan-300 underline underline-offset-2">{l.label}</Link></span>
                      ))}</span>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Saved prompts */}
          <section aria-labelledby="saved-heading" className="mb-12">
            <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
              <div>
                <h2 id="saved-heading" className="text-xl font-bold">Saved prompts</h2>
                <p className="text-sm text-white/60">{items.length ? `${items.length} saved` : 'Nothing saved yet. Use "Save" on any prompt in a lesson, or add your own.'}</p>
                {items.length > 0 && <p className="text-xs text-white/55 mt-1">The readable copy is a plain text file you can open, print or email to yourself. The data file is for moving your prompts to another app; this site can’t load it back in yet.</p>}
              </div>
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => { setAdding(true); setEditing(null); }} className={`${btn} border-cyan-400/40 bg-cyan-500/15 text-cyan-50 hover:bg-cyan-500/25`}>
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" /> Add a prompt
                </button>
                <button type="button" disabled={!items.length} onClick={() => download(exportFileName('txt'), toMarkdown(items), 'text/plain')} className={`${btn} border-white/15 text-white/75 hover:text-white disabled:opacity-40`}>
                  <Download className="w-3.5 h-3.5" aria-hidden="true" /> Download a readable copy
                </button>
                <button type="button" disabled={!items.length} onClick={() => download(exportFileName('json'), toJson(items), 'application/json')} className={`${btn} border-white/15 text-white/75 hover:text-white disabled:opacity-40`}>
                  <Download className="w-3.5 h-3.5" aria-hidden="true" /> Download as data (.json)
                </button>
              </div>
            </div>

            {adding && (
              <div className="mb-4">
                <PlaybookEditor
                  initial={{ title: '', text: '', category: 'Everyday' }}
                  submitLabel="Save prompt"
                  onCancel={() => setAdding(false)}
                  onSave={(v: EditorValue) => { setItems(addItem(items, makeItem(v)), `Saved "${v.title || 'Untitled prompt'}".`); setAdding(false); }}
                />
              </div>
            )}

            {items.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                <label htmlFor="pb-filter" className="sr-only">Category</label>
                <select id="pb-filter" value={filter} onChange={(e) => setFilter(e.target.value as Category | 'All')} className="rounded-lg bg-[#101622] border border-white/15 px-3 py-2 text-sm text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400">
                  <option value="All">All categories</option>
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                <div className="relative flex-1 min-w-[12rem]">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/45 pointer-events-none" aria-hidden="true" />
                  <label htmlFor="pb-search" className="sr-only">Search saved prompts</label>
                  <input id="pb-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search your prompts" className="w-full pl-9 pr-3 py-2 rounded-lg bg-white/[0.05] border border-white/15 text-sm text-white placeholder:text-white/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400" />
                </div>
              </div>
            )}

            {undo && (
              <div role="status" className="mb-3 flex items-center gap-3 p-3 rounded-lg border border-white/15 bg-white/[0.05] text-sm">
                Deleted "{undo.item.title}".
                <button
                  type="button"
                  onClick={() => { const next = [...items]; next.splice(undo.index, 0, undo.item); setItems(next, 'Restored.'); setUndo(null); }}
                  className={`${btn} ml-auto border-white/20 text-white hover:bg-white/10`}
                >
                  <Undo2 className="w-3.5 h-3.5" aria-hidden="true" /> Undo
                </button>
              </div>
            )}

            <ul className="space-y-3">
              {visible.map((item) => (
                <li key={item.id} className="rounded-xl border border-white/10 bg-white/[0.02]">
                  {editing === item.id ? (
                    <PlaybookEditor
                      initial={{ title: item.title, text: item.text, category: item.category }}
                      submitLabel="Save changes"
                      onCancel={() => setEditing(null)}
                      onSave={(v) => { setItems(updateItem(items, item.id, v), 'Changes saved.'); setEditing(null); }}
                    />
                  ) : (
                    <>
                      <div className="flex flex-wrap items-center gap-2 px-4 py-2 border-b border-white/[0.06]">
                        <h3 className="text-sm font-bold text-white mr-auto">{item.title}</h3>
                        <span className="text-xs px-2 py-0.5 rounded-full border border-white/15 text-white/65">{item.category}</span>
                        <CopyBtn text={item.text} />
                        <button type="button" onClick={() => { setEditing(item.id); setAdding(false); }} aria-label={`Edit ${item.title}`} className={`${btn} border-white/15 text-white/75 hover:text-white`}>
                          <Pencil className="w-3.5 h-3.5" aria-hidden="true" /> Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => { const index = items.findIndex((i) => i.id === item.id); setUndo({ item, index }); setItems(removeItem(items, item.id), 'Deleted.'); }}
                          aria-label={`Delete ${item.title}`}
                          className={`${btn} border-rose-400/30 text-rose-200 hover:bg-rose-500/10`}
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" /> Delete
                        </button>
                      </div>
                      <p className="px-4 py-3 text-sm text-white/75 whitespace-pre-wrap leading-relaxed">{item.text}</p>
                    </>
                  )}
                </li>
              ))}
              {items.length > 0 && !visible.length && <li className="text-sm text-white/60">No saved prompts match.</li>}
            </ul>
          </section>

          {/* Clear data */}
          <section aria-labelledby="clear-heading" className="p-5 rounded-xl border border-rose-400/20 bg-rose-500/[0.03]">
            <h2 id="clear-heading" className="text-base font-bold mb-1">Delete what’s saved on this device</h2>
            <p className="text-xs text-white/60 mb-3">This can’t be undone. Export first if you want a copy.</p>
            <div className="flex flex-wrap gap-2">
              {confirmClear === 'prompts' ? (
                <>
                  <button type="button" onClick={() => { clearPlaybook(); setItemsState([]); setUndo(null); setConfirmClear(null); setNotice('All saved prompts deleted.'); }} className={`${btn} border-rose-400/50 bg-rose-500/20 text-rose-50`}>Yes, delete all saved prompts</button>
                  <button type="button" onClick={() => setConfirmClear(null)} className={`${btn} border-white/15 text-white/75`}>Cancel</button>
                </>
              ) : confirmClear === 'progress' ? (
                <>
                  <button type="button" onClick={() => { clearAllProgress(); setProgress({}); setPractice({}); setConfirmClear(null); setNotice('Progress reset.'); }} className={`${btn} border-rose-400/50 bg-rose-500/20 text-rose-50`}>Yes, reset my progress</button>
                  <button type="button" onClick={() => setConfirmClear(null)} className={`${btn} border-white/15 text-white/75`}>Cancel</button>
                </>
              ) : (
                <>
                  <button type="button" disabled={!items.length} onClick={() => setConfirmClear('prompts')} className={`${btn} border-rose-400/30 text-rose-200 hover:bg-rose-500/10 disabled:opacity-40`}>Delete all saved prompts</button>
                  <button type="button" disabled={!doneCount && !practiceDone} onClick={() => setConfirmClear('progress')} className={`${btn} border-rose-400/30 text-rose-200 hover:bg-rose-500/10 disabled:opacity-40`}>Reset lesson and practice progress</button>
                </>
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
