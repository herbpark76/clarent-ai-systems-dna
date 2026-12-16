#!/usr/bin/env node
// Post-build: writes a static HTML file for every practical-guides route
// (/guides, /guides/first-5-minutes, each track, each lesson) into dist/.
//
// Each file is dist/index.html with the right <title>, description, canonical,
// Open Graph / Twitter tags and JSON-LD, plus a readable copy of the page text
// inside #root. Search engines and link previews get real content without
// running JavaScript; in a browser, React's createRoot replaces #root as usual.
//
// Vercel's {"handle":"filesystem"} step serves dist/guides/<path>/index.html
// before the SPA fallback, so no routing changes are needed.

import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { loadGuideData } from './load-guide-data.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const DIST = join(ROOT, 'dist');
const SITE_ORIGIN = 'https://aisystems.clarenttech.com';
const SITE_NAME = 'AI Systems DNA';
const OG_IMAGE = `${SITE_ORIGIN}/og-image.png`;
// Minimal styles for the no-JavaScript copy (Tailwind's reset strips heading sizes and list markers).
const PR_CSS = '.pr h1{font-size:1.9rem;line-height:1.2;font-weight:700;margin:.5rem 0 1rem;color:#fff}.pr h2{font-size:1.25rem;font-weight:700;margin:1.75rem 0 .5rem;color:#fff}.pr h3{font-weight:600;margin:1rem 0 .25rem;color:#fff}.pr ol{list-style:decimal;padding-left:1.4rem}.pr ul{list-style:disc;padding-left:1.4rem}.pr li{margin:.35rem 0}.pr p{margin:.6rem 0}.pr a{color:#67e8f9;text-decoration:underline}.pr strong{color:#fff}.pr .crumbs{font-size:.9rem;margin:0 0 1rem}.pr blockquote{border-left:3px solid #334155;padding-left:1rem;margin:.75rem 0;white-space:pre-wrap}';
const TOOL_LABELS = { chatgpt: 'ChatGPT', claude: 'Claude', gemini: 'Gemini', copilot: 'Copilot', iphone: 'iPhone', android: 'Android', gmail: 'Gmail', outlook: 'Outlook' };

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// JSON-LD inside <script>: stop "</script>" breaking out.
const ldJson = (obj) => JSON.stringify(obj).replace(/</g, '\\u003c');

function setTag(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error(`prerender-guides: index.html is missing ${pattern}`);
  return html.replace(pattern, replacement);
}

function renderPage(template, { path, title, description, type = 'website', jsonLd, body }) {
  const url = `${SITE_ORIGIN}${path}`;
  let html = template;
  html = setTag(html, /<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
  html = setTag(html, /<meta name="description" content="[^"]*"\s*\/?>/, `<meta name="description" content="${esc(description)}" />`);
  html = setTag(html, /<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />`);
  html = setTag(html, /<meta property="og:type" content="[^"]*"\s*\/?>/, `<meta property="og:type" content="${type}" />`);
  html = setTag(html, /<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${url}" />`);
  html = setTag(html, /<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${esc(title)}" />`);
  html = setTag(html, /<meta property="og:description" content="[^"]*"\s*\/?>/, `<meta property="og:description" content="${esc(description)}" />`);
  html = html.replace(/<meta property="og:image:alt" content="[^"]*"\s*\/?>/, `<meta property="og:image:alt" content="${esc(title)}" />`);
  html = html.replace(/<meta name="twitter:title" content="[^"]*"\s*\/?>/, `<meta name="twitter:title" content="${esc(title)}" />`);
  html = setTag(html, /<meta name="twitter:description" content="[^"]*"\s*\/?>/, `<meta name="twitter:description" content="${esc(description)}" />`);
  const ld = jsonLd.map((o) => `<script type="application/ld+json">${ldJson(o)}</script>`).join('\n    ');
  html = setTag(html, /<\/head>/, `    ${ld}\n  </head>`);
  html = setTag(
    html,
    /<div id="root"><\/div>/,
    `<div id="root"><style>${PR_CSS}</style><div class="pr" style="background:#080c14;color:#d6dae1;min-height:100vh;font-family:system-ui,sans-serif;line-height:1.6"><main id="main-content" style="max-width:42rem;margin:0 auto;padding:4rem 1rem 6rem">${body}</main></div></div>`,
  );
  return html;
}

function writeRouteFile(path, html) {
  const dir = join(DIST, ...path.split('/').filter(Boolean));
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), html);
}

