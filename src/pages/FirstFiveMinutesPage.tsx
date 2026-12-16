import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft, ArrowRight, CheckCircle2, Circle, Copy, Check, ExternalLink, ShieldCheck, Download, Mic, RotateCcw,
} from 'lucide-react';
import NavBar from '../components/NavBar';
import TextSizeControl from '../components/guides/TextSizeControl';
import { ToolTabs } from '../components/guides/ToolPicker';
import { loadToolPrefs, saveToolPref } from '../lib/guideProgress';
import { setPageMeta } from '../lib/seo';
import {
  ASSISTANT_START, FIRST_PROMPT, SAMPLE_IMAGE, VOICE_PROMPT,
} from '../data/guides/firstFiveMinutes';
import {
  STEP_IDS, countDone, firstOpenStep, isFinished, loadSteps, markStep, nextOpenStep, saveSteps,
  type StepId, type StepState,
} from '../lib/firstSession';
import type { AssistantId } from '../data/guides/types';

const STEP_TITLES: Record<StepId, string> = {
  privacy: 'One rule before you start',
  choose: 'Pick an assistant',
  open: 'Open it',
  ask: 'Ask it something useful',
  photo: 'Show it a picture',
  voice: 'Talk to it',
};

const headingId = (id: StepId) => `step-${id}-heading`;
const doneButtonId = (id: StepId) => `step-${id}-done`;

function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch { /* clipboard blocked; the text is visible to copy by hand */ }
      }}
      className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 rounded-lg border border-white/15 bg-white/[0.04] text-sm font-semibold text-white/80 hover:text-white hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
    >
      {copied ? <Check className="w-3.5 h-3.5 text-emerald-300" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5" aria-hidden="true" />}
      <span aria-live="polite">{copied ? 'Copied' : label}</span>
    </button>
  );
}

function Step({ id, n, children, skipLabel, state, mark }: {
  id: StepId; n: number; children: React.ReactNode; skipLabel?: string;
  state?: StepState; mark: (id: StepId, s: StepState | null) => void;
}) {
  const title = STEP_TITLES[id];
  const which = <span className="sr-only">: step {n}, {title}</span>;
  return (
    <li id={`step-${id}`} className={`scroll-mt-20 p-5 rounded-2xl border ${state ? 'border-emerald-400/20 bg-emerald-500/[0.03]' : 'border-white/[0.1] bg-white/[0.02]'}`}>
      <h2 id={headingId(id)} tabIndex={-1} className="flex items-start gap-3 text-lg font-bold text-white mb-3 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400">
        <span className="flex-shrink-0 mt-0.5" aria-hidden="true">
          {state === 'done' ? <CheckCircle2 className="w-6 h-6 text-emerald-400" /> : <Circle className="w-6 h-6 text-white/25" />}
        </span>
        <span>
          <span className="text-white/55 font-semibold mr-1.5">{n}.</span>{title}
          {state === 'done' && <span className="sr-only"> (done)</span>}
          {state === 'skipped' && <span className="ml-2 text-xs font-medium text-white/55">(skipped)</span>}
        </span>
      </h2>
      <div className="sm:pl-9 text-sm text-white/75 leading-relaxed space-y-3">
        {children}
        <div className="flex flex-wrap gap-2 pt-1">
          {state ? (
            <button type="button" onClick={() => mark(id, null)} className="inline-flex items-center gap-1.5 min-h-[40px] px-2 text-sm text-white/60 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded">
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" /> Undo{which}
            </button>
          ) : (
            <>
              <button id={doneButtonId(id)} type="button" onClick={() => mark(id, 'done')} className="min-h-[44px] px-4 py-2 rounded-lg bg-emerald-500/20 border border-emerald-400/40 text-sm font-semibold text-emerald-100 hover:bg-emerald-500/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300">
                Done{which}
              </button>
              <button type="button" onClick={() => mark(id, 'skipped')} className="min-h-[44px] px-4 py-2 rounded-lg border border-white/12 text-sm font-medium text-white/65 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400">
                {skipLabel ?? 'Skip this'}{which}
              </button>
            </>
          )}
        </div>
      </div>
    </li>
  );
}

