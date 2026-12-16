import { describe, it, expect } from 'vitest';
import { GUIDE_TRACKS } from '../../data/guides';
import { BEGINNER_LESSONS, LESSON_TAGS, TASK_CARDS } from '../../data/guides/search';
import { analyzeQuery, buildIndex, correctWord, editDistance, searchGuides, searchLessons, toKeys } from '../guideSearch';

const index = buildIndex(GUIDE_TRACKS, LESSON_TAGS);
const slugs = (q: string) => searchLessons(index, q).map((r) => `${r.track.slug}/${r.lesson.slug}`);

describe('toKeys', () => {
  it('maps synonyms to shared concepts and drops filler words', () => {
    expect(toKeys('My pictures')).toEqual(['#photo']);
    expect(toKeys('I need help with emails')).toEqual(['#email']);
  });
});

describe('searchLessons', () => {
  const cases: [string, string[]][] = [
    ["my insurance company sent me a letter I don't understand", ['money-and-shopping/understand-financial-paperwork', 'organize-your-life/what-not-to-share', 'money-and-shopping/insurance-letters']],
    ['how do I hide my account number before asking AI about a bill', ['organize-your-life/prepare-a-document']],
    ['my insurance denied a claim', ['money-and-shopping/insurance-letters']],
    ['which health insurance plan should I pick at open enrollment', ['money-and-shopping/compare-health-insurance-plans']],
    ['compare a bronze and a silver plan', ['money-and-shopping/compare-health-insurance-plans']],
    ['the hospital bill looks too high', ['money-and-shopping/check-a-medical-bill']],
    ['my mechanic gave me an estimate for new brakes', ['money-and-shopping/check-a-car-repair-estimate']],
    ['is this car repair quote too high', ['money-and-shopping/check-a-car-repair-estimate']],
    ['should I sign this gym contract', ['money-and-shopping/before-you-sign-a-contract']],
    ['there is a mistake on my credit report', ['money-and-shopping/check-your-credit-report']],
    ['how do I freeze my credit', ['money-and-shopping/check-your-credit-report']],
    ['what does my lease say about cancelling', ['money-and-shopping/before-you-sign-a-contract']],
    ['buying a used car from a dealer', ['money-and-shopping/plan-a-major-purchase']],
    ['should I buy the extended warranty on a new washer', ['money-and-shopping/plan-a-major-purchase']],
    ['my electric bill is too high', ['money-and-shopping/lower-your-energy-bills']],
    ['how can I lower my heating bill', ['money-and-shopping/lower-your-energy-bills']],
    ['prepare for a hurricane', ['organize-your-life/household-emergency-plan']],
    ['what should go in an emergency kit', ['organize-your-life/household-emergency-plan']],
    ['compare contractor quotes for a new roof', ['home-and-family/hire-a-contractor']],
    ['my dog is sick', ['home-and-family/prepare-for-a-vet-visit']],
    ['instructions for our dog sitter while we travel', ['home-and-family/make-a-pet-care-plan']],
    ['my dog ate sugar-free gum', ['home-and-family/make-a-pet-care-plan', 'home-and-family/prepare-for-a-vet-visit']],
    ['deal with my emails', ['organize-your-life/tame-your-inbox']],
    ['prepare for a doctor visit', ['health-and-fitness/prepare-for-appointments']],
    ['what are the signs of a stroke', ['health-and-fitness/when-to-get-help-now']],
    ['my child swallowed something should I call poison control', ['health-and-fitness/when-to-get-help-now']],
    ['how can I save money', ['money-and-shopping/simple-budget']],
    ['get my tax documents ready', ['money-and-shopping/get-organized-for-tax-season']],
    ['what do I need to file my taxes', ['money-and-shopping/get-organized-for-tax-season']],
    ['sell my old furniture on Facebook Marketplace', ['money-and-shopping/sell-things-you-no-longer-need']],
    ['a buyer wants to send me a check for more than the price', ['money-and-shopping/sell-things-you-no-longer-need']],
    ['someone called pretending to be my grandson and asked for money', ['stay-safe/family-safe-word']],
    ['is this text a scam', ['stay-safe/screen-calls-and-texts']],
    ['how do I make my passwords stronger', ['stay-safe/secure-your-accounts']],
    ['set up two-factor authentication on my email', ['stay-safe/secure-your-accounts']],
    ['my phone storage is full of pictures', ['organize-your-life/find-any-photo']],
    ['my dishwasher is broken', ['home-and-family/fix-things-around-the-house']],
    ['my washer shows an error code', ['home-and-family/troubleshoot-an-appliance']],
    ['is my oven still under warranty or recalled', ['home-and-family/troubleshoot-an-appliance']],
    ['my dryer takes forever and clothes are still damp', ['home-and-family/troubleshoot-an-appliance']],
    ['how often should I test my smoke detectors', ['home-and-family/home-maintenance-calendar']],
    ['make a home maintenance checklist', ['home-and-family/home-maintenance-calendar']],
    ['the check engine light came on', ['money-and-shopping/check-a-car-repair-estimate']],
    ['can I bring my prescriptions abroad', ['home-and-family/get-ready-for-an-international-trip']],
    ['do I need a visa for Italy', ['home-and-family/get-ready-for-an-international-trip']],
    ['is my passport ok for a trip overseas', ['home-and-family/get-ready-for-an-international-trip']],
    ['what kind of plant is this', ['learn-anything/identify-things-from-a-photo']],
    ['identify a bird from a picture', ['learn-anything/identify-things-from-a-photo']],
    ['I want to learn Spanish', ['learn-anything/practice-a-language']],
    ['quiz me on my notes for a test', ['learn-anything/quiz-yourself']],
    ['how do I remember what I study', ['learn-anything/quiz-yourself']],
    ['help my kid with homework', ['home-and-family/homework-helper-rules']],
    ['I need to have a hard conversation with my boss', ['home-and-family/prepare-for-a-difficult-conversation']],
    ['how do I tell my sister I need help with mom', ['home-and-family/prepare-for-a-difficult-conversation', 'home-and-family/help-an-aging-parent']],
    ['help my elderly mother with her paperwork', ['home-and-family/help-an-aging-parent']],
    ['taking care of aging parents', ['home-and-family/help-an-aging-parent']],
    ['I want to start a small business', ['create/start-a-small-business']],
    ['how do I get an EIN for my LLC', ['create/start-a-small-business']],
    ['update my resume for a job', ['email-and-work/job-search']],
    ['I got laid off what do I do', ['email-and-work/after-a-job-loss']],
    ['how long do I have to sign up for COBRA', ['email-and-work/after-a-job-loss']],
    ['a recruiter texted me on WhatsApp about remote work', ['stay-safe/spot-fake-job-offers']],
    ['is this job offer a scam', ['stay-safe/spot-fake-job-offers']],
    ['my dad is coming home from the hospital', ['health-and-fitness/after-a-hospital-stay']],
    ['what to ask before leaving the hospital', ['health-and-fitness/after-a-hospital-stay']],
    ['explain my blood test results', ['health-and-fitness/understand-medical-paperwork']],
    ['can I take two cold medicines together', ['health-and-fitness/read-a-medicine-label']],
    ['how do I throw away old pills', ['health-and-fitness/read-a-medicine-label']],
    ['compare two contractor quotes', ['organize-your-life/household-admin']],
    ['I lost money to a scammer', ['stay-safe/if-you-get-scammed']],
    ['we are moving to a new apartment next month', ['home-and-family/plan-a-move']],
    ['is this moving company legit', ['home-and-family/plan-a-move']],
    ['planning a graduation party for 40 people', ['home-and-family/plan-a-party-or-event']],
    ['how much food for a birthday party', ['home-and-family/plan-a-party-or-event']],
    ['where do I start with AI', ['organize-your-life/pick-your-assistant']],
  ];
  it.each(cases)('"%s" finds the right lesson near the top', (query, expected) => {
    const top3 = slugs(query).slice(0, 3);
    expect(expected.some((e) => top3.includes(e))).toBe(true);
  });

  it('returns nothing for gibberish or empty input', () => {
    expect(slugs('xyzzy qwerty')).toEqual([]);
    expect(slugs('')).toEqual([]);
    expect(slugs('the and of')).toEqual([]);
  });

  it('is deterministic', () => {
    const q = 'organize my week and my email';
    expect(slugs(q)).toEqual(slugs(q));
  });

  it('every task card returns at least one result', () => {
    for (const card of TASK_CARDS) expect(slugs(card.query).length).toBeGreaterThan(0);
  });

  it.each([
    ['car repair estimate', 'money-and-shopping/check-a-car-repair-estimate'],
    ['get my tax documents ready', 'money-and-shopping/get-organized-for-tax-season'],
    ['help my aging parent', 'home-and-family/help-an-aging-parent'],
    ['international trip passport', 'home-and-family/get-ready-for-an-international-trip'],
  ])('task card "%s" puts %s first', (query, expected) => {
    expect(TASK_CARDS.some((c) => c.query === query)).toBe(true);
    expect(slugs(query)[0]).toBe(expected);
  });

  it('every lesson has search tags and every tag key is a real lesson', () => {
    const keys = new Set(GUIDE_TRACKS.flatMap((t) => t.lessons.map((l) => `${t.slug}/${l.slug}`)));
    for (const k of keys) expect(LESSON_TAGS[k], k).toBeTruthy();
    for (const k of Object.keys(LESSON_TAGS)) expect(keys.has(k), k).toBe(true);
  });
});

