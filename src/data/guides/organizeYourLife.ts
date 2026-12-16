import type { GuideTrack } from './types';

/**
 * Track 1: Organize your life with AI.
 *
 * App and phone steps, plans and prices were checked against the makers' own
 * help pages in December 2026. Menus move often: re-check a lesson's tool steps
 * (and its `help` links) before editing it.
 *
 * Worked examples are illustrations written to show a typical answer and a
 * typical mistake. The page labels them that way; keep it true.
 */
export const ORGANIZE_YOUR_LIFE: GuideTrack = {
  slug: 'organize-your-life',
  title: 'Organize your life with AI',
  tagline: 'Photos, email, documents and to-dos, in better order.',
  checked: 'December 2026',
  description:
    `Short lessons that use the AI you already have, on your phone and in your email, to get your everyday stuff in order, from your inbox and photos to an emergency plan for your household. No technical background needed. Each lesson includes a worked example that shows what to check, including where AI gets it wrong. If you've never really used AI, start with lessons 1 to 3.`,
  lessons: [
    // ── 1 ────────────────────────────────────────────────────────────
    {
      slug: 'pick-your-assistant',
      title: 'Pick your assistant and set it up',
      win: `You'll have one AI assistant on your phone and computer that already knows a little about you.`,
      minutes: 10,
      youNeed: ['Your phone or computer', 'An email address to sign up with'],
      why:
        `There are four big general assistants: ChatGPT, Claude, Gemini and Copilot. They're more alike than different, and all four have a free plan that's enough to start. The best one is usually the one that fits the apps you already use.`,
      steps: [
        {
          title: 'Choose one',
          body:
            `Use Gmail, Google Photos or an Android phone? Start with Gemini. Use Outlook, Word or Excel? Start with Copilot. Want a strong general writing and thinking partner? Try ChatGPT or Claude. You can switch later.`,
        },
        {
          title: 'Install it in two places',
          body:
            `Get the app on your phone from the App Store or Google Play, and bookmark the website on your computer: chatgpt.com, claude.ai, gemini.google.com or copilot.com. Sign in with the same account on both so your chats follow you.`,
        },
        {
          title: 'Start free',
          body:
            `Use the free plan for at least two weeks. Upgrade only if you keep hitting the daily limit or need a feature the free plan doesn't have.`,
        },
        {
          title: 'Tell it about you',
          body:
            `Every assistant has a place to save a few lines about yourself, so you don't have to repeat them in every chat. Follow the steps for your assistant below, then paste in the first prompt on this page.`,
        },
      ],
      toolSections: [
        {
          kind: 'assistant',
          title: 'Where to save your "about me"',
          steps: {
            chatgpt: [
              'On a computer: open Settings, then Personalization. Under Custom instructions, select ChatGPT (choose "Enable custom instructions" if asked). In the phone app: open Settings, then Customize ChatGPT, and make sure "Enable customization" is on.',
              'Type what ChatGPT should know about you and how you want it to answer. On a computer, select Save.',
              'Memory has its own controls: open Settings, then Personalization, then Memory. Leave it on if you want ChatGPT to remember useful details between chats; you can review, correct or delete what it remembers there.',
            ],
            claude: [
              'Open Settings, then Your Claude.',
              'Fill in Instructions: a few lines about you and how you like answers.',
              'Memory is on the same page: "Generate memory from chats" turns it on or off, and Manage next to Your memory shows what Claude remembers so you can edit or delete it.',
            ],
            gemini: [
              'On gemini.google.com, open Settings, then Personal context (or go straight to gemini.google.com/saved-info). In the Android app, tap Menu, then your profile picture or initial, then Personal context.',
              `Click Add, enter your details or rules, such as "Remember that I don't own a car," then click Submit.`,
              'To let Gemini use your past chats, open Settings (in the phone app: Menu, then your profile picture), then Personal Intelligence, and turn on Memory.',
            ],
            copilot: [
              'Open Settings, then Personalization, and make sure Saved memories is on.',
              'Copilot then saves useful details from your chats by itself.',
              'To see or delete what it saved, select Manage next to Saved memories. Turning the switch off stops new memories but keeps the old ones until you delete them.',
            ],
          },
          help: {
            chatgpt: { label: 'OpenAI: ChatGPT Custom Instructions', url: 'https://help.openai.com/en/articles/8096356-chatgpt-custom-instructions' },
            claude: { label: 'Claude: Personalization features', url: 'https://support.claude.com/en/articles/10185728' },
            gemini: { label: 'Google: Save info in Gemini', url: 'https://support.google.com/gemini/answer/16413516' },
            copilot: { label: 'Microsoft: Copilot privacy controls', url: 'https://support.microsoft.com/privacy/microsoft-copilot/privacy-controls' },
          },
          requires: {
            gemini: 'Personal context and Memory are not available to users under 18, and you must be signed in. Memory also needs a personal Google Account (not work or school) and is still reaching the phone app.',
          },
          checked: { chatgpt: 'December 14, 2026', claude: 'December 15, 2026', gemini: 'December 15, 2026', copilot: 'December 15, 2026' },
          notFound: {
            chatgpt: 'Memory controls vary by plan, region and app version, so you may see different switches there, such as "Reference saved memories" or "Reference chat history." Free and Go accounts can save up to 1,500 characters of custom instructions; paid plans allow 5,000.',
            claude: 'In the older settings layout, Instructions for Claude is under Settings, then Account, and memory has its own page under Settings, then Memory.',
            gemini: 'Newer versions call this area Personal Intelligence, with a section named Instructions for Gemini. Some countries call it Saved info.',
            copilot: `These steps are for the new Copilot app (released August 2026). In the older app, memory is under your profile icon, then Memory, then "Personalization and memory." Either way, you can tell Copilot in a chat what to remember.`,
          },
        },
      ],
      table: {
        caption: 'Plans at a glance (US prices, December 2026)',
        headers: ['Assistant', 'Free plan', 'First paid step', 'Fits best with'],
        rows: [
          ['ChatGPT', 'Yes (may show ads)', 'Go, $8/mo; Plus, $20/mo', 'General use, voice, images'],
          ['Claude', 'Yes', 'Pro, $20/mo ($17/mo yearly)', 'Writing, long documents, careful thinking'],
          ['Gemini', 'Yes', 'Google AI Plus, $4.99/mo; AI Pro, $19.99/mo', 'Gmail, Google Photos, Android'],
          ['Copilot', 'Yes', 'Microsoft 365 Personal, $9.99/mo', 'Outlook, Word, Excel, Windows'],
        ],
        note: `Prices change often. Check the provider's pricing page before you pay.`,
      },
      prompts: [
        {
          label: 'Your "about me" (fill in the brackets, then save it in settings)',
          text:
            `I'm [first name]. I live in [city] and work as [job or "retired"]. My household: [who lives with you]. I use [iPhone/Android], [Gmail/Outlook] and [any other key apps]. I'm new to AI, so explain things simply and skip the jargon. Keep answers short unless I ask for detail. When you're not sure about something, say so.`,
        },
        {
          label: 'First chat: get a feel for it',
          text:
            `I just started using you. Based on what you know about me, suggest five small, practical things you could help me with this week. For each one, tell me exactly what to type.`,
        },
      ],
      example: {
        setup: `Dana is a retired teacher in Plano with an iPhone and Gmail. She saved her "about me," then ran the first-chat prompt.`,
        input: `I just started using you. Based on what you know about me, suggest five small, practical things you could help me with this week. For each one, tell me exactly what to type.`,
        output:
          `Here are five easy ones to try this week:

1. Plan this week's dinners. Type: "Plan 5 simple dinners for two, under 30 minutes each, and give me one grocery list."
2. Find old photos. Type: "How do I search my iPhone photos for pictures of my grandkids at the beach?"
3. Write a tricky message. Type: "Help me write a friendly note declining the book club this month."
4. Understand a letter. Type: "Explain this letter in plain English" and paste the text (remove account numbers first).
5. Plan an outing. Type: "Suggest three free things to do in Plano this weekend for a 70-year-old and two kids."`,
        verdict: 'good',
        review: [
          'Every idea is specific and comes with words to type. That is what a good first answer looks like.',
          `Idea 5 depends on current events. Before you go, check dates and opening hours on the venue's own website.`,
        ],
      },
      checkWork: [
        'AI assistants sound confident even when they are wrong. Treat answers as a smart first draft, not the final word.',
        'For anything about money, health or the law, ask for sources, then open them.',
      ],
      privacy:
        `Your "about me" should help, not expose you. First name, city and the apps you use are fine. Skip your full address, birthday, account numbers and anything about your health you wouldn't tell a stranger.`,
      tryIt: `Save your "about me" in your assistant's settings, then run the "first chat" prompt and try one of its ideas today.`,
      sources: [
        { label: 'OpenAI: Memory in ChatGPT', url: 'https://help.openai.com/en/articles/8590148-memory-faq' },
      ],
      goDeeper: { href: '/concepts/llms', label: 'How AI assistants work: large language models' },
    },

    // ── 2 ────────────────────────────────────────────────────────────
    {
      slug: 'how-to-ask',
      title: 'How to ask for what you want',
      win: `You'll turn a vague request into one that gets a useful answer in fewer tries.`,
      minutes: 8,
      youNeed: ['Your AI assistant'],
      why:
        `A clear request is the part you control. The assistant doesn't know your situation, so with a vague request it guesses. Spending 30 seconds more on the request often saves several rounds of "no, not that." It won't fix everything: answers can still fall short because the assistant is missing information, like today's prices or your calendar, or because it simply makes a mistake. Going back and forth is normal.`,
      steps: [
        { title: '1. Goal: say what you want done', body: `Not "packing list" but "a packing list for a 4-day beach trip with two kids."` },
        { title: '2. Context: give the details only you know', body: `Budget, deadline, who it's for, what you already tried, what you don't want.` },
        { title: '3. Format: say what the answer should look like', body: `A checklist, a table, a short email, three options to choose from, "under 100 words."` },
        { title: '4. Check: invite questions', body: `End with "ask me questions if anything is unclear" or "tell me what you're unsure about." This one line catches a lot of mistakes.` },
        { title: 'Then keep talking', body: `Reply like you would to a helpful person: "shorter," "more casual," "drop option 2," "what if the budget is $500?"` },
      ],
      prompts: [
        { label: 'Before (vague)', text: 'Help me plan meals.' },
        {
          label: 'After (goal, context, format, check)',
          text:
            `Plan five weeknight dinners for a family of four. Two kids, 8 and 11, are picky about vegetables. Each dinner should take 30 minutes or less, and we have about $120 for the week. Give me a table with the meal, cooking time and main ingredients, then one grocery list grouped by store aisle. Ask me any questions first if you need to.`,
        },
        {
          label: 'Fill-in-the-blanks version for any task',
          text:
            `I need [what you want]. It's for [who/what situation]. Important details: [budget, deadline, preferences, things to avoid]. Please give me [format: list / table / short email / 3 options]. If anything is unclear, ask me before you start.`,
        },
      ],
      example: {
        setup: 'The same request, asked two ways.',
        input: 'Help me plan meals.',
        output:
          `Sure! Here are some ideas: Monday, grilled chicken with roasted vegetables. Tuesday, salmon with quinoa. Wednesday, vegetable stir-fry with tofu. Thursday, homemade pizza. Friday, tacos. Would you like recipes for any of these?`,
        verdict: 'fix',
        review: [
          `Nothing in it is wrong, but it doesn't fit this family: salmon and quinoa for picky kids, no budget, no grocery list.`,
          `The fix isn't a better AI. It's a better request, with goal, context, format and an invitation to ask questions.`,
        ],
        followUp: {
          input:
            `Plan five weeknight dinners for a family of four. Two kids, 8 and 11, are picky about vegetables. Each dinner should take 30 minutes or less, and we have about $120 for the week. Give me a table, then one grocery list. Ask me any questions first if you need to.`,
          output:
            `Two quick questions so I get this right: Are there any allergies or foods anyone won't eat at all? And do you have a slow cooker or air fryer?

[You reply: "No allergies. One kid won't eat fish. We have an air fryer."]

Meal | Time | Main ingredients
Mon: Sheet-pan chicken fajitas | 25 min | Chicken thighs, peppers, onion, tortillas
Tue: Pasta with hidden-veggie tomato sauce | 20 min | Pasta, jarred sauce, carrot, zucchini, parmesan
Wed: Air-fryer chicken tenders and corn | 20 min | Chicken tenders, breadcrumbs, frozen corn
Thu: Beef and bean tacos | 20 min | Ground beef, black beans, tortillas, cheese, lettuce
Fri: Breakfast-for-dinner pancakes and eggs | 20 min | Pancake mix, eggs, bacon, berries

Grocery list
Produce: 3 bell peppers, 1 onion, 2 carrots, 1 zucchini, 1 head lettuce, 2 pints berries
Meat: 2 lb chicken thighs, 1.5 lb chicken tenders, 1 lb ground beef, 1 lb bacon
Pantry: 2 packs tortillas (24), 1 lb pasta, 1 jar tomato sauce, 1 can black beans, breadcrumbs, pancake mix
Dairy: parmesan, shredded cheese, 1 dozen eggs
Frozen: 1 bag corn

Estimated total: about $104 at a typical US supermarket.`,
        },
      },
      checkWork: [
        `If the answer ignores one of your details, point it out ("you forgot the $120 budget"). You don't need to start over.`,
        'Totals and prices are estimates; the assistant doesn\'t know your store\'s prices. Treat "$104" as a rough guide and check it against your own receipt.',
      ],
      privacy: `"Family of four" is helpful context. Names, birthdays and addresses aren't needed for this kind of task.`,
      tryIt: 'Take something on your to-do list this week and ask for help using the fill-in-the-blanks prompt.',
      goDeeper: { href: '/concepts/prompt-engineering', label: 'Why wording matters: prompt engineering' },
    },

    // ── 3 ────────────────────────────────────────────────────────────
    {
      slug: 'what-not-to-share',
      title: 'What never to paste into AI',
      win: `You'll know what's safe to share, and your assistant's privacy settings will be the way you want them.`,
      minutes: 7,
      youNeed: ['Your AI assistant'],
      why:
        `Your chats are stored by the company that runs the assistant. On free and personal plans they may be used to train future AI unless you turn that off. That's fine for meal plans. It's not fine for your bank details.`,
      steps: [
        {
          title: 'Never share',
          body:
            `Passwords and one-time codes. Full card, bank or account numbers. Social Security or passport numbers. Anything your employer has told you is confidential. Other people's private information without their OK.`,
        },
        {
          title: 'Share with care',
          body:
            `Medical results, legal documents and financial statements can be very useful to have explained. The safest way is not to upload the document at all: type or paste only the part you need help with, and write [removed] in place of names, account numbers and addresses. Drawing over a photo or PDF may not actually remove the text underneath. Removing your name reduces risk but doesn't make a document anonymous: dates, places and other details can still point to you. The next lesson shows how, step by step.`,
        },
        {
          title: 'Know what a temporary or incognito chat does, and doesn\'t do',
          body: `ChatGPT and Gemini call it Temporary Chat; Claude calls it incognito. It stays out of your chat history, doesn't create new memories, and isn't used for training. But it isn't deleted right away: OpenAI may keep it for up to 30 days, Anthropic for 30 days by default, and Google for about two months. So it's more private, not secret, and still no place for passwords or ID numbers.`,
        },
        {
          title: 'Start one, and know the catches',
          body: `ChatGPT: open a new chat and select Temporary. Choose "Unpersonalized" if you don't want it to use the memories and instructions you've already saved; a "Personalized" one can. If you save a temporary chat, it becomes a regular chat with your normal settings.\n\nGemini (on the web): click Temporary chat next to New chat. It only works with personal Google accounts, not work or school accounts.\n\nClaude: start a new chat and choose incognito.`,
        },
        {
          title: 'Decide about training on your chats',
          body: `This is your choice. Turning it off doesn't make the assistant work worse for you. The steps for your assistant are below.`,
        },
      ],
      toolSections: [
        {
          kind: 'assistant',
          title: 'Turn off training on your chats',
          steps: {
            chatgpt: [
              'Open Settings, then Data controls.',
              'Turn off "Improve the model for everyone."',
              `Your chat history stays, and new chats won't be used for training, with one exception: if you rate an answer with thumbs up or down, OpenAI says that whole conversation may be used for training. Skip the ratings on anything private.`,
            ],
            claude: [
              'Open Settings, then Privacy.',
              'Turn off "Help improve our AI models."',
              'Incognito chats are not used for training, even when this is on.',
            ],
            gemini: [
              'On gemini.google.com, open Settings, then Gemini History.',
              'Next to "Chat content including text & uploads," uncheck the box, then select Turn off.',
              'This lets you keep your chat history while training is off. Note that even with history turned off, Google keeps chats with your account for about two months.',
            ],
            copilot: [
              'In the new Copilot app (released August 2026), there\'s nothing to turn off: Microsoft says your prompts, responses and files aren\'t used to train its foundation models.',
              'To review or delete what Copilot remembers, open Settings, then Personalization, then Manage next to Saved memories.',
            ],
          },
          help: {
            chatgpt: { label: 'OpenAI: Data controls', url: 'https://help.openai.com/en/articles/7730893-data-controls-faq' },
            claude: { label: 'Claude: Model improvement settings', url: 'https://privacy.claude.com/en/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings' },
            gemini: { label: 'Google: Gemini Apps activity', url: 'https://support.google.com/gemini/answer/13278892' },
            copilot: { label: 'Microsoft: Copilot activity history and training', url: 'https://support.microsoft.com/en-au/privacy/microsoft-copilot/activity-history' },
          },
          checked: { chatgpt: 'December 11, 2026', claude: 'December 15, 2026', gemini: 'December 15, 2026', copilot: 'December 15, 2026' },
          notFound: {
            chatgpt: 'On the phone app: open the side menu, tap your name, then Data controls.',
            claude: 'On the phone app: tap the menu, your name, Settings, then Privacy.',
            gemini: `This separate training switch rolled out in November 2026. If you don't see it, you can turn off history itself instead: in Gemini History, select On at the top, then Turn off (this also stops saving your chat history). Some Google pages still call this setting Keep Activity.`,
            copilot: 'Still on the older Copilot app? Its training switch is under your profile icon, then Privacy (on the phone: Account, then Privacy), called "Training on conversation activity."',
          },
        },
      ],
      prompts: [
        {
          label: 'Safe way to get a document explained',
          text:
            `I'm going to paste part of a letter from my insurance company. I've removed my name and policy number. Explain in plain English what it says, what they're asking me to do, and any deadline.`,
        },
        {
          label: 'Check before you share',
          text: 'Before I paste this in: what kinds of personal information should I remove from a [type of document] first?',
        },
      ],
      example: {
        setup: 'Sam got a confusing letter from his car insurer. He removed his name and policy number, then pasted the main paragraph.',
        input:
          `[Pasted text] "...Upon renewal effective 02/01/2027, your premium will reflect a surcharge pursuant to the at-fault incident dated 08/14/2026. You may submit documentation contesting fault within 30 days of the date of this notice..."`,
        output:
          `In plain English: when your policy renews on February 1, 2027, your price will go up because they've recorded you as at fault for an incident on August 14, 2026. If you don't think you were at fault, you can send them proof, such as a police report or photos, within 30 days of the date on this letter.`,
        verdict: 'good',
        review: [
          'Clear and accurate to the pasted text.',
          `"Within 30 days of the date on this letter": the letter's date wasn't in the pasted part. Look at the top of the letter and work out the real deadline yourself.`,
          `The answer didn't need his name or policy number, so removing them first cost nothing.`,
        ],
      },
      checkWork: [
        `Assistants that connect to your email, calendar or files can see what's in them. Only connect the ones you actually need.`,
        'If a website, email or app asks you to paste a password or code into an AI tool, it is a scam.',
      ],
      privacy: `Rule of thumb: if you wouldn't read it out loud on a crowded train, don't paste it into an AI chat as-is, temporary chat or not.`,
      sources: [
        { label: 'OpenAI: Temporary Chat FAQ', url: 'https://help.openai.com/en/articles/8914046-temporary-chat-faq' },
        { label: 'Claude: Use incognito chats', url: 'https://support.claude.com/en/articles/12260368' },
        { label: 'Google: Gemini Apps activity and retention', url: 'https://support.google.com/gemini/answer/13278892' },
      ],
      tryIt: 'Decide about training in your assistant, and find where its temporary or incognito chat starts, so it\'s there when you need it.',
      goDeeper: { href: '/concepts/security', label: 'How AI systems are kept safe: security' },
    },

    // ── 3b ───────────────────────────────────────────────────────────
    {
      slug: 'prepare-a-document',
      title: 'Get a letter or bill ready to ask AI about',
      win: `You'll be able to get help with a confusing letter or bill while sharing only what the question needs.`,
      minutes: 10,
      youNeed: ['Your AI assistant', 'A letter or bill (or use the made-up water bill in the worked example below)'],
      why:
        `Most paperwork questions ("what does this mean?", "what do I owe?", "what's the deadline?") don't need your name or account number. The safest habit is to give AI only the words and numbers it needs, typed or pasted into a fresh message, rather than uploading the whole document.`,
      steps: [
        { title: 'Ask yourself: is this a question for AI?', body: `If the answer depends on your account (why was I charged this, is my payment received, can you waive this fee), Contact the company using its official app, a website you already use, or the number on a statement or card you know is genuine. If the letter was unexpected, don't use its phone number or links until you've checked it's real. AI can't see your account. Use AI for "what does this mean" and "what should I ask."` },
        { title: 'Copy only the part you need', body: `Usually that's one or two paragraphs, or the lines with the amounts and dates. Type them into a new message, or copy and paste the text if the letter came by email or as a PDF.` },
        { title: 'Swap out what identifies you', body: `Replace your name, address, date of birth, and any account, policy, member or claim number with [removed]. Keep the dates the question is about, like the letter date, service date or due date, since deadlines depend on them. Remove birth dates and dates that have nothing to do with your question. If you need to tell several people or visits apart, use labels like "Visit A" and "Visit B."` },
        { title: 'Don’t rely on drawing over it', body: `Scribbling over a photo, or drawing a black box on a PDF, may hide the text from your eyes but leave it in the file. That's why typing the parts you need is safer than uploading the original. If you must share a photo, crop it to just the paragraph you need.` },
        { title: 'Read your message before you send it', body: `Look for names, numbers longer than a few digits, addresses, barcodes or QR codes, and signatures. If you find one, replace it. Then send.` },
      ],
      prompts: [
        {
          label: 'Explain this part',
          text: `I've copied part of a letter and removed my personal details. Explain in plain English what it says, what I'm being asked to do, and any deadline it mentions. If something important seems to be missing from what I pasted, tell me what to look for in the full letter.\n\n[paste the paragraph]`,
        },
        {
          label: 'What should I ask them?',
          text: `Based on this part of a letter (personal details removed), what questions should I ask the company when I call? Keep it to 5 short questions.\n\n[paste the paragraph]`,
        },
      ],
      example: {
        setup: `Lee got a confusing water bill. The utility, names and numbers are made up.`,
        evidence: [
          { label: 'The bill (fictional: Cedar Valley Water)', text: `Lee Morgan, 214 Birch Lane. Account 0048-221-907. Service period Oct 1–31. Previous balance $62.10. Payment received Oct 20: −$62.10. Water use 9,400 gal: $71.35. Late fee: $15.00. Amount due by Nov 25: $86.35.` },
        ],
        input: `This is part of my water bill, personal details removed:\n"Previous balance $62.10. Payment received Oct 20: −$62.10. Water use 9,400 gal: $71.35. Late fee: $15.00. Amount due by Nov 25: $86.35."\nWhy is there a late fee if I paid?`,
        output: `Your $62.10 payment was received on October 20 and fully covers the previous balance, so the bill itself doesn't show a reason for the $15 late fee. Possibly the payment arrived after that bill's due date, which isn't in what you pasted. Check the due date on last month's bill. If you paid on time, call the utility and ask them to remove the fee.`,
        verdict: 'good',
        review: [
          `Lee left out his name, address and account number, and the answer didn't need any of them.`,
          `It said what it couldn't know (last month's due date) instead of guessing. That's the sign of a good answer to a partial document.`,
          `Whether the fee can be removed is an account question, so the right next step is a call to the utility, which is what it suggested.`,
        ],
      },
      checkWork: [
        'Before sending, read your message for names, addresses, long numbers, barcodes and signatures.',
        'Check any amount or date in the answer against the original document.',
        'For anything about your specific account, contact the company through its official app, a website you already use, or a number you know is genuine, not a number in an unexpected letter or email.',
      ],
      privacy: `What's left after you remove names and numbers can still be personal, especially health or money details. Share only what the question needs. A temporary or incognito chat keeps it out of your history and memory, but the company may still keep a copy for weeks.`,
      tryIt: `Take a letter or bill you didn't fully understand, copy just the confusing part, swap out what identifies you, and ask what it means.`,
      goDeeper: { href: '/concepts/evaluation', label: 'How to tell if AI got it right: evaluation' },
    },

    // ── 4 ────────────────────────────────────────────────────────────
    {
      slug: 'tame-your-inbox',
      title: 'Tame your inbox',
      win: `You'll get long threads summarized, replies drafted for you to edit, and a simple routine for keeping up.`,
      minutes: 12,
      youNeed: ['Gmail or Outlook', 'Your AI assistant (optional)'],
      why:
        `Gmail and Outlook now have AI built in that can summarize threads and draft replies, and many people never notice it. A few minutes of setup can save a lot of reading every week, as long as you check the details that matter.`,
      stepsTitle: 'Make it a habit',
      stepsAfterTools: true,
      toolSections: [
        {
          kind: 'email',
          title: 'Summaries and drafts in your email app',
          steps: {
            gmail: [
              'Open a long email thread. Gmail shows an AI Overview summary at the top.',
              'To write or reply, start a new message or a reply. Type what you want in a few words in the Help me write box at the bottom (if you don\'t see it, select the Help me write icon), then choose Create and edit the draft.',
              'Suggested replies at the bottom of an email give you quick answers for simple messages.',
              'Google AI Plus, Pro and Ultra plans add AI Inbox (US, English only), which shows your top priorities and topics to catch up on.',
            ],
            outlook: [
              'Open a long thread and select the Summary by Copilot box at the top (in classic Outlook, select Summarize).',
              'To write with Copilot, start a new message, select the Copilot icon in the toolbar and choose Draft (Draft with Copilot in classic Outlook). Say what you want in a few words, select Generate, then edit the draft before you send it.',
              'No Copilot? Copy the email into any free assistant using the prompts below.',
            ],
          },
          requires: {
            gmail: 'Personal Gmail without a paid plan: Help me write and suggested replies are US-only, in English and seven other languages, on web, iPhone and Android. Google lists thread summaries worldwide, in the same languages.',
            outlook: `Sign in to Outlook with a Microsoft account that has Copilot through Microsoft 365 Personal, Family (only the person who set it up), Premium or Pro. Copilot then works for all email accounts in that Outlook, including Gmail, Yahoo and iCloud. Not available in classic Outlook for Windows.`,
          },
          help: {
            gmail: { label: 'Google: Gemini features in Gmail', url: 'https://support.google.com/mail/answer/16831098' },
            outlook: { label: 'Microsoft: Welcome to Copilot in Outlook', url: 'https://support.microsoft.com/en-us/outlook/welcome-to-copilot-in-outlook' },
          },
          checked: { gmail: 'December 15, 2026', outlook: 'December 15, 2026' },
          notFound: {
            gmail: 'Outside the US, or on a work or school account, summaries may be missing or set by your employer. Use the "Summarize a pasted email" prompt with any assistant instead.',
            outlook: `Using classic Outlook? Look for Summarize at the top of the message. If there's no Copilot icon at all, your plan or account type doesn't include it.`,
          },
        },
      ],
      steps: [
        {
          title: 'A 10-minute daily routine',
          body:
            `Once a day: summarize anything long, reply to what takes under two minutes (let AI draft it), turn the rest into to-dos, and archive. Unsubscribe from one newsletter you never read.`,
        },
        {
          title: 'Let AI suggest your filters',
          body:
            `Describe the mess ("receipts, school emails and newsletters all mixed in") and ask your assistant which filters or rules to create in Gmail or Outlook. Then create them yourself.`,
        },
      ],
      prompts: [
        {
          label: 'Summarize a pasted email',
          text: `Summarize this email in 3 bullet points. Then tell me: does it need a reply from me, by when, and what exactly are they asking for? List every date and amount separately.\n\n[paste email]`,
        },
        {
          label: 'Draft a reply in your voice',
          text: `Draft a short, friendly reply to this email. I want to say [yes / no / ask for more time until Friday]. Keep it under 80 words and don't sound stiff.\n\n[paste email]`,
        },
        {
          label: 'Design your folders and filters',
          text:
            `I use [Gmail/Outlook]. My inbox is full of [describe: receipts, newsletters, kids' school emails, work notifications…]. Suggest 4 to 6 labels or folders and the exact filter or rule to create for each one, step by step.`,
        },
      ],
      example: {
        setup: 'A parent pastes a six-message thread about a school field trip.',
        input:
          `Summarize this email thread in 3 bullet points. Does it need a reply from me, and by when?\n\n[Thread, shortened] ...Permission slips are due back Thursday the 15th... The $15 bus fee can be paid online by Friday the 16th... Correction from Ms. Ruiz: we now need 2 more parent chaperones, please reply by Wednesday if you can help...`,
        output:
          `• The 4th-grade field trip to the science museum is on the 22nd.\n• Permission slip and $15 bus fee are due Friday the 16th.\n• Parents are needed as chaperones.\n\nReply needed: only if you want to chaperone.`,
        verdict: 'fix',
        review: [
          'Two mistakes, both easy to miss: the permission slip is due Thursday the 15th, not Friday, and the chaperone reply has a Wednesday deadline the summary dropped.',
          'This is a common summary error: dates from different messages get merged into one.',
        ],
        followUp: {
          input: `Check the thread again and list every deadline separately, with the exact day and what it's for.`,
          output: `You're right, I merged them. The deadlines are:\n• Wednesday: reply to Ms. Ruiz if you can chaperone.\n• Thursday the 15th: permission slip.\n• Friday the 16th: $15 bus fee, paid online.`,
        },
      },
      checkWork: [
        'Summaries miss or merge details, especially dates and amounts spread across several messages. For anything with a deadline, ask for "every date separately," then skim the original.',
        `Read every AI draft before you hit send. It may invent a detail or promise something you didn't mean.`,
      ],
      privacy:
        `Built-in tools in Gmail and Outlook keep your email with the provider you already use. When pasting into a separate assistant, remove account numbers and other people's private details first.`,
      tryIt: `Find the longest thread in your inbox, get it summarized, and check every date against the original. Then let AI draft one reply you've been putting off.`,
      sources: [
        { label: 'Microsoft: Sharing Copilot in Outlook (plans and accounts)', url: 'https://support.microsoft.com/en-us/outlook/sharing-copilot-in-outlook' },
      ],
      goDeeper: { href: '/concepts/context-windows', label: 'How much AI can read at once: context windows' },
    },

    // ── 5 ────────────────────────────────────────────────────────────
    {
      slug: 'find-any-photo',
      title: 'Find photos faster on your phone',
      win: `You'll find photos by describing them, name the people and pets in them, and free up space more safely.`,
      minutes: 12,
      youNeed: ['Your phone with its photo library'],
      why:
        `Your phone already uses AI to recognize what's in your photos: people, pets, places, objects and even the text in a picture. Searching by description is much faster than scrolling, and naming people makes it work better. Before cleaning up, though, it's important to understand how your photos are stored.`,
      stepsTitle: 'Before you delete anything: syncing is not a backup',
      steps: [
        {
          title: 'iCloud Photos and Google Photos keep one library in sync',
          body:
            `That's what lets you see the same photos on your phone, tablet and computer. It also means a normal delete removes the photo everywhere. On iPhone with iCloud Photos on, deleting a photo removes it from every device that uses iCloud Photos. In the Google Photos app, the regular Delete (trash) removes the photo from your phone and, if it's backed up, from your other devices with backup on. Deleted photos sit in Recently Deleted (iCloud) or Trash (Google Photos) for 30 days, then they're gone for good.`,
        },
        {
          title: `To free up space on your phone, don't delete; let the app slim down`,
          body:
            `On iPhone, turn on Optimize iPhone Storage: your phone keeps smaller versions and the full-size originals stay in iCloud. In Google Photos, use Free up space to remove the phone copies of everything that's already backed up, or "Delete from device" (under More) for a single photo. Both leave the backed-up copy in your Google Photos library. One exception: on an iPhone that also uses iCloud Photos, both of those delete the photos from iCloud and your other Apple devices too, so use Optimize iPhone Storage instead. The steps are below.`,
        },
        {
          title: 'Check the backup before you remove anything',
          body:
            `Make sure syncing has finished (your Photos or Google Photos app shows its backup status), then open a few older photos on another device or on the website to confirm they're really there. If your cloud storage is full, new photos stop backing up.`,
        },
        {
          title: 'Keep one real backup somewhere else',
          body:
            `A sync service isn't a separate copy. A few times a year, copy your library to a computer, an external drive or a second cloud service. Apple itself recommends keeping separate backup copies. Once photos leave Recently Deleted or Trash, they usually can't be recovered.`,
        },
      ],
      toolSections: [
        {
          kind: 'phone',
          title: 'Search, name and tidy',
          steps: {
            iphone: [
              'Open Photos and tap Search. Describe what you want: "dog on the beach," "receipt Home Depot," "birthday cake," "whiteboard."',
              'Name the people and pets Photos has found: tap Collections, then People & Pets, tap a face, then Name This Person (or Name This Pet), type the name and tap Done. Search gets much better once faces have names.',
              'Go to Collections, scroll to Utilities and tap Duplicates. Tap Merge on a set, then confirm. (Apple says the Duplicates collection only appears once your iPhone has found some.)',
              'Short on space? Open Settings, then your name, iCloud, Photos, iPhone Storage, and choose Optimize Storage.',
            ],
            android: [
              'Open Google Photos (it also works on iPhone). Tap Search, or Ask at the bottom if you have it, and describe what you want.',
              `Ask Photos lets you ask full questions like "where did we camp last time we went to Yosemite?" Regular Search still understands descriptions if you don't have Ask.`,
              'Name faces under People & pets in Collections so you can search by name.',
              'Short on space? Tap your profile picture, then "Free up space on this device." It only removes phone copies of photos already backed up to Google Photos.',
              'On an iPhone that also uses iCloud Photos, don’t use Google’s Free up space: it deletes the photos from your iPhone, and with iCloud Photos on that deletes them from iCloud and your other Apple devices too. Use Optimize Storage in iPhone Settings instead.',
              'To remove one photo from your phone but keep it in Google Photos, select it, tap More, then "Delete from device." The regular trash-can Delete removes it from Google Photos too. (On an iPhone with iCloud Photos, Delete from device also removes it from iCloud.)',
            ],
          },
          requires: {
            iphone: 'Full-sentence search needs iPhone 15 Pro, any iPhone 16 or later, with Apple Intelligence on. Other iPhones search by people, places, things and text. Duplicates: iOS 16 or later.',
            android: 'Ask Photos: 18 or older, in a country where it has launched, with Face Groups and location estimates turned on. You opt in from Search.',
          },
          help: {
            iphone: { label: 'Apple: Find your Duplicates album', url: 'https://support.apple.com/102260' },
            android: { label: 'Google: Free up space on your device', url: 'https://support.google.com/photos/answer/6128843' },
          },
          checked: { iphone: 'December 13, 2026', android: 'December 11, 2026' },
          notFound: {
            iphone: 'No Duplicates album? Your iPhone may still be indexing your library (a message shows at the bottom of Library), or it found no duplicates. On iOS 26 or earlier, Optimize iPhone Storage sits directly on the Photos screen in iCloud settings, with no iPhone Storage step.',
            android: 'No Ask button? Ask Photos is still rolling out; regular Search works for most things. Some Samsung phones open Gallery instead of Google Photos; install Google Photos to follow these steps.',
          },
        },
      ],
      prompts: [
        {
          label: 'Plan a cleanup (ask your assistant)',
          text:
            `I have about [number] photos on my [iPhone/Android] and my phone storage is full. I use [iCloud Photos / Google Photos backup / neither]. Give me a safe 3-step weekend plan to free up space and organize them, using only built-in tools. Warn me before any step that deletes something from my other devices or the cloud.`,
        },
        {
          label: 'Turn a photo into text',
          text: '[Attach a photo of a recipe, sign or handwritten note] Type out the text in this photo exactly, then tidy it into a clean list.',
        },
      ],
      example: {
        setup: `Maria's iPhone says storage is full. She has 14,000 photos and iCloud Photos turned on. She asks her assistant for help.`,
        input: 'My iPhone storage is full because of photos. What should I delete?',
        output:
          `To free up space, select older photos and videos you no longer need and delete them. Videos take up the most space, so start there. Then empty the Recently Deleted album to free the space immediately.`,
        verdict: 'fix',
        review: [
          'Risky for Maria: with iCloud Photos on, deleting from her phone deletes from iCloud and every other device too. Emptying Recently Deleted removes her only safety net.',
          `The answer is generic because the question didn't say iCloud Photos is on.`,
        ],
        followUp: {
          input: 'I have iCloud Photos turned on. Will deleting from my phone delete them from iCloud too? Is there a way to save space without deleting?',
          output:
            `Yes. With iCloud Photos on, deleting a photo on your iPhone deletes it everywhere. To save space without deleting, turn on Optimize iPhone Storage (Settings, your name, iCloud, Photos). Your iPhone keeps smaller versions and the originals stay in iCloud. Make sure your iCloud storage has room, and keep a separate backup on a computer or drive.`,
        },
      },
      checkWork: [
        'Before following any advice that deletes photos, ask: "Does this delete them from my other devices and the cloud too?"',
        'Search can miss photos or show near-matches. If something is missing, try a place or a year instead of a description.',
      ],
      privacy:
        `Apple does much of its photo analysis on the phone itself. Google processes photos in its cloud and says it doesn't use your photos for ads. Either way, use the Hidden album or a Locked Folder for private images like ID cards.`,
      tryIt: 'Check which service syncs your photos, then free up room the safe way for your setup (Optimize iPhone Storage if you use iCloud Photos; Google’s Free up space otherwise), name your three most-photographed people or pets, and find one memory by describing it.',
      sources: [
        { label: 'Apple: iCloud Photos, deleting and Optimize Storage', url: 'https://support.apple.com/en-us/108782' },
        { label: 'Google: Delete photos and videos', url: 'https://support.google.com/photos/answer/6128858?co=GENIE.Platform%3DAndroid' },
        { label: 'Google: Free up space on your device', url: 'https://support.google.com/photos/answer/6128843' },
        { label: 'Google: Use Ask Photos', url: 'https://support.google.com/photos/answer/15318661' },
        { label: 'Apple: Find People and Pets in Photos', url: 'https://support.apple.com/en-us/108795' },
      ],
      goDeeper: { href: '/concepts/embeddings', label: 'How AI searches by meaning: embeddings' },
    },

    // ── 6 ────────────────────────────────────────────────────────────
    {
      slug: 'brain-dump-to-weekly-plan',
      title: 'From brain dump to weekly plan',
      win: `You'll turn the jumble in your head into a realistic plan for the week, with time set aside on your calendar.`,
      minutes: 10,
      youNeed: ['Your AI assistant', 'Your calendar'],
      why:
        `AI is good at taking a messy list and making it tidy: grouping, ordering and spotting what's unrealistic. You stay in charge of what matters; it does the sorting. Expect to correct its first draft.`,
      steps: [
        { title: 'Dump everything', body: `Type, or use voice mode and just talk, for two minutes: everything on your mind, big and small. Don't organize it.` },
        { title: 'Let AI sort it', body: 'Use the first prompt below. Include what your week actually looks like: work hours and fixed appointments.' },
        { title: 'Check it against your real week', body: `Look for appointments moved to the wrong day and days with too much on them, then say so: "the dentist is Thursday," "that's too much for Tuesday."` },
        { title: 'Put it on the calendar', body: 'Copy the top items into your calendar as time blocks. A task with a time slot is much more likely to happen than one on a list.' },
      ],
      prompts: [
        {
          label: 'Brain dump to plan',
          text:
            `Here's everything on my mind, in no order:\n[paste or dictate your list]\n\nMy week: I work [hours], and I have these fixed commitments: [list with days and times]. Sort my list into: must do this week, should do, can wait, and can delegate or drop. Then make a realistic day-by-day plan for the must-dos, with no more than 3 tasks per day. Keep my fixed commitments exactly where they are.`,
        },
        {
          label: 'Break down a big task',
          text: 'Break "[big task, e.g. clean out the garage]" into steps that each take 30 minutes or less, in order. Tell me what to buy or prepare first.',
        },
        {
          label: 'Sunday reset (save this one)',
          text:
            `It's my weekly reset. Last week I got done: [list]. Didn't happen: [list]. New this week: [list]. Help me plan next week, and point out anything I keep putting off.`,
        },
      ],
      example: {
        setup: 'Chris works 9 to 5 on weekdays and has a dentist appointment Thursday at 3:30.',
        input:
          `Everything on my mind: renew car registration, call mom, dentist Thursday 3:30, gift for Jen's birthday Saturday, fix the leaky faucet, book flights for March, return Amazon package, read the HOA letter, start running again.\n\nI work 9 to 5 weekdays. Make a realistic day-by-day plan, max 3 tasks a day, and keep the dentist where it is.`,
        output:
          `Must do: car registration, Jen's gift (before Saturday), return package, dentist.\nShould do: call mom, read HOA letter, book March flights.\nCan wait: faucet, running.\n\nMon: car registration online, call mom\nTue: return package, read HOA letter, buy Jen's gift, dentist 3:30\nWed: book March flights\nThu: start running (20 min)\nFri: fix faucet`,
        verdict: 'fix',
        review: [
          'The dentist moved from Thursday to Tuesday, even though the request said to keep it where it is.',
          `Tuesday has four items, breaking the "max 3" rule, and the "can wait" items crept back into the plan.`,
          'The sorting into must, should and can-wait is genuinely useful. The schedule just needs correcting.',
        ],
        followUp: {
          input: `The dentist is Thursday at 3:30, not Tuesday, and I'll leave work early that day. Max 3 items per day, and leave the "can wait" items off this week.`,
          output:
            `Thanks, fixed:\nMon: car registration online, call mom\nTue: return package, read HOA letter\nWed: buy Jen's gift, book March flights\nThu: dentist 3:30 (leave work early)\nFri: nothing scheduled; catch-up day\nFaucet and running moved to next week.`,
        },
      },
      checkWork: [
        'Always compare the plan with your real calendar. AI can move fixed appointments when it reorganizes.',
        `AI doesn't know how long things take you. If the plan looks too neat, it probably is.`,
      ],
      privacy: `A to-do list is usually fine to share. Leave out other people's private matters, like a friend's health or a coworker's situation.`,
      tryIt: `Do a two-minute brain dump now and turn it into tomorrow's plan. Check it against your calendar and correct any mistakes you find. There may be none.`,
      goDeeper: { href: '/concepts/planning', label: 'How AI breaks work into steps: planning' },
    },

    // ── 7 ────────────────────────────────────────────────────────────
    {
      slug: 'documents-in-order',
      title: 'Get your documents in order',
      win: 'Your receipts, warranties and important papers will be scanned, clearly named, and easier to find and understand.',
      minutes: 12,
      youNeed: ['Your phone', 'A pile of papers', 'Cloud storage (iCloud Drive, Google Drive, OneDrive or Dropbox)'],
      why:
        `Your phone is already a good scanner. Add AI and documents become searchable and easier to understand: "when does the dishwasher warranty end?" becomes a quick question. The numbers still need a human check.`,
      stepsTitle: 'Keep it organized',
      stepsAfterTools: true,
      toolSections: [
        {
          kind: 'phone',
          title: 'Scan a document',
          steps: {
            iphone: [
              'Open the Files app, tap More (the three dots) and choose Scan Documents. In Notes, open a note, tap the Attachment button (paperclip), then Scan Documents.',
              'Hold the phone over the page; in Auto mode it captures automatically. Adjust the corners if needed, tap Keep Scan, add more pages, then tap Done.',
              'In Files, choose where to save it and tap Save. The scan is saved as a PDF.',
            ],
            android: [
              'Open the Google Drive app and tap Camera at the bottom right (on some versions, tap + then Scan).',
              'Capture each page, crop or clean it up if needed, and tap Done. Name the file, choose PDF and a folder, then tap Save.',
              `Google says Drive's search can find text inside scanned documents and images: type the words you remember in the search box.`,
            ],
          },
          help: {
            iphone: { label: 'Apple: Scan documents on iPhone', url: 'https://support.apple.com/108963' },
            android: { label: 'Google: Scan documents with Drive', url: 'https://support.google.com/a/users/answer/9308884' },
          },
          checked: { iphone: 'December 11, 2026', android: 'October 10, 2026' },
          notFound: {
            iphone: 'No Scan Documents option? Update to a recent iOS version, or install Google Drive and use its scanner.',
            android: `Some phones also have a scanner in the Camera app or the maker's own files app. Any scanner that saves a PDF works.`,
          },
        },
      ],
      steps: [
        { title: 'Use one simple folder setup', body: 'For example: Home, Car, Health, Money, Taxes 2026, Warranties and manuals. Fewer folders are easier to keep up.' },
        { title: 'Name files the same way every time', body: `Date first, then what it is: "2026-11-03 Dishwasher receipt Lowe's.pdf". Your assistant can suggest names if you upload a batch.` },
        { title: 'Ask questions about a document', body: 'Upload a PDF or a photo to your assistant and ask what it means. Cover account numbers first.' },
      ],
      prompts: [
        {
          label: 'Explain a document',
          text:
            `[Attach the document] Explain this in plain English. What is it, what do I need to do, by when, and what happens if I ignore it? List any amounts and dates exactly as they appear.`,
        },
        {
          label: 'Name and file a batch',
          text:
            `[Attach several scans] For each document, suggest a file name in the format "YYYY-MM-DD What it is Company" and which of these folders it belongs in: Home, Car, Health, Money, Taxes, Warranties. Put it in a table.`,
        },
        {
          label: 'Build a warranty list',
          text:
            `From these receipts and warranty cards, make a table with the item, store, purchase date, warranty end date and what I need to keep (receipt, box, registration). Sort by the soonest end date. Mark any date you had trouble reading.`,
        },
      ],
      example: {
        setup: 'Lee scanned three receipts and the warranty pages that came with each item. Here is what the papers say.',
        evidence: [
          {
            label: `Receipt 1: Lowe's`,
            text: `LOWE'S #1842  PLANO TX\n03/08/2025  14:22\nWHIRLPOOL DISHWASHER WDT750   $649.00\n\nWarranty card (in the manual): "1-year limited warranty on parts and labor. 10-year limited warranty on the stainless tub."`,
          },
          {
            label: 'Receipt 2: Home Depot',
            text: `THE HOME DEPOT #0577\n11/20/2024\nDEWALT 20V CORDLESS DRILL KIT   $129.00\n\nBox insert: "3-Year Limited Warranty."`,
          },
          {
            label: 'Receipt 3: Target (faded thermal paper)',
            text: `TARGET T-2231\n0?/0?/2026   [the month and day are too faint to read]\nNINJA AIR FRYER AF101   $89.99\n\nManual: "One (1) year limited warranty from the date of purchase."`,
          },
        ],
        input: 'From these three receipts and warranty pages, make a warranty table sorted by the soonest end date. Mark anything you had trouble reading.',
        output:
          `Item | Bought | Warranty ends | What's covered\nDishwasher | 2025-03-08 | 2026-03-08 | 1 yr parts & labor (tub: 10 yrs, to 2035-03-08)\nCordless drill | 2024-11-20 | 2027-11-20 | 3-year limited\nAir fryer | 2026 (date unreadable) | Unknown | 1 year from purchase\n\nI can't read the air fryer's purchase date, so I can't work out when its warranty ends. Check your Target order history or bank statement for the date.`,
        verdict: 'check',
        review: [
          'Compare each row with the receipts above: the dishwasher and drill dates and terms match the papers, and the 10-year tub coverage was picked up from the warranty card rather than assumed.',
          `The dishwasher's main warranty has already ended, but the tub is covered to 2035. That detail is easy to lose if you only ask for "the warranty."`,
          `The air fryer date can't be fixed in the chat. Asking again would only produce a guess, and a guessed date is worse than "unknown."`,
        ],
        outsideCheck:
          `Lee found the purchase in the Target app's order history: August 3, 2026. So the air fryer warranty runs to August 3, 2027. Lee added that to the table by hand.`,
      },
      checkWork: [
        'AI can misread numbers on faint or blurry scans. Check every date and amount against the paper before you rely on it.',
        'For legal or tax documents, use the explanation to understand them, then confirm anything important with the sender or a professional.',
      ],
      privacy:
        `Keep IDs, tax returns and statements in your own storage. If you want one explained, type or paste only the part you need and replace account and ID numbers with [removed] rather than uploading the whole document. A temporary or incognito chat keeps it out of your history and memory, but the company may still keep a copy for weeks, so it isn't a safe place for ID or account numbers.`,
      tryIt: 'Scan three papers from your counter, name them date-first, and ask your assistant to explain the most confusing one. Check its dates against the paper.',
      sources: [
        { label: 'Google Workspace: Search for text in PDFs and images in Drive', url: 'https://support.google.com/a/users/answer/9308649' },
      ],
      related: [
        { href: '/guides/money-and-shopping/get-organized-for-tax-season', label: 'Get organized for tax season' },
      ],
      goDeeper: { href: '/concepts/rag', label: 'How AI answers from your own documents: RAG' },
    },

    {
      slug: 'household-emergency-plan',
      title: 'Make a household emergency plan',
      win: `Your household will have a one-page plan with contacts and meeting places, a supply kit list sized for your family, and copies of key documents stored somewhere safe.`,
      minutes: 15,
      youNeed: ['Your AI assistant', '20 minutes with the people you live with'],
      why:
        `When the power goes out for days, a storm forces you to leave, or phones stop working, the households that cope best decided ahead of time who to call, where to meet and what to grab. AI is good at turning your household's details into a written plan, a kit list sized for the number of people and pets, and a checklist of documents to copy. It doesn't know your local risks or evacuation routes, and it shouldn't hold copies of your IDs. Local officials and Ready.gov are the sources for the rules; your plan lives on paper and in your own storage.`,
      steps: [
        { title: 'Talk it through with your household first', body: `Who lives with you, pets, daily medicines or medical equipment, anyone who needs help getting around, children at school, and languages spoken. Describe this to AI without names and ask what your plan needs to cover. Ask it what you might have forgotten.` },
        { title: 'Pick an out-of-town contact and meeting places', body: `Ready.gov suggests picking the same out-of-town person for everyone to contact, because someone outside the area may be easier to reach in a disaster, and choosing safe, familiar, accessible places to reunite: one near home and one farther away. Write the numbers on paper as well as in your phones; a dead battery shouldn't erase your plan.` },
        { title: 'Agree how you’ll reach each other', body: `During an emergency, a short text may get through when a call won't. Set up a group text with your household and your out-of-town contact, and keep calls short. Call 911 for life-threatening emergencies.` },
        { title: 'Build a kit from Ready.gov’s list, sized by AI', body: `Ready.gov's basic kit includes water (one gallon per person per day for several days, for drinking and sanitation), at least a several-day supply of non-perishable food, a battery-powered or hand-crank radio, a flashlight, a first aid kit, extra batteries, a whistle, prescription medicines, copies of important documents, cash, and a phone charger with a backup battery. Ask AI to turn that into a shopping list for your household and pets, and check its multiplication. Replace stored water that wasn't commercially bottled every six months, replace expired items, and rethink the kit every year.` },
        { title: 'Protect copies of key documents', body: `Ready.gov suggests gathering financial, personal, household and medical information and keeping important documents in a safe deposit box, on an external drive or in the cloud, and keeping a small amount of cash at home, since ATMs and cards may not work in a disaster. FEMA's Emergency Financial First Aid Kit has checklists. AI can give you a list of what to gather; the documents themselves never go into the chat.` },
        { title: 'Plan for power outages safely', body: `The Consumer Product Safety Commission says to use a portable generator outdoors only, at least 20 feet from the home, and never inside a home, basement, shed or garage. Put carbon monoxide alarms on every level and outside sleeping areas, smoke alarms on every level and inside each bedroom, and test them every month.` },
        { title: 'Practice, then review once a year', body: `Ready.gov suggests regular household meetings to review and practice the plan. Walk to your meeting place once, send a test group text, and check the kit when the clocks change or on a date you'll remember.` },
      ],
      prompts: [
        {
          label: 'Our plan, from our details',
          text: `Help me write a one-page household emergency plan. Household: [number of adults and children, ages], pets: [kinds], medicines or equipment: [general description, no names], anyone who needs help moving: [yes/no]. We live in a [house / apartment] in [region or type of area; no address]. Include: out-of-town contact (leave blanks), two meeting places (one near home, one farther), how we'll reach each other, who grabs what, and what to do for a power outage, an evacuation and sheltering at home. Don't state local evacuation routes; tell me to check them with local officials.`,
        },
        {
          label: 'Kit shopping list',
          text: `Using Ready.gov's basic kit list (one gallon of water per person per day for several days; several days of non-perishable food; radio; flashlight; first aid kit; batteries; whistle; medicines; document copies; cash; phone charger and backup battery), make a shopping list for [number] people and [pets] for [number] days. Show how you calculated the water and food. Mark what we probably already own.`,
        },
        {
          label: 'Documents to gather (checklist only)',
          text: `Make a checklist of documents and information a household should have copies of for an emergency: identification, insurance, medical, financial and household records, and key contacts. Add columns for "where the original is" and "where the copy is". Don't ask me for any details from the documents themselves.`,
        },
        {
          label: 'Wallet card',
          text: `Turn our plan into a wallet-sized card: out-of-town contact (blank line), meeting place near home, meeting place farther away (blank lines), our group text name, and "Call 911 for life-threatening emergencies." Plain text, under 60 words.`,
        },
      ],
      example: {
        setup: `The Okafors are two adults, two children (7 and 11) and a dog. They asked for a 3-day kit list and a power outage plan. The details are made up.`,
        input: `Family of four plus a dog. Make us a 3-day emergency kit list and a plan for a long power outage. We have a portable generator.`,
        output: `Kit (3 days):\n- Water: 1 gallon per person per day = 3 gallons\n- Canned food, can opener, flashlight, radio, batteries, first aid kit\n- Dog food for 3 days\n\nPower outage: run the generator in the garage with the door open so it stays dry, and run a cord inside to the fridge. Use candles for light to save batteries.`,
        verdict: 'fix',
        review: [
          `The water math is wrong. One gallon per person per day for four people for three days is 12 gallons, not 3, and that's before the dog.`,
          `A generator in a garage is dangerous even with the door open. CPSC says never inside a home, basement, shed or garage; outdoors only, at least 20 feet from the home.`,
          `It skipped carbon monoxide alarms, medicines, document copies, cash and a phone charger, all on Ready.gov's list.`,
          `Candles add fire risk in a dark house. Flashlights with spare batteries are the safer choice.`,
        ],
        followUp: {
          input: `Redo it. Show the water math. Follow CPSC's generator rules, add carbon monoxide alarms, and use Ready.gov's kit list.`,
          output: `Kit (3 days):\n- Water: 4 people × 1 gallon × 3 days = 12 gallons, plus water for the dog (ask your vet how much)\n- Non-perishable food for 3 days, manual can opener, dog food\n- Battery or hand-crank radio, flashlights, extra batteries, whistle, first aid kit\n- Prescription medicines, copies of important documents, some cash in small bills\n- Phone chargers and a backup battery\n\nPower outage:\n- Generator outdoors only, at least 20 feet from the house, never in the garage, basement or shed. Never refuel it while it's running.\n- Carbon monoxide alarms on every level and outside bedrooms. Test them monthly.\n- Use flashlights, not candles.\n- Keep the fridge and freezer closed as much as you can.`,
        },
      },
      sources: [
        { label: 'Ready.gov: Build a kit', url: 'https://www.ready.gov/kit' },
        { label: 'Ready.gov: Water', url: 'https://www.ready.gov/water' },
        { label: 'Ready.gov: Make a plan (family page)', url: 'https://ready.gov/kids/make-a-plan' },
        { label: 'Ready.gov: Financial preparedness and the Emergency Financial First Aid Kit', url: 'https://ready.gov/financial-preparedness' },
        { label: 'CPSC: Keep warm and safe this winter (generators, CO and smoke alarms)', url: 'https://cpsc.gov/Newsroom/News-Releases/2026/Keep-Warm-and-Safe-This-Winter-Tips-for-Using-Generators-Furnaces-and-Space-Heaters' },
      ],
      checkWork: [
        'Check every quantity on a kit list yourself, especially water: people × gallons × days.',
        `If a suggestion involves a generator, heater or open flame indoors, check it against CPSC's safety advice before you do anything.`,
        `AI doesn't know your local hazards, shelters or evacuation routes. Get those from your city or county emergency management office.`,
        'Make sure the plan names real meeting places everyone in the household can actually get to.',
      ],
      privacy: `Your household size, ages, pets and general needs are enough for planning. Never upload or type ID numbers, account numbers, insurance policy numbers or photos of documents; keep copies in your own safe deposit box, drive or cloud storage. Fill in names, phone numbers and meeting-place addresses on the printed plan, not in the chat. A temporary or incognito chat keeps it out of your history and memory, but the company may still keep a copy for weeks.`,
      tryIt: `Pick your out-of-town contact and two meeting places tonight, write them on paper, and send your household a test group text.`,
      related: [
        { href: '/guides/organize-your-life/documents-in-order', label: 'Get your documents in order' },
        { href: '/guides/family-safety-card', label: 'Print your family safety card' },
        { href: '/guides/home-and-family/help-an-aging-parent', label: 'Help an aging parent stay on top of things' },
        { href: '/guides/organize-your-life/find-any-photo', label: 'Find photos faster on your phone' },
      ],
      goDeeper: { href: '/concepts/planning', label: 'How AI breaks goals into steps: planning' },
    },

    // ── 8 ────────────────────────────────────────────────────────────
    {
      slug: 'meeting-notes',
      title: 'Turn calls and meetings into useful notes',
      win: `You'll turn a recording or transcript into a short summary with action items, then check it against what was said.`,
      minutes: 10,
      youNeed: ['Your phone or your video-call app'],
      why:
        `Doctor visits, contractor calls, school meetings: it's hard to listen and write at the same time. Recording (with permission) plus an AI summary lets you pay attention and still have it in writing. You'll still want to skim the transcript for anything important.`,
      stepsTitle: 'Before you record',
      steps: [
        {
          title: 'Always ask first',
          body:
            `Tell everyone you're recording and why. In many US states, recording a call requires everyone's permission, and it's the right thing to do anyway.`,
        },
      ],
      toolSections: [
        {
          kind: 'phone',
          title: 'Phone calls and in-person conversations',
          steps: {
            iphone: [
              `During a call, tap More, then Call Recording. Both of you hear a notice that the call is being recorded.`,
              'Afterwards, open Notes, then the Call Recordings folder, and tap the recording to see the transcript.',
              'With Apple Intelligence, tap Summary for a short recap.',
              'For in-person meetings, open a note in Notes, tap the Attachment button, then Record Audio. The transcript appears in the note.',
            ],
            android: [
              'Pixel phones have a Recorder app that transcribes as you record. Many other Android phones have a voice recorder with transcription too.',
              'Copy the transcript into your AI assistant and use the prompt below.',
              `For phone calls, check your phone's call settings for built-in recording; it isn't on every phone or in every country.`,
            ],
          },
          requires: {
            iphone: 'Call recording: iOS 18.1 or later, in supported regions and languages. Summaries: an iPhone with Apple Intelligence (iPhone 15 Pro or later).',
          },
          help: {
            iphone: { label: 'Apple: Record and transcribe a call on iPhone', url: 'https://support.apple.com/guide/iphone/record-and-transcribe-a-call-iph57c6590e9/ios' },
          },
          checked: { iphone: 'December 15, 2026' },
          notFound: {
            iphone: `No record button during calls? It isn't available in every country. Instead, put the call on speaker and record with Voice Memos on a second device, with everyone's permission.`,
            android: 'No transcription on your phone? Record a voice memo and upload it to an AI assistant that accepts audio files, or type up the key points yourself and ask for the summary.',
          },
        },
      ],
      table: {
        caption: 'Built-in notes in video-call apps (December 2026)',
        headers: ['App', 'Feature', 'Who has it'],
        rows: [
          ['Google Meet', 'Take notes for me', 'Eligible Google AI plans, and many work or school Google accounts'],
          ['Zoom', 'AI Companion meeting summary', 'Paid Zoom plans; Zoom says the free plan includes summaries for 3 meetings a month'],
          ['Microsoft Teams', 'Intelligent recap', 'Work accounts with a Microsoft Copilot or Teams Premium license'],
        ],
        note: 'No built-in option? Record with your phone (with permission) and paste the transcript into your assistant.',
      },
      prompts: [
        {
          label: 'Turn a transcript into notes',
          text:
            `Here's a transcript of a [doctor appointment / contractor call / work meeting]. Give me: a 3-sentence summary, every decision made, a list of action items with who does what and by when, and any questions left open. Where someone was unsure ("maybe," "probably"), keep that wording.\n\n[paste transcript]`,
        },
        {
          label: 'Prepare before an important call',
          text: 'I have a [type of meeting] with [who] about [topic]. Help me write the 5 most important questions to ask and what a good answer would sound like.',
        },
      ],
      example: {
        setup: 'Pat recorded a call with a roofer (with his OK) and pasted the transcript.',
        input: `[Transcript, shortened] "...So the flashing around the chimney is the problem, not the shingles... I can probably get a crew out Tuesday, but I'll text you Monday to confirm... ballpark is 800 to 1,100 depending on what we find under there... you'll want to move the car out of the driveway..."`,
        output:
          `Summary: The leak is from the chimney flashing, not the shingles. Repair is estimated at $800 to $1,100.\n\nAction items:\n• Roofer: text Pat on Monday to confirm a Tuesday visit ("probably," not yet confirmed).\n• Pat: move the car out of the driveway before the crew arrives.\n\nOpen question: the final price depends on what they find under the flashing.`,
        verdict: 'good',
        review: [
          `It kept "probably" and the price range instead of turning them into a firm date and price. That's why the prompt asks for it.`,
          'Check the numbers against the recording: transcripts sometimes mishear figures ("800" vs "8,000").',
          `Before work starts, ask the roofer for the price in writing. Call notes aren't a quote.`,
        ],
      },
      checkWork: [
        'Transcripts get names, numbers and technical or medical terms wrong. Check them against the recording before acting.',
        `Summaries can sound more certain than the conversation was. If someone said "probably Tuesday," make sure the notes don't just say "Tuesday."`,
      ],
      privacy:
        'Recordings of medical, legal or money conversations are sensitive. Keep them on your phone or in your own storage, and paste only the parts you need into an assistant.',
      tryIt: 'Record your next voice memo or call (with permission), turn it into action items with the transcript prompt, and check one number against the recording.',
      sources: [
        { label: 'Google Meet Help: "Take notes for me" in Google Meet', url: 'https://support.google.com/meet/answer/14754931' },
        { label: 'Apple: Record and transcribe audio in Notes on iPhone', url: 'https://support.apple.com/guide/iphone/record-and-transcribe-audio-iphbe11247b5/ios' },
        { label: 'Zoom: AI meeting summary (plans)', url: 'https://zoom.com/en/products/ai-assistant/features/ai-note-taking/features/ai-meeting-summary' },
        { label: 'Microsoft: Meeting Recaps app in Teams (license needed for intelligent recap)', url: 'https://support.microsoft.com/en-us/teams/meetings/meeting-recap-app-teams' },
      ],
      goDeeper: { href: '/concepts/tokens', label: 'How AI reads long text: tokens' },
    },

    // ── 9 ────────────────────────────────────────────────────────────
    {
      slug: 'household-admin',
      title: 'Spend less time on household admin',
      win: `You'll use AI to understand bills, compare quotes, draft form answers and keep track of renewals, while you make the decisions.`,
      minutes: 10,
      youNeed: ['Your AI assistant', `A bill, quote or form you're dealing with`],
      why:
        `Household admin is mostly reading, comparing and writing, which AI is good at. It won't make decisions for you, and it can get numbers wrong, but it can turn an hour of confusion into a shorter, clearer job.`,
      steps: [
        { title: 'Understand a bill', body: 'Paste or photograph a bill (account number covered) and ask what each charge is and whether anything looks unusual.' },
        { title: 'Compare quotes', body: `Contractors, insurance, phone plans: give AI the quotes and ask for a side-by-side table. Then ask what's missing from each and what to ask before choosing.` },
        { title: 'Draft form answers', body: 'Paste the questions from a form and ask for draft answers based on what you tell it. You copy the answers into the real form yourself.' },
        { title: 'Keep one running list', body: 'Keep renewals and appointments (car registration, insurance, check-ups, subscriptions) in one note. Ask AI to sort it by date each month.' },
      ],
      prompts: [
        {
          label: 'Explain a bill',
          text:
            `[Attach or paste the bill, with account numbers removed] Explain each charge in plain English. Is anything unusual compared to a normal [utility/phone/medical] bill? What questions should I ask the company?`,
        },
        {
          label: 'Compare quotes',
          text:
            `Here are [number] quotes for [job]. Make a side-by-side table: price, what's included, what's not, timeline, warranty. Show any math you do. Then list what's unclear in each quote and the questions I should ask before deciding.\n\n[paste quotes]`,
        },
        {
          label: 'Write the hard message',
          text:
            `Help me write a polite but firm message to [company] about [problem: wrong charge, late repair, cancellation]. Here's what happened: [details]. I want [outcome]. Keep it under 150 words.`,
        },
      ],
      example: {
        setup: 'Two quotes for replacing 120 feet of backyard fence. The companies are made up.',
        input:
          `Compare these two quotes in a table: price, what's included, what's not, timeline, warranty. Then tell me what's missing.\n\nQuote A, Lone Star Fence: $4,850. 120 ft 6' cedar, posts set in concrete, removal and haul-away of old fence, 2-year workmanship warranty. Start in 2 weeks.\n\nQuote B, Metro Fencing: $4,400. 120 ft 6' cedar, posts set in concrete, 1-year warranty. Start next week.`,
        output:
          `                  Lone Star (A)   Metro (B)\nPrice             $4,850          $4,400\nOld fence removal Included        Not mentioned\nWarranty          2 years         1 year\nStart             2 weeks         Next week\n\nMetro is $600 cheaper, but its quote doesn't mention removing and hauling away the old fence. Ask Metro whether removal is included and what it costs; it often adds $300 to $800. Also ask both whether the price includes permits and gates.`,
        verdict: 'fix',
        review: [
          'Spotting the missing removal is exactly what you want from a comparison.',
          'But the math is wrong: $4,850 minus $4,400 is $450, not $600. Small, but this is how a "cheaper" option gets oversold.',
          'The "$300 to $800" removal estimate is a general guess, not a local price. Get the real figure from Metro in writing.',
        ],
        followUp: {
          input: 'Show the calculation for the price difference.',
          output: `$4,850 − $4,400 = $450. I said $600 earlier; that was wrong. Metro is $450 cheaper before removal costs, so if removal is extra, the gap may shrink or disappear.`,
        },
      },
      checkWork: [
        'Ask it to "show the math" for any totals or differences, and check them yourself.',
        `AI doesn't know your local prices, contract terms or a company's rules. Use its comparison to ask better questions, not as the final answer.`,
      ],
      privacy:
        'Cover account numbers, policy numbers and your address before uploading bills. Never let an AI tool enter payment details for you.',
      tryIt: `Pick one bill or quote you've been meaning to look at, get it explained, and check one number yourself.`,
      goDeeper: { href: '/concepts/evaluation', label: 'How to tell if AI got it right: evaluation' },
    },

    // ── 10 ───────────────────────────────────────────────────────────
    {
      slug: 'daily-routine',
      title: 'Build your 5-minute daily routine',
      win: `You'll have a short daily AI habit and a saved set of go-to prompts.`,
      minutes: 8,
      youNeed: ['Your AI assistant', 'A notes app'],
      why:
        `The people who get the most from AI aren't experts. They use it a little every day, for real things. A small routine and a handful of saved prompts gets you there.`,
      steps: [
        { title: 'Save your best prompts', body: 'Make a note called "My AI prompts" and paste in the ones from this track that worked for you. Add your own as you go.' },
        { title: 'Use saved setups', body: `ChatGPT and Claude have Projects; Gemini has Gems. They keep instructions and files for one topic, like "Household" or "Health appointments," so you don't repeat yourself.` },
        { title: 'Pick a trigger', body: 'Attach the habit to something you already do: morning coffee, lunch, or the evening before bed.' },
        { title: 'Try voice', body: 'All four assistants have a voice mode. Talking through your day on a walk is often easier than typing.' },
      ],
      prompts: [
        {
          label: 'Morning check-in (5 minutes)',
          text:
            `Morning check-in. Today I have: [meetings, errands, deadlines]. On my mind: [anything]. Help me pick the 3 things that matter most today, suggest an order, and tell me one thing I could let go of.`,
        },
        {
          label: 'Evening wrap-up',
          text: `End of day. I finished: [list]. Didn't get to: [list]. What should I move to tomorrow, and what's the first thing I should do in the morning?`,
        },
        {
          label: 'Find your next use',
          text: `Based on what you know about me, what's one task I do every week that you could help with that I probably haven't thought of? Give me the exact prompt to use.`,
        },
      ],
      example: {
        setup: 'A Tuesday morning check-in, typed while the coffee brews.',
        input: `Morning check-in. Today: team call 10am, pick up kids 3:15, Jen's birthday gift (party is Saturday). On my mind: the HOA letter, car is making a noise, haven't called mom in a week.`,
        output:
          `Your top 3 today:\n1. Order Jen's gift before the 10am call, so it arrives by Saturday.\n2. Call mom at lunch, even for 10 minutes.\n3. Book a time to get the car looked at (just book it today; the visit can be later this week).\n\nLet go of today: the HOA letter. Put it on Thursday's list unless it has a deadline this week.`,
        verdict: 'good',
        review: [
          'Short, ordered and realistic around the fixed 10am call and 3:15 pickup.',
          `"Unless it has a deadline this week" is a good hedge. Glance at the HOA letter's date before setting it aside.`,
        ],
      },
      checkWork: [
        'If the check-in starts feeling like a chore, shorten it. Two minutes a day beats twenty once a week.',
        'Every few weeks, review what your assistant has saved about you in its memory settings and delete anything out of date.',
      ],
      privacy: 'Saved projects and memories build up over time. Review them now and then and remove anything sensitive you no longer need there.',
      tryIt: 'Create your "My AI prompts" note with three prompts from this track, and do the morning check-in tomorrow.',
      goDeeper: { href: '/concepts/memory', label: 'How AI remembers you: memory' },
    },
  ],
};
