import type { GuideTrack } from './types';

/**
 * Track: Email and work. Steps checked December 2026.
 * Worked examples are illustrations with made-up details.
 */
export const EMAIL_AND_WORK: GuideTrack = {
  slug: 'email-and-work',
  title: 'AI for email and everyday work',
  tagline: 'Write faster, read less, and get through the admin.',
  checked: 'December 2026',
  description:
    `Five lessons for the everyday parts of a job: writing clear emails, getting through documents, working with spreadsheets, preparing for meetings and job searching. They work in any role and with any of the four big assistants. If your employer has rules about AI tools, follow those first.`,
  lessons: [
    {
      slug: 'write-clear-emails',
      title: 'Write clearer emails in less time',
      win: `You'll draft, shorten and adjust the tone of work emails with AI, while keeping them in your own voice.`,
      minutes: 8,
      youNeed: ['Your AI assistant', 'An email you need to write'],
      why:
        `Most work email time goes into the hard ones: saying no, chasing someone, explaining a delay. AI is good at a first draft and at changing tone. You add the facts and make sure it sounds like you.`,
      steps: [
        { title: 'Give it the facts, not just the topic', body: `Who it's to, what you need, by when, and anything sensitive. "Email my landlord" gets a template; "ask my landlord to fix the AC by Friday, it's the second request" gets something you can send.` },
        { title: 'Ask for short', body: `Say "under 100 words" or "three sentences." AI drafts run long by default.` },
        { title: 'Teach it your voice once', body: `Paste two or three emails you've written and ask it to describe your style. Save that description in your assistant's personal instructions.` },
        { title: 'Read it as the recipient', body: `Before sending, ask: "How might this come across to the recipient? Anything that sounds rude or unclear?"` },
      ],
      prompts: [
        {
          label: 'Draft a hard email',
          text: `Draft an email to [who]. I need [what], by [when]. Context: [the facts, including anything already said]. Tone: [friendly / firm / apologetic]. Keep it under 120 words and end with one clear request.`,
        },
        {
          label: 'Make it shorter and clearer',
          text: `Shorten this email to under 80 words without losing any request or date. Put the main ask in the first sentence.\n\n[paste your draft]`,
        },
        {
          label: 'Learn your style',
          text: `Here are three emails I wrote. Describe my writing style in 5 short bullet points I can save as instructions, such as length, greeting, tone and sign-off.\n\n[paste emails]`,
        },
      ],
      example: {
        setup: `Priya needs to push a project deadline back a week and tell her manager.`,
        input: `Draft an email to my manager, Tom. The vendor report is late, so the Q3 summary will slip from Dec 12 to Dec 19. I've already asked the vendor for a firm date. Tone: calm, not over-apologetic. Under 100 words, one clear ask.`,
        output:
          `Subject: Q3 summary moving to Dec 19\n\nHi Tom,\n\nThe Q3 summary will move from Dec 12 to Dec 19. The vendor's report is running late, and I've asked them for a firm delivery date. Everything else is on track, and I'll send you the first two sections on Dec 12 so you can review them early.\n\nCan you let me know by Friday if the new date causes problems for the board pack?\n\nThanks,\nPriya`,
        verdict: 'fix',
        review: [
          'Clear, short and the right tone.',
          `But it added a promise Priya never made: "I'll send you the first two sections on Dec 12." AI drafts often fill gaps with helpful-sounding commitments. Delete it, or keep it only if she can really do it.`,
          `"The board pack" also came from nowhere. Check every specific detail in a draft against what you actually told it.`,
        ],
        followUp: {
          input: `Remove anything I didn't tell you, including the Dec 12 sections and the board pack. Keep the rest.`,
          output:
            `Subject: Q3 summary moving to Dec 19\n\nHi Tom,\n\nThe Q3 summary will move from Dec 12 to Dec 19 because the vendor's report is running late. I've asked them for a firm delivery date and will update you as soon as I have it.\n\nCan you let me know by Friday if the new date causes any problems?\n\nThanks,\nPriya`,
        },
      },
      checkWork: [
        'Look for details or promises you never gave it. Drafts often add helpful-sounding commitments.',
        'Check names, dates and numbers against your own notes before sending.',
      ],
      privacy: `Follow your employer's AI policy. Many companies allow only approved tools for work email. Don't paste confidential client, pricing or personnel information into a personal AI account.`,
      tryIt: `Pick the email you've been avoiding this week, draft it with AI, and remove anything it added that you didn't say.`,
      goDeeper: { href: '/concepts/prompt-engineering', label: 'Why wording matters: prompt engineering' },
    },
    {
      slug: 'read-long-documents',
      title: 'Get through long documents',
      win: `You'll get the key points, decisions and deadlines out of a long document, and know which parts to read yourself.`,
      minutes: 10,
      youNeed: ['Your AI assistant', 'A long PDF, report or policy'],
      why:
        `Reports, policies and contracts are long, and the part that matters to you may be on page 14. AI can map a document quickly and point you to the right section. It can also miss or blur details, so use it to decide what to read, not to replace reading.`,
      steps: [
        { title: 'Upload or paste the document', body: `ChatGPT, Claude, Gemini and Copilot all let you attach documents to a chat. File types and size limits differ by assistant and plan. Microsoft says the free Copilot app takes uploads too, within limits it doesn't publish. In ChatGPT, select + in the message box, then Add photos & files; in Gemini, Add files, then Upload files. If yours won't take the file, paste the text instead. Very long files may be cut off, so ask: "Did you read the whole document? What's on the last page?"` },
        { title: 'Ask questions with page numbers', body: `Ask for page or section numbers with every answer, so you can jump to the original.` },
        { title: 'Ask what it would want to double-check', body: `End with "What parts of this did you find ambiguous?" That's often where the real issues are.` },
      ],
      prompts: [
        {
          label: 'Map a document',
          text: `[Attach document] Give me: a 5-bullet summary, every deadline and dollar amount with its page number, anything I'm asked to do, and the 3 sections I should read in full. Tell me if any part was hard to read or cut off.`,
        },
        {
          label: 'Find what affects me',
          text: `[Attach document] I'm a [role/situation]. What in this document changes anything for me? Quote the exact sentence and give the page number for each point.`,
        },
      ],
      example: {
        setup: `Marco's company sent a 22-page updated travel policy. He travels twice a month.`,
        evidence: [
          { label: 'Page 6, section 3.2', text: `"Economy class is required for flights under 6 hours. Premium economy may be booked for flights of 6 hours or more with manager approval."` },
          { label: 'Page 11, section 5.4', text: `"Expense reports must be submitted within 30 days of the trip end date. Reports submitted after 60 days will not be reimbursed."` },
        ],
        input: `[Attached: Travel Policy 2027, 22 pages] I travel twice a month for work. What changed that affects me? Quote the sentence and give the page for each point.`,
        output:
          `1. Flights (p. 6, 3.2): "Economy class is required for flights under 6 hours. Premium economy may be booked for flights of 6 hours or more with manager approval."\n2. Expenses (p. 11, 5.4): "Expense reports must be submitted within 30 days of the trip end date."\n\nI can't tell what changed compared to the old policy, because I only have the new one. If you upload the old policy, I can compare them.`,
        verdict: 'good',
        review: [
          'Both quotes match the pages above, with page numbers you can check.',
          `It left out the second half of 5.4: reports later than 60 days won't be reimbursed at all. That's the line that costs money, so read each quoted section in full yourself.`,
          `It said honestly that it can't spot "changes" without the old version, instead of guessing.`,
        ],
      },
      checkWork: [
        'Open each quoted page and read the full paragraph. Summaries often drop the "unless" or "except" part.',
        `Ask whether it read the whole file. Long documents sometimes get cut off without warning.`,
      ],
      privacy: `Internal documents may be confidential. Use the AI tool your employer approves for work files, not a personal account.`,
      tryIt: `Take one long document you've been putting off, map it with the first prompt, then read the three sections it points to.`,
      sources: [
        { label: 'OpenAI: Uploading files to ChatGPT', url: 'https://help.openai.com/en/articles/8555545-file-uploads-faq' },
        { label: 'Claude: Upload files to Claude', url: 'https://support.claude.com/en/articles/8241126-upload-files-to-claude' },
        { label: 'Google: Attach and analyze files in Gemini Apps', url: 'https://support.google.com/gemini/answer/14903178' },
        { label: 'Microsoft: File formats supported by Microsoft Copilot', url: 'https://support.microsoft.com/en-us/microsoft-365-copilot/file-upload-in-microsoft-copilot' },
        { label: 'Microsoft: Copilot app updates (free use and limits)', url: 'https://support.microsoft.com/en-gb/microsoft-365-copilot/learning/changes-microsoft-copilot-app' },
      ],
      goDeeper: { href: '/concepts/context-windows', label: 'How much AI can read at once: context windows' },
    },
    {
      slug: 'spreadsheets-without-formulas',
      title: 'Spreadsheets without memorizing formulas',
      win: `You'll get AI to write formulas, clean up messy columns and explain a spreadsheet someone else built, and check its results.`,
      minutes: 12,
      youNeed: ['Excel or Google Sheets', 'Your AI assistant'],
      why:
        `Most people know what they want from a spreadsheet but not the formula. AI is good at writing and explaining formulas. Spreadsheet mistakes spread quietly, though, so every AI formula gets tested on a few rows you can check by hand.`,
      steps: [
        { title: 'Use AI inside the spreadsheet, if you have it', body: `Copilot in Excel needs Microsoft 365 Premium, a Personal or Family plan with AI credits, or a work account with Copilot. Its button now sits in a corner of the workbook; right-click it and choose Move to ribbon if you prefer it there. Gemini in Google Sheets needs an eligible Google AI plan or Google Workspace account: click Ask Gemini at the top right.` },
        { title: 'Or describe your columns to any assistant', body: `Tell it the column letters and what's in them, with two example rows. Ask for the formula and a plain-English explanation.` },
        { title: 'Test on three rows', body: `Pick three rows, work out the answer by hand or with a calculator, and compare. Do this before you trust the formula on 3,000 rows.` },
        { title: 'Ask it to explain a sheet you inherited', body: `Paste a formula you don't understand and ask what it does, step by step.` },
      ],
      prompts: [
        {
          label: 'Write a formula',
          text: `I'm using [Excel/Google Sheets]. Column A has [what], column B has [what], starting in row 2. Example rows: [paste 2 rows]. I want column C to show [result]. Give me the formula for C2, explain it in plain English, and tell me what could make it go wrong.`,
        },
        {
          label: 'Explain a formula',
          text: `Explain this spreadsheet formula step by step in plain English, and tell me what kind of data would break it:\n\n[paste formula]`,
        },
        {
          label: 'Clean up a messy column',
          text: `Column A has names in mixed formats, like "SMITH, john", "Jane Doe" and "doe,  JANE". Give me a formula or steps to turn them all into "First Last" with normal capitalization.`,
        },
      ],
      example: {
        setup: `Ana tracks invoices in Google Sheets. Column B is the invoice date, column C the amount, column D says "Paid" or "Unpaid". She wants the total of unpaid invoices older than 30 days.`,
        evidence: [
          { label: 'Her sheet (rows 2 to 5)', text: `B: Date      C: Amount   D: Status\n2026-10-20   $1,200      Unpaid\n2026-11-02   $450        Paid\n2026-11-05   $800        Unpaid\n2026-12-01   $300        Unpaid` },
        ],
        input: `Google Sheets. B = invoice date, C = amount, D = "Paid" or "Unpaid", rows 2 to 200. Give me one formula for the total of unpaid invoices more than 30 days old as of today.`,
        output:
          `=SUMIFS(C2:C200, D2:D200, "Unpaid", B2:B200, "<"&TODAY()-30)\n\nThis adds up column C where D is "Unpaid" and the date in B is more than 30 days before today.`,
        verdict: 'good',
        review: [
          `Test it by hand. On December 10, 2026, "more than 30 days old" means before November 10. The unpaid invoices before then are $1,200 (Oct 20) and $800 (Nov 5), so the formula should show $2,000. It does.`,
          `SUMIFS ignores capital letters, but "Unpaid " with an extra space won't match. Check that column D is consistent, or the total will quietly come out low.`,
          `The result changes every day because of TODAY(). That's what Ana wants here, but it's worth knowing.`,
        ],
      },
      checkWork: [
        'Always test a new formula on a few rows you can work out yourself.',
        'Watch for inconsistent data, like "Unpaid" vs "unpaid " with a space. Formulas skip those rows without warning.',
      ],
      privacy: `Spreadsheets often hold customer, salary or financial data. Use your employer's approved AI, or share only made-up example rows when asking a general assistant for a formula.`,
      tryIt: `Pick one spreadsheet task you do by hand, get a formula for it, and test it on three rows.`,
      sources: [
        { label: 'Microsoft: Copilot in Excel FAQ', url: 'https://support.microsoft.com/excel/copilot/frequently-asked-questions-about-copilot-in-excel' },
        { label: 'Microsoft: The Copilot button in Word, Excel and PowerPoint', url: 'https://support.microsoft.com/en-us/office/foundations-experiences/copilot-dab/the-copilot-dynamic-action-button-in-word-excel-and-powerpoint' },
        { label: 'Google: Collaborate with Gemini in Google Sheets', url: 'https://support.google.com/docs/answer/14356410' },
      ],
      goDeeper: { href: '/concepts/tool-calling', label: 'How AI uses tools like spreadsheets: tool calling' },
    },
    {
      slug: 'prepare-for-meetings',
      title: 'Prepare for meetings and presentations',
      win: `You'll walk into meetings with an agenda, key questions and talking points, and practice a presentation out loud.`,
      minutes: 10,
      youNeed: ['Your AI assistant'],
      why:
        `Preparation is where AI saves the most stress: turning scattered notes into an agenda, guessing what questions will come up, and letting you rehearse. The content and judgment stay yours.`,
      steps: [
        { title: 'Turn notes into an agenda', body: 'Paste your rough notes and ask for a timed agenda with a goal for each item.' },
        { title: 'Ask what you will be asked', body: 'Tell it who will be in the room and ask for the five hardest questions they might ask.' },
        { title: 'Rehearse with voice mode', body: `Use voice mode, give your talk out loud, and ask for feedback on clarity and length. It's a low-stakes first audience.` },
      ],
      prompts: [
        {
          label: 'Build an agenda',
          text: `Here are my notes for a [length]-minute meeting with [who] about [topic]:\n[notes]\n\nTurn them into a timed agenda. For each item, give the goal and the decision we need. Flag anything that won't fit in the time.`,
        },
        {
          label: 'Hard questions',
          text: `I'm presenting [topic] to [audience: e.g. my boss and the finance team]. Here's my main point: [point]. What are the 5 toughest questions they could ask, and what would a good, honest answer include?`,
        },
        {
          label: 'Rehearse (voice mode)',
          text: `I'm going to practice a 3-minute talk. Listen, then tell me: what was unclear, where I rambled, and the one thing to cut.`,
        },
      ],
      example: {
        setup: `Jordan has 30 minutes with the team to decide on a new scheduling tool.`,
        input: `Notes for a 30-min team meeting: compare 2 scheduling tools (Calendly, Acuity), pricing, who manages it, migration from spreadsheet, training, decision. Turn into a timed agenda with goals.`,
        output:
          `1. Why we're changing (3 min). Goal: agree on the main problem with the spreadsheet.\n2. Compare the two tools (10 min). Goal: features and pricing side by side.\n3. Who manages it (5 min). Goal: name an owner.\n4. Migration and training (7 min). Goal: rough timeline.\n5. Decision (5 min). Goal: pick one, or agree what's needed to decide.\n\nNote: 30 minutes is tight if nobody has seen the tools. Send a one-page comparison beforehand.`,
        verdict: 'good',
        review: [
          'The times add up to 30 minutes, and every item has a goal.',
          `The pricing still has to come from Jordan. Don't ask AI for current prices of named products without checking each company's pricing page, because prices change.`,
          `The suggestion to send a comparison first is sensible advice, not a fact. Keep it if it fits your team.`,
        ],
      },
      checkWork: [
        `AI may "know" product prices or features that are out of date. Check anything factual on the company's own website.`,
        'Make sure the agenda times add up. They sometimes don\'t.',
      ],
      privacy: `Meeting notes can include personnel or client details. Remove names that aren't needed, and follow your employer's AI policy.`,
      tryIt: `Before your next meeting, turn your notes into an agenda and list the three questions you're most likely to get.`,
      goDeeper: { href: '/concepts/planning', label: 'How AI breaks work into steps: planning' },
    },
    {
      slug: 'job-search',
      title: 'Job search and career help',
      win: `You'll tailor your resume to a job posting, practice interviews and write a strong cover letter, without inventing anything.`,
      minutes: 12,
      youNeed: ['Your AI assistant', 'Your resume', 'A job posting'],
      why:
        `Tailoring a resume to each job takes time, and practicing interviews alone is hard. AI helps with both. The one rule: it can reword your real experience, but it must never add experience you don't have.`,
      steps: [
        { title: 'Compare resume and posting', body: `Ask what the posting asks for that your resume doesn't show, and which of your real experiences match.` },
        { title: 'Rewrite bullets, not facts', body: `Ask it to rewrite your existing bullets to match the posting's language. Then check every bullet is still true.` },
        { title: 'Practice out loud', body: `Use voice mode for a mock interview. Ask for one question at a time and feedback after each answer.` },
        { title: 'Check the company yourself', body: `Use the company's website and recent news for research. Don't rely on AI for facts about a specific company.` },
      ],
      prompts: [
        {
          label: 'Gap check',
          text: `Here's a job posting and my resume. List: the top 5 things the posting wants, which ones my resume shows clearly, which are weak or missing, and what real experience of mine I should highlight. Don't invent any experience.\n\nPOSTING: [paste]\n\nRESUME: [paste]`,
        },
        {
          label: 'Mock interview (voice mode)',
          text: `Act as an interviewer for a [job title] role. Ask me one question at a time, wait for my answer, then give me short feedback and a stronger way to say it. Start with "Tell me about yourself."`,
        },
        {
          label: 'Cover letter from real facts',
          text: `Write a 200-word cover letter for this posting using only the facts in my resume. Mention [one specific reason you want this job]. Flag any sentence where you had to guess.`,
        },
      ],
      example: {
        setup: `Leah is applying for an operations coordinator role. She asked AI to tailor her resume.`,
        input: `Rewrite my resume bullets to match this operations coordinator posting. [Posting mentions: vendor management, Excel, reducing costs.] [Her resume bullet: "Ordered supplies for a 40-person office and tracked deliveries in Excel."]`,
        output:
          `• Managed vendor relationships and procurement for a 40-person office, reducing supply costs by 15% through strategic sourcing.\n• Tracked deliveries and spending in Excel to improve on-time delivery.`,
        verdict: 'fix',
        review: [
          `"Reducing supply costs by 15%" is invented. Leah never said that, and an interviewer could ask about it.`,
          `"Managed vendor relationships" stretches "ordered supplies." It might be fair, or it might not; only Leah knows.`,
          `Making up numbers is one of the most common, and most damaging, AI resume mistakes.`,
        ],
        followUp: {
          input: `Don't add any numbers or results I didn't give you. Only reword what I actually did.`,
          output:
            `• Ordered supplies for a 40-person office and coordinated with vendors on delivery schedules.\n• Tracked orders and deliveries in Excel.\n\nIf you did save money or speed up deliveries, tell me roughly how much and I'll add it.`,
        },
      },
      checkWork: [
        'Read every resume bullet and ask: "Could I explain this in an interview?" If not, cut it.',
        'Remove any number or result you did not provide.',
      ],
      privacy: `Remove your address, phone and email before pasting a resume. They aren't needed for rewriting.`,
      tryIt: `Run the gap check on one job you're interested in, and fix one bullet using only true facts.`,
      goDeeper: { href: '/concepts/guardrails', label: 'How AI is kept on track: guardrails' },
    },
  ],
};
