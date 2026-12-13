import type { Category } from '../../lib/playbook';

export interface Workflow {
  id: string;
  title: string;
  when: string;
  category: Category;
  steps: string[];
  prompts: { label: string; text: string }[];
  caution: string;
  lessons: { href: string; label: string }[];
}

/** Starter workflows for the Personal AI Playbook. Prompts use [placeholders], never real data. */
export const STARTER_WORKFLOWS: Workflow[] = [
  {
    id: 'weekly-plan',
    title: 'Plan my week',
    when: 'Sunday evening or Monday morning, about 10 minutes.',
    category: 'Everyday',
    steps: [
      'Brain-dump everything on your mind into one message. Messy is fine.',
      'Paste your fixed commitments for the week (work hours, appointments).',
      'Ask for a realistic plan, then push back on anything that doesn’t fit.',
      'Put the top three things on your calendar yourself.',
    ],
    prompts: [
      { label: 'Weekly plan', text: 'Here’s everything on my mind this week: [brain dump]. My fixed commitments are: [work hours, appointments]. Make me a realistic plan: pick the 3 most important things, put each on a specific day, and list what can wait until next week. Keep it short.' },
      { label: 'Friday check-in', text: 'This was my plan for the week: [plan]. Here’s what actually got done: [list]. What should carry over to next week, and what should I drop?' },
    ],
    caution: 'You don’t need names or addresses for this. Describe appointments generally ("dentist Thursday 3:30").',
    lessons: [{ href: '/guides/organize-your-life/brain-dump-to-weekly-plan', label: 'From brain dump to weekly plan' }],
  },
  {
    id: 'medical-report',
    title: 'Understand a medical report',
    when: 'When you get lab results or a visit summary you don’t fully understand.',
    category: 'Health',
    steps: [
      'Copy only the result or term you want explained (with its units and normal range), not the whole report.',
      'Leave out your name, date of birth, medical record and insurance numbers, and any unrelated history. What’s left is still health information, so share only what you need.',
      'Ask for plain-English explanations of the terms, not a diagnosis.',
      'Ask what questions to bring to your care team.',
      'Check anything that worries you with your doctor or nurse line. For sudden or severe symptoms, call 911.',
    ],
    prompts: [
      { label: 'Explain my results', text: 'Explain this test result in plain English: what it measures and what "high" or "low" usually means in general. Don’t diagnose me. Then list 3 questions I should ask my doctor.\n\nResult (name and numbers removed): [test name, my value, units, normal range]' },
      { label: 'Visit summary to-do list', text: 'Here are the instructions from my visit summary, with my name, dates of birth and ID numbers removed: [paste only the instructions section]. Turn them into: what I need to do and by when, and anything I should call about. Don’t add medical advice of your own. I’ll check your list against the summary.' },
    ],
    caution: 'Your playbook saves only these prompt templates. Never save the report itself here or anywhere you don’t control.',
    lessons: [
      { href: '/guides/organize-your-life/prepare-a-document', label: 'Get a letter or bill ready to ask AI about' },
      { href: '/guides/health-and-fitness/understand-medical-paperwork', label: 'Understand test results and medical paperwork' },
      { href: '/guides/health-and-fitness/prepare-for-appointments', label: 'Prepare for a doctor visit' },
    ],
  },
  {
    id: 'contractor-quotes',
    title: 'Compare contractor quotes',
    when: 'When you have two or more written quotes for the same job.',
    category: 'Home & family',
    steps: [
      'Get every quote in writing. Remove your address and phone number before pasting.',
      'Ask for a side-by-side table of what each quote includes and leaves out.',
      'Check every total and line item against the original quotes yourself.',
      'Check licenses and reviews on official or independent sites, not through the assistant.',
    ],
    prompts: [
      { label: 'Side-by-side comparison', text: 'Compare these quotes for [job] in a table: total price, what’s included, what’s not included, materials, timeline, warranty and payment terms. Flag anything that’s missing from one quote but in the other, and anything vague I should ask about. Don’t recommend one yet.\n\nQuote A: [paste]\nQuote B: [paste]' },
      { label: 'Questions to ask', text: 'Based on these quotes, write 5 questions I should ask each contractor before deciding, including about permits, cleanup and what happens if the job takes longer.' },
    ],
    caution: 'Totals and line items must come from the quotes, not from AI. Never pay a large deposit because of urgency.',
    lessons: [
      { href: '/guides/home-and-family/hire-a-contractor', label: 'Compare contractor estimates and avoid scams' },
      { href: '/guides/organize-your-life/household-admin', label: 'Spend less time on household admin' },
      { href: '/guides/money-and-shopping/compare-products', label: 'Compare products before you buy' },
    ],
  },
];
