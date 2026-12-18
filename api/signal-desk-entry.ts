// Vercel serverless function: a plain HTML copy of one Signal Desk entry for crawlers.
//
// The site is a single-page app, so without this a crawler asking for
// /signal-desk/:slug gets the empty app shell with the homepage's title.
// vercel.json sends search engines and link-preview bots here instead; people
// in a browser still get the app. The page carries the same title, summary and
// text the app shows, and an unknown slug answers with a real 404.

const SUPABASE_URL =
  process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.VITE_SUPABASE_URL || '';
const SUPABASE_ANON_KEY =
  process.env.SUPABASE_ANON_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  process.env.VITE_SUPABASE_ANON_KEY ||
  '';

const SITE_ORIGIN = 'https://aisystems.clarenttech.com';
const SITE_NAME = 'AI Systems DNA';

/**
 * Lower-case fragments of crawler user agents. Keep in step with the
 * user-agent pattern on the /signal-desk/:slug route in vercel.json
 * (a test checks that they match).
 */
export const BOT_USER_AGENTS = [
  'googlebot',
  'google-inspectiontool',
  'bingbot',
  'duckduckbot',
  'applebot',
  'yandex',
  'baiduspider',
  'linkedinbot',
  'slackbot',
  'twitterbot',
  'facebookexternalhit',
  'facebot',
  'whatsapp',
  'telegrambot',
  'discordbot',
  'pinterest',
  'redditbot',
  'skypeuripreview',
  'embedly',
  'gptbot',
  'oai-searchbot',
  'chatgpt-user',
  'claudebot',
  'claude-user',
  'perplexitybot',
];

export function isBot(userAgent: string): boolean {
  const ua = (userAgent || '').toLowerCase();
  return BOT_USER_AGENTS.some((bot) => ua.includes(bot));
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export interface EntryRow {
  title: string;
  slug: string;
  summary?: string | null;
  why_it_matters?: string | null;
  how_its_built?: string | null;
  business_angle?: string | null;
  result?: string | null;
  steps?: unknown;
  source_name?: string | null;
  source_url?: string | null;
  source_date?: string | null;
  created_at?: string | null;
}

interface VercelLikeRequest {
  query: { slug?: string };
  url?: string;
  headers: Record<string, string | undefined>;
}

interface VercelLikeResponse {
  status(code: number): VercelLikeResponse;
  setHeader(name: string, value: string): VercelLikeResponse;
  json(body: unknown): void;
  send(body: string): void;
}

const ENTRY_FIELDS =
  'title,slug,summary,why_it_matters,how_its_built,business_angle,result,steps,source_name,source_url,source_date,created_at';

type Lookup = { ok: true; entry: EntryRow | null } | { ok: false };

/** `ok: false` means the lookup itself failed, which is not the same as "no such entry". */
async function fetchEntryBySlug(slug: string): Promise<Lookup> {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) return { ok: false };
  try {
    const resp = await fetch(
      `${SUPABASE_URL}/rest/v1/signal_desk_entries?slug=eq.${encodeURIComponent(slug)}` +
        `&status=eq.published&duplicate_status=in.(none,separate)&select=${ENTRY_FIELDS}&limit=1`,
      {
        headers: {
          apikey: SUPABASE_ANON_KEY,
          Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
        },
      },
    );
    if (!resp.ok) return { ok: false };
    const data = await resp.json();
    return { ok: true, entry: Array.isArray(data) && data.length > 0 ? (data[0] as EntryRow) : null };
  } catch {
    return { ok: false };
  }
}

