import type { GuideLesson, GuideTrack } from '../data/guides/types';

/**
 * Deterministic, offline search over practical guide lessons.
 *
 * No AI, no network: plain-language queries are normalized, mapped through a
 * small synonym table to shared "concepts", and scored against each lesson's
 * title, tags, outcome and description. Same input, same output, every time.
 */

/**
 * Names of AI tools. They say nothing about the task ("use ChatGPT to plan my
 * week"), so they're dropped like filler words. A query made of nothing else
 * ("how do I use ChatGPT", "what is AI") is treated as a beginner question.
 */
const ASSISTANT_WORDS = new Set(
  'ai chatgpt claude gemini copilot assistant assistants chatbot chatbots bot bots'.split(' '),
);

const STOPWORDS = new Set(
  `a an the and or but if so to of for in on at by with from about into onto over under up down out
   i me my mine we us our you your he she it its they them their this that these those
   is are was were be been being am do does did done have has had having can could would should will shall may might must
   what which who whom whose when where why how all any some no not dont don't doesnt isnt cant can't wont won't
   just really very please help want need like get got make some something thing things way ways use using
   im i'm ive i've id i'd ill i'll it's that's there's`
    .split(/\s+/)
    .filter(Boolean)
    .concat([...ASSISTANT_WORDS]),
);

/**
 * Multi-word phrases rewritten to one word before splitting, so they don't
 * fall apart into misleading single words ("social security" isn't social
 * media; "keeps running" isn't exercise). Applied to lessons and queries alike.
 */
