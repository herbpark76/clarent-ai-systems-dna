import type { GuideTrack } from './types';

/**
 * Track 1: Organize your life with AI.
 * App and phone steps were checked against current versions in December 2026.
 * Menus move often: re-check a lesson's tool steps before changing it.
 */
export const ORGANIZE_YOUR_LIFE: GuideTrack = {
  slug: 'organize-your-life',
  title: 'Organize your life with AI',
  tagline: 'Photos, email, documents and to-dos, sorted.',
  description:
    'Ten short lessons that use the AI you already have, on your phone and in your email, to get your stuff in order. No technical background needed. Lessons 1 to 3 are the best place to start if you have never really used AI.',
  lessons: [
    // ── 1 ────────────────────────────────────────────────────────────
    {
      slug: 'pick-your-assistant',
      title: 'Pick your assistant and set it up',
      win: 'You will have one AI assistant set up on your phone and computer, and it will already know a little about you.',
      minutes: 10,
      youNeed: ['Your phone or computer', 'An email address to sign up with'],
      why:
        'There are four big general assistants: ChatGPT, Claude, Gemini and Copilot. They are more alike than different, and all four have a free plan that is enough to start. The best one is usually the one that fits the apps you already use.',
      steps: [
        {
          title: 'Choose one',
          body:
            'Use Gmail, Google Photos or an Android phone? Start with Gemini. Use Outlook, Word or Excel? Start with Copilot. Want the best general writing and thinking partner? Try ChatGPT or Claude. You can switch later, so don\'t overthink it.',
        },
        {
          title: 'Install it in two places',
          body:
            'Get the app on your phone from the App Store or Google Play, and bookmark the website on your computer (chatgpt.com, claude.ai, gemini.google.com or copilot.com). Sign in with the same account on both so your chats follow you.',
        },
        {
          title: 'Start free',
          body:
            'Use the free plan for at least two weeks. Upgrade only when you keep hitting the daily limit or need a feature the free plan doesn\'t have.',
        },
        {
          title: 'Tell it about you',
          body:
            'Every assistant has a place to save a few lines about yourself, so you don\'t have to repeat them in every chat. Use the steps below for your assistant, then paste in the first prompt on this page.',
        },
      ],
      toolSections: [
        {
          kind: 'assistant',
          title: 'Where to save your "about me"',
          steps: {
            chatgpt: [
              'Open Settings, then Personalization.',
              'Fill in the custom instructions: what ChatGPT should know about you and how you want it to answer.',
              'Leave Memory on if you want ChatGPT to remember useful details between chats. You can review or delete memories in the same place.',
            ],
            claude: [
              'Open Settings and find the personal preferences box ("What personal preferences should Claude consider in responses?").',
              'Paste in a few lines about you and how you like answers.',
              'Under Settings, Memory, choose whether Claude can remember things from past chats. You can see and edit what it remembers there.',
            ],
            gemini: [
              'Open Settings, then Personal context.',
              'Add your details under Instructions for Gemini (called Saved info in some countries).',
              'In the same area, choose whether Gemini can use your past chats to personalize answers.',
            ],
            copilot: [
              'Open Settings, then Personalization, and make sure memory is on.',
              'Then just tell Copilot in a chat: "Remember that…" followed by your details.',
              'Ask "What do you know about me?" any time to check what it saved.',
            ],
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
        note: 'Prices change often. Check the provider\'s pricing page before you pay.',
      },
      prompts: [
        {
          label: 'Your "about me" (fill in the brackets, then save it in settings)',
          text:
            'I\'m [first name]. I live in [city] and work as [job or "retired"]. My household: [who lives with you]. I use [iPhone/Android], [Gmail/Outlook] and [any other key apps]. I\'m new to AI, so explain things simply and skip the jargon. Keep answers short unless I ask for detail. When you\'re not sure about something, say so.',
        },
        {
          label: 'First chat: get a feel for it',
          text:
            'I just started using you. Based on what you know about me, suggest five small, practical things you could help me with this week. For each one, tell me exactly what to type.',
        },
      ],
      checkWork: [
        'AI assistants sound confident even when they are wrong. Treat answers as a smart first draft, not the final word.',
        'For anything about money, health or the law, ask it for its sources, then open them.',
      ],
      privacy:
        'Your "about me" should help, not expose you. First name, city and the apps you use are fine. Skip your full address, birthday, account numbers and anything about your health you wouldn\'t tell a stranger.',
      tryIt: 'Save your "about me" in your assistant\'s settings, then run the "first chat" prompt and pick one of its five ideas to try today.',
      goDeeper: { href: '/concepts/llms', label: 'How AI assistants work: large language models' },
    },

    // ── 2 ────────────────────────────────────────────────────────────
    {
      slug: 'how-to-ask',
      title: 'How to ask for what you want',
      win: 'You will be able to turn a vague request into one that gets a useful answer the first time.',
      minutes: 8,
      youNeed: ['Your AI assistant'],
      why:
        'Most bad AI answers come from short, vague requests. The assistant doesn\'t know your situation, so it guesses. A good request takes 30 seconds longer and saves you five rounds of "no, not that."',
      steps: [
        {
          title: '1. Goal: say what you want done',
          body: 'Not "packing list" but "a packing list for a 4-day beach trip with two kids."',
        },
        {
          title: '2. Context: give the details only you know',
          body: 'Budget, deadline, who it\'s for, what you already tried, what you don\'t want. The more specific, the better.',
        },
        {
          title: '3. Format: say what the answer should look like',
          body: 'A checklist, a table, a short email, three options to choose from, "under 100 words."',
        },
        {
          title: '4. Check: ask it to show its work',
          body: 'End with "ask me questions if anything is unclear" or "tell me what you\'re unsure about." This one line catches a lot of mistakes.',
        },
        {
          title: 'Then keep talking',
          body:
            'The first answer is a starting point. Reply like you would to a helpful person: "shorter," "more casual," "drop option 2," "what if the budget is $500?"',
        },
      ],
      prompts: [
        {
          label: 'Before (vague)',
          text: 'Help me plan meals.',
        },
        {
          label: 'After (goal, context, format, check)',
          text:
            'Plan five weeknight dinners for a family of four. Two kids, 8 and 11, are picky about vegetables. Each dinner should take 30 minutes or less, and we have about $120 for the week. Give me a table with the meal, cooking time and main ingredients, then one combined grocery list grouped by store aisle. Ask me any questions first if you need to.',
        },
        {
          label: 'Fill-in-the-blanks version for any task',
          text:
            'I need [what you want]. It\'s for [who/what situation]. Important details: [budget, deadline, preferences, things to avoid]. Please give me [format: list / table / short email / 3 options]. If anything is unclear, ask me before you start.',
        },
      ],
      checkWork: [
        'If the answer ignores one of your details, point it out ("you forgot the $120 budget"). Don\'t start over.',
        'If you get the same generic answer twice, add more context rather than repeating the question.',
      ],
      privacy: 'Context means details about the task, not your personal identifiers. "Family of four" is helpful; names, birthdays and addresses are not needed.',
      tryIt: 'Take something on your to-do list this week and ask for help with it using the fill-in-the-blanks prompt.',
      goDeeper: { href: '/concepts/prompt-engineering', label: 'Why wording matters: prompt engineering' },
    },

    // ── 3 ────────────────────────────────────────────────────────────
    {
      slug: 'what-not-to-share',
      title: 'What never to paste into AI',
      win: 'You will know what is safe to share, and your assistant\'s privacy settings will be the way you want them.',
      minutes: 7,
      youNeed: ['Your AI assistant'],
      why:
        'Your chats are stored by the company that runs the assistant, and on free and personal plans they may be used to train future AI unless you turn that off. That\'s fine for meal plans. It\'s not fine for your bank details.',
      steps: [
        {
          title: 'Never share',
          body:
            'Passwords and one-time codes. Full card, bank or account numbers. Social Security or passport numbers. Anything an employer told you is confidential. Other people\'s private information without their OK.',
        },
        {
          title: 'Share with care',
          body:
            'Medical results, legal documents and financial statements can be really useful to have explained. Before you upload them, black out names, account numbers and addresses, or copy in only the part you need help with.',
        },
        {
          title: 'Use a temporary or incognito chat for one-off sensitive questions',
          body: 'ChatGPT and Gemini call it Temporary Chat; Claude calls it incognito. These chats aren\'t saved to your history or used for training.',
        },
        {
          title: 'Turn off training on your chats',
          body: 'This is a personal choice. Turning it off doesn\'t change how well the assistant works for you. Steps for your assistant are below.',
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
              'Your chat history stays; new chats just won\'t be used for training.',
            ],
            claude: [
              'Open Settings, then Privacy.',
              'Turn off "Help improve Claude."',
              'Incognito chats are never used for training, even when this is on.',
            ],
            gemini: [
              'Open Settings and choose Gemini History (at the bottom of the list).',
              'Under "Help train generative AI models with," turn off "Chat content including text & attachments."',
              'You can keep your chat history on while training is off. This option was new in late 2026, so if you don\'t see it yet, turn off Keep Activity under Activity instead.',
            ],
            copilot: [
              'Open Settings and look under Privacy for the model training option for your conversations.',
              'Turn it off. Microsoft says opting out excludes future conversations.',
              'Under Personalization you can also review or delete what Copilot remembers.',
            ],
          },
        },
      ],
      prompts: [
        {
          label: 'Safe way to get a document explained',
          text:
            'I\'m going to paste part of a letter from my insurance company. I\'ve removed my name and policy number. Explain in plain English what it says, what they\'re asking me to do, and any deadline.',
        },
        {
          label: 'Check before you share',
          text: 'Before I paste this in: what kinds of personal information should I remove from a [type of document] first?',
        },
      ],
      checkWork: [
        'Assistants that connect to your email, calendar or files can see what\'s in them. Only connect the ones you actually need.',
        'If a website, email or app asks you to paste a password or code into an AI tool, it is a scam.',
      ],
      privacy: 'Rule of thumb: if you wouldn\'t read it out loud on a crowded train, don\'t paste it into an AI chat as-is.',
      tryIt: 'Turn off training in your assistant (or decide to leave it on), and start one temporary or incognito chat so you know where it is.',
      goDeeper: { href: '/concepts/security', label: 'How AI systems are kept safe: security' },
    },

    // ── 4 ────────────────────────────────────────────────────────────
    {
      slug: 'tame-your-inbox',
      stepsTitle: 'Make it a habit',
      stepsAfterTools: true,
      title: 'Tame your inbox',
      win: 'You will get long email threads summarized, replies drafted for you to edit, and a simple routine that keeps your inbox under control.',
      minutes: 12,
      youNeed: ['Gmail or Outlook', 'Your AI assistant (optional)'],
      why:
        'Gmail and Outlook now have AI built in that can summarize threads and draft replies. Most people never notice it. Ten minutes of setup can save you a lot of reading every week.',
      toolSections: [
        {
          kind: 'email',
          title: 'Summaries and drafts in your email app',
          steps: {
            gmail: [
              'Open a long email thread. In the US, Gmail shows an AI Overview summary at the top on personal accounts (web, iPhone and Android).',
              'To write or reply, open a draft and choose Help me write (the pencil with a sparkle). Type what you want to say in a few words; it drafts the email for you to edit.',
              'Suggested replies at the bottom of an email give you one-tap answers for simple messages.',
              'Google AI Plus and higher plans add an AI Inbox that pulls out to-dos like bills and appointments.',
            ],
            outlook: [
              'Copilot in Outlook needs a Microsoft 365 Personal, Family or Premium plan, and an Outlook.com, Hotmail, Live or MSN address. (Gmail or Yahoo accounts added to Outlook don\'t get Copilot.)',
              'Open a long thread and select Summary by Copilot (or Summarize) at the top.',
              'To reply, start a reply, select the Copilot icon and choose Draft with Copilot. Say what you want in a few words, then edit the draft.',
              'No Copilot? Copy the email into any free assistant using the prompts below.',
            ],
          },
        },
      ],
      steps: [
        {
          title: 'A 10-minute daily routine',
          body:
            'Once a day: summarize anything long, reply to what takes under two minutes (let AI draft it), turn the rest into to-dos, and archive. Unsubscribe from one newsletter you never read.',
        },
        {
          title: 'Let AI write your filters',
          body:
            'Describe the mess ("receipts, school emails and newsletters all mixed in") and ask your assistant to tell you exactly which filters or rules to create in Gmail or Outlook. Then create them yourself.',
        },
      ],
      prompts: [
        {
          label: 'Summarize a pasted email',
          text: 'Summarize this email in 3 bullet points. Then tell me: does it need a reply from me, by when, and what exactly are they asking for?\n\n[paste email]',
        },
        {
          label: 'Draft a reply in your voice',
          text: 'Draft a short, friendly reply to this email. I want to say [yes / no / ask for more time until Friday]. Keep it under 80 words and don\'t sound stiff.\n\n[paste email]',
        },
        {
          label: 'Design your folders and filters',
          text:
            'I use [Gmail/Outlook]. My inbox is full of [describe: receipts, newsletters, kids\' school emails, work notifications…]. Suggest a simple set of 4 to 6 labels or folders and the exact filter or rule to create for each one, step by step.',
        },
      ],
      checkWork: [
        'Summaries can miss a detail buried in the middle, like a date or a dollar amount. For anything important, skim the original.',
        'Read every AI draft before you hit send. It may invent a detail or promise something you didn\'t mean.',
      ],
      privacy: 'Built-in tools in Gmail and Outlook keep your email with the provider you already use. When pasting into a separate assistant, remove account numbers and other people\'s private details first.',
      tryIt: 'Find the longest thread in your inbox and get it summarized, then let AI draft one reply you\'ve been putting off.',
      goDeeper: { href: '/concepts/context-windows', label: 'How much AI can read at once: context windows' },
    },

    // ── 5 ────────────────────────────────────────────────────────────
    {
      slug: 'find-any-photo',
      stepsTitle: 'Before you start',
      title: 'Find any photo on your phone',
      win: 'You will find photos by describing them, have people and pets named, and clear out duplicates.',
      minutes: 10,
      youNeed: ['Your phone with its photo library'],
      why:
        'Your phone already uses AI to understand what is in your photos: people, pets, places, objects and even the text in a picture. Searching by description is much faster than scrolling, and naming people makes it work better.',
      toolSections: [
        {
          kind: 'phone',
          title: 'Search, name and tidy',
          steps: {
            iphone: [
              'Open Photos and tap Search. Describe what you want: "Sophie at the beach," "receipt from Home Depot," "birthday cake 2024," "whiteboard."',
              'On iPhone 15 Pro, any iPhone 16 or later with Apple Intelligence turned on, you can type full sentences. Older iPhones still search by people, places, things and the text in photos.',
              'Name the people and pets Photos has found (Collections, People & Pets). Search gets much better once faces have names.',
              'Go to Collections, Utilities, Duplicates and merge the copies. Utilities also groups receipts, screenshots and other clutter you can delete in batches.',
            ],
            android: [
              'Most Android phones use Google Photos (it also works on iPhone). Tap Search, or the Ask button at the bottom if you have it, and describe what you want.',
              'Ask Photos lets you ask full questions, like "where did we camp last time we went to Yosemite?" It needs a personal Google account and is rolling out by country and language. If you don\'t have it, regular Search still understands descriptions.',
              'Name faces under People & pets in Collections so you can search by name.',
              'Use Free up space in Google Photos settings to remove phone copies of photos that are already backed up.',
            ],
          },
        },
      ],
      steps: [
        {
          title: 'Get photos off your phone safely',
          body:
            'Make sure iCloud Photos or Google Photos backup is on before deleting anything. A full phone is not a backup.',
        },
      ],
      prompts: [
        {
          label: 'Plan a cleanup (ask your assistant)',
          text:
            'I have about [number] photos on my [iPhone/Android] and can\'t find anything. Give me a simple 3-step weekend plan to clean up and organize them, using only built-in tools. Include what to back up first.',
        },
        {
          label: 'Turn a photo into text',
          text: '[Attach a photo of a recipe, sign, or handwritten note] Type out the text in this photo exactly, then tidy it into a clean list.',
        },
      ],
      checkWork: [
        'Search can miss photos or show near-matches. If something important is missing, try a different word (a place or date instead of a description).',
        'Duplicate tools are good but not perfect. Glance at each group before merging photos you care about.',
      ],
      privacy:
        'Apple does much of its photo analysis on the phone itself. Google processes photos in its cloud and says it doesn\'t use your photos for ads. Either way, use the Hidden album or a locked folder for anything private, like ID cards.',
      tryIt: 'Name your three most-photographed people or pets, then search for one specific memory by describing it.',
      goDeeper: { href: '/concepts/embeddings', label: 'How AI searches by meaning: embeddings' },
    },

    // ── 6 ────────────────────────────────────────────────────────────
    {
      slug: 'brain-dump-to-weekly-plan',
      title: 'From brain dump to weekly plan',
      win: 'You will turn the jumble of things in your head into a realistic plan for the week, with time blocked on your calendar.',
      minutes: 10,
      youNeed: ['Your AI assistant', 'Your calendar'],
      why:
        'AI is very good at taking a messy list and making it tidy: grouping, putting things in order and spotting what\'s unrealistic. You stay in charge of what matters; it does the sorting.',
      steps: [
        {
          title: 'Dump everything',
          body:
            'Type, or use voice mode and just talk, for two minutes: everything on your mind, big and small. Don\'t organize it. Spelling doesn\'t matter.',
        },
        {
          title: 'Let AI sort it',
          body: 'Use the first prompt below. Tell it what your week actually looks like, including work hours and fixed commitments.',
        },
        {
          title: 'Push back',
          body: 'If the plan is too packed, say so: "that\'s too much for Tuesday" or "move errands to Saturday." Ask what can be dropped or delegated.',
        },
        {
          title: 'Put it on the calendar',
          body:
            'Copy the top items into your calendar as time blocks. A to-do with a time slot is much more likely to happen than one on a list.',
        },
      ],
      prompts: [
        {
          label: 'Brain dump to plan',
          text:
            'Here\'s everything on my mind, in no order:\n[paste or dictate your list]\n\nMy week: I work [hours], and I have these fixed commitments: [list]. Sort my list into: must do this week, should do, can wait, and can delegate or drop. Then make a realistic day-by-day plan for the must-dos, with no more than 3 tasks per day. Flag anything that looks like it needs to be broken into smaller steps.',
        },
        {
          label: 'Break down a big task',
          text: 'Break "[big task, e.g. clean out the garage]" into steps that each take 30 minutes or less, in the right order. Tell me what to buy or prepare first.',
        },
        {
          label: 'Sunday reset (save this one)',
          text:
            'It\'s my weekly reset. Here\'s what I got done last week: [list]. Here\'s what didn\'t happen: [list]. Here\'s what\'s new: [list]. Help me plan next week, and point out anything I keep putting off.',
        },
      ],
      checkWork: [
        'AI doesn\'t know how long things really take you. If the plan looks too neat, it probably is.',
        'Make sure every deadline it lists matches the real one. It can shift dates when it reorganizes.',
      ],
      privacy: 'A to-do list is usually fine to share. Leave out other people\'s private matters, like a friend\'s health or a coworker\'s situation.',
      tryIt: 'Do a two-minute brain dump right now and turn it into tomorrow\'s plan.',
      goDeeper: { href: '/concepts/planning', label: 'How AI breaks work into steps: planning' },
    },

    // ── 7 ────────────────────────────────────────────────────────────
    {
      slug: 'documents-in-order',
      stepsTitle: 'Keep it organized',
      stepsAfterTools: true,
      title: 'Get your documents in order',
      win: 'Your receipts, warranties and important papers will be scanned, clearly named, and easy to find and understand.',
      minutes: 12,
      youNeed: ['Your phone', 'A pile of papers', 'Cloud storage (iCloud Drive, Google Drive, OneDrive or Dropbox)'],
      why:
        'Your phone is already a good scanner. Add AI and every document becomes searchable and explainable: "when does the dishwasher warranty end?" becomes a 10-second question.',
      toolSections: [
        {
          kind: 'phone',
          title: 'Scan a document',
          steps: {
            iphone: [
              'Open the Files app, go to the folder you want, tap the three dots (More) and choose Scan Documents. (You can also scan from inside a note in the Notes app.)',
              'Hold the phone over the page; it captures it automatically. Add more pages, then tap Save.',
              'The scan is saved as a PDF, and the text in it becomes searchable.',
            ],
            android: [
              'Open the Google Drive app, tap the plus (+) button and choose Scan (on some versions, tap the camera button).',
              'Capture each page, then save. Drive stores it as a PDF in the folder you pick.',
              'Drive search can find the text inside your scans.',
            ],
          },
        },
      ],
      steps: [
        {
          title: 'Use one simple folder setup',
          body: 'For example: Home, Car, Health, Money, Taxes 2026, Warranties and manuals. Fewer folders are easier to keep up.',
        },
        {
          title: 'Name files the same way every time',
          body: 'Date first, then what it is: "2026-11-03 Dishwasher receipt Lowe\'s.pdf". Your assistant can suggest names if you upload a batch.',
        },
        {
          title: 'Ask questions about a document',
          body:
            'Upload a PDF or a photo of it to your assistant and ask what it means. Remove or cover account numbers first.',
        },
      ],
      prompts: [
        {
          label: 'Explain a document',
          text:
            '[Attach the document] Explain this in plain English. What is it, what do I need to do, by when, and what would happen if I ignore it? List any amounts or dates exactly as they appear.',
        },
        {
          label: 'Name and file a batch',
          text:
            '[Attach several scans] For each document, suggest a file name in the format "YYYY-MM-DD What it is Company" and which of these folders it belongs in: Home, Car, Health, Money, Taxes, Warranties. Put it in a table.',
        },
        {
          label: 'Build a warranty and renewal list',
          text:
            'From these receipts and warranty cards, make a table with the item, where I bought it, purchase date, warranty end date and what I need to keep (receipt, box, registration). Sort by the soonest end date.',
        },
      ],
      checkWork: [
        'AI can misread numbers on blurry scans. Check every date and dollar amount against the original before relying on it.',
        'For legal or tax documents, use the explanation to understand them, then confirm anything important with the sender or a professional.',
      ],
      privacy:
        'Keep originals of IDs, tax returns and statements in your own storage. If you upload them to an AI assistant, cover account and ID numbers first, and consider a temporary chat.',
      tryIt: 'Scan three papers from your kitchen counter, name them with the date-first pattern, and ask your assistant to explain the most confusing one.',
      goDeeper: { href: '/concepts/rag', label: 'How AI answers from your own documents: RAG' },
    },

    // ── 8 ────────────────────────────────────────────────────────────
    {
      slug: 'meeting-notes',
      stepsTitle: 'Before you record',
      title: 'Never take meeting notes again',
      win: 'You will get calls and meetings turned into a short summary with action items, with everyone\'s consent.',
      minutes: 10,
      youNeed: ['Your phone or your video-call app'],
      why:
        'Doctor visits, contractor calls, school meetings, work calls: it\'s hard to listen and write at the same time. Recording plus an AI summary lets you pay attention and still have everything in writing.',
      steps: [
        {
          title: 'Always ask first',
          body:
            'Tell everyone you\'re recording and why. In many US states recording a call needs everyone\'s permission, and it\'s simply the right thing to do.',
        },
      ],
      toolSections: [
        {
          kind: 'phone',
          title: 'Phone calls and in-person conversations',
          steps: {
            iphone: [
              'During a call, tap the record button on the call screen (iOS 18.1 or later). Everyone on the call hears that it\'s being recorded.',
              'Afterwards, open Notes, then the Call Recordings folder. Tap the recording to see the transcript.',
              'With Apple Intelligence (iPhone 15 Pro or later), tap Summary for a short recap.',
              'For in-person meetings, start a note in Notes, add an audio recording, and get the transcript the same way.',
            ],
            android: [
              'Pixel phones have a Recorder app that transcribes as you record. Many other Android phones have a voice recorder with transcription too.',
              'Copy the transcript into your AI assistant and use the summary prompt below.',
              'For phone calls, check your phone\'s call settings for built-in recording; it isn\'t available on every phone or in every country.',
            ],
          },
        },
      ],
      table: {
        caption: 'Built-in notes in video-call apps (December 2026)',
        headers: ['App', 'Feature', 'Who has it'],
        rows: [
          ['Google Meet', 'Take notes for me', 'Google AI Pro and Ultra subscribers, and many work Google accounts'],
          ['Zoom', 'AI Companion meeting summary', 'Paid Zoom plans (not the free plan)'],
          ['Microsoft Teams', 'Copilot recap', 'Work accounts with Microsoft 365 Copilot'],
        ],
        note: 'No built-in option? Record with your phone (with permission) and paste the transcript into your assistant.',
      },
      prompts: [
        {
          label: 'Turn a transcript into notes',
          text:
            'Here\'s a transcript of a [doctor appointment / contractor call / work meeting]. Give me: a 3-sentence summary, every decision that was made, a list of action items with who does what and by when, and any questions that were left open.\n\n[paste transcript]',
        },
        {
          label: 'Prepare before an important call',
          text: 'I have a [type of meeting] with [who] about [topic]. Help me write the 5 most important questions to ask and what a good answer would sound like.',
        },
      ],
      checkWork: [
        'Transcripts get names, numbers and medical or technical terms wrong. Check them against the recording before acting.',
        'Summaries can sound more certain than the conversation was. If someone said "probably Tuesday," make sure the notes don\'t say "Tuesday."',
      ],
      privacy:
        'Recordings of medical, legal or money conversations are sensitive. Keep them on your phone or in your own storage, and only paste the parts you need into an assistant.',
      tryIt: 'Record your next voice memo or call (with permission) and turn it into action items with the transcript prompt.',
      goDeeper: { href: '/concepts/tokens', label: 'How AI reads long text: tokens' },
    },

    // ── 9 ────────────────────────────────────────────────────────────
    {
      slug: 'household-admin',
      title: 'Household admin on autopilot',
      win: 'You will use AI to understand bills, compare options, fill in forms faster and keep track of appointments and renewals.',
      minutes: 10,
      youNeed: ['Your AI assistant', 'A bill, quote or form you\'re dealing with'],
      why:
        'Household admin is mostly reading, comparing and writing: exactly what AI is good at. It won\'t make the decisions for you, but it can turn an hour of confusion into ten minutes.',
      steps: [
        {
          title: 'Understand a bill',
          body: 'Paste or photograph a bill (account number covered) and ask what each charge is and whether anything looks unusual.',
        },
        {
          title: 'Compare quotes',
          body:
            'Contractors, insurance, phone plans: give AI the quotes and ask for a side-by-side table. Then ask what\'s missing from each and what to ask before choosing.',
        },
        {
          title: 'Fill forms faster',
          body:
            'Paste the questions from a form and ask for draft answers based on what you tell it. You copy the answers into the real form yourself.',
        },
        {
          title: 'Keep one running list',
          body:
            'Keep a list of renewals and appointments (car registration, insurance, check-ups, subscriptions) in one note. Ask AI to sort it by date each month.',
        },
      ],
      prompts: [
        {
          label: 'Explain a bill',
          text:
            '[Attach or paste the bill, with account numbers removed] Explain each charge in plain English. Is anything unusual compared to a normal [utility/phone/medical] bill? What questions should I ask the company?',
        },
        {
          label: 'Compare quotes',
          text:
            'Here are [number] quotes for [job]. Make a side-by-side table: price, what\'s included, what\'s not, timeline, warranty. Then list what\'s unclear in each quote and the questions I should ask before deciding.\n\n[paste quotes]',
        },
        {
          label: 'Write the hard message',
          text:
            'Help me write a polite but firm message to [company] about [problem: wrong charge, late repair, cancellation]. Here\'s what happened: [details]. I want [outcome]. Keep it under 150 words.',
        },
      ],
      checkWork: [
        'AI doesn\'t know your local prices, your contract terms or the company\'s rules. Use its comparison to ask better questions, not as the final answer.',
        'Double-check any math it does on bills or quotes; ask it to show the calculation.',
      ],
      privacy:
        'Cover account numbers, policy numbers and your address before uploading bills. Never let an AI tool enter payment details for you.',
      tryIt: 'Pick one bill or quote you\'ve been meaning to look at and get it explained.',
      goDeeper: { href: '/concepts/evaluation', label: 'How to tell if AI got it right: evaluation' },
    },

    // ── 10 ───────────────────────────────────────────────────────────
    {
      slug: 'daily-routine',
      title: 'Build your 5-minute daily routine',
      win: 'You will have a short daily AI habit and a saved set of go-to prompts, so using AI becomes automatic.',
      minutes: 8,
      youNeed: ['Your AI assistant', 'A notes app'],
      why:
        'The people who get the most from AI aren\'t experts. They just use it a little every day, for real things. A small routine and a handful of saved prompts gets you there.',
      steps: [
        {
          title: 'Save your best prompts',
          body:
            'Make a note called "My AI prompts" and paste in the ones from this track that worked for you. Add your own as you go.',
        },
        {
          title: 'Use your assistant\'s saved setups',
          body:
            'ChatGPT and Claude have Projects; Gemini has Gems. They keep instructions and files for a topic, like "Household" or "Health appointments," so you don\'t repeat yourself.',
        },
        {
          title: 'Pick a trigger',
          body: 'Attach the habit to something you already do: morning coffee, lunch, or the evening before bed.',
        },
        {
          title: 'Try voice',
          body: 'All four assistants have a voice mode. Talking through your day while you walk or drive is often easier than typing.',
        },
      ],
      prompts: [
        {
          label: 'Morning check-in (5 minutes)',
          text:
            'Morning check-in. Today I have: [meetings, errands, deadlines]. On my mind: [anything]. Help me pick the 3 things that matter most today, suggest an order, and tell me one thing I could let go of.',
        },
        {
          label: 'Evening wrap-up',
          text: 'End of day. I finished: [list]. Didn\'t get to: [list]. Anything I should move to tomorrow, and what\'s the first thing I should do in the morning?',
        },
        {
          label: 'Find your next use',
          text:
            'Based on what you know about me, what\'s one task I do every week that you could help with that I probably haven\'t thought of? Give me the exact prompt to use.',
        },
      ],
      checkWork: [
        'If the daily check-in starts feeling like a chore, shorten it. Two minutes a day beats twenty minutes once.',
        'Every few weeks, review what your assistant has saved about you in its memory settings and delete anything out of date.',
      ],
      privacy: 'Saved projects and memories build up over time. Review them occasionally and remove anything sensitive you no longer need there.',
      tryIt: 'Create your "My AI prompts" note with three prompts from this track, and do the morning check-in tomorrow.',
      goDeeper: { href: '/concepts/memory', label: 'How AI remembers you: memory' },
    },
  ],
};
