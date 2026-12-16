import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, Clock, Copy, Check, Target, Package, ShieldAlert, SearchCheck, PlayCircle, BookOpen, CheckCircle2, Trophy,
  ExternalLink, HelpCircle, Info, AlertTriangle, MessageSquare, Bot, CornerDownRight, FileText, Search, Download, Dumbbell, BookMarked,
} from 'lucide-react';
import PracticeExercise from '../components/guides/PracticeExercise';
import { PRACTICE } from '../data/guides/practice';
import { LESSON_RESOURCES } from '../data/guides/samples';
import NavBar from '../components/NavBar';
import TextSizeControl from '../components/guides/TextSizeControl';
import { ToolTabs } from '../components/guides/ToolPicker';
import NotFoundPage from './NotFoundPage';
import { getTrack, TOOL_OPTIONS, type ToolSection, type ToolId, type WorkedExample } from '../data/guides';
import { loadGuideProgress, setLessonDone, loadToolPrefs, saveToolPref, lessonKey, loadPracticeProgress, setPracticeDone, type ToolPrefs } from '../lib/guideProgress';
import { setPageMeta } from '../lib/seo';
import { TRACK_CATEGORY, addItem, hasText, loadPlaybook, makeItem, savePlaybook } from '../lib/playbook';

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch { /* clipboard blocked: the text is still selectable */ }
  };
  return (
    <button
      type="button"
      onClick={copy}
      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold border transition-all ${
        copied ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-300' : 'border-white/10 bg-white/[0.04] text-white/60 hover:text-white hover:border-white/25'
      }`}
    >
      {copied ? <Check className="w-3 h-3" aria-hidden="true" /> : <Copy className="w-3 h-3" aria-hidden="true" />}
      <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
      {!copied && <span className="sr-only"> "{label}"</span>}
    </button>
  );
}

function SavePromptButton({ title, text, trackSlug, source }: { title: string; text: string; trackSlug: string; source: string }) {
  const [saved, setSaved] = useState(() => hasText(loadPlaybook(), text));
  if (saved) {
    return (
      <Link to="/guides/playbook" className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold border border-emerald-400/40 bg-emerald-500/10 text-emerald-300 hover:text-emerald-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400">
        <BookMarked className="w-3 h-3" aria-hidden="true" /> In playbook<span className="sr-only">: open my playbook</span>
      </Link>
    );
  }
  return (
    <button
      type="button"
      onClick={() => {
        const items = loadPlaybook();
        if (!hasText(items, text)) savePlaybook(addItem(items, makeItem({ title, text, category: TRACK_CATEGORY[trackSlug] ?? 'Other', source })));
        setSaved(true);
      }}
      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold border border-white/10 bg-white/[0.04] text-white/70 hover:text-white hover:border-white/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
    >
      <BookMarked className="w-3 h-3" aria-hidden="true" /> Save<span className="sr-only"> "{title}" to my playbook</span>
    </button>
  );
}

function SectionTitle({ icon: Icon, children, color = 'text-cyan-400' }: { icon: typeof Target; children: React.ReactNode; color?: string }) {
  return (
    <h2 className="flex items-center gap-2 text-lg font-bold text-white mb-3">
      <Icon className={`w-[18px] h-[18px] ${color}`} aria-hidden="true" />
      {children}
    </h2>
  );
}

function ToolSectionBlock({ section, prefs, onPick }: { section: ToolSection; prefs: ToolPrefs; onPick: (id: string) => void }) {
  const selected = prefs[section.kind];
  const valid = (TOOL_OPTIONS[section.kind].some((o) => o.id === selected) ? selected : TOOL_OPTIONS[section.kind][0].id) as ToolId;
  const steps = section.steps[valid] ?? section.fallback ?? [];
  const requires = section.requires?.[valid];
  const help = section.help?.[valid];
  const notFound = section.notFound?.[valid];
  const checked = section.checked?.[valid];
  return (
    <section className="mb-10">
      <h2 className="text-lg font-bold text-white mb-3">{section.title}</h2>
      <div className="mb-4">
        <ToolTabs kind={section.kind} value={valid} onChange={onPick} />
      </div>
      {requires && (
        <div className="flex gap-2 mb-4 px-3 py-2.5 rounded-lg border border-sky-400/30 bg-sky-500/[0.08] text-sm text-sky-50 leading-relaxed">
          <Info className="w-4 h-4 text-sky-300 flex-shrink-0 mt-0.5" aria-hidden="true" />
          <span><span className="font-semibold text-sky-200">You'll need: </span>{requires}</span>
        </div>
      )}
      <ol className="space-y-2.5">
        {steps.map((s, i) => (
          <li key={i} className="flex gap-3 text-sm text-white/80 leading-relaxed">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-cyan-500/15 text-cyan-300 text-xs font-bold flex items-center justify-center mt-0.5">{i + 1}</span>
            <span>{s}</span>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-xs text-white/55">
        {checked
          ? <>Checked against the official help page on {checked}. Menus change; if yours looks different, see below.</>
          : <>These steps haven't been re-checked against an official help page yet. If your screen looks different, see below.</>}
      </p>
      {(notFound || help) && (
        <div className="mt-4 p-3 rounded-lg border border-white/[0.1] bg-white/[0.03] text-sm leading-relaxed">
          {notFound && (
            <p className="flex gap-2 text-white/75">
              <HelpCircle className="w-3.5 h-3.5 text-white/55 flex-shrink-0 mt-0.5" />
              <span><span className="font-semibold text-white/80">Don't see this option? </span>{notFound}</span>
            </p>
          )}
          {help && (
            <a href={help.url} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1 text-cyan-300 hover:text-cyan-200 ${notFound ? 'mt-2 ml-5' : ''}`}>
              Official help: {help.label} <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
      )}
    </section>
  );
}

