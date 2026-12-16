import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles, FolderKanban, Briefcase, Wallet, HeartPulse, Home, BookOpen, Palette, ShieldCheck, Network,
  ArrowRight, Clock, CheckCircle2, Circle, type LucideIcon,
  BookMarked, Compass,
} from 'lucide-react';
import NavBar from '../components/NavBar';
import TextSizeControl from '../components/guides/TextSizeControl';
import ToolPicker from '../components/guides/ToolPicker';
import GuideTaskSearch from '../components/guides/GuideTaskSearch';
import { AVENUES, GUIDE_TRACKS } from '../data/guides';
import { loadGuideProgress, loadToolPrefs, saveToolPref, lessonKey } from '../lib/guideProgress';
import { setPageMeta } from '../lib/seo';

const ICONS: Record<string, LucideIcon> = {
  Sparkles, FolderKanban, Briefcase, Wallet, HeartPulse, Home, BookOpen, Palette, ShieldCheck, Network,
};

export default function GuidesPage() {
  const [prefs, setPrefs] = useState(loadToolPrefs);
  const [progress] = useState(loadGuideProgress);

  useEffect(() => {
    setPageMeta({
      title: 'Use AI in everyday life | AI Systems DNA',
      description: 'Short, practical lessons on using ChatGPT, Claude, Gemini and Copilot to organize your photos, email, documents and week, with worked examples and steps for your phone and apps.',
      path: '/guides',
    });
  }, []);

  const track = GUIDE_TRACKS[0];
  const done = track.lessons.filter((l) => progress[lessonKey(track.slug, l.slug)]).length;
  const next = track.lessons.find((l) => !progress[lessonKey(track.slug, l.slug)]) ?? track.lessons[0];
  const totalMinutes = track.lessons.reduce((s, l) => s + l.minutes, 0);
  const others = GUIDE_TRACKS.slice(1);
  const iconFor = (slug: string) => ICONS[AVENUES.find((a) => a.id === slug)?.icon ?? ''] ?? Sparkles;

  return (
    <div className="min-h-screen bg-[#080c14] text-white font-sans antialiased">
      <NavBar />
      <div className="absolute inset-0 opacity-[0.025] pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)', backgroundSize: '48px 48px' }} />

      <main id="main-content" className="relative pt-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24">
          <div className="flex justify-end mb-4"><TextSizeControl /></div>
          <header className="text-center mb-10">
            <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-full border border-white/10 bg-white/[0.03] text-xs text-white/60">
              <Sparkles className="w-3 h-3 text-cyan-400" aria-hidden="true" />
              The everyday owner's manual for AI
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight mb-4">
              Practical AI for <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent">the stuff you deal with every day</span>
            </h1>
            <p className="max-w-2xl mx-auto text-base text-white/60 leading-relaxed">
              For everyday people, not engineers. Short lessons that use the phone, email and AI apps you already have, with a worked example in every lesson showing what a good answer looks like and where AI slips up.
            </p>
          </header>

          <GuideTaskSearch />

          <Link
            to="/guides/first-5-minutes"
            className="group mb-4 flex flex-col sm:flex-row sm:items-center gap-3 p-5 rounded-2xl border border-emerald-400/25 bg-emerald-500/[0.06] hover:bg-emerald-500/[0.1] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
          >
            <div className="flex-1">
              <div className="text-xs font-semibold text-emerald-300 mb-1">Never really used AI?</div>
              <div className="text-lg font-bold text-white">Your first session with AI</div>
              <p className="text-sm text-white/60">Pick an assistant, ask it something useful, try a photo and your voice. No sign-up here needed.</p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-200">Start <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" /></span>
          </Link>

          <Link
            to="/guides/adults-60-plus"
            className="group mb-4 flex items-center gap-3 p-4 rounded-2xl border border-amber-300/25 bg-amber-400/[0.05] hover:bg-amber-400/[0.09] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            <Compass className="w-5 h-5 text-amber-300 flex-shrink-0" aria-hidden="true" />
            <div className="flex-1">
              <div className="text-sm font-bold text-white">AI for adults 60+</div>
              <p className="text-xs text-white/60">A path through the guides: getting started, scam protection, health paperwork and medical bills.</p>
            </div>
            <ArrowRight className="w-4 h-4 text-white/45 group-hover:text-white" aria-hidden="true" />
          </Link>

          <Link
            to="/guides/playbook"
            className="group mb-12 flex items-center gap-3 p-4 rounded-2xl border border-white/12 bg-white/[0.03] hover:bg-white/[0.06] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <BookMarked className="w-5 h-5 text-cyan-300 flex-shrink-0" aria-hidden="true" />
            <div className="flex-1">
              <div className="text-sm font-bold text-white">My AI playbook</div>
              <p className="text-xs text-white/60">Your saved prompts, starter routines and progress. Kept in this browser only.</p>
            </div>
            <ArrowRight className="w-4 h-4 text-white/45 group-hover:text-white" aria-hidden="true" />
          </Link>

          {/* Featured course */}
          <section className="mb-12 rounded-2xl border border-cyan-400/25 bg-gradient-to-br from-blue-500/[0.08] via-cyan-500/[0.04] to-transparent p-6 sm:p-8">
            <div className="flex flex-col lg:flex-row gap-8">
              <div className="lg:w-2/5">
                <div className="inline-flex items-center gap-1.5 mb-3 px-2.5 py-1 rounded-full bg-cyan-500/15 text-xs font-semibold text-cyan-200">
                  <FolderKanban className="w-3.5 h-3.5" /> Start here
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">{track.title}</h2>
                <p className="text-sm text-white/60 leading-relaxed mb-4">{track.description}</p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-white/60 mb-5">
                  <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {track.lessons.length} lessons, about {totalMinutes} min</span>
                  {track.checked && <span>Content reviewed {track.checked}</span>}
                  {done > 0 && <span className="text-emerald-300">{done} of {track.lessons.length} done</span>}
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    to={`/guides/${track.slug}/${next.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-sm font-semibold hover:from-blue-400 hover:to-cyan-400 transition-all shadow-lg shadow-blue-500/25"
                  >
                    {done === 0 ? 'Start lesson 1' : done === track.lessons.length ? 'Review the course' : 'Continue'}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link to={`/guides/${track.slug}`} className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl border border-white/15 text-sm font-semibold text-white/75 hover:bg-white/[0.05] transition-all">
                    See all lessons
                  </Link>
                </div>
              </div>
              <div className="lg:w-3/5">
              <p className="mb-3 text-xs text-cyan-200/80"><span className="font-semibold text-cyan-200">New to AI?</span> Do <Link to="/guides/first-5-minutes" className="underline underline-offset-2 hover:text-white">your first session with AI</Link>, then lessons 1 to 3. They cover picking an assistant, asking well, and what not to share.</p>
              <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-1 content-start">
                {track.lessons.map((l, i) => {
                  const isDone = !!progress[lessonKey(track.slug, l.slug)];
                  return (
                    <li key={l.slug}>
                      <Link to={`/guides/${track.slug}/${l.slug}`} className="group flex items-start gap-2 py-1.5 text-sm">
                        {isDone
                          ? <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" aria-label="Done" />
                          : <Circle className="w-4 h-4 text-white/20 flex-shrink-0 mt-0.5" aria-hidden="true" />}
                        <span className="text-white/75 group-hover:text-cyan-200 transition-colors">
                          <span className="text-white/55 mr-1">{i + 1}.</span>{l.title}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ol>
              </div>
            </div>
          </section>

          <div className="max-w-3xl mx-auto mb-14">
            <ToolPicker prefs={prefs} onChange={(kind, id) => setPrefs(saveToolPref(kind, id))} />
          </div>

          {/* All other courses */}
          <section className="mb-12">
            <h2 className="text-xl font-bold text-white mb-1">More courses</h2>
            <p className="text-sm text-white/60 mb-5">Pick whatever you need. Each course stands on its own, though lessons 1 to 3 above are the best foundation.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {others.map((t) => {
                const Icon = iconFor(t.slug);
                const tDone = t.lessons.filter((l) => progress[lessonKey(t.slug, l.slug)]).length;
                const minutes = t.lessons.reduce((sum, l) => sum + l.minutes, 0);
                return (
                  <Link key={t.slug} to={`/guides/${t.slug}`} className="group flex flex-col p-5 rounded-xl border border-white/[0.1] bg-white/[0.03] hover:bg-white/[0.06] hover:border-cyan-400/30 transition-all">
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-gradient-to-br from-blue-500/30 to-cyan-400/20 text-cyan-300">
                        <Icon className="w-[18px] h-[18px]" />
                      </div>
                      {tDone > 0
                        ? <span className="text-[10px] font-semibold text-emerald-300">{tDone} of {t.lessons.length} done</span>
                        : <ArrowRight className="w-4 h-4 text-white/30 group-hover:text-cyan-300 group-hover:translate-x-0.5 transition-all" />}
                    </div>
                    <h3 className="text-base font-bold text-white mb-1">{t.title}</h3>
                    <p className="text-xs text-white/55 mb-3 flex-1">{t.tagline}</p>
                    <p className="text-xs text-white/55">{t.lessons.length} lessons · about {minutes} min</p>
                  </Link>
                );
              })}
            </div>
            <p className="text-sm text-white/60 mt-5">
              Want help with something else?{' '}
              <Link to="/contact" className="text-cyan-400 hover:text-cyan-300 underline underline-offset-2">Tell us what you want AI to help with</Link>.
            </p>
          </section>

          <Link to="/#learning-paths" className="group flex items-center gap-3 p-4 rounded-xl border border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.05] transition-all max-w-3xl mx-auto">
            <Network className="w-5 h-5 text-violet-300 flex-shrink-0" />
            <div className="flex-1">
              <div className="text-sm font-semibold text-white group-hover:text-violet-200 transition-colors">Curious how AI actually works?</div>
              <div className="text-xs text-white/60">Plain-English lessons on the ideas behind these tools: LLMs, tokens, agents and more.</div>
            </div>
            <ArrowRight className="w-4 h-4 text-white/30 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </main>
    </div>
  );
}
