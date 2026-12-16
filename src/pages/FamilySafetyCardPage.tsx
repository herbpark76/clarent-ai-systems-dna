import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Printer, ShieldCheck } from 'lucide-react';
import NavBar from '../components/NavBar';
import { setPageMeta } from '../lib/seo';

const RULES = [
  'Any call, text or message asking for money urgently gets checked, even if the voice sounds exactly right.',
  'Ask for our family safe word. Then hang up and call back on a number written below, even if they knew the word.',
  'No one in our family will ever ask for gift cards, wire transfers, crypto or a cash pickup.',
  '"Don’t tell anyone" is a warning sign. Telling family is always OK.',
  'If someone may be in immediate danger, call 911.',
];

const LINES = 5;

/**
 * A printable card for the fridge. It holds rules and blank lines for trusted
 * numbers to fill in by hand. Nothing typed here is collected or stored, and
 * the safe word is never written on it.
 */
export default function FamilySafetyCardPage() {
  useEffect(() => {
    setPageMeta({
      title: 'Printable family safety card for phone scams | AI Systems DNA',
      description: 'A one-page card for the fridge: the call-back rule for urgent money requests, warning signs, and space to write trusted numbers by hand. Your safe word never goes on it.',
      path: '/guides/family-safety-card',
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#080c14] text-white font-sans antialiased print:bg-white print:text-black">
      <div className="print:hidden"><NavBar /></div>
      <main id="main-content" className="pt-14 print:pt-0">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-10 pb-24 print:p-0 print:max-w-none">
          <div className="print:hidden">
            <Link to="/guides/stay-safe/family-safe-word" className="inline-flex items-center gap-1.5 text-xs text-white/60 hover:text-white mb-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded">
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" /> Back to the family safe word lesson
            </Link>
            <h1 className="text-3xl font-bold mb-2">Printable family safety card</h1>
            <p className="text-sm text-white/70 mb-2">
              Print this, fill in the numbers by hand, and put it somewhere everyone sees, like the fridge or next to the home phone.
            </p>
            <p className="text-sm text-white/70 mb-5">
              <strong className="text-white">Don’t write your safe word on it.</strong> Agree on the word in person and keep it out of writing, texts and websites. This site never asks for it.
            </p>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-cyan-500/20 border border-cyan-400/40 text-sm font-semibold text-cyan-50 hover:bg-cyan-500/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 mb-8"
            >
              <Printer className="w-4 h-4" aria-hidden="true" /> Print the card
            </button>
          </div>

          <article aria-label="Family safety card" className="rounded-2xl border-2 border-white/25 bg-white text-slate-900 p-6 sm:p-8 print:border-black print:rounded-none">
            <div className="flex items-center gap-2 mb-1">
              <ShieldCheck className="w-6 h-6 text-slate-900" aria-hidden="true" />
              <h2 className="text-2xl font-bold">Our family safety plan</h2>
            </div>
            <p className="text-sm text-slate-600 mb-5">For calls, texts and messages asking for money. Voices and caller ID can be faked.</p>

            <ol className="list-decimal pl-5 space-y-2 text-[15px] leading-snug mb-6">
              {RULES.map((r) => <li key={r}>{r}</li>)}
            </ol>

            <div className="mb-6 p-3 border border-slate-400 rounded-lg">
              <p className="text-[15px] font-semibold">We have a family safe word.</p>
              <p className="text-sm text-slate-600">We agreed on it in person. It is never written down, texted or typed into any website, including this one.</p>
            </div>

            <h3 className="text-lg font-bold mb-2">Call back on these numbers</h3>
            <p className="text-sm text-slate-600 mb-3">Write them by hand.</p>
            <table className="w-full text-sm mb-6">
              <thead>
                <tr className="text-left text-slate-600">
                  <th scope="col" className="font-semibold pb-1 w-1/2">Name</th>
                  <th scope="col" className="font-semibold pb-1">Phone number</th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: LINES }).map((_, i) => (
                  <tr key={i} className="h-10 border-b border-slate-400">
                    <td><span className="sr-only">Blank line {i + 1} for a name</span></td>
                    <td><span className="sr-only">Blank line {i + 1} for a phone number</span></td>
                  </tr>
                ))}
              </tbody>
            </table>

            <h3 className="text-lg font-bold mb-1">If it already happened</h3>
            <p className="text-sm leading-relaxed">
              Right away, contact whoever you used to send the money and ask them to stop or reverse it: your bank or card company (use the number on your card), the gift card company (number on the back of the card), the wire transfer service, the payment app, or the crypto exchange or ATM operator. Keep the cards and receipts.
              Then report it at <strong>reportfraud.ftc.gov</strong>. For losses online, you can also report to <strong>ic3.gov</strong>.
            </p>
            <p className="mt-5 text-xs text-slate-500">From aisystems.clarenttech.com, the &ldquo;Beat voice-cloning scams with a family safe word&rdquo; lesson.</p>
          </article>
        </div>
      </main>
    </div>
  );
}
