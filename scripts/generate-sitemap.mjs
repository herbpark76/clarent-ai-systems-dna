#!/usr/bin/env node
// Generates public/sitemap.xml at build time.
// Lists: homepage, /signal-desk, every /articles/* route, every /concepts/* route,
// and every PUBLISHED Signal Desk entry from the database (with lastmod from entry date).
// Uses the public anon key — read-only, no service role.
// If the database is unreachable, still emits a sitemap with the static routes.

import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { createClient } from '@supabase/supabase-js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const SITE_ORIGIN = 'https://aisystems.clarenttech.com';

function loadEnvFile() {
  const envPath = join(ROOT, '.env');
  if (!existsSync(envPath)) return {};
  const env = {};
  for (const line of readFileSync(envPath, 'utf-8').split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const value = trimmed.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, '');
    env[key] = value;
  }
  return env;
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function toW3CDate(dateStr) {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return null;
  return d.toISOString().split('T')[0];
}

function getArticleSlugs() {
  const dir = join(ROOT, 'content', 'articles');
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => f.replace(/\.md$/, ''));
}

function getConceptIds() {
  const file = join(ROOT, 'src', 'data', 'concepts.ts');
  if (!existsSync(file)) return [];
  const content = readFileSync(file, 'utf-8');
  const ids = [];
  const regex = /id:\s*'([^']+)'/g;
  let match;
  while ((match = regex.exec(content)) !== null) {
    ids.push(match[1]);
  }
  return ids;
}

