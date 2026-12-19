import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { guideRoutes } from '../guideRoutes';
import { GUIDE_TRACKS } from '../../data/guides';
import { ADULTS_60_PLUS } from '../../data/guides/pathways';
import {
  BOT_USER_AGENTS,
  isBot,
  metaDescription,
  renderEntryHtml,
  stepTexts,
} from '../../../api/signal-desk-entry';

type Route = {
  src?: string;
  dest?: string;
  status?: number;
  handle?: string;
  has?: Array<{ type: string; key: string; value: string }>;
};

const ROOT = join(__dirname, '..', '..', '..');
const routes: Route[] = JSON.parse(readFileSync(join(ROOT, 'vercel.json'), 'utf-8')).routes;
const afterFilesystem = routes.slice(routes.findIndex((r) => r.handle === 'filesystem') + 1);

/** What Vercel answers for a path that isn't a file in the build output. */
function resolve(path: string): { dest?: string; status: number } {
  for (const route of afterFilesystem) {
    if (route.src && new RegExp(`^${route.src}$`).test(path)) {
      return { dest: route.dest, status: route.status ?? 200 };
    }
  }
  return { status: 404 };
}

/** The paths in App.tsx, with an example value in place of each :param. */
function appPaths(): string[] {
  const app = readFileSync(join(ROOT, 'src', 'App.tsx'), 'utf-8');
  return [...app.matchAll(/<Route path="([^"]+)"/g)]
    .map((m) => m[1])
    .filter((p) => p !== '*' && p !== '/')
    .map((p) => p.replace(/:\w+/g, 'example-slug'));
}

describe('vercel.json routes', () => {
  it('serves the app for every route in App.tsx', () => {
    const paths = appPaths();
    expect(paths.length).toBeGreaterThan(15);
    for (const path of paths) {
      expect(resolve(path), path).toEqual({ dest: '/index.html', status: 200 });
      expect(resolve(`${path}/`), `${path}/`).toEqual({ dest: '/index.html', status: 200 });
    }
  });

  it('serves the app for every guide URL', () => {
    const paths = guideRoutes(GUIDE_TRACKS, [ADULTS_60_PLUS]);
    expect(paths.length).toBeGreaterThan(50);
    for (const path of paths) {
      expect(resolve(path), path).toEqual({ dest: '/index.html', status: 200 });
    }
  });

  it('answers 404 for addresses the app does not have', () => {
    for (const path of ['/this-page-does-not-exist', '/wp-login.php', '/admin', '/admin/other', '/guides/a/b/c', '/labs/x']) {
      expect(resolve(path), path).toEqual({ dest: '/index.html', status: 404 });
    }
  });

  it('sends the same crawlers to the entry page that the function accepts', () => {
    const botRoute = routes.find((r) => r.dest?.startsWith('/api/signal-desk-entry'));
    expect(botRoute?.src && new RegExp(`^${botRoute.src}$`).test('/signal-desk/some-story')).toBe(true);
    const value = botRoute?.has?.[0].value ?? '';
    const pattern = new RegExp(value.replace(/^\(\?i\)/, ''), 'i');
    for (const bot of BOT_USER_AGENTS) {
      expect(pattern.test(`Mozilla/5.0 (compatible; ${bot}/2.1)`), bot).toBe(true);
    }
    const chrome =
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
    const iphone =
      'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1';
    for (const ua of [chrome, iphone]) {
      expect(pattern.test(ua)).toBe(false);
      expect(isBot(ua)).toBe(false);
    }
    expect(isBot('Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)')).toBe(true);
  });
});

describe('Signal Desk crawler page', () => {
  const html = renderEntryHtml({
    title: 'Tools & "agents" <explained>',
    slug: 'tools-agents-explained',
    summary: 'A summary with <b>markup</b> in it.',
    why_it_matters: 'First point.\n\nSecond point.',
    steps: '[{"text":"Open the app"},"Ask a question"]',
    source_name: 'The Rundown AI',
    source_url: 'https://example.com/issue',
    source_date: '2026-12-14',
  });

  it('carries the entry title, description and canonical address', () => {
    expect(html).toContain('<title>Tools &amp; &quot;agents&quot; &lt;explained&gt; — AI Systems DNA</title>');
    expect(html).toContain('<link rel="canonical" href="https://aisystems.clarenttech.com/signal-desk/tools-agents-explained" />');
    expect(html).toContain('<meta name="description" content="A summary with &lt;b&gt;markup&lt;/b&gt; in it." />');
    expect(html).toContain('"datePublished":"2026-12-14"');
  });

  it('shows the text as escaped HTML, with no script-driven redirect', () => {
    expect(html).toContain('<h1>Tools &amp; &quot;agents&quot; &lt;explained&gt;</h1>');
    expect(html).toContain('<p>First point.</p>\n<p>Second point.</p>');
    expect(html).toContain('<li>Open the app</li>\n<li>Ask a question</li>');
    expect(html).toContain('<a href="https://example.com/issue" rel="nofollow noopener">The Rundown AI</a>');
    expect(html).not.toContain('<b>markup</b>');
    expect(html).not.toContain('window.location');
  });

  it('does not link a source address that is not http(s)', () => {
    const risky = renderEntryHtml({ title: 'T', slug: 't', source_name: 'Src', source_url: 'javascript:alert(1)' });
    expect(risky).not.toContain('javascript:');
    expect(risky).toContain('<p>Source: Src</p>');
  });

  it('shortens long descriptions on a whole word', () => {
    const long = 'word '.repeat(60).trim();
    const short = metaDescription(long);
    expect(short.length).toBeLessThanOrEqual(160);
    expect(short.endsWith('word…')).toBe(true);
    expect(metaDescription('Short one.')).toBe('Short one.');
  });

  it('reads steps in each stored shape', () => {
    expect(stepTexts([{ text: ' a ' }, 'b', { prompt: 'x' }, 3])).toEqual(['a', 'b']);
    expect(stepTexts('not json')).toEqual([]);
    expect(stepTexts(null)).toEqual([]);
  });
});
