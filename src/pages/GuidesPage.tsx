import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles, FolderKanban, Briefcase, Wallet, HeartPulse, Home, BookOpen, Palette, ShieldCheck, Network,
  ArrowRight, type LucideIcon,
} from 'lucide-react';
import NavBar from '../components/NavBar';
import ToolPicker from '../components/guides/ToolPicker';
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
      description: 'Short, practical lessons on using ChatGPT, Claude, Gemini and Copilot to organize your photos, email, documents and week. Pick what you want help with.',
      path: '/guides',
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#080c14] text-white font-sans antialiased">
      <NavBar />
      <div className="absolute inset-0 opacity-[0.025] pointer-events-none" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)', backgroundSize: '48px 48px' }} />

      <div className="relative pt-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24">
          <header className="text-center mb-10">
            <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-full border border-white/10 bg-white/[0.03] text-xs text-white/50">
              <Sparkles className="w-3 h-3 text-cyan-400" />
              Practical guides
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-tight mb-4">
              What do you want <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent">AI to help you with?</span>
            </h1>
            <p className="max-w-2xl mx-auto text-base text-white/60 leading-relaxed">
              Pick an area. Each one is a set of short lessons that use the phone, email and AI apps you already have. No technical background needed.
            </p>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-10">
            {AVENUES.map((a) => {
              const Icon = ICONS[a.icon] ?? Sparkles;
              const live = !!a.href;
              const track = GUIDE_TRACKS.find((t) => t.slug === a.id);
              const done = track ? track.lessons.filter((l) => progress[lessonKey(track.slug, l.slug)]).length : 0;
              const inner = (
                <>
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${live ? 'bg-gradient-to-br from-blue-500/30 to-cyan-400/20 text-cyan-300' : 'bg-white/[0.05] text-white/35'}`}>
                      <Icon className="w-[18px] h-[18px]" />
                    </div>
                    {live ? (
                      track && done > 0
                        ? <span className="text-[10px] font-semibold text-emerald-300">{done} of {track.lessons.length} done</span>
                        : <ArrowRight className="w-4 h-4 text-white/30 group-hover:text-cyan-300 group-hover:translate-x-0.5 transition-all" />
                    ) : (
                      <span className="px-2 py-0.5 rounded-full border border-white/10 text-[10px] text-white/40">Coming soon</span>
                    )}
                  </div>
                  <h2 className={`text-base font-bold mb-1 ${live ? 'text-white' : 'text-white/60'}`}>{a.title}</h2>
                  <p className="text-xs text-white/50 italic mb-3">{a.says}</p>
                  <p className="text-[11px] text-white/40">{a.examples.join(' · ')}</p>
                </>
              );
              return live ? (
                <Link key={a.id} to={a.href!} className="group p-5 rounded-xl border border-white/[0.1] bg-white/[0.03] hover:bg-white/[0.06] hover:border-cyan-400/30 transition-all">
                  {inner}
                </Link>
              ) : (
                <div key={a.id} className="p-5 rounded-xl border border-white/[0.05] bg-white/[0.015]">{inner}</div>
              );
            })}
          </div>

          <div className="max-w-3xl mx-auto mb-8">
            <ToolPicker prefs={prefs} onChange={(kind, id) => setPrefs(saveToolPref(kind, id))} />
          </div>

          <p className="max-w-3xl mx-auto text-center text-sm text-white/50">
            New areas are added based on what people ask for. Don't see yours?{' '}
            <Link to="/contact" className="text-cyan-400 hover:text-cyan-300 underline underline-offset-2">Tell us what you want AI to help with</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}