export default function FirstFiveMinutesPage() {
  const [prefs, setPrefs] = useState(loadToolPrefs);
  const [steps, setSteps] = useState(() => loadSteps());
  // Where keyboard focus goes after a step changes (the clicked button disappears).
  const [focusTarget, setFocusTarget] = useState<string | null>(null);
  const assistant = (prefs.assistant in ASSISTANT_START ? prefs.assistant : 'chatgpt') as AssistantId;
  const start = ASSISTANT_START[assistant];

  useEffect(() => {
    setPageMeta({
      title: 'Your first session with AI | AI Systems DNA',
      description: 'Never really used ChatGPT, Claude, Gemini or Copilot? Pick one, ask it something useful, try a photo and your voice. Most people take 10 to 15 minutes, including signing up. Nothing to sign up for on this site.',
      path: '/guides/first-5-minutes',
    });
  }, []);

  useEffect(() => {
    if (!focusTarget) return;
    document.getElementById(focusTarget)?.focus();
    setFocusTarget(null);
  }, [focusTarget]);

  const mark = (id: StepId, state: StepState | null) => {
    const next = markStep(steps, id, state);
    setSteps(next);
    saveSteps(next);
    if (!state) setFocusTarget(doneButtonId(id));
    else {
      const following = nextOpenStep(next, id);
      setFocusTarget(following ? headingId(following) : 'next-heading');
    }
  };

  const startOver = () => {
    setSteps({});
    saveSteps({});
    setFocusTarget(headingId(STEP_IDS[0]));
  };

  const finished = isFinished(steps);
  const doneCount = countDone(steps);
  const answered = STEP_IDS.filter((id) => steps[id]).length;
  const resume = answered > 0 ? firstOpenStep(steps) : null;

  return (
    <div className="min-h-screen bg-[#080c14] text-white font-sans antialiased">
      <NavBar />
      <main id="main-content" className="relative pt-14">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <Link to="/guides" className="inline-flex items-center gap-1.5 text-xs text-white/60 hover:text-white/80 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded">
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            All practical guides
          </Link>
            <TextSizeControl />
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold leading-tight mb-3">Your first session with AI</h1>
          <p className="text-white/70 mb-2">
            Six small steps. By the end you'll have asked an AI assistant a real question, shown it a picture and talked to it out loud.
            Most people take 10 to 15 minutes, a little longer if you need to create an account. Skip any step you like.
          </p>
          <p className={`text-xs text-white/60 ${answered > 0 ? 'mb-4' : 'mb-8'}`}>
            Free plans are enough. Nothing to sign up for on this site; your ticks are saved only in this browser.
            <span role="status" className="ml-1">{doneCount} of {STEP_IDS.length} done.</span>
          </p>
          {answered > 0 && (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-8 text-sm">
              {resume && (
                <a
                  href={`#step-${resume}`}
                  onClick={(e) => { e.preventDefault(); document.getElementById(`step-${resume}`)?.scrollIntoView({ block: 'start' }); setFocusTarget(headingId(resume)); }}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 rounded-lg border border-cyan-400/30 bg-cyan-500/[0.08] font-semibold text-cyan-100 hover:bg-cyan-500/[0.14] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  Pick up at step {STEP_IDS.indexOf(resume) + 1}: {STEP_TITLES[resume]} <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
              <button type="button" onClick={startOver} className="min-h-[40px] px-2 text-white/60 underline underline-offset-2 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded">
                Clear my ticks
              </button>
            </div>
          )}

          <ol className="space-y-4">
            <Step state={steps.privacy} mark={mark} id="privacy" n={1} skipLabel="I know this">
              <p className="flex gap-2">
                <ShieldCheck className="w-4 h-4 text-cyan-300 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span>Treat it like talking to a helpful stranger at a company. Don't type passwords, account or card numbers, your Social Security number, or anything you'd mind a company keeping a copy of.</span>
              </p>
              <p>Everything below is safe to try. <Link to="/guides/organize-your-life/what-not-to-share" className="text-cyan-300 underline underline-offset-2">More on what not to share</Link>.</p>
            </Step>

            <Step state={steps.choose} mark={mark} id="choose" n={2} skipLabel="Not sure, use ChatGPT">
              <p>All four have a free version and do the basics well. If you already use Google, Gemini is a natural fit; Microsoft, Copilot. Otherwise, pick any.</p>
              <ToolTabs kind="assistant" value={assistant} onChange={(id) => setPrefs(saveToolPref('assistant', id))} />
              <p className="text-xs text-white/60">{start.ageNote} Your pick is remembered, and the lessons will show steps for it.</p>
            </Step>

            <Step state={steps.open} mark={mark} id="open" n={3}>
              <p>
                On a computer, go to{' '}
                <a href={start.web.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-cyan-300 underline underline-offset-2">
                  {start.web.label} <ExternalLink className="w-3 h-3" aria-hidden="true" /><span className="sr-only">(opens in a new tab)</span>
                </a>. {start.appNote}
              </p>
              {start.screenshot && (
                <figure className="rounded-xl overflow-hidden border border-white/10">
                  <img src={start.screenshot.src} alt={start.screenshot.alt} width={start.screenshot.width} height={start.screenshot.height} loading="lazy" className="w-full h-auto bg-white" />
                  <figcaption className="px-3 py-2 text-xs text-white/60 bg-white/[0.03]">What the message box looks like. {start.screenshot.caption}</figcaption>
                </figure>
              )}
              <p className="text-xs text-white/60">You'll likely be asked to sign in or make a free account; some let you try a few questions first. Only download apps from the official app store, and check the maker's name.</p>
            </Step>

            <Step state={steps.ask} mark={mark} id="ask" n={4}>
              <p>Copy this, paste it into the message box and send it. Swap in what's actually in your kitchen if you like.</p>
              <blockquote className="p-3 rounded-lg bg-white/[0.04] border border-white/10 text-white/85">{FIRST_PROMPT}</blockquote>
              <CopyButton text={FIRST_PROMPT} label="Copy the question" />
              <details className="rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2">
                <summary className="cursor-pointer text-sm font-semibold text-white/85 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded">New to copying and pasting?</summary>
                <ul className="mt-2 space-y-1.5 text-sm text-white/75 list-disc pl-5">
                  <li>Press <strong>Copy the question</strong> above. That puts the words on your device’s clipboard, out of sight.</li>
                  <li><strong>On a phone:</strong> tap the assistant’s message box, press and hold for a second, then tap <strong>Paste</strong>.</li>
                  <li><strong>On a computer:</strong> click in the message box, then press Ctrl+V (Windows) or Command+V (Mac).</li>
                  <li>Then tap or click the send arrow. Or just type the question yourself; that works too.</li>
                </ul>
              </details>
              <p>Then reply with a follow-up, like <em>"Make the second one without cheese"</em>. Going back and forth is the whole trick.</p>
            </Step>

            <Step state={steps.photo} mark={mark} id="photo" n={5}>
              <p>Assistants can read photos. Practice with this made-up recipe card (no personal details on it), or snap something harmless near you, like a plant or the back of a cereal box.</p>
              <figure className="rounded-xl overflow-hidden border border-white/10 bg-white">
                <img src={SAMPLE_IMAGE.src} alt={SAMPLE_IMAGE.alt} width={1200} height={860} loading="lazy" className="w-full h-auto" />
              </figure>
              <div className="flex flex-wrap gap-2">
                <a href={SAMPLE_IMAGE.src} download="sample-recipe-card.png" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/15 bg-white/[0.04] text-xs font-semibold text-white/80 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400">
                  <Download className="w-3.5 h-3.5" aria-hidden="true" /> Save the sample image
                </a>
                <CopyButton text={SAMPLE_IMAGE.prompt} label="Copy what to ask" />
              </div>
              <details className="rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2">
                <summary className="cursor-pointer text-sm font-semibold text-white/85 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded">How do I find the image I saved?</summary>
                <ul className="mt-2 space-y-1.5 text-sm text-white/75 list-disc pl-5">
                  <li><strong>iPhone:</strong> after saving, it’s in the Photos app. In the assistant, tap <strong>+</strong>, then Photos.</li>
                  <li><strong>Android:</strong> it’s usually in your Downloads or Photos/Gallery. In the assistant, tap <strong>+</strong>, then choose the photo or file.</li>
                  <li><strong>Computer:</strong> it’s in your Downloads folder. Click <strong>+</strong>, choose to upload a file, and pick <em>sample-recipe-card.png</em>. You can also drag the file onto the message box.</li>
                </ul>
              </details>
              <p>Use the <strong>+</strong> or paperclip button next to the message box to attach it, then ask: <em>"{SAMPLE_IMAGE.prompt}"</em></p>
              <p className="text-xs text-white/60">Free plans limit how many pictures you can send a day. On a phone, press and hold the image above to save it to your photos.</p>
              <p className="flex gap-2 text-xs text-white/65">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-300 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span>Before you send your own photos later: leave out other people’s faces, your address, and papers with account numbers or ID on them.</span>
              </p>
            </Step>

            <Step state={steps.voice} mark={mark} id="voice" n={6} skipLabel="Not now (it's a phone thing)">
              <p className="flex gap-2">
                <Mic className="w-4 h-4 text-cyan-300 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span>{start.voiceNote}</span>
              </p>
              <p>{VOICE_PROMPT} Then interrupt it, or ask it to slow down. It's like a phone call.</p>
              <p className="text-xs text-white/60">Your phone will ask permission to use the microphone the first time. Voice is easiest in the phone app; it's fine to skip this on a computer.</p>
              <p className="text-xs text-white/60">Can’t use voice mode? Many phone keyboards have a microphone key that types what you say, so you can speak your question instead of typing it.</p>
            </Step>
          </ol>

          <section aria-labelledby="next-heading" className={`mt-10 p-5 rounded-2xl border ${finished ? 'border-cyan-400/30 bg-cyan-500/[0.06]' : 'border-white/[0.1] bg-white/[0.02]'}`}>
            <h2 id="next-heading" tabIndex={-1} className="text-lg font-bold mb-1 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400">{finished ? 'Nice work. You’ve used AI.' : 'When you’re done'}</h2>
            <p className="text-sm text-white/65 mb-4">
              That's the basics. Next, three short lessons make it actually useful day to day:
            </p>
            <ol className="space-y-2">
              {[
                ['/guides/organize-your-life/pick-your-assistant', 'Set up your assistant so it knows you'],
                ['/guides/organize-your-life/how-to-ask', 'How to ask so you get good answers'],
                ['/guides/organize-your-life/what-not-to-share', 'What not to share, and the privacy settings to change'],
              ].map(([href, label], i) => (
                <li key={href}>
                  <Link to={href} className="group flex items-center gap-3 p-3 rounded-xl border border-white/[0.1] bg-white/[0.03] hover:bg-white/[0.06] text-sm font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400">
                    <span className="text-white/55">{i + 1}.</span> {label}
                    <ArrowRight className="w-4 h-4 ml-auto text-white/55 group-hover:text-cyan-300" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ol>
            <p className="text-xs text-white/60 mt-4">
              Or <Link to="/guides" className="text-cyan-300 underline underline-offset-2">search the guides</Link> for the thing you actually want help with.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
