import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, CheckCircle2, Circle, ArrowRight, Dumbbell } from 'lucide-react';
import { PRACTICE } from '../data/guides/practice';
import NavBar from '../components/NavBar';
import TextSizeControl from '../components/guides/TextSizeControl';
import ToolPicker from '../components/guides/ToolPicker';
import NotFoundPage from './NotFoundPage';
import { getTrack } from '../data/guides';
import { loadGuideProgress, loadToolPrefs, saveToolPref, lessonKey, loadPracticeProgress } from '../lib/guideProgress';
import { setPageMeta } from '../lib/seo';

export default function GuideTrackPage() {
  const { track: trackSlug } = useParams();
  const track = getTrack(trackSlug);
  const [prefs, setPrefs] = useState(loadToolPrefs);
  const [progress] = useState(loadGuideProgress);
  const [practice] = useState(loadPracticeProgress);

  useEffect(() => {
    if (track) {
      setPageMeta({ title: `${track.title} | AI Systems DNA`, description: track.description, path: `/guides/${track.slug}` });
    }
  }, [track]);

  if (!track) return <NotFoundPage />;

  const doneCount = track.lessons.filter((l) => progress[lessonKey(track.slug, l.slug)]).length;
  const next = track.lessons.find((l) => !progress[lessonKey(track.slug, l.slug)]) ?? track.lessons[0];
  const totalMinutes = track.lessons.reduce((s, l) => s + l.minutes, 0);

  return (
    <div className="min-h-screen bg-[#080c14] text-white font-sans antialiased">
      <NavBar />
      <main id="main-content" className="relative pt-14">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <Link to="/guides" className="inline-flex items-center gap-1.5 text-xs text-white/55 hover:text-white/70 transition-colors group">
            <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" aria-hidden="true" />
            All practical guides
          </Link>
            <TextSizeControl />
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold leading-tight mb-2">{track.title}</h1>
          <p className="text-cyan-300/80 text-sm mb-4">{track.tagline}</p>
          <p className="text-white/60 leading-relaxed mb-4">{track.description}</p>
          <div className="flex items-center gap-4 text-xs text-white/55 mb-6">
            <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {track.lessons.length} lessons, about {totalMinutes} min in all</span>
            {doneCount > 0 && <span className="text-emerald-300">{doneCount} of {track.lessons.length} done</span>}
          </div>

          <Link
            to={`/guides/${track.slug}/${next.slug}`}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-sm font-semibold hover:from-blue-400 hover:to-cyan-400 transition-all shadow-lg shadow-blue-500/25 mb-8"
          >
            {doneCount === 0 ? 'Start lesson 1' : doneCount === track.lessons.length ? 'Review from lesson 1' : `Continue: ${next.title}`}
            <ArrowRight className="w-4 h-4" />
          </Link>

          <div className="mb-8">
            <ToolPicker prefs={prefs} onChange={(kind, id) => setPrefs(saveToolPref(kind, id))} />
          </div>

          <ol className="space-y-2">
            {track.lessons.map((l, i) => {
              const done = !!progress[lessonKey(track.slug, l.slug)];
              return (
                <li key={l.slug}>
                  <Link
                    to={`/guides/${track.slug}/${l.slug}`}
                    className="group flex items-start gap-3 p-4 rounded-xl border border-white/[0.08] bg-white/[0.02] hover:bg-white/[0.05] hover:border-white/[0.16] transition-all"
                  >
                    {done
                      ? <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" aria-label="Done" />
                      : <Circle className="w-5 h-5 text-white/20 flex-shrink-0 mt-0.5" aria-hidden="true" />}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline justify-between gap-3">
                        <h2 className="text-sm font-bold text-white group-hover:text-cyan-200 transition-colors">
                          <span className="text-white/55 mr-1.5">{i + 1}.</span>{l.title}
                        </h2>
                        <span className="text-xs text-white/55 flex-shrink-0">{l.minutes} min</span>
                      </div>
                      <p className="text-xs text-white/60 mt-1 leading-relaxed">{l.win}</p>
                      {PRACTICE[lessonKey(track.slug, l.slug)] && (
                        <span className="inline-flex items-center gap-1 mt-1.5 text-xs font-medium text-violet-300">
                          <Dumbbell className="w-3 h-3" aria-hidden="true" />
                          {practice[lessonKey(track.slug, l.slug)] ? 'Practice done' : 'Includes practice'}
                        </span>
                      )}
                    </div>
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      </main>
    </div>
  );
}