const PHRASES: [RegExp, string][] = [
  [/\bsocial security\b/g, ' socialsecurity '],
  [/\b(?:doesn't|does not|don't|do not|didn't|did not) make (?:any )?sense\b/g, ' confusing '],
  [/\b(?:don't|do not|can't|cannot|didn't|did not) understand\b/g, ' confusing '],
  [/\b(?:out loud|aloud|by voice|with my voice|using my voice)\b/g, ' speak '],
  [/\b(?:new to (?:ai|this|it|chatgpt|computers|technology)|never used|first time|get started|getting started|just starting)\b/g, ' beginner '],
  [/\b(toilet|faucet|tap|sink)s? (?:that )?(?:keeps?|is|won't stop|will not stop) running\b/g, ' $1 leak '],
  [/\b(?:not|isn't|is not|stopped|won't|will not|doesn't|does not|quit) work(?:ing|s)?\b/g, ' broken '],
];

/** Words that mean the same thing to a reader map to one concept. */
const SYNONYMS: Record<string, string[]> = {
  email: ['email', 'emails', 'e-mail', 'inbox', 'gmail', 'outlook', 'mail', 'hotmail', 'reply', 'replies'],
  document: ['document', 'documents', 'letter', 'letters', 'notice', 'paperwork', 'paper', 'papers', 'form', 'forms', 'pdf', 'report', 'contract', 'statement', 'statements', 'receipt', 'receipts', 'warranty', 'warranties'],
  insurance: ['insurance', 'insurer', 'premium', 'deductible', 'policy', 'claim', 'coverage'],
  doctor: ['doctor', 'doctors', 'physician', 'appointment', 'appointments', 'clinic', 'checkup', 'visit', 'nurse'],
  medical: ['medical', 'health', 'lab', 'labs', 'bloodwork', 'blood', 'test', 'tests', 'results', 'symptom', 'symptoms', 'diagnosis', 'medication', 'medicine'],
  scam: ['scam', 'scams', 'scammer', 'scammed', 'fraud', 'phishing', 'fake', 'suspicious', 'spam', 'con', 'hacked', 'deepfake'],
  call: ['call', 'calls', 'called', 'calling', 'caller', 'phone', 'voicemail', 'voice'],
  text: ['text', 'texts', 'sms', 'message', 'messages'],
  photo: ['photo', 'photos', 'picture', 'pictures', 'pics', 'pic', 'gallery', 'camera', 'selfie', 'selfies'],
  image: ['image', 'images', 'graphic', 'graphics', 'drawing', 'art', 'illustration'],
  money: ['money', 'save', 'saving', 'savings', 'budget', 'budgeting', 'spend', 'spending', 'expenses', 'cost', 'costs', 'cheaper', 'afford'],
  bill: ['bill', 'bills', 'charge', 'charges', 'invoice', 'fee', 'fees'],
  subscription: ['subscription', 'subscriptions', 'recurring', 'cancel', 'membership'],
  buy: ['buy', 'buying', 'purchase', 'shopping', 'shop', 'compare', 'comparing', 'product', 'products', 'deal'],
  quote: ['quote', 'quotes', 'estimate', 'estimates', 'contractor', 'contractors', 'bid', 'bids'],
  fix: ['fix', 'fixing', 'broken', 'repair', 'repairs', 'leak', 'leaking', 'leaky', 'drip', 'dripping', 'troubleshoot', 'appliance', 'appliances', 'dishwasher', 'washer', 'dryer', 'fridge', 'faucet', 'faucets', 'toilet', 'sink', 'drain', 'clog', 'clogged', 'plumbing', 'breaker', 'error'],
  learn: ['learn', 'learning', 'study', 'studying', 'tutor', 'course', 'skill', 'skills', 'understand', 'teach', 'class'],
  language: ['language', 'spanish', 'french', 'german', 'italian', 'japanese', 'speak', 'speaking', 'conversation'],
  explain: ['explain', 'explained', 'confusing', 'confused', 'mean', 'means', 'meaning', 'decode', 'jargon'],
  plan: ['plan', 'planning', 'schedule', 'scheduling', 'organize', 'organizing', 'organized', 'todo', 'to-do', 'calendar', 'week', 'weekly', 'routine', 'overwhelmed', 'mess', 'messy', 'clutter', 'cluttered', 'chaos'],
  write: ['write', 'writing', 'draft', 'drafting', 'wording', 'edit', 'editing', 'rewrite'],
  kids: ['kids', 'kid', 'child', 'children', 'homework', 'son', 'daughter', 'teen', 'teenager', 'school'],
  trip: ['trip', 'travel', 'vacation', 'holiday', 'itinerary', 'packing'],
  abroad: ['abroad', 'overseas', 'international', 'foreign', 'passport', 'passports', 'visa', 'visas', 'embassy', 'customs'],
  cook: ['cook', 'cooking', 'recipe', 'recipes', 'dinner', 'dinners', 'meal', 'meals', 'food', 'fridge', 'groceries', 'grocery'],
  exercise: ['exercise', 'workout', 'workouts', 'fitness', 'gym', 'running', 'walking'],
  job: ['job', 'jobs', 'resume', 'cv', 'interview', 'interviews', 'career', 'cover'],
  meeting: ['meeting', 'meetings', 'notes', 'transcript', 'record', 'recording', 'presentation'],
  spreadsheet: ['spreadsheet', 'spreadsheets', 'excel', 'sheets', 'formula', 'formulas'],
  privacy: ['privacy', 'private', 'share', 'sharing', 'personal', 'data', 'info', 'information', 'details', 'confidential'],
  safe: ['safe', 'safety', 'secure', 'protect', 'protection'],
  start: ['start', 'started', 'beginner', 'beginners', 'begin', 'basics', 'newbie'],
  family: ['family', 'grandson', 'granddaughter', 'grandkids', 'parents', 'mom', 'dad', 'relative'],
  care: ['caregiver', 'caregivers', 'caregiving', 'caring', 'aging', 'elderly', 'eldercare', 'senior', 'seniors'],
  business: ['business', 'shop', 'etsy', 'listing', 'customers', 'customer', 'hustle', 'side'],
  social: ['social', 'post', 'posts', 'instagram', 'facebook'],
  fact: ['fact', 'facts', 'true', 'verify', 'check', 'source', 'sources', 'misinformation', 'rumor'],
  storage: ['storage', 'space', 'full', 'delete', 'deleting', 'backup', 'icloud', 'duplicates'],
};

/** Prefix for exact-word keys: "=phish" sits beside "#scam" so the exact word can break ties. */
const EXACT = '=';

const CONCEPT_OF = new Map<string, string>();
for (const [concept, words] of Object.entries(SYNONYMS)) {
  for (const w of words) if (!CONCEPT_OF.has(w)) CONCEPT_OF.set(w, concept);
}

/** Light stemming so "emails", "emailing" and "email" meet. */
function stem(word: string): string {
  if (word.length > 5 && word.endsWith('ing')) return word.slice(0, -3);
  if (word.length > 4 && word.endsWith('ies')) return word.slice(0, -3) + 'y';
  if (word.length > 4 && word.endsWith('ed')) return word.slice(0, -2);
  if (word.length > 4 && word.endsWith('es') && !word.endsWith('ses')) return word.slice(0, -2);
  if (word.length > 3 && word.endsWith('s') && !word.endsWith('ss')) return word.slice(0, -1);
  return word;
}

/** Lowercase, straighten apostrophes, apply PHRASES and split into words (filler words kept). */
function rawWords(text: string): string[] {
  let t = ` ${text.toLowerCase().replace(/[’‘]/g, "'")} `;
  for (const [re, rep] of PHRASES) t = t.replace(re, rep);
  return t
    .replace(/[^a-z0-9'\s-]/g, ' ')
    .split(/\s+/)
    .map((w) => w.replace(/^'+|'+$/g, ''))
    .filter((w) => w.length > 1);
}

function keyFor(word: string): string {
  const concept = CONCEPT_OF.get(word) ?? CONCEPT_OF.get(stem(word));
  return concept ? `#${concept}` : stem(word);
}

/** Turn text into a list of concept or word keys. */
export function toKeys(text: string): string[] {
  return rawWords(text).filter((w) => !STOPWORDS.has(w)).map(keyFor);
}

/**
 * Edit distance with adjacent swaps counted as one edit (so "emial" is one
 * step from "email"). Stops early once the distance is past `max`.
 */
export function editDistance(a: string, b: string, max = 2): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  const prev2: number[] = new Array(b.length + 1).fill(0);
  let prev: number[] = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur: number[] = [i];
    let rowMin = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      let d = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d = Math.min(d, prev2[j - 2] + 1);
      cur[j] = d;
      rowMin = Math.min(rowMin, d);
    }
    if (rowMin > max) return max + 1;
    prev2.splice(0, prev2.length, ...prev);
    prev = cur;
  }
  return prev[b.length];
}

const CONCEPT_WORDS = [...CONCEPT_OF.keys()].sort();

const sameLetters = (a: string, b: string) => [...a].sort().join('') === [...b].sort().join('');

/**
 * Match a misspelled word to a known word, so "emial", "mony" and "scma"
 * still find their lessons. Candidates are the synonym table plus any `extra`
 * words (lesson titles and tags). Only words of four letters or more are
 * corrected, one edit away (two for words of eight letters or more), and only
 * when every closest candidate means the same thing. Four-letter words are
 * only corrected for two swapped letters or one missing letter ("scma",
 * "mony"), since one changed letter turns too many real words into others
 * ("next" into "text"). Returns the corrected word, or null.
 */
export function correctWord(word: string, extra: readonly string[] = []): string | null {
  if (word.length < 4 || CONCEPT_OF.has(word) || CONCEPT_OF.has(stem(word))) return null;
  const max = word.length >= 8 ? 2 : 1;
  let best = max + 1;
  let found: string[] = [];
  for (const list of [CONCEPT_WORDS, extra]) {
    for (const cand of list) {
      if (cand.length < 4 || cand === word) continue;
      if (word.length < 5 && !(cand.length === word.length + 1 || (cand.length === word.length && sameLetters(word, cand)))) continue;
      const d = editDistance(word, cand, max);
      if (d < best) { best = d; found = [cand]; }
      else if (d === best && d <= max && !found.includes(cand)) found.push(cand);
    }
  }
  if (best > max || found.length === 0) return null;
  const meanings = new Set(found.map(keyFor));
  return meanings.size === 1 ? found[0] : null;
}

export interface SearchResult {
  track: GuideTrack;
  lesson: GuideLesson;
  score: number;
}

interface IndexedLesson {
  track: GuideTrack;
  lesson: GuideLesson;
  fields: { counts: Map<string, number>; weight: number }[];
  /** Words from the title and tags, used as spelling-correction targets. */
  words?: string[];
}

interface IndexStats {
  /** How many lessons mention each key. */
  docFreq: Map<string, number>;
  /** Title and tag words of five letters or more, for spelling correction. */
  spellWords: string[];
}

const STATS = new WeakMap<IndexedLesson[], IndexStats>();

function statsFor(index: IndexedLesson[]): IndexStats {
  let s = STATS.get(index);
  if (!s) {
    const docFreq = new Map<string, number>();
    const spell = new Set<string>();
    for (const item of index) {
      const keys = new Set(item.fields.flatMap((f) => [...f.counts.keys()]));
      for (const k of keys) docFreq.set(k, (docFreq.get(k) ?? 0) + 1);
      for (const w of item.words ?? []) {
        if (w.length >= 5 && /^[a-z]+$/.test(w) && !STOPWORDS.has(w) && !CONCEPT_OF.has(w)) spell.add(w);
      }
    }
    s = { docFreq, spellWords: [...spell].sort() };
    STATS.set(index, s);
  }
  return s;
}

/**
 * Keys that appear in only a few lessons ("passport", "#scam") say more than
 * keys that appear in many ("#plan", "work"). Full weight at four lessons or
 * fewer, falling to half weight for a key that every lesson has.
 */
function rarity(index: IndexedLesson[], key: string): number {
  const n = index.length;
  const df = statsFor(index).docFreq.get(key) ?? 0;
  if (df === 0 || n <= 4) return 1;
  return 0.5 + 0.5 * Math.min(1, Math.log(n / df) / Math.log(n / 4));
}

export interface QueryAnalysis {
  /** Concept ("#email") and word keys to score, without duplicates. */
  keys: string[];
  /** The exact words behind concept keys ("=phish" for "phishing"), for tie-breaking. */
  exact: string[];
  /** Words that were read as a close spelling of a known word. */
  corrections: { from: string; to: string }[];
  /** The person seems to be starting out with AI. */
  beginner: boolean;
}

/** Work out what a plain-language query is asking for. Deterministic. */
export function analyzeQuery(index: IndexedLesson[], query: string): QueryAnalysis {
  const words = rawWords(query);
  const vocab = statsFor(index).docFreq;
  const keys: string[] = [];
  const exact: string[] = [];
  const corrections: { from: string; to: string }[] = [];
  for (const w of words) {
    if (STOPWORDS.has(w)) continue;
    let word = w;
    let key = keyFor(w);
    if (!key.startsWith('#') && !vocab.has(key)) {
      const fixed = correctWord(w, statsFor(index).spellWords);
      if (fixed) {
        word = fixed;
        key = keyFor(fixed);
        corrections.push({ from: w, to: fixed });
      }
    }
    keys.push(key);
    if (key.startsWith('#')) exact.push(EXACT + stem(word));
  }
  const unique = [...new Set(keys)];
  // "How do I use ChatGPT?", "what is AI": only tool names, so start at the beginning.
  if (unique.length === 0 && words.some((w) => ASSISTANT_WORDS.has(w))) unique.push('#start');
  return { keys: unique, exact: [...new Set(exact)], corrections, beginner: unique.includes('#start') };
}

function countKeys(text: string): Map<string, number> {
  const m = new Map<string, number>();
  for (const w of rawWords(text)) {
    if (STOPWORDS.has(w)) continue;
    const k = keyFor(w);
    m.set(k, (m.get(k) ?? 0) + 1);
    if (k.startsWith('#')) m.set(EXACT + stem(w), (m.get(EXACT + stem(w)) ?? 0) + 1);
  }
  return m;
}

export function buildIndex(tracks: GuideTrack[], tags: Record<string, string>): IndexedLesson[] {
  return tracks.flatMap((track) =>
    track.lessons.map((lesson) => ({
      track,
      lesson,
      fields: [
        { counts: countKeys(lesson.title), weight: 3 },
        { counts: countKeys(tags[`${track.slug}/${lesson.slug}`] ?? ''), weight: 3 },
        { counts: countKeys(lesson.win), weight: 2 },
        { counts: countKeys(`${lesson.why} ${track.title}`), weight: 1 },
      ],
      words: rawWords(`${lesson.title} ${tags[`${track.slug}/${lesson.slug}`] ?? ''}`),
    })),
  );
}

/**
 * Score every lesson against the query. A lesson must match at least one
 * concept that carries meaning (not just a generic word); results are sorted
 * by score, then by track order, so ties are stable.
 */
export function searchLessons(index: IndexedLesson[], query: string, limit = 5): SearchResult[] {
  const a = analyzeQuery(index, query);
  return rankLessons(index, a.keys, limit, a.exact);
}

/**
 * Score lessons against keys already worked out by analyzeQuery. `exact`
 * keys add a small bonus to lessons that already match, without counting as
 * a separate match.
 */
export function rankLessons(index: IndexedLesson[], qKeys: string[], limit = 5, exact: string[] = []): SearchResult[] {
  if (qKeys.length === 0) return [];
  const weights = new Map(qKeys.map((k) => [k, rarity(index, k) * (k.startsWith('#') ? 1 : 0.8)]));
  const results: SearchResult[] = [];
  index.forEach((item, order) => {
    let score = 0;
    let matched = 0;
    for (const key of qKeys) {
      // Each field where the key appears adds its weight; repeats add a little more.
      let keyScore = 0;
      for (const f of item.fields) {
        const n = f.counts.get(key) ?? 0;
        if (n > 0) keyScore += f.weight * (1 + 0.25 * Math.min(n - 1, 2));
      }
      if (keyScore > 0) {
        matched++;
        score += keyScore * weights.get(key)!;
      }
    }
    if (matched === 0) return;
    // Reward lessons that cover more of what the person asked for.
    score *= 0.5 + 0.5 * (matched / qKeys.length);
    // The exact word the person typed beats a synonym ("phishing" over "scam").
    for (const key of exact) {
      for (const f of item.fields) if (f.counts.has(key)) score += f.weight * 0.25;
    }
    results.push({ track: item.track, lesson: item.lesson, score: score - order * 1e-6 });
  });
  const top = results.sort((a, b) => b.score - a.score);
  if (top.length === 0) return [];
  // Drop weak tail matches: keep results within 40% of the best score.
  const cutoff = top[0].score * 0.4;
  return top.filter((r) => r.score >= cutoff && r.score >= 1.5).slice(0, limit);
}

export interface GuideSearch {
  results: SearchResult[];
  analysis: QueryAnalysis;
}

/**
 * What the guides page calls: analyze the query, then rank lessons. A query
 * that only says the person is new or names an AI tool ("how do I use
 * ChatGPT", "I'm new to this") gets `beginnerLessons` in order instead of
 * keyword matches, which would otherwise surface "start running" or "start a
 * business".
 */
export function searchGuides(
  index: IndexedLesson[],
  query: string,
  { limit = 5, beginnerLessons = [] as readonly string[] } = {},
): GuideSearch {
  const analysis = analyzeQuery(index, query);
  if (analysis.keys.length === 1 && analysis.keys[0] === '#start' && beginnerLessons.length > 0) {
    const byKey = new Map(index.map((i) => [`${i.track.slug}/${i.lesson.slug}`, i]));
    const results = beginnerLessons
      .map((k) => byKey.get(k))
      .filter((i): i is IndexedLesson => !!i)
      .slice(0, limit)
      .map((i, n) => ({ track: i.track, lesson: i.lesson, score: beginnerLessons.length - n }));
    if (results.length > 0) return { results, analysis };
  }
  return { results: rankLessons(index, analysis.keys, limit, analysis.exact), analysis };
}