const breadcrumb = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE_ORIGIN}${path}` })),
});

const list = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
const link = (path, text) => `<a href="${path}">${esc(text)}</a>`;
const extLink = (url, text) => `<a href="${esc(url)}" rel="noopener noreferrer">${esc(text)}</a>`;
// Visible breadcrumb trail matching the BreadcrumbList JSON-LD (minus Home).
const crumbs = (items) =>
  `<nav aria-label="Breadcrumb" class="crumbs">${items
    .map(([name, path], i) => (i === items.length - 1 ? `<a href="${path}" aria-current="page">${esc(name)}</a>` : link(path, name)))
    .join(' › ')}</nav>`;

async function main() {
  const template = readFileSync(join(DIST, 'index.html'), 'utf-8');
  const data = await loadGuideData();
  const { GUIDE_TRACKS, ADULTS_60_PLUS, TASK_CARDS, LESSON_TAGS, buildIndex, searchLessons, guideRoutes, lessonNeighbours } = data;
  const written = new Set();
  const writeRoute = (path, html) => { writeRouteFile(path, html); written.add(path); };
  let count = 0;

  const index = buildIndex(GUIDE_TRACKS, LESSON_TAGS);

  // Hub
  {
    const title = 'Use AI in everyday life | AI Systems DNA';
    const description = 'Short, practical lessons on using ChatGPT, Claude, Gemini and Copilot to organize your photos, email, documents and week, with worked examples and steps for your phone and apps.';
    const body = [
      `<h1>Practical AI for the stuff you deal with every day</h1>`,
      `<p>${esc(description)}</p>`,
      `<p>${link('/guides/first-5-minutes', 'New to AI? Your first session with AI')}</p>`,
      // The task search needs JavaScript; without it, list each task card's top lessons.
      `<h2>What would you like AI to help you with today?</h2>`,
      list(TASK_CARDS.map((card) => {
        const hits = searchLessons(index, card.query, 3);
        return `<strong>${esc(card.label)}:</strong> ${hits.map(({ track: t, lesson: l }) => link(`/guides/${t.slug}/${l.slug}`, l.title)).join(', ')}`;
      })),
      `<p>${link('/guides/adults-60-plus', ADULTS_60_PLUS.title)} · ${link('/guides/playbook', 'My AI playbook')} · ${link('/guides/family-safety-card', 'Printable family safety card')}</p>`,
      ...GUIDE_TRACKS.map((t) => `<h2>${link(`/guides/${t.slug}`, t.title)}</h2><p>${esc(t.description)}</p>${list(t.lessons.map((l) => `${link(`/guides/${t.slug}/${l.slug}`, l.title)} (${l.minutes} min): ${esc(l.win)}`))}`),
    ].join('\n');
    writeRoute('/guides', renderPage(template, {
      path: '/guides', title, description,
      jsonLd: [
        { '@context': 'https://schema.org', '@type': 'CollectionPage', name: title, description, url: `${SITE_ORIGIN}/guides`, isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: SITE_ORIGIN } },
        breadcrumb([['Home', '/'], ['Practical guides', '/guides']]),
      ],
      body,
    }));
    count++;
  }

  // First session (URL stays /guides/first-5-minutes)
  {
    const path = '/guides/first-5-minutes';
    const title = 'Your first session with AI | AI Systems DNA';
    const description = 'Never really used ChatGPT, Claude, Gemini or Copilot? Pick one, ask it something useful, try a photo and your voice. Most people take 10 to 15 minutes, including signing up. Nothing to sign up for on this site.';
    const { ASSISTANT_START, FIRST_PROMPT, SAMPLE_IMAGE, VOICE_PROMPT } = data;
    const body = [
      crumbs([['Practical guides', '/guides'], ['Your first session with AI', path]]),
      `<h1>Your first session with AI</h1>`,
      `<p>${esc(description)}</p>`,
      `<ol>`,
      `<li><strong>One rule before you start.</strong> Treat it like talking to a helpful stranger at a company. Don't type passwords, account or card numbers, your Social Security number, or anything you'd mind a company keeping a copy of. ${link('/guides/organize-your-life/what-not-to-share', 'More on what not to share')}.</li>`,
      `<li><strong>Pick an assistant.</strong> All four have a free version: ${Object.values(ASSISTANT_START).map((a) => extLink(a.web.url, a.web.label)).join(', ')}.</li>`,
      `<li><strong>Open it</strong> on the web, or install the official app from the App Store or Google Play.</li>`,
      `<li><strong>Ask it something useful.</strong> For example:<blockquote>${esc(FIRST_PROMPT)}</blockquote>Then reply with a follow-up. Going back and forth is the whole trick.</li>`,
      `<li><strong>Show it a picture.</strong> Use the + or paperclip button to attach ${link(SAMPLE_IMAGE.src, 'the fictional sample recipe card')} or a photo of something harmless, then ask:<blockquote>${esc(SAMPLE_IMAGE.prompt)}</blockquote></li>`,
      `<li><strong>Talk to it.</strong> Voice is easiest in the phone app. ${esc(VOICE_PROMPT)} Skip this if you're on a computer.</li>`,
      `</ol>`,
      `<h2>Next</h2>`,
      `<ol><li>${link('/guides/organize-your-life/pick-your-assistant', 'Set up your assistant so it knows you')}</li><li>${link('/guides/organize-your-life/how-to-ask', 'How to ask so you get good answers')}</li><li>${link('/guides/organize-your-life/what-not-to-share', 'What not to share, and the privacy settings to change')}</li></ol>`,
    ].join('\n');
    writeRoute(path, renderPage(template, {
      path, title, description, type: 'article',
      jsonLd: [
        { '@context': 'https://schema.org', '@type': 'Article', headline: 'Your first session with AI', description, url: `${SITE_ORIGIN}${path}`, image: OG_IMAGE, publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_ORIGIN }, inLanguage: 'en-US' },
        breadcrumb([['Home', '/'], ['Practical guides', '/guides'], ['Your first session with AI', path]]),
      ],
      body,
    }));
    count++;
  }

  // Adults 60+ pathway
  {
    const pw = ADULTS_60_PLUS;
    const path = `/guides/${pw.slug}`;
    const title = `${pw.title} | AI Systems DNA`;
    const description = 'A path through the practical AI guides for adults 60 and over: getting started, staying safe from scams, health paperwork and medical bills, and everyday family life.';
    const body = [
      crumbs([['Practical guides', '/guides'], [pw.title, path]]),
      `<h1>${esc(pw.title)}</h1>`,
      `<p>${esc(pw.intro)}</p>`,
      `<h2>Good to know</h2>`, list(pw.tips.map(esc)),
      ...pw.sections.map((sec) => `<h2>${esc(sec.title)}</h2><ol>${sec.steps.map((st) => `<li>${link(st.href, st.title)}: ${esc(st.why)}</li>`).join('')}</ol>`),
    ].join('\n');
    writeRoute(path, renderPage(template, {
      path, title, description,
      jsonLd: [
        { '@context': 'https://schema.org', '@type': 'ItemList', name: pw.title, itemListElement: pw.sections.flatMap((sec) => sec.steps).map((st, i) => ({ '@type': 'ListItem', position: i + 1, name: st.title, url: `${SITE_ORIGIN}${st.href}` })) },
        breadcrumb([['Home', '/'], ['Practical guides', '/guides'], [pw.title, path]]),
      ],
      body,
    }));
    count++;
  }

  // Playbook
  {
    const path = '/guides/playbook';
    const title = 'My AI playbook | AI Systems DNA';
    const description = 'Save, edit and export the AI prompts and workflows you use most, and see your progress through the practical guides. Stored only in your browser.';
    const body = [
      crumbs([['Practical guides', '/guides'], ['My AI playbook', path]]),
      `<h1>My AI playbook</h1>`,
      `<p>${esc(description)}</p>`,
      `<p>Nothing is sent to us and there is no account. Starter workflows: plan my week, understand a medical report, compare contractor quotes.</p>`,
    ].join('\n');
    writeRoute(path, renderPage(template, {
      path, title, description,
      jsonLd: [breadcrumb([['Home', '/'], ['Practical guides', '/guides'], ['My AI playbook', path]])],
      body,
    }));
    count++;
  }

  // Family safety card
  {
    const path = '/guides/family-safety-card';
    const title = 'Printable family safety card for phone scams | AI Systems DNA';
    const description = 'A one-page card for the fridge: the call-back rule for urgent money requests, warning signs, and space to write trusted numbers by hand. Your safe word never goes on it.';
    const body = [
      crumbs([['Practical guides', '/guides'], ['Stay safe from AI scams', '/guides/stay-safe'], ['Family safety card', path]]),
      `<p>${link('/guides/stay-safe/family-safe-word', 'Beat voice-cloning scams with a family safe word')}</p>`,
      `<h1>Printable family safety card</h1>`,
      `<p>${esc(description)}</p>`,
      `<ol><li>Any call, text or message asking for money urgently gets checked, even if the voice sounds exactly right.</li><li>Ask for the family safe word, then hang up and call back on a number you already have, even if they knew the word.</li><li>No one in the family will ask for gift cards, wire transfers, crypto or a cash pickup.</li><li>"Don't tell anyone" is a warning sign.</li><li>If someone may be in immediate danger, call 911.</li></ol>`,
      `<p>Never write the safe word on the card. If money was sent, contact the bank, card, gift card, wire, payment app or crypto company used right away, then report it at reportfraud.ftc.gov.</p>`,
    ].join('\n');
    writeRoute(path, renderPage(template, {
      path, title, description,
      jsonLd: [breadcrumb([['Home', '/'], ['Practical guides', '/guides'], ['Stay safe from AI scams', '/guides/stay-safe'], ['Family safety card', path]])],
      body,
    }));
    count++;
  }

  for (const track of GUIDE_TRACKS) {
    const tPath = `/guides/${track.slug}`;
    {
      const title = `${track.title} | AI Systems DNA`;
      const body = [
        crumbs([['Practical guides', '/guides'], [track.title, tPath]]),
        `<h1>${esc(track.title)}</h1>`,
        `<p>${esc(track.tagline)}</p>`,
        `<p>${esc(track.description)}</p>`,
        `<ol>${track.lessons.map((l) => `<li>${link(`${tPath}/${l.slug}`, l.title)} (${l.minutes} min): ${esc(l.win)}</li>`).join('')}</ol>`,
      ].join('\n');
      writeRoute(tPath, renderPage(template, {
        path: tPath, title, description: track.description,
        jsonLd: [
          { '@context': 'https://schema.org', '@type': 'Course', name: track.title, description: track.description, url: `${SITE_ORIGIN}${tPath}`, provider: { '@type': 'Organization', name: SITE_NAME, url: SITE_ORIGIN }, isAccessibleForFree: true, inLanguage: 'en-US' },
          breadcrumb([['Home', '/'], ['Practical guides', '/guides'], [track.title, tPath]]),
        ],
        body,
      }));
      count++;
    }

    for (const lesson of track.lessons) {
      const path = `${tPath}/${lesson.slug}`;
      const title = `${lesson.title} | ${track.title} | AI Systems DNA`;
      const parts = [
        crumbs([['Practical guides', '/guides'], [track.title, tPath], [lesson.title, path]]),
        `<h1>${esc(lesson.title)}</h1>`,
        `<p><strong>What you'll get:</strong> ${esc(lesson.win)} About ${lesson.minutes} minutes.</p>`,
        `<p><strong>You need:</strong> ${esc([].concat(lesson.youNeed).join('; '))}</p>`,
        `<p>${esc(lesson.why)}</p>`,
      ];
      if (lesson.steps?.length) {
        parts.push(`<h2>${esc(lesson.stepsTitle ?? 'How to do it')}</h2>`, `<ol>${lesson.steps.map((s) => `<li><strong>${esc(s.title)}</strong> ${esc(s.body)}</li>`).join('')}</ol>`);
      }
      for (const section of lesson.toolSections ?? []) {
        parts.push(`<h2>${esc(section.title)}</h2>`);
        for (const [tool, steps] of Object.entries(section.steps)) {
          parts.push(`<h3>${esc(TOOL_LABELS[tool] ?? tool)}</h3><ol>${steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>`);
        }
      }
      if (lesson.prompts?.length) {
        parts.push(`<h2>Prompts to copy</h2>`, list(lesson.prompts.map((p) => `<strong>${esc(p.label)}:</strong> ${esc(p.text)}`)));
      }
      const ex = lesson.example;
      if (ex) {
        parts.push(
          `<h2>Worked example</h2>`,
          `<p>${esc(ex.setup)} (Illustration with made-up details. Real answers vary in wording.)</p>`,
          `<p><strong>You typed:</strong></p><blockquote>${esc(ex.input)}</blockquote>`,
          `<p><strong>AI answered:</strong></p><blockquote>${esc(ex.output)}</blockquote>`,
          `<p><strong>${ex.verdict === 'fix' ? 'What went wrong' : ex.verdict === 'check' ? "The AI can't settle this one" : 'Good answer. What to check'}:</strong></p>`,
          list(ex.review.map(esc)),
        );
        if (ex.followUp) parts.push(`<p><strong>The fix, a follow-up message:</strong></p><blockquote>${esc(ex.followUp.input)}</blockquote><blockquote>${esc(ex.followUp.output)}</blockquote>`);
        if (ex.outsideCheck) parts.push(`<p><strong>The fix, check the source yourself:</strong> ${esc(ex.outsideCheck)}</p>`);
      }
      if (lesson.checkWork?.length) parts.push(`<h2>Check the answer</h2>`, list(lesson.checkWork.map(esc)));
      parts.push(`<h2>Privacy</h2><p>${esc(lesson.privacy)}</p>`, `<h2>Try it</h2><p>${esc(lesson.tryIt)}</p>`);
      if (lesson.related?.length) parts.push(`<h2>Related lessons</h2>`, list(lesson.related.map((r) => link(r.href, r.label))));
      if (lesson.sources?.length) parts.push(`<h2>Official sources for this lesson</h2>`, list(lesson.sources.map((src) => extLink(src.url, src.label))));
      const { prev, next } = lessonNeighbours(track, lesson.slug);
      const nav = [
        prev && `Previous: ${link(`${tPath}/${prev.slug}`, prev.title)}`,
        next && `Next: ${link(`${tPath}/${next.slug}`, next.title)}`,
      ].filter(Boolean);
      if (nav.length) parts.push(`<nav aria-label="More lessons in ${esc(track.title)}"><p>${nav.join(' · ')}</p></nav>`);

      writeRoute(path, renderPage(template, {
        path, title, description: lesson.win, type: 'article',
        jsonLd: [
          {
            '@context': 'https://schema.org', '@type': 'Article', headline: lesson.title, description: lesson.win,
            url: `${SITE_ORIGIN}${path}`, image: OG_IMAGE, timeRequired: `PT${lesson.minutes}M`, inLanguage: 'en-US',
            isPartOf: { '@type': 'Course', name: track.title, url: `${SITE_ORIGIN}${tPath}` },
            publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_ORIGIN },
          },
          breadcrumb([['Home', '/'], ['Practical guides', '/guides'], [track.title, tPath], [lesson.title, path]]),
        ],
        body: parts.join('\n'),
      }));
      count++;
    }
  }

  // Every route in the shared list (which the sitemap uses) must have a page, and nothing extra.
  const expected = guideRoutes(GUIDE_TRACKS, [ADULTS_60_PLUS]);
  const missing = expected.filter((r) => !written.has(r));
  const extra = [...written].filter((r) => !expected.includes(r));
  if (missing.length || extra.length) {
    throw new Error(`prerender-guides: route list mismatch. Missing: ${missing.join(', ') || 'none'}. Extra: ${extra.join(', ') || 'none'}.`);
  }
  console.log(`prerender-guides: wrote ${count} pages`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
