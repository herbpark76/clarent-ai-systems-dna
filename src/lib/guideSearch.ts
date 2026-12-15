import type { GuideLesson, GuideTrack } from '../data/guides/types';

/**
 * Deterministic, offline search over practical guide lessons.
 *
 * No AI, no network: plain-language queries are normalized, mapped through a
 * small synonym table to shared "concepts", and scored against each lesson's
 * title, tags, outcome and description. Same input, same output, every time.
 */

const STOPWORDS = new Set(
  `a an the and or but if so to of for in on at by with from about into onto over under up down out
   i me my mine we us our you your he she it its they them their this that these those
   is are was were be been being am do does did done have has had having can could would should will shall may might must
   what which who whom whose when where why how all any some no not dont don't doesnt isnt cant can't wont won't
   just really very please help want need like get got make some something thing things way ways use using
   ai chatgpt claude gemini copilot assistant`.split(/\s+/).filter(Boolean),
);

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
  fix: ['fix', 'fixing', 'broken', 'repair', 'repairs', 'leak', 'leaking', 'troubleshoot', 'appliance', 'appliances', 'dishwasher', 'washer', 'dryer', 'fridge', 'faucet', 'breaker', 'error'],
  learn: ['learn', 'learning', 'study', 'studying', 'tutor', 'course', 'skill', 'skills', 'understand', 'teach', 'class'],
  language: ['language', 'spanish', 'french', 'german', 'italian', 'japanese', 'speak', 'speaking', 'conversation'],
  explain: ['explain', 'explained', 'confusing', 'confused', 'mean', 'means', 'meaning', 'decode', 'jargon'],
  plan: ['plan', 'planning', 'schedule', 'scheduling', 'organize', 'organizing', 'organized', 'todo', 'to-do', 'calendar', 'week', 'weekly', 'routine', 'overwhelmed'],
  write: ['write', 'writing', 'draft', 'drafting', 'wording', 'edit', 'editing', 'rewrite'],
  kids: ['kids', 'kid', 'child', 'children', 'homework', 'son', 'daughter', 'teen', 'teenager', 'school'],
  trip: ['trip', 'travel', 'vacation', 'holiday', 'itinerary', 'packing'],
  abroad: ['abroad', 'overseas', 'international', 'foreign', 'passport', 'passports', 'visa', 'visas', 'embassy', 'customs'],
  cook: ['cook', 'cooking', 'recipe', 'recipes', 'dinner', 'dinners', 'meal', 'meals', 'food', 'fridge', 'groceries', 'grocery'],
  exercise: ['exercise', 'workout', 'workouts', 'fitness', 'gym', 'running', 'walking'],
  job: ['job', 'jobs', 'resume', 'cv', 'interview', 'interviews', 'career', 'cover'],
  meeting: ['meeting', 'meetings', 'notes', 'transcript', 'record', 'recording', 'presentation'],
  spreadsheet: ['spreadsheet', 'spreadsheets', 'excel', 'sheets', 'formula', 'formulas'],
  privacy: ['privacy', 'private', 'share', 'sharing', 'safe', 'safety', 'secure', 'personal', 'data'],
  start: ['start', 'started', 'beginner', 'beginners', 'begin', 'basics', 'newbie'],
  family: ['family', 'grandson', 'granddaughter', 'grandkids', 'parents', 'mom', 'dad', 'relative'],
  care: ['caregiver', 'caregivers', 'caregiving', 'caring', 'aging', 'elderly', 'eldercare', 'senior', 'seniors'],
  business: ['business', 'shop', 'etsy', 'listing', 'customers', 'customer', 'hustle', 'side'],
  social: ['social', 'post', 'posts', 'instagram', 'facebook'],
  fact: ['fact', 'facts', 'true', 'verify', 'check', 'source', 'sources', 'misinformation', 'rumor'],
  storage: ['storage', 'space', 'full', 'delete', 'deleting', 'backup', 'icloud', 'duplicates'],
};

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

/** Turn text into a set of concept or word keys. */
export function toKeys(text: string): string[] {
  const words = text
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[^a-z0-9'\s-]/g, ' ')
    .split(/\s+/)
    .map((w) => w.replace(/^'+|'+$/g, ''))
    .filter((w) => w.length > 1 && !STOPWORDS.has(w));
  const keys: string[] = [];
  for (const w of words) {
    const concept = CONCEPT_OF.get(w) ?? CONCEPT_OF.get(stem(w));
    keys.push(concept ? `#${concept}` : stem(w));
  }
  return keys;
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
}

function countKeys(text: string): Map<string, number> {
  const m = new Map<string, number>();
  for (const k of toKeys(text)) m.set(k, (m.get(k) ?? 0) + 1);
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
    })),
  );
}

/**
 * Score every lesson against the query. A lesson must match at least one
 * concept that carries meaning (not just a generic word); results are sorted
 * by score, then by track order, so ties are stable.
 */
export function searchLessons(index: IndexedLesson[], query: string, limit = 5): SearchResult[] {
  const qKeys = [...new Set(toKeys(query))];
  if (qKeys.length === 0) return [];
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
        score += keyScore * (key.startsWith('#') ? 1 : 0.8);
      }
    }
    if (matched === 0) return;
    // Reward lessons that cover more of what the person asked for.
    score *= 0.5 + 0.5 * (matched / qKeys.length);
    results.push({ track: item.track, lesson: item.lesson, score: score - order * 1e-6 });
  });
  const top = results.sort((a, b) => b.score - a.score);
  if (top.length === 0) return [];
  // Drop weak tail matches: keep results within 40% of the best score.
  const cutoff = top[0].score * 0.4;
  return top.filter((r) => r.score >= cutoff && r.score >= 1.5).slice(0, limit);
}
