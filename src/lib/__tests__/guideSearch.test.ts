import { describe, it, expect } from 'vitest';
import { GUIDE_TRACKS } from '../../data/guides';
import { LESSON_TAGS, TASK_CARDS } from '../../data/guides/search';
import { buildIndex, searchLessons, toKeys } from '../guideSearch';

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
    ['what does my lease say about cancelling', ['money-and-shopping/before-you-sign-a-contract']],
    ['buying a used car from a dealer', ['money-and-shopping/plan-a-major-purchase']],
    ['should I buy the extended warranty on a new washer', ['money-and-shopping/plan-a-major-purchase']],
    ['my electric bill is too high', ['money-and-shopping/lower-your-energy-bills']],
    ['how can I lower my heating bill', ['money-and-shopping/lower-your-energy-bills']],
    ['prepare for a hurricane', ['organize-your-life/household-emergency-plan']],
    ['what should go in an emergency kit', ['organize-your-life/household-emergency-plan']],
    ['compare contractor quotes for a new roof', ['home-and-family/hire-a-contractor']],
    ['my dog is sick', ['home-and-family/prepare-for-a-vet-visit']],
    ['deal with my emails', ['organize-your-life/tame-your-inbox']],
    ['prepare for a doctor visit', ['health-and-fitness/prepare-for-appointments']],
    ['how can I save money', ['money-and-shopping/simple-budget']],
    ['get my tax documents ready', ['money-and-shopping/get-organized-for-tax-season']],
    ['what do I need to file my taxes', ['money-and-shopping/get-organized-for-tax-season']],
    ['sell my old furniture on Facebook Marketplace', ['money-and-shopping/sell-things-you-no-longer-need']],
    ['a buyer wants to send me a check for more than the price', ['money-and-shopping/sell-things-you-no-longer-need']],
    ['someone called pretending to be my grandson and asked for money', ['stay-safe/family-safe-word']],
    ['is this text a scam', ['stay-safe/screen-calls-and-texts']],
    ['my phone storage is full of pictures', ['organize-your-life/find-any-photo']],
    ['my dishwasher is broken', ['home-and-family/fix-things-around-the-house']],
    ['my washer shows an error code', ['home-and-family/troubleshoot-an-appliance']],
    ['is my oven still under warranty or recalled', ['home-and-family/troubleshoot-an-appliance']],
    ['my dryer takes forever and clothes are still damp', ['home-and-family/troubleshoot-an-appliance']],
    ['the check engine light came on', ['money-and-shopping/check-a-car-repair-estimate']],
    ['can I bring my prescriptions abroad', ['home-and-family/get-ready-for-an-international-trip']],
    ['do I need a visa for Italy', ['home-and-family/get-ready-for-an-international-trip']],
    ['is my passport ok for a trip overseas', ['home-and-family/get-ready-for-an-international-trip']],
    ['what kind of plant is this', ['learn-anything/identify-things-from-a-photo']],
    ['identify a bird from a picture', ['learn-anything/identify-things-from-a-photo']],
    ['I want to learn Spanish', ['learn-anything/practice-a-language']],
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
