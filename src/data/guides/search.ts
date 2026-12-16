/**
 * Search tags and task cards for the guides search on /guides.
 *
 * Tags are the words people actually use for a lesson's problem, beyond its
 * title. Keep them plain and short. Keys are "<track>/<lesson>".
 */
export const LESSON_TAGS: Record<string, string> = {
  'organize-your-life/pick-your-assistant': 'start beginner which ai to use chatgpt claude gemini copilot free plan set up account first time',
  'organize-your-life/how-to-ask': 'how to ask prompt prompting better answers questions start beginner wording',
  'organize-your-life/what-not-to-share': 'privacy safe share personal information insurance letter explain document temporary chat training settings',
  'organize-your-life/prepare-a-document': 'letter bill paperwork document remove personal details redact hide account number before pasting upload scan safely explain a letter privacy',
  'organize-your-life/tame-your-inbox': 'email inbox too many emails summarize reply unread overwhelmed gmail outlook filters',
  'organize-your-life/find-any-photo': 'photos pictures find search organize phone storage full delete duplicates backup icloud google photos',
  'organize-your-life/brain-dump-to-weekly-plan': 'plan week to-do list organize overwhelmed schedule calendar tasks priorities',
  'organize-your-life/documents-in-order': 'documents paperwork receipts warranty scan file organize letter explain papers',
  'organize-your-life/household-emergency-plan': 'emergency plan disaster preparedness prepare hurricane tornado earthquake wildfire flood storm power outage blackout evacuation evacuate emergency kit go bag supplies water generator carbon monoxide meeting place family plan ready.gov',
  'organize-your-life/meeting-notes': 'meeting notes record call transcript summary action items doctor contractor',
  'organize-your-life/household-admin': 'bills quotes compare contractor estimate household admin forms renewals explain bill',
  'organize-your-life/daily-routine': 'routine habit daily prompts every day',
  'email-and-work/write-clear-emails': 'write email reply draft tone work boss manager hard email',
  'email-and-work/read-long-documents': 'long document report policy contract summarize read pdf work',
  'email-and-work/spreadsheets-without-formulas': 'spreadsheet excel google sheets formula numbers columns',
  'email-and-work/prepare-for-meetings': 'meeting agenda presentation prepare questions rehearse work',
  'email-and-work/job-search': 'job resume cv interview cover letter career applying',
  'email-and-work/after-a-job-loss': 'lost my job laid off layoff fired let go job loss unemployed unemployment benefits file for unemployment cobra health insurance after job loss marketplace severance final paycheck budget without income deadline deadlines how long sign up enroll',
  'money-and-shopping/simple-budget': 'budget save money spending expenses track bank statement',
  'money-and-shopping/compare-products': 'buy compare products shopping purchase which one best price',
  'money-and-shopping/lower-your-energy-bills': 'energy bill electric bill electricity gas bill utility bill power bill high bill lower bills save energy heating cooling thermostat heat pump space heater kwh liheap weatherization shut off disconnect behind on bills',
  'money-and-shopping/find-subscriptions': 'subscriptions recurring charges cancel save money monthly',
  'money-and-shopping/sell-things-you-no-longer-need': 'sell selling sold used stuff items declutter garage sale yard sale facebook marketplace ebay craigslist offerup listing price buyer overpayment zelle verification code',
  'money-and-shopping/understand-financial-paperwork': 'insurance letter bank statement loan credit card fine print explain financial document tax form confusing',
  'money-and-shopping/check-your-credit-report': 'credit report credit score check my credit annualcreditreport equifax experian transunion credit bureau error mistake wrong dispute collection account i don\'t recognize identity theft credit freeze freeze my credit fraud alert free credit report',
  'money-and-shopping/get-organized-for-tax-season': 'tax taxes tax season tax return tax documents tax forms tax paperwork file filing irs w-2 1099 checklist refund preparer accountant vita tce free file april tax records retirement senior',
  'money-and-shopping/plan-a-savings-goal': 'save money savings goal trip emergency fund monthly',
  'money-and-shopping/check-a-medical-bill': 'medical bill hospital bill doctor bill explanation of benefits EOB insurance claim overcharged itemized bill surprise bill billing error',
  'money-and-shopping/insurance-letters': 'insurance letter denial denied claim appeal coverage prior authorization renewal notice policy change health insurance',
  'money-and-shopping/compare-health-insurance-plans': 'compare health insurance which insurance is cheaper open enrollment marketplace healthcare.gov obamacare aca employer benefits premium deductible copay coinsurance out-of-pocket maximum bronze silver gold platinum metal level in-network providers covered prescriptions drug list formulary medicare ship total yearly cost',
  'money-and-shopping/check-a-car-repair-estimate': 'car auto vehicle truck mechanic garage shop brakes oil change dealership service overcharged second opinion recall car warranty check engine light warning light',
  'money-and-shopping/before-you-sign-a-contract': 'contract lease agreement terms and conditions fine print sign signing gym membership phone plan rental landlord auto-renew automatic renewal cancellation fee clause cooling-off',
  'money-and-shopping/plan-a-major-purchase': 'big purchase major purchase expensive buy a car used car dealer new appliance refrigerator mattress laptop tv financing monthly payment extended warranty protection plan add-ons total cost',
  'health-and-fitness/prepare-for-appointments': 'doctor visit appointment prepare questions symptoms',
  'health-and-fitness/when-to-get-help-now': 'emergency is this an emergency should I call 911 when to call 911 ambulance heart attack signs chest pain stroke signs face drooping slurred speech be fast poison poisoning swallowed poison control poison help 988 crisis suicide urgent serious symptoms wait and see emergency numbers fridge card',
  'health-and-fitness/understand-medical-paperwork': 'lab results blood test medical report explain doctor letter medical bill',
  'health-and-fitness/after-a-hospital-stay': 'hospital discharge leaving the hospital home from hospital after surgery caregiver medication list medicines schedule follow-up appointment observation status medicare appeal discharged too soon home health care',
  'health-and-fitness/read-a-medicine-label': 'medicine label drug facts label over-the-counter otc cold medicine flu medicine pain reliever acetaminophen tylenol apap ibuprofen active ingredient same ingredient two medicines together double up overdose read the label pharmacist old expired medicine dispose throw away pills take-back',
  'health-and-fitness/meal-planning': 'meal plan dinners food recipes allergy diet grocery',
  'health-and-fitness/build-a-workout-habit': 'exercise workout fitness start running walking routine',
  'health-and-fitness/track-and-spot-patterns': 'sleep mood symptoms log track patterns headaches energy',
  'home-and-family/plan-a-trip': 'trip travel vacation itinerary packing family',
  'home-and-family/get-ready-for-an-international-trip': 'international trip travel abroad overseas foreign country passport visa europe flight travel insurance medicare embassy travel advisory customs translate medicine prescription abroad',
  'home-and-family/plan-a-move': 'move moving house relocate relocating new apartment new home change of address forward mail usps movers moving company truck packing checklist moving scam deposit new state utilities',
  'home-and-family/cook-from-what-you-have': 'cook dinner recipe fridge leftovers ingredients scale recipe',
  'home-and-family/homework-helper-rules': 'kids homework child tutor school learning',
  'home-and-family/fix-things-around-the-house': 'fix broken repair appliance dishwasher washer leak error code house home',
  'home-and-family/troubleshoot-an-appliance': 'error code refrigerator oven stove microwave freezer manual model number warranty recall replace technician not working stopped dryer gas smell carbon monoxide alarm',
  'home-and-family/home-maintenance-calendar': 'home maintenance house maintenance checklist schedule calendar homeowner upkeep seasonal fall winter spring smoke alarm smoke detector carbon monoxide detector co alarm test batteries chirping furnace inspection heating tune-up chimney ac filter air filter hvac dryer vent lint water heater manual reminders',
  'home-and-family/family-schedule': 'family schedule calendar school sports activities kids organize week',
  'home-and-family/plan-a-party-or-event': 'party event plan birthday party graduation reunion holiday dinner thanksgiving potluck baby shower bbq cookout guests invitation budget shopping list how much food buffet food safety allergies leftovers host hosting',
  'home-and-family/hire-a-contractor': 'contractor estimate quote plumber roofer electrician repair estimate home improvement scam hire handyman compare quotes',
  'home-and-family/prepare-for-a-vet-visit': 'vet veterinarian pet dog cat sick pet animal poison symptoms vet appointment',
  'home-and-family/make-a-pet-care-plan': 'pet care plan pet sitter dog sitter cat sitter boarding care sheet instructions dog cat puppy kitten new pet feeding schedule pet medicine pet emergency kit evacuate with pets microchip tags xylitol gum ate something toxic poison pet food recall lot number aspca',
  'home-and-family/prepare-for-a-difficult-conversation': 'difficult conversation hard talk tough argument conflict disagreement confront sibling brother sister boss neighbor spouse apologize say no ask for a raise rehearse role-play what to say',
  'home-and-family/help-an-aging-parent': 'aging parent parents elderly mom dad mother father caregiver caregiving senior care power of attorney medicare paperwork siblings older adult',
  'learn-anything/ai-as-a-tutor': 'learn study tutor understand topic quiz new subject',
  'learn-anything/quiz-yourself': 'quiz quiz me quiz myself practice test practice questions flashcards study for a test exam prep studying remember memorize forget what I read retain spaced repetition review schedule study plan notes chapter textbook class',
  'learn-anything/practice-a-language': 'learn language spanish french speak practice conversation',
  'learn-anything/learning-plan': 'learn new skill plan guitar course hobby',
  'learn-anything/hard-reading': 'read book article hard reading understand confusing',
  'learn-anything/fact-check': 'fact check true false source verify misinformation rumor',
  'learn-anything/identify-things-from-a-photo': 'identify what is this photo picture plant flower bird bug insect tool part object landmark symbol google lens visual look up mushroom pill',
  'create/improve-your-writing': 'write writing edit improve grammar voice newsletter',
  'create/make-images': 'image picture make create invitation card graphic art',
  'create/small-business-writing': 'small business listing product description etsy customers website side hustle',
  'create/start-a-small-business': 'start a business small business startup side hustle business plan llc ein license permit break-even pricing self-employed freelance sba score entrepreneur',
  'create/social-posts': 'social media posts instagram facebook page group ideas',
  'create/use-ai-honestly': 'honest disclose copyright artist ethics fair',
  'stay-safe/family-safe-word': 'scam call voice clone grandson family emergency money safe word grandparent',
  'stay-safe/screen-calls-and-texts': 'scam call text spam unknown number block screen suspicious message',
  'stay-safe/spot-phishing': 'phishing email scam fake email password link suspicious hacked',
  'stay-safe/secure-your-accounts': 'secure my email account bank account password passwords strong password same password reuse password manager two-step verification two-factor authentication 2fa mfa multifactor verification code authenticator app security key passkey account hacked protect my accounts lock down security questions software updates update my phone',
  'stay-safe/spot-fake-job-offers': 'job scam fake job offer recruiter text whatsapp remote work from home task scam product optimization training fee check deposit reshipping is this job real employment scam',
  'stay-safe/fake-images-and-video': 'fake image video deepfake news real or fake viral',
  'stay-safe/if-you-get-scammed': 'scammed lost money fraud report gift cards what to do',
};

