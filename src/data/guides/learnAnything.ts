import type { GuideTrack } from './types';

/**
 * Track: Learn anything. Checked December 2026.
 */
export const LEARN_ANYTHING: GuideTrack = {
  slug: 'learn-anything',
  title: 'Learn anything with AI',
  tagline: 'A patient tutor for any subject, if you use it right.',
  checked: 'December 2026',
  description:
    `Short lessons on using AI to actually learn: as a tutor that quizzes you, a conversation partner for a new language, a planner for a new skill, a guide through hard reading, a fact-checking habit, and a way to find out what something is from a photo. The trick is making AI make you think, instead of thinking for you.`,
  lessons: [
    {
      slug: 'ai-as-a-tutor',
      title: 'Use AI as a tutor, not an answer machine',
      win: `You'll set up your assistant to teach you a topic step by step and quiz you, so it sticks.`,
      minutes: 10,
      youNeed: ['Your AI assistant', 'Something you want to understand'],
      why:
        `If AI just gives you the answer, you'll forget it by tomorrow. Learning sticks when you have to explain, recall and get things wrong. All four assistants can act as a tutor that asks you questions. ChatGPT and Gemini have a built-in study mode, and Claude has a Learning skill you can add.`,
      toolSections: [
        {
          kind: 'assistant',
          title: 'Turn on tutor mode',
          steps: {
            chatgpt: [
              'Start a new chat, type @study at the start of your message, and select Study from the suggestions. You can also tap or click + and search for Study.',
              'Tell it what you want to learn, why, and what you already know.',
              'It will ask you questions instead of giving full answers. If it starts lecturing, say "quiz me instead."',
            ],
            claude: [
              'Add the Learning skill: open Customize, then Skills, select +, choose Browse skills, search for "Learning" and install it.',
              'Turn it on in your chat, then tell Claude what you want to learn and what you already know. It guides you with questions instead of handing over the answer.',
              'If you\'d rather not use skills, start your chat with the tutor prompt on this page instead.',
            ],
            gemini: [
              'On a computer, click Add files in the message box, then More tools, then Guided Learning. In the phone app, tap Add files, then Guided Learning at the bottom.',
              'Tell it what you want to learn. It works through the topic with you step by step instead of handing over the answer.',
            ],
            copilot: [
              'Start your chat with the tutor prompt on this page.',
              'Ask for one question at a time, and for feedback after each answer.',
            ],
          },
          requires: {
            gemini: 'You must be signed in. Google is still releasing this in the phone app; if it is missing there, use gemini.google.com.',
          },
          help: {
            chatgpt: { label: 'OpenAI: Using study mode in ChatGPT', url: 'https://help.openai.com/en/articles/11780217-using-study-mode-in-chatgpt' },
            gemini: { label: 'Google: Use learning tools in Gemini Apps', url: 'https://support.google.com/gemini/answer/16448384' },
            claude: { label: 'Claude: Styles are moving to skills (the Learning skill)', url: 'https://support.claude.com/en/articles/10181068-configure-and-use-styles' },
          },
          notFound: {
            chatgpt: 'On the web you can also open chatgpt.com/studymode. Study mode works in regular and temporary chats, not in projects or custom GPTs.',
            gemini: 'If you don\'t see Guided Learning, use the tutor prompt instead.',
            claude: 'Claude is moving its response styles to skills. Until that change reaches your account, Learning may still be in the styles menu instead. Can\'t find either? The tutor prompt gives you the same style anywhere.',
          },
          checked: { chatgpt: 'December 14, 2026', gemini: 'December 15, 2026' },
        },
      ],
      prompts: [
        {
          label: 'Tutor prompt (any assistant)',
          text: `I want to learn [topic]. I already know [what you know], and I want to be able to [goal]. Teach me in small steps. After each step, ask me one question and wait for my answer before moving on. Don't give me the answer if I get it wrong; give me a hint.`,
        },
        {
          label: 'Explain it back',
          text: `I'm going to explain [concept] in my own words. Tell me what I got right, what I got wrong, and what I left out.\n\nMy explanation: [your explanation]`,
        },
      ],
      example: {
        setup: `Sam wants to finally understand how interest on a mortgage works.`,
        input: `Teach me how mortgage interest works, step by step. Ask me one question after each step and wait.`,
        output:
          `Step 1: Each month, part of your payment goes to interest and part pays down the loan itself (the principal). Interest is charged on what you still owe.\n\nQuick question: early in a 30-year mortgage, do you think more of your payment goes to interest or to principal? Why?`,
        verdict: 'good',
        review: [
          `It taught one small idea and then made Sam think. That question is the whole point of tutor mode.`,
          `If you answer and it just moves on, ask "was I right, and why?" Feedback is where the learning happens.`,
        ],
      },
      checkWork: [
        `Tutors can be wrong too. For anything you'll rely on, check key facts in a textbook or official source.`,
        `If it gives you the answer straight away, remind it to quiz you first.`,
      ],
      privacy: `Learning topics are low-risk. If you upload class or work materials, check you're allowed to share them.`,
      tryIt: `Pick one thing you've always meant to understand and do 10 minutes in tutor mode.`,
      sources: [
        { label: 'OpenAI: Using study mode in ChatGPT', url: 'https://help.openai.com/en/articles/11780217-using-study-mode-in-chatgpt' },
        { label: 'Google: Use learning tools in Gemini Apps', url: 'https://support.google.com/gemini/answer/16448384' },
        { label: 'Claude: Styles are moving to skills (the Learning skill)', url: 'https://support.claude.com/en/articles/10181068-configure-and-use-styles' },
        { label: 'Anthropic: Introducing Claude for Education (learning mode)', url: 'https://www.anthropic.com/news/introducing-claude-for-education' },
      ],
      goDeeper: { href: '/concepts/prompt-engineering', label: 'How instructions change AI behavior: prompt engineering' },
    },
    {
      slug: 'quiz-yourself',
      title: 'Quiz yourself so it sticks',
      win: `You'll turn your own notes into short quizzes, come back to them over the following weeks so you remember what you studied, and catch the answers AI gets wrong.`,
      minutes: 10,
      youNeed: ['Your AI assistant', 'Notes, a chapter or a handout from something you’re learning'],
      why:
        `Reading your notes again feels productive. Answering questions about them from memory has better evidence behind it: a U.S. Department of Education practice guide on how people learn found strong evidence for using quizzes to bring key material back, and moderate evidence for spacing review out over weeks or months. AI is good at writing questions from material you give it and explaining why an answer is right. It can also write a question from outside your material or mark a wrong answer as right, so your notes or textbook settle any disagreement.`,
      steps: [
        { title: 'Give it your material', body: `Paste your notes or a section of the reading and ask for questions from that text only, with the line each answer comes from. That keeps the quiz on what you're actually learning and gives you a way to check the answer key.` },
        { title: 'Answer before you look', body: `Ask for one question at a time and answer from memory, typed or out loud in voice mode, before you see the answer. Guessing and then checking is the point.` },
        { title: 'Ask "why" and "how" questions too', body: `The same practice guide found strong evidence for questions that make you explain why or how something works. Ask for a few of those, not only fill-in-the-blank facts.` },
        { title: 'Come back after a gap', body: `The guide recommends reviewing key material again after a delay of several weeks to several months. Put two or three review dates on your calendar, and each time ask for a fresh quiz on the same notes, mixed with newer material.` },
        { title: 'Use your misses to decide what to study', body: `Keep a short list of the questions you got wrong and start the next session with those. The guide suggests using quizzes to find what you still need to learn (it rates the evidence for this as minimal).` },
        { title: 'Check the answer key', body: `If the assistant's answer and your notes disagree, the notes or the textbook win, or ask your teacher. Follow your school's or course's rules about using AI.` },
      ],
      prompts: [
        {
          label: 'Quiz from my notes',
          text: `Here are my notes on [topic]: [paste]. Write 8 questions using only these notes: 5 short-answer and 3 that ask me to explain why or how. Ask them one at a time and wait for my answer. After each one, tell me whether I'm right, quote the line from my notes that has the answer, and explain briefly. If my notes don't answer something, say so instead of answering from elsewhere.`,
        },
        {
          label: 'Review schedule',
          text: `I'm learning [topic] and have about [time] a week. Make a review plan for the next two months that brings each week's material back a few days later, again a couple of weeks later, and again after a month or more. Keep each session under [minutes] minutes, and start each one with the questions I got wrong last time.`,
        },
      ],
      example: {
        setup: `Priya is studying for a community-college biology quiz. Her notes and the assistant's answers are made up.`,
        evidence: [
          { label: 'Priya’s notes', text: `Mitochondria: release energy from food (cellular respiration).\nRibosomes: build proteins.\nChloroplasts: found in plant cells, not animal cells. Carry out photosynthesis.` },
        ],
        input: `Quiz me on my notes. [pastes the notes]`,
        output: `1. Which part of the cell builds proteins? Answer: mitochondria.\n2. Do animal cells have chloroplasts? Answer: yes, in small numbers.\n3. What do mitochondria do? Answer: release energy from food.`,
        verdict: 'fix',
        review: [
          `Answer 1 is wrong. Priya's notes say ribosomes build proteins.`,
          `Answer 2 contradicts the notes, which say chloroplasts are found in plant cells, not animal cells.`,
          `It printed the answers with the questions, so Priya never had to remember anything. Asking one question at a time, and answering first, is the part that helps.`,
        ],
        followUp: {
          input: `Use only my notes. Ask one question at a time, wait for my answer, and quote the line from my notes that has the answer.`,
          output: `Question 1: Which part of the cell builds proteins?\n\n[Priya answers: "ribosomes"]\n\nRight. Your notes: "Ribosomes: build proteins."\n\nQuestion 2: Why wouldn't you find chloroplasts in an animal cell? Use your notes to explain.`,
        },
      },
      sources: [
        { label: 'Institute of Education Sciences: Organizing instruction and study to improve student learning (practice guide)', url: 'https://ies.ed.gov/ncee/wwc/PracticeGuide/1' },
      ],
      checkWork: [
        'Check every answer key against your notes or textbook. If they disagree, the source wins.',
        'Watch for questions about things that aren’t in your material. Ask it to stick to what you pasted.',
        'Make sure you answer before you see the answer. A quiz with the answers showing is just re-reading.',
      ],
      privacy: `Course notes are usually fine to paste. Leave out classmates' names, grades, student ID numbers and anything your teacher shared privately.`,
      tryIt: `Take notes from something you learned this week, do the 8-question quiz, and put two review dates on your calendar: one next week and one a month from now.`,
      related: [
        { href: '/guides/learn-anything/ai-as-a-tutor', label: 'Use AI as a tutor, not an answer machine' },
        { href: '/guides/learn-anything/learning-plan', label: 'Make a plan to learn a new skill' },
        { href: '/guides/home-and-family/homework-helper-rules', label: 'Help kids learn with AI (without doing their homework)' },
        { href: '/guides/create/use-ai-honestly', label: 'Use AI-made content honestly' },
      ],
      goDeeper: { href: '/concepts/evaluation', label: 'How to tell if AI got it right: evaluation' },
    },
    {
      slug: 'practice-a-language',
      title: 'Practice a new language by talking',
      win: `You'll hold short spoken conversations in a new language and get gentle corrections.`,
      minutes: 10,
      youNeed: ['Your AI assistant\'s phone app (voice mode)'],
      why:
        `Apps teach vocabulary, but speaking is what most learners avoid. Voice mode gives you a patient partner who never gets bored. It's great for practice; for pronunciation details and grammar rules, a teacher or course is still the better guide.`,
      steps: [
        { title: 'Open voice mode', body: `All four assistants have a voice mode in their phone apps. In ChatGPT, Claude and Copilot, tap the Voice (sound-wave) button in the message box; a plain microphone next to it is usually dictation, which only types what you say. In Gemini, tap Live at the bottom of the screen. Copilot's voice can depend on your plan and region.` },
        { title: 'Set the level and the scene', body: `"I'm a beginner. Let's role-play ordering at a café in Spanish. Speak slowly and use simple words."` },
        { title: 'Ask for corrections at the end', body: `Constant corrections kill the flow. Ask for the top three mistakes after the conversation.` },
      ],
      prompts: [
        {
          label: 'Role-play (say this in voice mode)',
          text: `I'm a [beginner / intermediate] learner of [language]. Let's role-play [situation: ordering food, checking into a hotel, small talk with a neighbor]. Speak slowly, use simple words, and keep your turns short. At the end, tell me my 3 biggest mistakes and the correct way to say them.`,
        },
        {
          label: 'Daily 5 phrases',
          text: `Teach me 5 useful [language] phrases for [situation]. For each, give the phrase, a simple pronunciation guide and one example sentence. Then quiz me on them.`,
        },
      ],
      example: {
        setup: `Linda is learning Spanish before a trip and role-plays ordering at a café.`,
        input: `[Voice] I'm a beginner in Spanish. Role-play ordering at a café. Slow and simple. Corrections at the end.`,
        output:
          `[Assistant, in Spanish] ¡Hola! Bienvenida. ¿Qué quieres tomar?\n[Linda] Quiero un café con leche, por favor. Y... un tostada.\n[Assistant] ¡Claro! Un café con leche y una tostada. ¿Algo más?\n...\n[At the end] Your top mistake: "tostada" is feminine, so it's "una tostada," not "un tostada." Nice job using "por favor"!`,
        verdict: 'good',
        review: [
          `It kept the conversation going and saved corrections for the end, as asked.`,
          `The correction is right: "tostada" is feminine. Still, check grammar rules you plan to rely on in a dictionary or course; AI can occasionally "correct" something that was fine.`,
        ],
      },
      checkWork: [
        `Look up any correction that surprises you in a trusted dictionary.`,
        `AI voices can sound natural but don't always match how a region really speaks. Mix in real audio, like podcasts or shows.`,
      ],
      privacy: `Voice chats are generally kept as a written transcript in your chat history, like typed chats. Whether the audio itself is kept differs by assistant, so check your assistant's settings for voice recordings.`,
      tryIt: `Do one 5-minute role-play in a language you're learning, and write down the three corrections.`,
      sources: [
        { label: 'OpenAI: ChatGPT Voice', url: 'https://help.openai.com/en/articles/20001274-chatgpt-voice' },
        { label: 'Claude: Use voice mode', url: 'https://support.claude.com/en/articles/11101966-use-voice-mode' },
        { label: 'Google: Talk naturally with Gemini Live', url: 'https://support.google.com/gemini/answer/15274899' },
        { label: 'Microsoft: Using Copilot Voice', url: 'https://support.microsoft.com/en-gb/topic/using-copilot-voice-with-microsoft-copilot-efad42fc-d593-49c6-98bf-5ed94c881c32' },
      ],
      goDeeper: { href: '/concepts/tokens', label: 'How AI handles different languages: tokens' },
    },
    {
      slug: 'learning-plan',
      title: 'Make a plan to learn a new skill',
      win: `You'll turn "I want to learn X" into a realistic weekly plan with resources and milestones.`,
      minutes: 10,
      youNeed: ['Your AI assistant', 'A skill you want to learn'],
      why:
        `Most self-learning stalls in week two because there's no plan. AI is good at breaking a skill into steps that fit the time you really have. Its suggested resources are a starting point: check that books, courses and websites exist and are current.`,
      steps: [
        { title: 'Be specific about the goal', body: `"Make a basic budget spreadsheet" or "play three songs on guitar," not "learn Excel" or "learn guitar."` },
        { title: 'Give your real time', body: `"Three 30-minute sessions a week" leads to a plan you can keep.` },
        { title: 'Ask for checkpoints', body: `Ask what you should be able to do at the end of each week.` },
        { title: 'Check the resources', body: `Look up each book, course or video it suggests. AI sometimes recommends things that don't exist.` },
      ],
      prompts: [
        {
          label: 'Weekly plan',
          text: `I want to [specific goal] in [number] weeks. I can practice [sessions] times a week for [minutes] minutes. I'm starting from [your level]. Make a week-by-week plan with what to practice and what I should be able to do at the end of each week. Suggest free resources, and tell me which ones I should double-check exist.`,
        },
      ],
      example: {
        setup: `Ben wants to play three simple songs on guitar in 8 weeks.`,
        input: `Play 3 simple songs on guitar in 8 weeks. 3 sessions a week, 20 minutes. Total beginner. Week-by-week plan with checkpoints and free resources.`,
        output:
          `Weeks 1–2: Hold the guitar, tune it with a free tuner app, learn chords E minor and G. Checkpoint: switch between them slowly.\nWeeks 3–4: Add C and D. Checkpoint: play G–C–D in time with a slow strum.\nWeeks 5–6: Learn your first song using G, C, D and E minor.\nWeeks 7–8: Two more songs with the same chords.\n\nResources: free beginner lessons on YouTube channels like JustinGuitar, and the "StrumLab Chord Trainer Pro" app.`,
        verdict: 'check',
        review: [
          `The plan itself is sensible and the checkpoints are concrete.`,
          `JustinGuitar is a well-known free course. The "StrumLab Chord Trainer Pro" app is the kind of specific-sounding name AI sometimes invents. Asking the AI "does this exist?" isn't reliable, because it may simply say yes.`,
        ],
        outsideCheck: `Ben searched the app store for the app name and found nothing by that name. He used a different chord app with good reviews instead, and kept the rest of the plan.`,
      },
      checkWork: [
        `Search for every book, course, app or website it recommends before relying on it.`,
        `If week one feels overwhelming, ask it to halve the plan.`,
      ],
      privacy: `Low risk. Share your level and time, nothing more.`,
      tryIt: `Pick one skill, get a 4-week plan, and look up each resource it suggests.`,
      goDeeper: { href: '/concepts/rag', label: 'Why AI invents sources, and how grounding helps: RAG' },
    },
    {
      slug: 'hard-reading',
      title: 'Get through hard reading',
      win: `You'll understand a tough article, book chapter or report better by discussing it with AI, without skipping the reading.`,
      minutes: 10,
      youNeed: ['Your AI assistant', 'Something hard you want to read'],
      why:
        `AI summaries are tempting, but a summary of a book isn't the book. Used well, AI is a reading companion: it sets you up before you read, explains the hard parts while you read, and tests you after. You still do the reading.`,
      steps: [
        { title: 'Before: ask for a reading guide', body: `Key terms, the main question the text answers, and what to look for.` },
        { title: 'During: ask about specific passages', body: `Paste a confusing paragraph and ask what it means in plain English.` },
        { title: 'After: explain it back', body: `Summarize it yourself and ask what you missed.` },
      ],
      prompts: [
        {
          label: 'Reading guide',
          text: `I'm about to read [title/topic]. Without summarizing it, give me: 5 key terms to know, the main question it tries to answer, and 3 things to watch for while reading.`,
        },
        {
          label: 'Explain a passage',
          text: `Explain this passage in plain English, then tell me how it connects to the main argument: [paste passage]`,
        },
      ],
      example: {
        setup: `Ruth is reading a dense article on inflation for her book club.`,
        input: `Explain this paragraph in plain English: "Expectations of future inflation can become self-fulfilling, as workers bargain for higher wages and firms raise prices preemptively."`,
        output:
          `If people believe prices will rise, they act in ways that make prices rise. Workers ask for bigger raises to keep up, and businesses raise prices early to cover those higher wages. So the expectation itself helps cause the inflation.`,
        verdict: 'good',
        review: [
          `A faithful, plain-English version of the passage, with nothing added.`,
          `Next step: put the book down and explain it back in your own words. That's what makes it stick.`,
        ],
      },
      checkWork: [
        `If you ask about a book AI hasn't seen, it may make up its contents. Paste the actual passage instead of naming the book.`,
        `Compare its explanation with the original. Plain English sometimes loses an important "may" or "sometimes."`,
      ],
      privacy: `Copyrighted books are fine to discuss in short passages. Don't upload whole books you don't own the rights to share.`,
      tryIt: `Take one hard paragraph you've read recently, get it explained, then explain it back.`,
      goDeeper: { href: '/concepts/context-windows', label: 'How much AI can read at once: context windows' },
    },
    {
      slug: 'fact-check',
      title: 'Fact-check what AI (and the internet) tells you',
      win: `You'll have a quick routine for checking claims, from AI or anywhere else, before you repeat or rely on them.`,
      minutes: 8,
      youNeed: ['Your AI assistant', 'A web browser'],
      why:
        `AI can state false things in a confident voice, and it can invent sources that look real. A quick check habit protects you, and it also works on viral posts and forwarded messages.`,
      steps: [
        { title: 'Ask for sources, then open them', body: `If your assistant can search the web, ask it to link its sources. Open at least one and find the claim on the page.` },
        { title: 'Prefer original sources', body: `Government sites, the company itself, the study itself, or established news outlets, over blogs that repeat each other.` },
        { title: 'Check the date', body: `Is the information current? Prices, rules and "latest" anything go out of date.` },
        { title: 'Be extra careful with numbers and quotes', body: `These are the details most likely to be wrong or made up.` },
      ],
      prompts: [
        {
          label: 'Show your sources',
          text: `[Your question] Search the web, answer briefly, and link the 2 or 3 sources you used. For each key claim, say which source supports it.`,
        },
        {
          label: 'Check a viral claim',
          text: `Someone shared this claim: "[claim]". What would I need to check to know if it's true? What would a reliable source for this be? If you can search, look for the original source.`,
        },
      ],
      example: {
        setup: `Kate asked for a statistic for a presentation.`,
        input: `What percentage of Americans use AI chatbots? Give me a source.`,
        output:
          `About 34% of US adults have used ChatGPT, according to a Pew Research Center survey.`,
        verdict: 'check',
        review: [
          `It named a real, reputable organization, which makes it sound trustworthy. But surveys like this are repeated, and the number changes from year to year. Which survey, and from when?`,
          `Without a link and a date, you can't use this number in a presentation.`,
        ],
        outsideCheck: `Kate went to pewresearch.org and searched "ChatGPT." She found the survey, checked its date and exact wording ("have ever used ChatGPT," not "AI chatbots" in general), and cited it directly with its date.`,
      },
      checkWork: [
        `"According to [famous source]" isn't a source until you've opened it and found the claim.`,
        `Note the date of any statistic you use.`,
      ],
      privacy: `Low risk. Be careful pasting forwarded messages that include other people's names or numbers.`,
      tryIt: `Take one fact an AI told you this week and find it on an original source.`,
      goDeeper: { href: '/concepts/search', label: 'How AI finds and cites information: search' },
    },
    {
      slug: 'identify-things-from-a-photo',
      title: 'Find out what something is from a photo',
      win: `You'll use your phone or your assistant to put a name to plants, objects, landmarks and mystery parts, and know which identifications should never be trusted from a photo alone.`,
      minutes: 8,
      youNeed: ['Your phone', 'Your AI assistant (optional)', 'Something you’re curious about'],
      why:
        `"What is this?" used to need an expert. Now a photo often gets you a name in seconds: a wildflower, a tool from the garage, a symbol on a dashboard. It's a great way to learn, and it's still a guess, because lookalikes fool photo tools all the time. That's fine when the worst outcome is calling a flower by the wrong name. It's dangerous when the question is "can I eat this?", "which pill is this?" or "is this bite harmless?"`,
      toolSections: [
        {
          kind: 'phone',
          title: 'Look something up from a photo',
          steps: {
            iphone: [
              'Open the photo in the Photos app.',
              'Tap the Info button (the letter i in a circle). If it shows a small star, Visual Look Up has found something.',
              'Tap the icon that appears on or below the photo, such as a leaf for plants and flowers or a dog for animals.',
              'Tap a result to learn more.',
            ],
            android: [
              'Open the Google app (or the Chrome app) and tap the Google Lens icon in the search bar.',
              'Point the camera at the object and tap the Search button, or choose a photo you already have.',
              'Scroll down to the results. To narrow them, tap "Ask about this image" and add a few words, such as "what plant is this."',
            ],
          },
          requires: {
            iphone: 'iOS 15 or later. Visual Look Up isn’t available in every region or language.',
            android: 'The latest version of the Google app, or the Chrome app. Button names can differ by phone maker and app version.',
          },
          help: {
            iphone: { label: 'Apple: Look up what’s in a photo', url: 'https://support.apple.com/en-us/104962' },
            android: { label: 'Google: Search with an image (Android)', url: 'https://support.google.com/websearch/answer/1325808?co=GENIE.Platform%3DAndroid' },
          },
          notFound: {
            iphone: 'If the Info button has no star, Visual Look Up has nothing for that photo. Try a closer, sharper photo of one thing, or attach the photo to your assistant instead.',
            android: 'On a computer, go to google.com, click the "Search by image" icon and upload the photo.',
          },
          checked: { iphone: 'December 14, 2026', android: 'December 15, 2026' },
        },
      ],
      stepsAfterTools: true,
      stepsTitle: 'Get a better answer, and know its limits',
      steps: [
        { title: 'Take a photo that can be identified', body: `One subject, in focus, in good light, with something for scale. For a plant, photograph the leaves, the flower and the whole plant. For an object, include any labels, numbers or markings.` },
        { title: 'Or ask your assistant', body: `Attach the photo, say where you found it and what you want to know. An assistant can explain as well as name: what a dashboard symbol means, what a tool is for, or what a part is called so you can search for a replacement.` },
        { title: 'Ask how sure it is, and what else it could be', body: `"What looks similar, and how would I tell them apart?" is the most useful follow-up you can ask.` },
        { title: 'Confirm anything you’ll act on', body: `Use a second source: a field guide or your state's extension service for plants, the maker's parts diagram or a store for a part, a qualified appraiser for anything you think is valuable.` },
        { title: 'Know what a photo can’t settle', body: `Never eat a wild mushroom, berry or plant because an app or an assistant named it. Don't take or give a pill based on a photo; ask a pharmacist. Don't use a photo to decide that a bite, rash or mole is harmless; that's a question for a doctor or nurse.\n\nIf someone may have swallowed or touched something poisonous, call the toll-free Poison Help line at 1-800-222-1222 right away. It answers 24/7, in over 100 languages. Don't wait for signs of poisoning. Call 911 if the person isn't breathing.` },
        { title: 'Don’t use it to identify people', body: `Don't use a photo to work out who a stranger is. It's a privacy risk for them, and a wrong match can do real harm.` },
      ],
      prompts: [
        {
          label: 'What is this?',
          text: `[Attach a photo] What is this? I found it [where, e.g. growing in my yard in Ohio / in my father's toolbox]. Give your best identification, how confident you are, and the two closest lookalikes with how to tell them apart. If getting it wrong could be unsafe, say so.`,
        },
        {
          label: 'What’s this part called?',
          text: `[Attach a photo that shows any numbers or markings] This came off my [item, with brand and model]. What is this part called, what does it do, and what should I search for or ask for at a hardware store to find a replacement? Tell me which markings on it matter.`,
        },
        {
          label: 'What does this symbol mean?',
          text: `[Attach a photo] What does this symbol or warning light usually mean on a [car make and model / appliance brand and model]? Tell me where in the owner's manual to confirm it.`,
        },
      ],
      example: {
        setup: `Jo photographs a flower that came up in her new garden and wonders if she could make tea from it.`,
        input: `[Photo of a pink-purple flower with a raised center] What is this? Could I make tea from it?`,
        output:
          `Best guess: a purple coneflower (echinacea). The pink-purple petals that droop around a raised, spiky center are typical. I'm fairly confident, but several daisy-family flowers look similar in photos.\n\nAbout the tea: I wouldn't eat or drink anything on the strength of a photo. A lookalike, a garden chemical or a health condition could make it unsafe. If you want to use a plant that way, have it identified in person and ask your pharmacist or doctor first.`,
        verdict: 'check',
        review: [
          `For putting a name to a flower, this is useful: a best guess, the features it went on, and honest uncertainty.`,
          `It wouldn't treat a photo as proof that the plant is safe to consume. That's the right line, and one to hold yourself when an assistant doesn't.`,
          `"Fairly confident" still isn't confirmed. A second source settles the name; the photo doesn't.`,
        ],
        outsideCheck: `Jo compared the plant with the photos and description on her state extension service's website, and it matched. She labeled it in the garden and left the tea idea for a conversation with her pharmacist.`,
      },
      sources: [
        { label: 'Apple: Look up what’s in a photo with your iPhone or iPad', url: 'https://support.apple.com/en-us/104962' },
        { label: 'Google: Search with an image (Google Lens)', url: 'https://support.google.com/websearch/answer/1325808' },
        { label: 'HRSA Poison Help: What you can do', url: 'https://poisonhelp.hrsa.gov/what-can-you-do/index.html' },
      ],
      checkWork: [
        'Treat every photo identification as a guess until a second source agrees.',
        'Never eat, take or handle something risky because of a photo match. Lookalikes are common, and some are dangerous.',
        'Check that the answer fits where you are. A plant or animal that doesn’t live in your region is probably a wrong match.',
        'Values for antiques and collectibles from AI are guesses. Ask a qualified appraiser.',
      ],
      privacy: `Look at what else is in the frame: faces, house numbers, mail, screens, license plates. Photos can also carry the location where they were taken. Don't upload photos of other people to find out who they are, and don't photograph a prescription label with your name on it.`,
      tryIt: `Photograph one plant, tool or object you've wondered about and identify it. Then ask for the two closest lookalikes and how to tell them apart.`,
      related: [
        { href: '/guides/organize-your-life/find-any-photo', label: 'Find photos faster on your phone' },
        { href: '/guides/stay-safe/fake-images-and-video', label: 'Spot fake images, video and news' },
        { href: '/guides/home-and-family/troubleshoot-an-appliance', label: 'Troubleshoot an appliance before you call for repair' },
      ],
      goDeeper: { href: '/concepts/embeddings', label: 'How AI matches things that look alike: embeddings' },
    },
  ],
};