function getExistingSignalDeskUrls() {
  const file = join(ROOT, 'public', 'sitemap.xml');
  if (!existsSync(file)) return [];
  const xml = readFileSync(file, 'utf-8');
  const out = [];
  const regex = /<url>\s*<loc>([^<]*\/signal-desk\/[^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>\s*<priority>([^<]+)<\/priority>\s*<\/url>/g;
  let match;
  while ((match = regex.exec(xml)) !== null) {
    // loc is already XML-escaped in the file; undo that so it isn't escaped twice.
    const loc = match[1].replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'");
    out.push({ loc, lastmod: match[2], priority: match[3] });
  }
  return out;
}

// Practical guide tracks and lessons: one file per track in src/data/guides
// (track slug first, then each lesson slug, all written as `slug: '...'`).
function getGuidePaths() {
  const dir = join(ROOT, 'src', 'data', 'guides');
  if (!existsSync(dir)) return [];
  const paths = [];
  for (const file of readdirSync(dir).filter((f) => f.endsWith('.ts') && !['index.ts', 'types.ts'].includes(f))) {
    const slugs = [...readFileSync(join(dir, file), 'utf-8').matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]);
    if (slugs.length === 0) continue;
    const [track, ...lessons] = slugs;
    paths.push(track, ...lessons.map((l) => `${track}/${l}`));
  }
  return paths;
}

async function getPublishedEntries(url, anonKey) {
  const supabase = createClient(url, anonKey);
  const allEntries = [];
  const PAGE_SIZE = 1000;
  let offset = 0;

  while (true) {
    const { data, error } = await supabase
      .from('signal_desk_entries')
      .select('slug, created_at, source_date')
      .eq('status', 'published')
      .in('duplicate_status', ['none', 'separate'])
      .order('created_at', { ascending: false })
      .range(offset, offset + PAGE_SIZE - 1);

    if (error) {
      console.warn(`[sitemap] WARNING: DB query failed at offset ${offset}: ${error.message}`);
      console.warn('[sitemap] Signal Desk entries will be missing from the sitemap.');
      return [];
    }

    if (!data || data.length === 0) break;
    allEntries.push(...data);
    if (data.length < PAGE_SIZE) break;
    offset += PAGE_SIZE;
  }

  const withSlugs = allEntries.filter((e) => e.slug);
  if (withSlugs.length === 0) {
    console.warn('[sitemap] WARNING: DB query succeeded but returned 0 published entries with slugs.');
    console.warn('[sitemap] Check that signal_desk_entries has published rows with non-null slugs.');
  }
  return withSlugs;
}

async function main() {
  // Vercel production env vars take priority; fall back to .env for local builds
  const fileEnv = loadEnvFile();
  const url = process.env.VITE_SUPABASE_URL || fileEnv.VITE_SUPABASE_URL;
  const anonKey = process.env.VITE_SUPABASE_ANON_KEY || fileEnv.VITE_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    console.warn('[sitemap] WARNING: VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY not found in process.env or .env');
    console.warn('[sitemap] Signal Desk entries will be missing from the sitemap.');
  }

  const today = new Date().toISOString().split('T')[0];
  const urls = [];

  urls.push({ loc: `${SITE_ORIGIN}/`, lastmod: today, priority: '1.0' });
  urls.push({ loc: `${SITE_ORIGIN}/signal-desk`, lastmod: today, priority: '0.8' });
  urls.push({ loc: `${SITE_ORIGIN}/labs`, lastmod: today, priority: '0.6' });
  urls.push({ loc: `${SITE_ORIGIN}/use-cases`, lastmod: today, priority: '0.6' });
  urls.push({ loc: `${SITE_ORIGIN}/models`, lastmod: today, priority: '0.6' });
  urls.push({ loc: `${SITE_ORIGIN}/risk`, lastmod: today, priority: '0.6' });
  urls.push({ loc: `${SITE_ORIGIN}/contact`, lastmod: today, priority: '0.6' });
  urls.push({ loc: `${SITE_ORIGIN}/privacy`, lastmod: today, priority: '0.4' });

  for (const slug of getArticleSlugs()) {
    urls.push({ loc: `${SITE_ORIGIN}/articles/${slug}`, lastmod: today, priority: '0.7' });
  }

  urls.push({ loc: `${SITE_ORIGIN}/guides`, lastmod: today, priority: '0.8' });
  urls.push({ loc: `${SITE_ORIGIN}/guides/first-5-minutes`, lastmod: today, priority: '0.8' });
  urls.push({ loc: `${SITE_ORIGIN}/guides/family-safety-card`, lastmod: today, priority: '0.6' });
  urls.push({ loc: `${SITE_ORIGIN}/guides/playbook`, lastmod: today, priority: '0.5' });
  urls.push({ loc: `${SITE_ORIGIN}/guides/adults-60-plus`, lastmod: today, priority: '0.7' });
  for (const path of getGuidePaths()) {
    urls.push({ loc: `${SITE_ORIGIN}/guides/${path}`, lastmod: today, priority: '0.7' });
  }

  for (const id of getConceptIds()) {
    urls.push({ loc: `${SITE_ORIGIN}/concepts/${id}`, lastmod: today, priority: '0.7' });
  }

  const entries = url && anonKey ? await getPublishedEntries(url, anonKey) : [];
  if (entries.length > 0) {
    for (const entry of entries) {
      const lastmod = toW3CDate(entry.source_date) || toW3CDate(entry.created_at) || today;
      urls.push({ loc: `${SITE_ORIGIN}/signal-desk/${entry.slug}`, lastmod, priority: '0.6' });
    }
  } else {
    // No database access (e.g. a local build without .env): keep the Signal Desk
    // URLs already in the committed sitemap instead of dropping them.
    const kept = getExistingSignalDeskUrls();
    urls.push(...kept);
    if (kept.length > 0) console.warn(`[sitemap] Kept ${kept.length} Signal Desk URLs from the existing sitemap.`);
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) =>
      `  <url>\n    <loc>${escapeXml(u.loc)}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <priority>${u.priority}</priority>\n  </url>`,
  )
  .join('\n')}
</urlset>
`;

  const outDir = join(ROOT, 'public');
  if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'sitemap.xml'), xml, 'utf-8');
  console.log(`[sitemap] Generated sitemap.xml with ${urls.length} URLs`);
}

main().catch((err) => {
  console.error('[sitemap] Failed:', err);
  process.exit(1);
});
