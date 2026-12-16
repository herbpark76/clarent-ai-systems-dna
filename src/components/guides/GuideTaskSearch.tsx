import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Search, X, ArrowRight, Clock, Mail, FileText, Stethoscope, Wallet, ShieldCheck, Image, Wrench, GraduationCap, Sparkles,
  Car, Receipt, HeartHandshake, Plane,
  type LucideIcon,
} from 'lucide-react';
import { GUIDE_TRACKS } from '../../data/guides';
import { BEGINNER_LESSONS, LESSON_TAGS, TASK_CARDS } from '../../data/guides/search';
import { buildIndex, searchGuides } from '../../lib/guideSearch';

/** Results shown before "Show more". */
const FIRST_SHOWN = 5;
/** Most results ever listed. */
const MAX_RESULTS = 10;

const ICONS: Record<string, LucideIcon> = {
  Mail, FileText, Stethoscope, Wallet, ShieldCheck, Image, Wrench, GraduationCap, Car, Receipt, HeartHandshake, Plane,
};

/**
 * "What would you like AI to help you with today?" Task cards plus a
 * plain-language search box. Offline and deterministic; the query is kept in
 * the URL (?q=) so results can be shared and survive a reload.
 */
export default function GuideTaskSearch() {
  const index = useMemo(() => buildIndex(GUIDE_TRACKS, LESSON_TAGS), []);
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get('q') ?? '');
  const [showAll, setShowAll] = useState(false);
  const resultsHeading = useRef<HTMLParagraphElement>(null);
  const trimmed = query.trim();
  const { results, analysis } = useMemo(
    () => searchGuides(index, trimmed, { limit: MAX_RESULTS, beginnerLessons: BEGINNER_LESSONS }),
    [index, trimmed],
  );
  const beginner = analysis.beginner;
  const shown = showAll ? results : results.slice(0, FIRST_SHOWN);
  const corrected = analysis.corrections.length > 0 && results.length > 0;

  // A new search starts collapsed again.
  useEffect(() => setShowAll(false), [trimmed]);

  const status = !trimmed
    ? ''
    : results.length === 0
      ? 'No lesson matches that yet.'
      : `${results.length === 1 ? '1 lesson' : `${results.length} lessons`} found${
          corrected ? `, searching for ${analysis.corrections.map((c) => c.to).join(', ')}` : ''
        }.`;

  // Keep the URL in step with the box, without adding history entries per keystroke.
  useEffect(() => {
    const current = params.get('q') ?? '';
    if (current === trimmed) return;
    const next = new URLSearchParams(params);
    if (trimmed) next.set('q', trimmed);
    else next.delete('q');
    setParams(next, { replace: true });
  }, [trimmed, params, setParams]);

  return (
    <section aria-labelledby="task-search-heading" className="mb-12">
      <h2 id="task-search-heading" className="text-xl sm:text-2xl font-bold text-white text-center mb-2">
        What would you like AI to help you with today?
      </h2>
      <p id="guide-search-hint" className="text-sm text-white/55 text-center mb-5">Pick one, or describe it in your own words. Results update as you type.</p>

      <form
        role="search"
        aria-label="Guides"
        onSubmit={(e) => {
          e.preventDefault();
          // Enter takes keyboard and screen reader users straight to the answers.
          if (results.length > 0) resultsHeading.current?.focus();
        }}
        className="max-w-2xl mx-auto mb-4"
      >
        <label htmlFor="guide-search" className="sr-only">Describe what you want help with</label>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/55 pointer-events-none" aria-hidden="true" />
          <input
            id="guide-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`For example: "my insurance company sent me a letter I don't understand"`}
            autoComplete="off"
            aria-describedby="guide-search-hint"
            className="w-full pl-12 pr-12 py-3.5 rounded-xl bg-white/[0.05] border border-white/15 text-base text-white placeholder:text-white/55 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:border-transparent"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-md text-white/60 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </form>

      <p role="status" className="sr-only">{status}</p>
      <div className={`max-w-3xl mx-auto ${trimmed ? 'mb-6' : ''}`}>
        {trimmed && results.length > 0 && (
          <>
            <p ref={resultsHeading} tabIndex={-1} className="text-xs text-white/60 mb-2 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400">
              {results.length === 1 ? '1 lesson' : `${results.length} lessons`} that can help
              {corrected && (
                <> (searched for <span className="text-white/80">{analysis.corrections.map((c) => `“${c.to}”`).join(', ')}</span>)</>
              )}:
            </p>
            <ol className="space-y-2">
              {shown.map(({ track, lesson }) => (
                <li key={`${track.slug}/${lesson.slug}`}>
                  <Link
                    to={`/guides/${track.slug}/${lesson.slug}`}
                    className="group flex items-start gap-3 p-4 rounded-xl border border-white/[0.1] bg-white/[0.03] hover:bg-white/[0.06] hover:border-cyan-400/30 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="text-xs text-cyan-300/80 mb-0.5">{track.title}</div>
                      <div className="text-sm font-bold text-white group-hover:text-cyan-100">{lesson.title}</div>
                      <p className="text-xs text-white/60 mt-1 leading-relaxed">{lesson.win}</p>
                    </div>
                    <span className="flex-shrink-0 inline-flex items-center gap-1 text-xs text-white/60 mt-0.5">
                      <Clock className="w-3 h-3" aria-hidden="true" /> {lesson.minutes} min
                    </span>
                    <ArrowRight className="w-4 h-4 text-white/30 group-hover:text-cyan-300 flex-shrink-0 mt-0.5" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ol>
            {results.length > FIRST_SHOWN && (
              <button
                type="button"
                onClick={() => setShowAll((v) => !v)}
                aria-expanded={showAll}
                className="mt-3 px-3.5 py-2 rounded-lg border border-white/12 text-sm font-medium text-white/75 hover:text-white hover:bg-white/[0.05] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                {showAll ? 'Show fewer' : `Show ${results.length - FIRST_SHOWN} more`}
              </button>
            )}
          </>
        )}
        {trimmed && results.length === 0 && (
          <div className="p-4 rounded-xl border border-white/[0.1] bg-white/[0.03] text-sm text-white/70">
            <p className="font-semibold text-white mb-1">No lesson matches that yet.</p>
            <p className="mb-2">Try fewer or simpler words, like "photos," "email," "scam" or "budget," or pick one of the tasks above.</p>
            <p>
              Still nothing? <Link to="/contact" className="text-cyan-300 underline underline-offset-2 hover:text-cyan-200">Tell us what you were looking for</Link> and we'll consider it for a future lesson.
            </p>
          </div>
        )}
        {(beginner || (trimmed && results.length === 0)) && (
          <Link
            to="/guides/first-5-minutes"
            className="mt-3 flex items-center gap-2 p-3 rounded-xl border border-emerald-400/25 bg-emerald-500/[0.06] text-sm text-emerald-100 hover:bg-emerald-500/[0.1] focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
          >
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            New to AI? Try <span className="font-semibold">Your first session with AI</span>
            <ArrowRight className="w-4 h-4 ml-auto" aria-hidden="true" />
          </Link>
        )}
      </div>
      <ul className="flex flex-wrap justify-center gap-2 max-w-3xl mx-auto" aria-label="Common tasks">
        {TASK_CARDS.map((card) => {
          const Icon = ICONS[card.icon] ?? Sparkles;
          const active = trimmed === card.query;
          return (
            <li key={card.label}>
              <button
                type="button"
                onClick={() => setQuery(active ? '' : card.query)}
                aria-pressed={active}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full border text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  active ? 'border-cyan-400/60 bg-cyan-500/15 text-cyan-100' : 'border-white/12 bg-white/[0.03] text-white/75 hover:bg-white/[0.07] hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
                {card.label}
              </button>
            </li>
          );
        })}
      </ul>

    </section>
  );
}