/** Search results cut descriptions at about 160 characters; end on a whole word. */
export function metaDescription(text: string, max = 160): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 80 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:.]+$/, '')}…`;
}

/** Steps are stored as an array of strings or of `{ text }` objects, or as that array in a JSON string. */
export function stepTexts(raw: unknown): string[] {
  let value = raw;
  if (typeof value === 'string') {
    try {
      value = JSON.parse(value);
    } catch {
      return [];
    }
  }
  if (!Array.isArray(value)) return [];
  return value
    .map((step) => {
      if (typeof step === 'string') return step;
      if (step && typeof step === 'object' && typeof (step as { text?: unknown }).text === 'string') {
        return (step as { text: string }).text;
      }
      return '';
    })
    .map((text) => text.trim())
    .filter(Boolean);
}

function isHttpUrl(value: string): boolean {
  return /^https?:\/\//i.test(value);
}

function section(heading: string, text: string | null | undefined): string {
  const body = (text || '').trim();
  if (!body) return '';
  const paragraphs = body
    .split(/\n{2,}/)
    .map((p) => `<p>${escapeHtml(p.trim())}</p>`)
    .join('\n');
  return `<h2>${escapeHtml(heading)}</h2>\n${paragraphs}\n`;
}

export function renderEntryHtml(entry: EntryRow): string {
  const title = `${entry.title} — ${SITE_NAME}`;
  const summary = (entry.summary || '').trim();
  const description = metaDescription(summary || entry.title);
  const url = `${SITE_ORIGIN}/signal-desk/${encodeURIComponent(entry.slug)}`;
  const ogImage = `${SITE_ORIGIN}/og-image.png`;
  const date = (entry.source_date || entry.created_at || '').slice(0, 10);
  const steps = stepTexts(entry.steps);

  const jsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: entry.title,
    description,
    url,
    mainEntityOfPage: url,
    image: ogImage,
    publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_ORIGIN },
  };
  if (/^\d{4}-\d{2}-\d{2}$/.test(date)) jsonLd.datePublished = date;

  const source =
    entry.source_url && isHttpUrl(entry.source_url)
      ? `<p>Source: <a href="${escapeHtml(entry.source_url)}" rel="nofollow noopener">${escapeHtml(
          entry.source_name || entry.source_url,
        )}</a></p>\n`
      : entry.source_name
        ? `<p>Source: ${escapeHtml(entry.source_name)}</p>\n`
        : '';

  const stepsHtml = steps.length
    ? `<h2>Steps</h2>\n<ol>\n${steps.map((s) => `<li>${escapeHtml(s)}</li>`).join('\n')}\n</ol>\n`
    : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(description)}" />
<link rel="canonical" href="${escapeHtml(url)}" />
<meta property="og:site_name" content="${SITE_NAME}" />
<meta property="og:title" content="${escapeHtml(title)}" />
<meta property="og:description" content="${escapeHtml(description)}" />
<meta property="og:url" content="${escapeHtml(url)}" />
<meta property="og:type" content="article" />
<meta property="og:image" content="${escapeHtml(ogImage)}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${escapeHtml(title)}" />
<meta name="twitter:description" content="${escapeHtml(description)}" />
<meta name="twitter:image" content="${escapeHtml(ogImage)}" />
<link rel="icon" href="/favicon.svg" />
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
</head>
<body>
<main>
<p><a href="/signal-desk">Signal Desk</a> · <a href="/">${SITE_NAME}</a></p>
<h1>${escapeHtml(entry.title)}</h1>
${date ? `<p><time datetime="${escapeHtml(date)}">${escapeHtml(date)}</time></p>\n` : ''}${
    summary ? `<p>${escapeHtml(summary)}</p>\n` : ''
  }${section('Why it matters', entry.why_it_matters)}${section('How it\'s built', entry.how_its_built)}${section(
    'Business angle',
    entry.business_angle,
  )}${stepsHtml}${section('Result', entry.result)}${source}<p><a href="/signal-desk">More AI news on Signal Desk</a> · <a href="/guides">Practical AI guides</a></p>
</main>
</body>
</html>`;
}

export function renderNotFoundHtml(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="robots" content="noindex" />
<title>Page not found — ${SITE_NAME}</title>
</head>
<body>
<h1>Page not found</h1>
<p><a href="/signal-desk">Signal Desk</a> · <a href="/">${SITE_NAME}</a></p>
</body>
</html>`;
}

export default async function handler(req: VercelLikeRequest, res: VercelLikeResponse) {
  const slug = req.query.slug || (req.url || '').match(/\/signal-desk\/([^/?]+)/)?.[1] || '';
  const userAgent = req.headers['user-agent'] || '';

  if (!slug || !isBot(userAgent)) {
    // vercel.json only routes crawlers here; anything else belongs to the app.
    res.status(404).json({ error: 'Not a bot request' });
    return;
  }

  const lookup = await fetchEntryBySlug(slug);
  if (!lookup.ok) {
    // Don't tell a crawler a live page is gone because the database call failed.
    res
      .status(503)
      .setHeader('Retry-After', '600')
      .setHeader('Content-Type', 'text/plain; charset=utf-8')
      .send('Temporarily unavailable');
    return;
  }
  if (!lookup.entry) {
    res.status(404).setHeader('Content-Type', 'text/html; charset=utf-8').send(renderNotFoundHtml());
    return;
  }

  res
    .status(200)
    .setHeader('Content-Type', 'text/html; charset=utf-8')
    .setHeader('Cache-Control', 'public, s-maxage=600, stale-while-revalidate=86400')
    .send(renderEntryHtml(lookup.entry));
}
