import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Circle, Lightbulb } from 'lucide-react';
import NavBar from '../components/NavBar';
import TextSizeControl from '../components/guides/TextSizeControl';
import { ADULTS_60_PLUS as pathway } from '../data/guides/pathways';
import { loadGuideProgress } from '../lib/guideProgress';
import { setPageMeta } from '../lib/seo';

/** "/guides/organize-your-life/pick-your-assistant" -> "organize-your-life/pick-your-assistant" */
function progressKey(href: string) {
  const parts = href.split('/').filter(Boolean);
  return parts.length === 3 ? `${parts[1]}/${parts[2]}` : null;
}

export default function PathwayPage() {
  const [progress] = useState(loadGuideProgress);

  useEffect(() => {
    setPageMeta({
      title: `${pathway.title} | AI Systems DNA`,
      description: 'A path through the practical AI guides for adults 60 and over: getting started, staying safe from scams, health paperwork and medical bills, and everyday family life.',
      path: `/guides/${pathway.slug}`,
    });
  }, []);

  const all = pathway.sections.flatMap((s) => s.steps);
  const lessonSteps = all.filter((s) => progressKey(s.href));
  const done = lessonSteps.filter((s) => progress[progressKey(s.href)!]).length;
  let n = 0;

  return (
    <div className="min-h-screen bg-[#080c14] text-white font-sans antialiased">
      <NavBar />
      <main id="main-content" className="pt-14">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-10 pb-24">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <Link to="/guides" className="inline-flex items-center gap-1.5 text-sm text-white/65 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded">
              <ArrowLeft className="w-4 h-4" aria-hidden="true" /> All practical guides
            </Link>
            <TextSizeControl />
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold leading-tight mb-4">{pathway.title}</h1>
          <p className="text-lg text-white/80 leading-relaxed mb-3">{pathway.intro}</p>
          <p className="text-sm text-white/60 mb-8">{all.length} steps, about 10 minutes each. {done > 0 && <span className="text-emerald-300">{done} of {lessonSteps.length} lessons done.</span>}</p>

          <section aria-labelledby="tips-heading" className="mb-10 p-5 rounded-xl border border-amber-300/25 bg-amber-400/[0.05]">
            <h2 id="tips-heading" className="flex items-center gap-2 text-lg font-bold mb-3"><Lightbulb className="w-5 h-5 text-amber-300" aria-hidden="true" /> Good to know</h2>
            <ul className="space-y-2.5 text-base text-white/80 leading-relaxed list-disc pl-5">
              {pathway.tips.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </section>

          {pathway.sections.map((section) => (
            <section key={section.title} className="mb-10" aria-labelledby={`sec-${section.title}`}>
              <h2 id={`sec-${section.title}`} className="text-xl font-bold mb-3">{section.title}</h2>
              <ol className="space-y-3">
                {section.steps.map((step) => {
                  n += 1;
                  const key = progressKey(step.href);
                  const isDone = !!(key && progress[key]);
                  return (
                    <li key={step.href}>
                      <Link
                        to={step.href}
                        className="group flex items-start gap-4 p-4 rounded-xl border border-white/[0.12] bg-white/[0.03] hover:bg-white/[0.06] hover:border-cyan-400/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                      >
                        <span className="flex-shrink-0 mt-0.5" aria-hidden="true">
                          {isDone ? <CheckCircle2 className="w-6 h-6 text-emerald-400" /> : <Circle className="w-6 h-6 text-white/30" />}
                        </span>
                        <span className="flex-1">
                          <span className="block text-base font-bold text-white group-hover:text-cyan-100">
                            <span className="text-white/55 mr-1.5">{n}.</span>{step.title}
                            {isDone && <span className="sr-only"> (done)</span>}
                          </span>
                          <span className="block text-base text-white/70 leading-relaxed mt-1">{step.why}</span>
                        </span>
                        <ArrowRight className="w-5 h-5 text-white/40 group-hover:text-cyan-300 flex-shrink-0 mt-0.5" aria-hidden="true" />
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </section>
          ))}

          <p className="text-base text-white/70">
            Want a different topic? <Link to="/guides" className="text-cyan-300 underline underline-offset-2">Search all the guides</Link>, or save your favorite prompts in <Link to="/guides/playbook" className="text-cyan-300 underline underline-offset-2">your playbook</Link>.
          </p>
        </div>
      </main>
    </div>
  );
}
