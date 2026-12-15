/**
 * Curated pathways through existing lessons. A pathway adds no new lesson
 * content: it picks an order and says why each step is there.
 */
export interface PathwayStep {
  href: string;
  title: string;
  why: string;
}

export interface Pathway {
  slug: string;
  title: string;
  intro: string;
  tips: string[];
  sections: { title: string; steps: PathwayStep[] }[];
}

export const ADULTS_60_PLUS: Pathway = {
  slug: 'adults-60-plus',
  title: 'AI for adults 60+',
  intro:
    'A path through the guides for people who’d like AI to help with everyday things: health paperwork, staying in touch, managing the house, and spotting the scams that target people with savings. Go at your own pace, skip anything you already know, and use your voice instead of typing whenever you like.',
  tips: [
    'You can talk instead of type. Every major assistant has a microphone or voice button, and it’s often the easiest way to use them on a phone.',
    'Ask it to adjust: "Use shorter answers", "Use bigger steps", or "Explain that again more simply" all work.',
    'Use the Text size buttons at the top of these pages to make everything larger. Your choice is remembered on this device.',
    'If you like learning with someone, these lessons work well side by side with a friend or family member. Each one takes about 10 minutes.',
  ],
  sections: [
    {
      title: 'Get comfortable',
      steps: [
        { href: '/guides/first-5-minutes', title: 'Your first session with AI', why: 'Ask a real question, show it a photo, and try talking to it.' },
        { href: '/guides/organize-your-life/pick-your-assistant', title: 'Pick your assistant and set it up', why: 'Choose one, and tell it a little about how you like answers.' },
        { href: '/guides/organize-your-life/what-not-to-share', title: 'What never to paste into AI', why: 'The short list of things to keep to yourself, and the privacy settings to check.' },
        { href: '/guides/organize-your-life/prepare-a-document', title: 'Get a letter or bill ready to ask AI about', why: 'The safe way to get paperwork explained: copy only what you need and leave out what identifies you.' },
      ],
    },
    {
      title: 'Stay safe',
      steps: [
        { href: '/guides/stay-safe/family-safe-word', title: 'Beat voice-cloning scams with a family safe word', why: 'Scammers can now copy a grandchild’s voice. Practice checking independently before anyone sends money.' },
        { href: '/guides/stay-safe/screen-calls-and-texts', title: 'Let your phone screen scam calls and texts', why: 'Turn on the protections already built into your phone, and practice spotting three common scams.' },
        { href: '/guides/stay-safe/spot-phishing', title: 'Spot AI-written phishing emails', why: 'Fake emails no longer have spelling mistakes. Here’s what to look at instead.' },
        { href: '/guides/family-safety-card', title: 'Print your family safety card', why: 'A one-page card for the fridge with the call-back rule and trusted numbers.' },
      ],
    },
    {
      title: 'Health and paperwork',
      steps: [
        { href: '/guides/health-and-fitness/prepare-for-appointments', title: 'Prepare for a doctor visit', why: 'Walk in with a one-minute summary and your questions written down.' },
        { href: '/guides/health-and-fitness/understand-medical-paperwork', title: 'Understand test results and medical paperwork', why: 'Get plain-English explanations, and know what to ask your care team.' },
        { href: '/guides/money-and-shopping/check-a-medical-bill', title: 'Check a medical bill before you pay it', why: 'Compare the bill with your insurer’s statement and catch errors.' },
        { href: '/guides/money-and-shopping/insurance-letters', title: 'Understand an insurance letter or denial', why: 'Find the deadline and what to do next, including appeals.' },
        { href: '/guides/money-and-shopping/get-organized-for-tax-season', title: 'Get organized for tax season', why: 'A checklist of the documents to expect, and where to find free tax help, including for people 60 and older.' },
      ],
    },
    {
      title: 'Family and everyday life',
      steps: [
        { href: '/guides/organize-your-life/find-any-photo', title: 'Find photos faster on your phone', why: 'Find pictures by describing them, and free up space without losing any.' },
        { href: '/guides/home-and-family/plan-a-trip', title: 'Plan a trip', why: 'A realistic day-by-day plan, with the details to double-check before you go.' },
        { href: '/guides/create/improve-your-writing', title: 'Improve your writing, keep your voice', why: 'Letters, cards and notes that still sound like you.' },
        { href: '/guides/home-and-family/hire-a-contractor', title: 'Compare contractor estimates and avoid scams', why: 'Line up estimates and spot the pressure tactics home-repair scammers use.' },
        { href: '/guides/money-and-shopping/before-you-sign-a-contract', title: 'Understand a contract before you sign', why: 'Find the total cost, the renewal date and how to cancel before you commit.' },
      ],
    },
  ],
};