function ExampleBubble({ who, text }: { who: 'you' | 'ai'; text: string }) {
  const you = who === 'you';
  return (
    <div className="flex gap-2.5">
      <div className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center ${you ? 'bg-white/[0.08] text-white/60' : 'bg-violet-500/20 text-violet-300'}`}>
        {you ? <MessageSquare className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-[10px] font-semibold uppercase tracking-widest text-white/55 mb-1">{you ? 'You typed' : 'AI answered'}</div>
        <p className={`text-sm leading-relaxed whitespace-pre-wrap rounded-lg px-3 py-2.5 ${you ? 'bg-white/[0.04] text-white/75' : 'bg-violet-500/[0.07] border border-violet-400/15 text-white/80'}`}>{text}</p>
      </div>
    </div>
  );
}

const VERDICT_STYLE = {
  good: { box: 'border-emerald-400/25 bg-emerald-500/[0.06]', text: 'text-emerald-300', label: 'Good answer. What to check' },
  fix: { box: 'border-amber-400/30 bg-amber-500/[0.07]', text: 'text-amber-300', label: 'What went wrong' },
  check: { box: 'border-sky-400/30 bg-sky-500/[0.07]', text: 'text-sky-300', label: "The AI can't settle this one" },
} as const;

function WorkedExampleBlock({ example }: { example: WorkedExample }) {
  const v = VERDICT_STYLE[example.verdict];
  const Icon = example.verdict === 'fix' ? AlertTriangle : example.verdict === 'check' ? Search : CheckCircle2;
  return (
    <section className="mb-10">
      <h2 className="text-lg font-bold text-white mb-1">Worked example</h2>
      <p className="text-xs text-white/60 mb-4">{example.setup} <span className="text-white/55">(Illustration with made-up details. Real answers vary in wording.)</span></p>
      <div className="space-y-3 p-4 rounded-xl border border-white/[0.08] bg-white/[0.02]">
        {example.evidence && example.evidence.length > 0 && (
          <div>
            <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-white/55 mb-2">
              <FileText className="w-3 h-3" /> The source papers (check the answer against these)
            </div>
            <div className="grid gap-2 sm:grid-cols-3">
              {example.evidence.map((e) => (
                <div key={e.label} className="rounded-lg border border-white/[0.1] bg-[#f5f1e6]/[0.04] p-2.5">
                  <div className="text-xs font-semibold text-white/70 mb-1">{e.label}</div>
                  <p className="text-xs text-white/60 leading-relaxed whitespace-pre-wrap font-mono">{e.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}
        <ExampleBubble who="you" text={example.input} />
        <ExampleBubble who="ai" text={example.output} />
        <div className={`p-3 rounded-lg border ${v.box}`}>
          <div className={`flex items-center gap-1.5 text-xs font-bold mb-1.5 ${v.text}`}>
            <Icon className="w-3.5 h-3.5" />
            {v.label}
          </div>
          <ul className="space-y-1.5">
            {example.review.map((r) => <li key={r} className="text-sm text-white/70 leading-relaxed">{r}</li>)}
          </ul>
        </div>
        {example.followUp && (
          <div className="space-y-3 pt-1">
            <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-cyan-300/80">
              <CornerDownRight className="w-3 h-3" /> The fix: a follow-up message
            </div>
            <ExampleBubble who="you" text={example.followUp.input} />
            <ExampleBubble who="ai" text={example.followUp.output} />
          </div>
        )}
        {example.outsideCheck && (
          <div className="p-3 rounded-lg border border-white/[0.1] bg-white/[0.03]">
            <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-widest text-sky-300/80 mb-1.5">
              <CornerDownRight className="w-3 h-3" /> The fix: check the source yourself
            </div>
            <p className="text-sm text-white/70 leading-relaxed">{example.outsideCheck}</p>
          </div>
        )}
      </div>
    </section>
  );
}

export default function GuideLessonPage() {
  const { track: trackSlug, lesson: lessonSlug } = useParams();
  const navigate = useNavigate();
  const track = getTrack(trackSlug);
  const index = track ? track.lessons.findIndex((l) => l.slug === lessonSlug) : -1;
  const lesson = track && index >= 0 ? track.lessons[index] : undefined;

  const [prefs, setPrefs] = useState(loadToolPrefs);
  const [progress, setProgress] = useState(loadGuideProgress);
  const [practice, setPractice] = useState(loadPracticeProgress);

  useEffect(() => {
    if (track && lesson) {
      setPageMeta({
        title: `${lesson.title} | ${track.title} | AI Systems DNA`,
        description: lesson.win,
        path: `/guides/${track.slug}/${lesson.slug}`,
        type: 'article',
      });
    }
  }, [track, lesson]);

  if (!track || !lesson) return <NotFoundPage />;

  const key = lessonKey(track.slug, lesson.slug);
  const done = !!progress[key];
  const exercise = PRACTICE[key];
  const resources = LESSON_RESOURCES[key] ?? [];
  const prev = index > 0 ? track.lessons[index - 1] : null;
  const next = index < track.lessons.length - 1 ? track.lessons[index + 1] : null;
  const pick = (kind: ToolSection['kind']) => (id: string) => setPrefs(saveToolPref(kind, id));
  const allDone = track.lessons.every((l) => (l.slug === lesson.slug ? true : progress[lessonKey(track.slug, l.slug)]));

  const generalSteps = lesson.steps && lesson.steps.length > 0 ? (
            <section className="mb-10">
              <h2 className="text-lg font-bold text-white mb-4">{lesson.stepsTitle ?? 'How to do it'}</h2>
              <div className="space-y-4">
                {lesson.steps.map((s) => (
                  <div key={s.title}>
                    <h3 className="text-sm font-semibold text-white mb-1">{s.title}</h3>
                    <p className="text-sm text-white/75 leading-relaxed whitespace-pre-line">{s.body}</p>
                  </div>
                ))}
              </div>
            </section>
  ) : null;

  const markDone = () => {
    setProgress(setLessonDone(key, true));
    if (next) navigate(`/guides/${track.slug}/${next.slug}`);
  };

  return (
    <div className="min-h-screen bg-[#080c14] text-white font-sans antialiased">
      <NavBar />
      <main id="main-content" className="relative pt-14">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <Link to={`/guides/${track.slug}`} className="inline-flex items-center gap-1.5 text-xs text-white/55 hover:text-white/70 transition-colors group">
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" aria-hidden="true" />
              {track.title}
            </Link>
            <TextSizeControl />
          </div>

          {/* Lesson bar */}
          <nav aria-label={`Lessons in ${track.title}`} className="mb-8 p-4 rounded-xl border border-white/[0.08] bg-white/[0.03]">
            <div className="flex items-center justify-between gap-3 mb-2">
              <span className="text-xs font-semibold text-white truncate">{track.title}</span>
              <span className="text-xs text-white/60 flex-shrink-0">Lesson {index + 1} of {track.lessons.length}</span>
            </div>
            <div className="flex gap-1">
              {track.lessons.map((l, i) => (
                <Link
                  key={l.slug}
                  to={`/guides/${track.slug}/${l.slug}`}
                  title={l.title}
                  aria-label={`Lesson ${i + 1}: ${l.title}${progress[lessonKey(track.slug, l.slug)] ? ' (done)' : ''}`}
                  aria-current={i === index ? 'page' : undefined}
                  className={`h-1.5 flex-1 rounded-full transition-colors ${
                    i === index ? 'bg-cyan-400' : progress[lessonKey(track.slug, l.slug)] ? 'bg-emerald-500/70' : 'bg-white/[0.12] hover:bg-white/25'
                  }`}
                />
              ))}
            </div>
          </nav>

          {/* Header */}
          <h1 className="text-3xl sm:text-4xl font-bold leading-tight mb-3">{lesson.title}</h1>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-white/55 mb-6">
            <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {lesson.minutes} min</span>
            <span className="inline-flex items-center gap-1"><Package className="w-3.5 h-3.5" /> You need: {lesson.youNeed.join(', ')}</span>
            {done && <span className="inline-flex items-center gap-1 text-emerald-300"><CheckCircle2 className="w-3.5 h-3.5" /> Done</span>}
            {exercise && <a href="#practice-heading" className="inline-flex items-center gap-1 text-violet-300 hover:text-violet-200"><Dumbbell className="w-3.5 h-3.5" aria-hidden="true" /> {practice[key] ? 'Practice done' : 'Includes practice'}</a>}
            {track.checked && <span>Content reviewed {track.checked}</span>}
          </div>

          <div className="mb-8 p-4 rounded-xl border border-cyan-400/20 bg-cyan-500/[0.06]">
            <div className="flex items-start gap-2.5">
              <Target className="w-[18px] h-[18px] text-cyan-300 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-white/85 leading-relaxed"><span className="font-semibold text-cyan-200">The win: </span>{lesson.win}</p>
            </div>
          </div>

          <p className="text-white/65 leading-relaxed mb-10">{lesson.why}</p>

          {!lesson.stepsAfterTools && generalSteps}

          {/* Steps for the learner's tools */}
          {lesson.toolSections?.map((section) => (
            <ToolSectionBlock key={section.title} section={section} prefs={prefs} onPick={pick(section.kind)} />
          ))}

          {lesson.stepsAfterTools && generalSteps}

          {/* Reference table */}
          {lesson.table && (
            <section className="mb-10">
              <h2 className="text-lg font-bold text-white mb-3">{lesson.table.caption}</h2>
              <div className="overflow-x-auto rounded-xl border border-white/[0.08]">
                <table className="w-full text-left text-xs">
                  <thead className="bg-white/[0.04]">
                    <tr>{lesson.table.headers.map((h) => <th key={h} className="px-3 py-2 font-semibold text-white/60">{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {lesson.table.rows.map((row) => (
                      <tr key={row[0]} className="border-t border-white/[0.05]">
                        {row.map((cell, i) => <td key={i} className={`px-3 py-2.5 align-top ${i === 0 ? 'font-semibold text-white' : 'text-white/60'}`}>{cell}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {lesson.table.note && <p className="text-xs text-white/55 mt-2">{lesson.table.note}</p>}
            </section>
          )}

          {/* Prompts */}
          <section className="mb-10">
            <h2 className="text-lg font-bold text-white mb-1">Copy-paste prompts</h2>
            <p className="text-xs text-white/60 mb-4">Paste into your assistant, then replace anything in [brackets]. Use Save to keep the ones you like in <Link to="/guides/playbook" className="text-cyan-300 underline underline-offset-2">your playbook</Link>.</p>
            <div className="space-y-3">
              {lesson.prompts.map((p) => (
                <div key={p.label} className="rounded-xl border border-white/[0.08] bg-white/[0.02] overflow-hidden">
                  <div className="flex items-center justify-between gap-3 px-4 py-2 border-b border-white/[0.06] bg-white/[0.02]">
                    <span className="text-xs font-semibold text-white/75">{p.label}</span>
                    <div className="flex items-center gap-1.5">
                      <SavePromptButton title={p.label} text={p.text} trackSlug={track.slug} source={key} />
                      <CopyButton text={p.text} label={p.label} />
                    </div>
                  </div>
                  <p className="px-4 py-3 text-sm text-white/70 leading-relaxed whitespace-pre-wrap">{p.text}</p>
                </div>
              ))}
            </div>
          </section>

          {lesson.example && <WorkedExampleBlock example={lesson.example} />}

          {exercise && (
            <PracticeExercise
              key={key}
              exercise={exercise}
              done={!!practice[key]}
              onDone={(d) => setPractice(setPracticeDone(key, d))}
            />
          )}

          {resources.length > 0 && (
            <section className="mb-10" aria-labelledby="resources-heading">
              <h2 id="resources-heading" className="text-lg font-bold text-white mb-1">Practice files</h2>
              <p className="text-xs text-white/60 mb-3">Made up for practice, so you can try this lesson without using your own documents.</p>
              <ul className="space-y-2">
                {resources.map((r) => {
                  const inner = (
                    <>
                      {r.kind === 'file' ? <Download className="w-4 h-4 text-cyan-300 flex-shrink-0 mt-0.5" aria-hidden="true" /> : <FileText className="w-4 h-4 text-cyan-300 flex-shrink-0 mt-0.5" aria-hidden="true" />}
                      <span>
                        <span className="block text-sm font-semibold text-white">{r.label}</span>
                        <span className="block text-xs text-white/60 leading-relaxed">{r.note}</span>
                      </span>
                    </>
                  );
                  const cls = 'flex items-start gap-3 p-3 rounded-xl border border-white/[0.1] bg-white/[0.03] hover:bg-white/[0.06] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400';
                  return (
                    <li key={r.href}>
                      {r.kind === 'file'
                        ? <a href={r.href} download className={cls}>{inner}</a>
                        : <Link to={r.href} className={cls}>{inner}</Link>}
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          {/* Check its work */}
          <section className="mb-10">
            <SectionTitle icon={SearchCheck} color="text-amber-400">Check its work</SectionTitle>
            <ul className="space-y-2">
              {lesson.checkWork.map((c) => (
                <li key={c} className="flex gap-2 text-sm text-white/65 leading-relaxed">
                  <span className="text-amber-400/70 mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-400/70 flex-shrink-0" />
                  {c}
                </li>
              ))}
            </ul>
          </section>

          {/* Privacy */}
          <section className="mb-10 p-4 rounded-xl border border-rose-400/20 bg-rose-500/[0.05]">
            <SectionTitle icon={ShieldAlert} color="text-rose-300">Privacy note</SectionTitle>
            <p className="text-sm text-white/70 leading-relaxed">{lesson.privacy}</p>
          </section>

          {/* Try it */}
          <section className="mb-8 p-5 rounded-xl border border-emerald-400/25 bg-emerald-500/[0.06]">
            <SectionTitle icon={PlayCircle} color="text-emerald-300">Try it now</SectionTitle>
            <p className="text-sm text-white/80 leading-relaxed mb-4">{lesson.tryIt}</p>
            {done ? (
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 text-sm text-emerald-300"><CheckCircle2 className="w-4 h-4" /> Marked done</span>
                <button onClick={() => setProgress(setLessonDone(key, false))} className="text-xs text-white/55 hover:text-white/70 underline underline-offset-2">Undo</button>
                {next && (
                  <Link to={`/guides/${track.slug}/${next.slug}`} className="ml-auto inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:text-cyan-200">
                    Next: {next.title} <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            ) : (
              <button
                onClick={markDone}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-sm font-semibold hover:from-emerald-400 hover:to-teal-400 transition-all"
              >
                <CheckCircle2 className="w-4 h-4" />
                {next ? `Mark done and go to lesson ${index + 2}` : 'Mark done and finish the track'}
              </button>
            )}
          </section>

          {done && allDone && (
            <div className="mb-8 p-5 rounded-xl border border-amber-400/25 bg-amber-500/[0.06] text-center">
              <Trophy className="w-7 h-7 text-amber-300 mx-auto mb-2" />
              <p className="text-sm font-semibold text-white mb-1">You finished {track.title}.</p>
              <p className="text-xs text-white/55 mb-3">More practical areas are on the way.</p>
              <Link to="/guides" className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-300 hover:text-cyan-200">
                See all practical guides <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}

          {/* Go deeper */}
          {lesson.goDeeper && (
            <Link to={lesson.goDeeper.href} className="group flex items-center gap-3 p-4 rounded-xl border border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.05] transition-all mb-8">
              <BookOpen className="w-5 h-5 text-violet-300 flex-shrink-0" />
              <div className="flex-1">
                <div className="text-[10px] font-semibold uppercase tracking-widest text-white/55">Curious how it works?</div>
                <div className="text-sm font-semibold text-white group-hover:text-violet-200 transition-colors">{lesson.goDeeper.label}</div>
              </div>
              <ArrowRight className="w-4 h-4 text-white/30 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          )}

          {/* Related lessons */}
          {lesson.related && lesson.related.length > 0 && (
            <nav className="mb-8" aria-labelledby="related-heading">
              <h2 id="related-heading" className="text-sm font-semibold text-white mb-2">Related lessons</h2>
              <ul className="space-y-1.5">
                {lesson.related.map((r) => (
                  <li key={r.href}>
                    <Link to={r.href} className="inline-flex items-center gap-1.5 text-sm text-cyan-300 hover:text-cyan-200 underline underline-offset-2 decoration-cyan-300/30">
                      {r.label} <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {lesson.sources && lesson.sources.length > 0 && (
            <div className="mb-8 text-xs text-white/60">
              <div className="font-semibold text-white/60 mb-1.5">Official sources for this lesson</div>
              <ul className="space-y-1">
                {lesson.sources.map((src) => (
                  <li key={src.url}>
                    <a href={src.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-cyan-300/80 hover:text-cyan-200">
                      {src.label} <ExternalLink className="w-3 h-3" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Prev / next */}
          <div className="flex items-center justify-between gap-3 pt-6 border-t border-white/[0.06] text-sm">
            {prev ? (
              <Link to={`/guides/${track.slug}/${prev.slug}`} className="inline-flex items-center gap-1.5 text-white/60 hover:text-white transition-colors">
                <ArrowLeft className="w-4 h-4" /> {prev.title}
              </Link>
            ) : <span />}
            {next && (
              <Link to={`/guides/${track.slug}/${next.slug}`} className="inline-flex items-center gap-1.5 text-white/60 hover:text-white transition-colors text-right">
                {next.title} <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