describe('editDistance', () => {
  it('counts inserts, deletes, changes and adjacent swaps as one edit each', () => {
    expect(editDistance('email', 'email')).toBe(0);
    expect(editDistance('emial', 'email')).toBe(1);
    expect(editDistance('mony', 'money')).toBe(1);
    expect(editDistance('next', 'text')).toBe(1);
    expect(editDistance('insurence', 'insurance')).toBe(1);
  });
  it('stops early once past the limit', () => {
    expect(editDistance('photo', 'contractor', 2)).toBe(3);
  });
});

describe('correctWord', () => {
  it.each([
    ['emial', 'email'], ['scma', 'scam'], ['mony', 'money'], ['potos', 'photos'],
    ['insurence', 'insurance'], ['contracter', 'contractor'], ['phising', 'phishing'], ['budgte', 'budget'],
  ])('reads "%s" as "%s"', (typo, fixed) => {
    expect(correctWord(typo)).toBe(fixed);
  });
  it('leaves known words, short words and unrelated words alone', () => {
    expect(correctWord('email')).toBeNull();
    expect(correctWord('car')).toBeNull();
    expect(correctWord('jury')).toBeNull();
    // One changed letter in a four-letter word is too risky: "next" isn't "text".
    expect(correctWord('next')).toBeNull();
  });
  it('uses extra words (lesson titles and tags) as targets', () => {
    expect(correctWord('passwrod')).toBeNull();
    expect(correctWord('passwrod', ['password'])).toBe('password');
  });
});

