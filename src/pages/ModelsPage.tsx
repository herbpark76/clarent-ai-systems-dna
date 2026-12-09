import { useState, useEffect, useMemo } from 'react';
import { Cpu, Loader2, ArrowUpDown, Trophy, DollarSign, TrendingUp, ChevronDown, ChevronUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import NavBar from '../components/NavBar';
import {
  fetchPublishedByType, dedupeByModelName, getSourceDate,
  type SignalEntry, PageErrorBoundary,
} from '../lib/signalDesk';
import { parsePerMillionPrice, formatPerMillionPrice, getPricingNotes, benchmarkKey } from '../lib/modelPricing';
import { setPageMeta } from '../lib/seo';

type SortKey = 'model_name' | 'vendor' | 'benchmark_score' | 'price_input' | 'price_output' | 'date';

const NO_BENCHMARK = 'Benchmark not named';

interface BenchmarkGroup {
  key: string;
  name: string;
  count: number;
}

/** A score only counts as comparable if we know which benchmark it is from. */
function scoreKey(entry: SignalEntry): string | null {
  if (entry.benchmark_score == null) return null;
  return benchmarkKey(entry.benchmark_name);
}

/** Every benchmark that has at least one score, most-used first. */
function getBenchmarkGroups(entries: SignalEntry[]): BenchmarkGroup[] {
  const groups = new Map<string, BenchmarkGroup>();
  for (const e of entries) {
    const key = scoreKey(e);
    if (key == null) continue;
    const existing = groups.get(key);
    if (existing) existing.count += 1;
    else groups.set(key, { key, name: e.benchmark_name?.trim() || NO_BENCHMARK, count: 1 });
  }
  return [...groups.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

function hasRealMetric(entry: SignalEntry): boolean {
  return entry.benchmark_score != null
    || parsePerMillionPrice(entry.price_input) != null
    || parsePerMillionPrice(entry.price_output) != null
    || getPricingNotes(entry).length > 0;
}

function ModelTable({ entries, groups, sortKey, sortDir, onSort }: {
  entries: SignalEntry[];
  groups: BenchmarkGroup[];
  sortKey: SortKey;
  sortDir: 'asc' | 'desc';
  onSort: (key: SortKey) => void;
}) {
  const sorted = useMemo(() => {
    const groupRank = new Map(groups.map((g, i) => [g.key, i]));
    const price = (value: string | null) => parsePerMillionPrice(value);
    // Rows with no value for the sorted column always go last, in either direction.
    const withMissingLast = (a: number | null, b: number | null) => {
      if (a == null && b == null) return 0;
      if (a == null) return 1;
      if (b == null) return -1;
      return sortDir === 'asc' ? a - b : b - a;
    };
    const sorted2 = [...entries];
    sorted2.sort((a, b) => {
      switch (sortKey) {
        case 'benchmark_score': {
          // Scores are never compared across benchmarks: keep each benchmark's
          // rows together (most-used benchmark first), then order by score inside it.
          const ka = scoreKey(a);
          const kb = scoreKey(b);
          if (ka !== kb) {
            if (ka == null) return 1;
            if (kb == null) return -1;
            return (groupRank.get(ka) ?? 0) - (groupRank.get(kb) ?? 0);
          }
          return withMissingLast(a.benchmark_score, b.benchmark_score);
        }
        case 'price_input': return withMissingLast(price(a.price_input), price(b.price_input));
        case 'price_output': return withMissingLast(price(a.price_output), price(b.price_output));
        case 'model_name': {
          const cmp = (a.model_name || '').localeCompare(b.model_name || '');
          return sortDir === 'asc' ? cmp : -cmp;
        }
        case 'vendor': {
          const cmp = (a.vendor || '').localeCompare(b.vendor || '');
          return sortDir === 'asc' ? cmp : -cmp;
        }
        case 'date': {
          const cmp = (getSourceDate(a) || a.created_at).localeCompare(getSourceDate(b) || b.created_at);
          return sortDir === 'asc' ? cmp : -cmp;
        }
      }
    });
    return sorted2;
  }, [entries, groups, sortKey, sortDir]);

  const SortHeader = ({ label, k, title }: { label: string; k: SortKey; title?: string }) => (
    <th className="px-3 py-2 text-left" title={title}>
      <button onClick={() => onSort(k)} className="flex items-center gap-1 text-[10px] font-semibold text-white/40 hover:text-white/70 transition-colors whitespace-nowrap">
        {label}
        <ArrowUpDown className={`w-2.5 h-2.5 ${sortKey === k ? 'text-cyan-400' : 'text-white/20'}`} />
      </button>
    </th>
  );

  return (
    <div className="overflow-x-auto rounded-xl border border-white/[0.08] bg-white/[0.02]">
      <table className="w-full min-w-[860px]">
        <thead className="border-b border-white/[0.06]">
          <tr>
            <SortHeader label="Model" k="model_name" />
            <SortHeader label="Vendor" k="vendor" />
            <th className="px-3 py-2 text-left text-[10px] font-semibold text-white/40">Benchmark</th>
            <SortHeader label="Score" k="benchmark_score" title="Sorts within each benchmark. Scores from different benchmarks are not compared." />
            <SortHeader label="Input $ / 1M tokens" k="price_input" />
            <SortHeader label="Output $ / 1M tokens" k="price_output" />
            <th className="px-3 py-2 text-left text-[10px] font-semibold text-white/40">Notes</th>
            <SortHeader label="Date" k="date" />
          </tr>
        </thead>
        <tbody>
          {sorted.map((entry) => {
            const date = getSourceDate(entry);
            const inputPrice = parsePerMillionPrice(entry.price_input);
            const outputPrice = parsePerMillionPrice(entry.price_output);
            const notes = getPricingNotes(entry);
            return (
              <tr key={entry.id} className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors align-top">
                <td className="px-3 py-2.5 text-sm font-medium text-white">{entry.model_name ? <Link to={`/signal-desk/${entry.slug}`} className="hover:text-cyan-300 transition-colors">{entry.model_name}</Link> : '—'}</td>
                <td className="px-3 py-2.5 text-xs text-white/50">{entry.vendor || '—'}</td>
                <td className="px-3 py-2.5">
                  {entry.benchmark_score != null ? (
                    <span className={`inline-block px-1.5 py-0.5 rounded text-[10px] font-medium border ${entry.benchmark_name?.trim() ? 'border-cyan-500/25 bg-cyan-500/[0.08] text-cyan-200/90' : 'border-white/10 bg-white/[0.04] text-white/40'}`}>
                      {entry.benchmark_name?.trim() || NO_BENCHMARK}
                    </span>
                  ) : <span className="text-xs text-white/20">—</span>}
                </td>
                <td className="px-3 py-2.5 text-xs font-semibold text-cyan-300 tabular-nums">
                  {entry.benchmark_score != null ? entry.benchmark_score : <span className="font-normal text-white/20">—</span>}
                </td>
                <td className="px-3 py-2.5 text-xs text-white/60 tabular-nums">{inputPrice != null ? formatPerMillionPrice(inputPrice) : <span className="text-white/20">—</span>}</td>
                <td className="px-3 py-2.5 text-xs text-white/60 tabular-nums">{outputPrice != null ? formatPerMillionPrice(outputPrice) : <span className="text-white/20">—</span>}</td>
                <td className="px-3 py-2.5 text-[11px] text-white/45 leading-snug max-w-[220px]">
                  {notes.length > 0 ? notes.map((n) => <div key={n}>{n}</div>) : <span className="text-white/20">—</span>}
                </td>
                <td className="px-3 py-2.5 text-[10px] text-white/30 whitespace-nowrap">{date || '—'}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function RecommendationCard({ entries, benchmark }: { entries: SignalEntry[]; benchmark: BenchmarkGroup | null }) {
  const inputPrice = (e: SignalEntry) => parsePerMillionPrice(e.price_input);
  const outputPrice = (e: SignalEntry) => parsePerMillionPrice(e.price_output);
  const withInputPrices = entries.filter((e) => inputPrice(e) != null);

  // Scores from different benchmarks can't be compared, so rank only inside one benchmark.
  const withScores = benchmark ? entries.filter((e) => scoreKey(e) === benchmark.key) : [];

  // Highest score on that benchmark
  const bestOverall = withScores.length > 0
    ? [...withScores].sort((a, b) => (b.benchmark_score ?? 0) - (a.benchmark_score ?? 0))[0]
    : null;

  // Best value: highest score per dollar (input price), same benchmark only
  const bestValue = (() => {
    const candidates = withScores.filter((e) => (inputPrice(e) ?? 0) > 0);
    if (candidates.length === 0) return null;
    return [...candidates].sort((a, b) => {
      const aRatio = (a.benchmark_score ?? 0) / inputPrice(a)!;
      const bRatio = (b.benchmark_score ?? 0) / inputPrice(b)!;
      return bRatio - aRatio;
    })[0];
  })();

  // Cheapest: lowest input price per million tokens
  const cheapest = withInputPrices.length > 0
    ? [...withInputPrices].sort((a, b) => inputPrice(a)! - inputPrice(b)!)[0]
    : null;
  const cheapestOutput = cheapest ? outputPrice(cheapest) : null;

  const Card = ({ icon: Icon, title, model, detail, color }: {
    icon: typeof Trophy; title: string; model: SignalEntry | null; detail: string; color: string;
  }) => (
    <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-4">
      <div className="flex items-center gap-2 mb-2">
        <Icon className={`w-4 h-4 ${color}`} />
        <span className="text-xs font-bold text-white">{title}</span>
      </div>
      {model ? (
        <>
          <div className="text-sm font-bold text-white mb-0.5"><Link to={`/signal-desk/${model.slug}`} className="hover:text-cyan-300 transition-colors">{model.model_name}</Link></div>
          <div className="text-[10px] text-white/35">{detail}</div>
        </>
      ) : (
        <div className="text-xs text-white/25">Not enough data.</div>
      )}
    </div>
  );

  return (
    <div className="mb-6">
      <h3 className="text-xs font-bold text-white/60 mb-3 flex items-center gap-2">
        <Trophy className="w-3.5 h-3.5 text-amber-400" />
        Which model for which job?
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <Card
          icon={Trophy}
          title="Highest score"
          model={bestOverall}
          detail={bestOverall && benchmark ? `${bestOverall.benchmark_score} on ${benchmark.name}` : ''}
          color="text-amber-400"
        />
        <Card
          icon={TrendingUp}
          title="Best value"
          model={bestValue}
          detail={bestValue && benchmark ? `${bestValue.benchmark_score} on ${benchmark.name}, at ${formatPerMillionPrice(inputPrice(bestValue)!)} per million input tokens` : ''}
          color="text-emerald-400"
        />
        <Card
          icon={DollarSign}
          title="Cheapest"
          model={cheapest}
          detail={cheapest ? `${formatPerMillionPrice(inputPrice(cheapest)!)} input${cheapestOutput != null ? ` / ${formatPerMillionPrice(cheapestOutput)} output` : ''}, per million tokens` : ''}
          color="text-cyan-400"
        />
      </div>
      {benchmark && (
        <p className="text-[11px] text-white/45 mt-2">
          "Highest score" and "Best value" compare only the {withScores.length} of {entries.length} models scored on {benchmark.name}. Scores from different benchmarks can't be compared. New to model pricing? See <Link to="/concepts/tokens" className="text-cyan-400/80 hover:text-cyan-300">what tokens are</Link>.
        </p>
      )}
    </div>
  );
}

function ModelsInner() {
  const [allEntries, setAllEntries] = useState<SignalEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [sortKey, setSortKey] = useState<SortKey>('date');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [showWithoutData, setShowWithoutData] = useState(false);
  // Which benchmark the score comparisons use; null = the one that covers the most models.
  const [benchmarkFilter, setBenchmarkFilter] = useState<string | null>(null);

  useEffect(() => {
    setPageMeta({ title: 'Model Tracker — AI Systems DNA', path: '/models' });
  }, []);

  useEffect(() => {
    fetchPublishedByType('model_release')
      .then((data) => {
        setAllEntries(dedupeByModelName(data));
        setLoading(false);
      })
      .catch(() => { setError(true); setLoading(false); });
  }, []);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortDir('desc');
    }
  };

  const withData = useMemo(() => allEntries.filter(hasRealMetric), [allEntries]);
  const withoutData = useMemo(() => allEntries.filter((e) => !hasRealMetric(e)), [allEntries]);
  const benchmarkGroups = useMemo(() => getBenchmarkGroups(withData), [withData]);
  const activeBenchmark = benchmarkGroups.find((g) => g.key === benchmarkFilter) ?? null;
  const displayedEntries = useMemo(() => {
    const base = showWithoutData ? allEntries : withData;
    return activeBenchmark ? base.filter((e) => scoreKey(e) === activeBenchmark.key) : base;
  }, [allEntries, withData, showWithoutData, activeBenchmark]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#080c14] text-white">
        <NavBar />
        <div className="pt-20 flex items-center justify-center"><Loader2 className="w-5 h-5 text-white/30 animate-spin" /></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080c14] text-white font-sans antialiased">
      <NavBar />
      <div className="pt-14 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-24">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-400 flex items-center justify-center">
            <Cpu className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">Model Tracker</h1>
            <p className="text-[11px] text-white/35">Compare AI models. Most recent entry per model; prices are US dollars per million tokens.</p>
          </div>
        </div>

        {error ? (
          <p className="text-sm text-white/40 text-center py-12">Failed to load models. Please try again later.</p>
        ) : allEntries.length === 0 ? (
          <div className="text-center py-12 rounded-xl border border-white/[0.05] bg-white/[0.01]">
            <Cpu className="w-8 h-8 text-white/15 mx-auto mb-3" />
            <p className="text-sm text-white/30">No models published yet.</p>
          </div>
        ) : (
          <>
            <RecommendationCard entries={withData} benchmark={activeBenchmark ?? benchmarkGroups[0] ?? null} />
            {benchmarkGroups.length > 0 && (
              <div className="mb-4">
                <div className="text-[10px] font-semibold uppercase tracking-widest text-white/35 mb-2">Compare scores on one benchmark</div>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    onClick={() => setBenchmarkFilter(null)}
                    className={`px-2.5 py-1 rounded-lg text-xs border transition-all ${activeBenchmark == null ? 'border-cyan-500/40 bg-cyan-500/15 text-cyan-200' : 'border-white/10 bg-white/[0.03] text-white/50 hover:text-white hover:bg-white/[0.06]'}`}
                  >
                    All models
                  </button>
                  {benchmarkGroups.map((g) => (
                    <button
                      key={g.key}
                      onClick={() => { setBenchmarkFilter(g.key); setSortKey('benchmark_score'); setSortDir('desc'); }}
                      className={`px-2.5 py-1 rounded-lg text-xs border transition-all ${activeBenchmark?.key === g.key ? 'border-cyan-500/40 bg-cyan-500/15 text-cyan-200' : 'border-white/10 bg-white/[0.03] text-white/50 hover:text-white hover:bg-white/[0.06]'}`}
                    >
                      {g.name} ({g.count})
                    </button>
                  ))}
                </div>
              </div>
            )}
            {withData.length > 0 && (
              <div className="mb-2 text-xs text-white/35">
                {activeBenchmark
                  ? `Showing ${displayedEntries.length} model${displayedEntries.length !== 1 ? 's' : ''} scored on ${activeBenchmark.name}`
                  : `Showing ${withData.length} model${withData.length !== 1 ? 's' : ''} with benchmark or pricing data. Sorting by score keeps each benchmark's models together.`}
              </div>
            )}
            <ModelTable
              entries={displayedEntries}
              groups={benchmarkGroups}
              sortKey={sortKey}
              sortDir={sortDir}
              onSort={handleSort}
            />
            {withoutData.length > 0 && (
              <button
                onClick={() => setShowWithoutData(!showWithoutData)}
                className="mt-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 bg-white/[0.03] text-xs text-white/50 hover:text-white hover:bg-white/[0.06] transition-all"
              >
                {showWithoutData ? <><ChevronUp className="w-3.5 h-3.5" /> Hide releases without data</> : <><ChevronDown className="w-3.5 h-3.5" /> Show releases without data ({withoutData.length})</>}
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default function ModelsPage() {
  return (
    <PageErrorBoundary pageName="Model Tracker">
      <ModelsInner />
    </PageErrorBoundary>
  );
}