export interface TaskCard {
  label: string;
  /** The search this card runs. */
  query: string;
  icon: string;
}

/** "What would you like AI to help you with today?" starting points. */
export const TASK_CARDS: TaskCard[] = [
  { label: 'Deal with my emails', query: 'deal with my emails inbox', icon: 'Mail' },
  { label: 'Understand a document', query: 'explain a confusing letter or document', icon: 'FileText' },
  { label: 'Prepare for a doctor visit', query: 'prepare for a doctor visit', icon: 'Stethoscope' },
  { label: 'Save money', query: 'save money budget', icon: 'Wallet' },
  { label: 'Check for a scam', query: 'is this call, text or email a scam', icon: 'ShieldCheck' },
  { label: 'Organize my photos', query: 'organize my photos', icon: 'Image' },
  { label: 'Fix something at home', query: 'fix something broken at home', icon: 'Wrench' },
  { label: 'Check a car repair estimate', query: 'car repair estimate', icon: 'Car' },
  { label: 'Get ready for tax season', query: 'get my tax documents ready', icon: 'Receipt' },
  { label: 'Help an aging parent', query: 'help my aging parent', icon: 'HeartHandshake' },
  { label: 'Travel abroad', query: 'international trip passport', icon: 'Plane' },
  { label: 'Learn something new', query: 'learn something new', icon: 'GraduationCap' },
];

/**
 * Shown, in this order, when a search only says the person is new to AI or
 * names an assistant ("how do I use ChatGPT", "I'm new to this").
 */
export const BEGINNER_LESSONS: readonly string[] = [
  'organize-your-life/pick-your-assistant',
  'organize-your-life/how-to-ask',
  'organize-your-life/what-not-to-share',
];