describe('analyzeQuery', () => {
  it('reports spelling corrections so the page can say what it searched for', () => {
    const a = analyzeQuery(index, 'my emial is a mess');
    expect(a.keys).toContain('#email');
    expect(a.corrections).toEqual([{ from: 'emial', to: 'email' }]);
  });
  it('keeps phrases together', () => {
    expect(analyzeQuery(index, 'social security letter').keys).not.toContain('#social');
    expect(analyzeQuery(index, 'my toilet keeps running').keys).not.toContain('#exercise');
    expect(analyzeQuery(index, 'the letter does not make sense').keys).toContain('#explain');
    expect(analyzeQuery(index, 'my dishwasher stopped working').keys).toContain('#fix');
  });
  it('treats a query that only names an AI tool as a beginner question', () => {
    for (const q of ['how do I use ChatGPT', 'what is AI', "I'm new to this", 'getting started with Gemini']) {
      const a = analyzeQuery(index, q);
      expect(a.beginner, q).toBe(true);
      expect(a.keys, q).toEqual(['#start']);
    }
  });
  it('drops tool names when the query says what the task is', () => {
    expect(analyzeQuery(index, 'use ChatGPT to plan my week').beginner).toBe(false);
  });
});

describe('searchGuides', () => {
  const top = (q: string) =>
    searchGuides(index, q, { beginnerLessons: BEGINNER_LESSONS }).results.map((r) => `${r.track.slug}/${r.lesson.slug}`);

  it('every beginner lesson is a real lesson', () => {
    const keys = new Set(GUIDE_TRACKS.flatMap((t) => t.lessons.map((l) => `${t.slug}/${l.slug}`)));
    for (const k of BEGINNER_LESSONS) expect(keys.has(k), k).toBe(true);
  });

  it('answers beginner-only questions with the beginner lessons, in order', () => {
    expect(top('how do I use ChatGPT')).toEqual([...BEGINNER_LESSONS]);
    expect(top("I'm new to this")).toEqual([...BEGINNER_LESSONS]);
  });

  it('still ranks normally when a beginner names a task', () => {
    expect(top('beginner workout')[0]).toBe('health-and-fitness/build-a-workout-habit');
  });

  it.each([
    ['my emial is a mess', 'organize-your-life/tame-your-inbox'],
    ['save mony', 'money-and-shopping/simple-budget'],
    ['scma text', 'stay-safe/screen-calls-and-texts'],
    ['insurence letter', 'money-and-shopping/insurance-letters'],
    ['phising', 'stay-safe/spot-phishing'],
    ['phishing', 'stay-safe/spot-phishing'],
    ['passwrod', 'stay-safe/secure-your-accounts'],
    ['privacy', 'organize-your-life/what-not-to-share'],
    ['is it safe to put my info in chatgpt', 'organize-your-life/what-not-to-share'],
    ['talk to it out loud', 'learn-anything/practice-a-language'],
    ['medicare', 'home-and-family/help-an-aging-parent'],
    ['doctor appointment next week', 'health-and-fitness/prepare-for-appointments'],
  ])('"%s" puts %s first', (q, expected) => {
    expect(top(q)[0]).toBe(expected);
  });

  it.each([
    ['my toilet keeps running', ['home-and-family/fix-things-around-the-house', 'home-and-family/troubleshoot-an-appliance']],
    ['my faucet is dripping', ['home-and-family/fix-things-around-the-house', 'home-and-family/troubleshoot-an-appliance']],
    ['social security letter', ['money-and-shopping/understand-financial-paperwork', 'organize-your-life/documents-in-order', 'organize-your-life/prepare-a-document']],
  ])('"%s" finds a fitting lesson near the top', (q, expected) => {
    expect(expected.some((e) => top(q).slice(0, 3).includes(e))).toBe(true);
  });

  it('never sends plumbing or "social security" to workouts or social media', () => {
    expect(top('my toilet keeps running')).not.toContain('health-and-fitness/build-a-workout-habit');
    expect(top('social security letter')).not.toContain('create/social-posts');
    expect(top('wifi not working').some((k) => k.startsWith('email-and-work/'))).toBe(false);
  });

  it('returns nothing, rather than a weak guess, when no lesson fits', () => {
    for (const q of ['jury duty', 'my computer is slow', 'babysitter', 'xyzzy']) expect(top(q), q).toEqual([]);
  });

  it('respects the limit', () => {
    expect(searchGuides(index, 'scam', { limit: 2 }).results.length).toBeLessThanOrEqual(2);
    expect(searchGuides(index, 'scam', { limit: 10 }).results.length).toBeGreaterThan(2);
  });
});

