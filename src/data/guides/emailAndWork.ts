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
    `Short lessons for the everyday parts of a job: writing clear emails, getting through documents, working with spreadsheets, preparing for meetings, job searching, and getting organized after a job loss. They work in any role and with any of the four big assistants. If your employer has rules about AI tools, follow those first.`,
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
    {
      slug: 'after-a-job-loss',
      title: 'Get organized after a job loss',
      win: `You'll have a dated list of the deadlines that matter after losing a job, a bare-bones budget, and a plan for your first weeks of looking for work.`,
      minutes: 12,
      youNeed: ['Your AI assistant', 'Your last day of work and the date your health coverage ends, if you know it', 'Any letter from your employer about your benefits'],
      why:
        `Losing a job brings several deadlines at once, usually when you least feel like dealing with them: unemployment benefits, health coverage, a final paycheck, a budget that suddenly has to shrink. AI is good at turning dates into a timeline, explaining a benefits letter in plain English, building a lean budget from your numbers, and drafting messages. It doesn't know your state's rules or your plan's terms, and it can get a deadline wrong. Every date that matters gets checked against your notice, your state's unemployment site or HealthCare.gov.`,
      steps: [
        { title: 'Write down the dates first', body: `Your last day of work, final paycheck, the date your health coverage ends (it may not be your last day), and anything in a severance or benefits letter. Ask AI to put them on one timeline and to mark which dates it worked out and which came from your papers.\n\nWhen the final paycheck is due depends on your state: the U.S. Department of Labor says federal law doesn't require it right away, but some states do. If the regular payday for your last pay period has passed and you haven't been paid, contact your state labor department or the Labor Department's Wage and Hour Division.` },
        { title: 'Apply for unemployment in the state where you worked', body: `Unemployment insurance is run jointly by the U.S. Department of Labor and the states, and each state sets its own rules. CareerOneStop's Unemployment Benefits Finder links to your state's official site. File with the state where you worked, and keep filing your claim each week you're unemployed if your state requires it. Neither CareerOneStop nor any state or federal unemployment program charges a fee to file, so a site that asks for one isn't your state's official site.` },
        { title: 'Remember that benefits are taxable', body: `The IRS says you generally must include unemployment compensation in your income. You can choose to have federal income tax withheld (Form W-4V), or you may need to make estimated tax payments. You'll get a Form 1099-G showing what you were paid.` },
        { title: 'Compare health coverage before the deadlines', body: `COBRA lets you keep your job's health plan for a limited time, usually up to 18 months after a job loss. You're usually responsible for the full cost: the premium can be up to 102% of the plan's total cost, meaning your share, your employer's share and 2%. You have at least 60 days to decide, counted from when your coverage ends or when you get the election notice, whichever is later, and 45 days after electing to make the first payment.\n\nLosing job-based coverage for any reason, even if you quit or were fired, also lets you enroll in a Marketplace plan through HealthCare.gov. Apply within 60 days of losing that coverage. Applying shows whether you qualify for lower costs, Medicaid or CHIP. A spouse's plan, or a parent's plan if you're under 26, may be options too. Give AI the costs from your notice and the Marketplace quotes, and ask it to compare. The decision is yours.` },
        { title: 'Make a lean budget from real numbers', body: `List your fixed bills and their due dates and your expected income (savings, severance, benefits once approved). Ask AI to sort spending into must-pay, can-pause and can-cut, and check its totals. If you'll be late on a bill, call the company early to ask about options.` },
        { title: 'Plan the search in weekly steps', body: `Ask for a simple weekly plan: applications, people to contact, skills to brush up. Use the job search lesson for your resume and interviews. Expect scams aimed at people who've just lost a job, and check any offer that seems too easy.` },
        { title: 'Look after yourself', body: `Losing a job is hard. Tell someone you trust how you're doing. If you're in crisis or emotional distress, call or text 988 any time for free, confidential support. If someone may be in immediate danger, call 911.` },
      ],
      prompts: [
        {
          label: 'My deadlines',
          text: `I lost my job. Last day: [date]. Health coverage ends: [date, or "don't know"]. COBRA election notice received: [date, or "not yet"]. Severance or benefits letter says: [paste, with my name and ID numbers removed]. Make a timeline of what I need to do and by when: unemployment, health coverage, final paycheck. For every deadline, say where it comes from (my papers, or a general rule I must confirm) and which official site or notice to check.`,
        },
        {
          label: 'Explain my benefits letter',
          text: `Explain this letter from my former employer in plain English. List every date, amount and choice I have to make. Quote the sentence each point comes from. Don't add rules that aren't in the letter. [paste, with my name, address and ID numbers removed]`,
        },
        {
          label: 'Compare COBRA and a Marketplace plan',
          text: `COBRA from my notice: [monthly premium, deductible, what's covered]. Marketplace plan I'm looking at: [premium after savings, deductible, network]. Other options: [spouse's plan or none]. Compare them in a table: monthly cost, deductible, whether my doctors are in network (leave blank if unknown), and the deadline for each. Use only my numbers and say what I still need to find out.`,
        },
        {
          label: 'Lean budget',
          text: `My monthly bills: [list with amounts and due dates]. Money coming in: [savings, severance, expected benefits]. Sort the bills into must-pay, can-pause and can-cut, and show how many months my money lasts at each level. Show your arithmetic. Don't give investment or tax advice.`,
        },
      ],
      example: {
        setup: `Luis was laid off. He asked for a timeline. The company and dates are made up.`,
        evidence: [
          { label: 'Letter from his employer (fictional: Northfield Logistics)', text: `Your last day of employment is March 14. Your medical coverage ends March 31. The plan administrator will mail your COBRA election notice. Your final paycheck will be deposited on March 21.` },
        ],
        input: `I just got laid off. Here's my letter. What are my deadlines? [pastes the letter]`,
        output: `Key deadlines:\n- COBRA: you have 60 days from your last day of work, so decide by May 13.\n- Marketplace: you must enroll within 30 days of losing your job.\n- Unemployment: apply in your state. Good news: unemployment benefits aren't taxed.`,
        verdict: 'fix',
        review: [
          `The COBRA window counts from when coverage ends or the election notice arrives, whichever is later, not from the last day of work. Luis's coverage ends March 31, and his notice hasn't come yet.`,
          `HealthCare.gov gives 60 days after losing job-based coverage, not 30 days after losing the job.`,
          `"Unemployment benefits aren't taxed" is wrong. The IRS says unemployment compensation generally counts as income.`,
          `The final paycheck date is right there in the letter, and it didn't mention it.`,
        ],
        followUp: {
          input: `Recheck using these rules: COBRA, at least 60 days from when coverage ends or the election notice arrives, whichever is later; Marketplace, 60 days after losing job-based coverage; unemployment is generally taxable. Use the dates in my letter and show your counting.`,
          output: `From your letter:\n- Final paycheck: March 21.\n- Coverage ends: March 31.\n\nDeadlines:\n- Marketplace: apply within 60 days of March 31, so by May 30 (30 days in April brings you to April 30, then 30 more to May 30). If you enroll in time, coverage can start the first day of the month after your job-based coverage ends.\n- COBRA: at least until May 30. If the election notice arrives after March 31, count 60 days from the date you get it. Use the deadline printed on the notice. After electing, you have 45 days to make the first payment.\n- Unemployment: apply now on your state's official site (find it through CareerOneStop). Benefits are generally taxable; you can ask for federal tax to be withheld with Form W-4V.\n\nCheck each date against your notice and HealthCare.gov.`,
        },
      },
      sources: [
        { label: 'CareerOneStop (U.S. Department of Labor): Unemployment benefits finder help', url: 'https://cloudfront.careeronestop.org/LocalHelp/UnemploymentBenefits/unemployment-benefits-finder-help.aspx' },
        { label: 'U.S. Department of Labor: FAQs on COBRA for workers', url: 'https://www.dol.gov/agencies/ebsa/about-ebsa/our-activities/resource-center/faqs/cobra-continuation-health-coverage-workers' },
        { label: 'U.S. Department of Labor: A worker’s guide to health benefits under COBRA', url: 'https://dol.gov/agencies/ebsa/about-ebsa/our-activities/resource-center/publications/an-employees-guide-to-health-benefits-under-cobra' },
        { label: 'HealthCare.gov: If you lose job-based health insurance', url: 'https://www.healthcare.gov/have-job-based-coverage/if-you-lose-job-based-coverage/' },
        { label: 'IRS: Unemployment compensation', url: 'https://irs.gov/taxtopics/tc418' },
        { label: 'U.S. Department of Labor: Last paycheck', url: 'https://www.dol.gov/general/topic/wages/lastpaycheck' },
        { label: 'SAMHSA: 988 Suicide & Crisis Lifeline', url: 'https://www.samhsa.gov/mental-health/988' },
      ],
      checkWork: [
        `Check every deadline against your notice, your state's unemployment site and HealthCare.gov. AI often counts from the wrong date.`,
        'Your last day of work and the day your coverage ends can be different. Use the one the rule actually names.',
        `State unemployment rules differ. Don't rely on AI for how much you'll get, how long, or what your state requires each week.`,
        'Check the arithmetic in any budget or cost comparison yourself.',
      ],
      privacy: `Dates, amounts and plan details are enough. Remove your name, address, employee ID and Social Security number before pasting a letter, and never paste your login details for your state's unemployment site or bank. A temporary or incognito chat keeps it out of your history and memory, but the company may still keep a copy for weeks.`,
      tryIt: `Write down the date your health coverage ends and count 60 days on a calendar yourself. Then ask AI for your timeline and compare.`,
      related: [
        { href: '/guides/email-and-work/job-search', label: 'Job search and career help' },
        { href: '/guides/stay-safe/spot-fake-job-offers', label: 'Spot fake job offers and recruiter scams' },
        { href: '/guides/money-and-shopping/simple-budget', label: 'Build a simple budget you can stick to' },
        { href: '/guides/money-and-shopping/insurance-letters', label: 'Understand an insurance letter or denial' },
      ],
      goDeeper: { href: '/concepts/planning', label: 'How AI breaks goals into steps: planning' },
    },
  ],
};
