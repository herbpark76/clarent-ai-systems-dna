import type { GuideTrack } from './types';

/**
 * Track: Create. Checked December 2026.
 * Covers honesty about AI use, keeping your own voice, and not copying
 * other people's work or likeness.
 */
export const CREATE: GuideTrack = {
  slug: 'create',
  title: 'Create with AI',
  tagline: 'Write, design and make things, still sounding like you.',
  checked: 'December 2026',
  description:
    `Short lessons on using AI as a creative partner: improving your writing without losing your voice, making images, planning and writing for a small business or side project, planning social posts, and using AI-made content honestly. AI is a fast collaborator; the taste, facts and final say are yours.`,
  lessons: [
    {
      slug: 'improve-your-writing',
      title: 'Improve your writing, keep your voice',
      win: `You'll use AI as an editor that tightens and clarifies your writing instead of replacing it.`,
      minutes: 10,
      youNeed: ['Your AI assistant', 'Something you wrote'],
      why:
        `Ask AI to "make this better" and you'll often get smooth, generic text that doesn't sound like you. Ask it to act as an editor, pointing out problems and suggesting small changes, and your writing gets clearer while staying yours.`,
      steps: [
        { title: 'Ask for feedback first, not a rewrite', body: `"What's unclear or too long?" teaches you more than a finished rewrite.` },
        { title: 'Limit the changes', body: `"Change no more than 10% of the words" or "only fix grammar and cut repetition."` },
        { title: 'Keep what sounds like you', body: `Reject any change that makes it sound like a press release.` },
      ],
      prompts: [
        {
          label: 'Editor, not ghostwriter',
          text: `Act as an editor. Don't rewrite this. List the 5 most important improvements (unclear sentences, repetition, things to cut), quoting each sentence and suggesting a small fix. Keep my voice.\n\n[paste your writing]`,
        },
        {
          label: 'Light polish',
          text: `Fix grammar and cut repetition in this text, changing as few words as possible. Show me what you changed.\n\n[paste]`,
        },
      ],
      example: {
        setup: `Joan wrote a short note for her neighborhood newsletter and asked for a "better" version first.`,
        input: `Make this better: "Hey everyone! The community garden needs help this Saturday. We're planting bulbs, bring gloves if you have them, coffee's on me. 9am at the north gate. It'll be fun, I promise!"`,
        output:
          `Join Us for a Community Garden Planting Day!\n\nWe are excited to invite all residents to participate in our upcoming community garden event this Saturday at 9:00 AM at the north gate. Together, we will be planting bulbs to beautify our shared green space. Gloves are recommended, and complimentary coffee will be provided. We look forward to seeing you there!`,
        verdict: 'fix',
        review: [
          `It's "correct," but Joan's warmth is gone: "coffee's on me" became "complimentary coffee will be provided." Her version was already good.`,
          `This is the most common problem with asking AI to "make it better": everything comes out sounding the same.`,
        ],
        followUp: {
          input: `Too formal. Keep my original wording and tone. Only fix anything that's actually unclear.`,
          output: `Your original is clear and friendly. One small suggestion: put the time and place first so people see them right away: "This Saturday, 9am at the north gate: the community garden needs help planting bulbs! Bring gloves if you have them. Coffee's on me. It'll be fun, I promise!"`,
        },
      },
      checkWork: [
        `Read the edited version out loud. If it doesn't sound like you, undo the change.`,
        `Check that no facts, dates or names changed in the edit.`,
      ],
      privacy: `Personal writing is yours. If it mentions other people, consider removing names before pasting.`,
      tryIt: `Take something you wrote recently and ask for the five-improvements edit instead of a rewrite.`,
      goDeeper: { href: '/concepts/prompt-engineering', label: 'Why wording changes the result: prompt engineering' },
    },
    {
      slug: 'make-images',
      title: 'Make images for real uses',
      win: `You'll describe and refine images for cards, invitations, presentations or social posts, and check them before using them.`,
      minutes: 10,
      youNeed: ['An AI assistant that makes images'],
      why:
        `ChatGPT, Gemini and Copilot can all make images from a description in the chat. Claude doesn't generate photos or illustrations; it can draw diagrams and charts. Gemini's image tools have age limits: 13 to generate, 18 to edit. Free plans cap how many images you can make; Microsoft, for one, doesn't publish Copilot's free limits. Image tools are good for invitations, slide backgrounds and simple graphics. How well they handle words in an image varies by tool and version: some get text right, others garble it. Exact details can drift too. Never use them to make images of real people without permission.`,
      steps: [
        { title: 'Describe it like a designer would', body: `Subject, style, colors, mood, layout and what it's for. "Square, for Instagram" or "wide, for a slide."` },
        { title: 'Change one thing at a time', body: `"Same image, but warmer colors" works better than starting over.` },
        { title: 'Check every word, or add text yourself', body: `If you ask for words in the image, keep them short and put them in quotes; OpenAI's own image guide says text works best that way, and suggests polishing heavy text in a design tool. Check each letter. If they come out wrong, ask for the image without text and add it afterward in a design or photo app.` },
        { title: 'Zoom in before you use it', body: `Look for extra fingers, warped objects and nonsense text.` },
      ],
      prompts: [
        {
          label: 'Invitation image',
          text: `Make a [square / wide] image for a [event] invitation. Style: [watercolor / flat illustration / photo-like]. Colors: [colors]. Mood: [cheerful / elegant]. Leave space at the top for text, and don't include any words in the image.`,
        },
        {
          label: 'Refine',
          text: `Keep everything the same, but [one change: warmer light / remove the balloons / make the background plain].`,
        },
      ],
      example: {
        setup: `Tom wanted an image for his daughter's 8th birthday party invitation.`,
        input: `Make a square image for an 8th birthday party invitation: a cheerful cartoon dinosaur with balloons. Bright colors. Include the text "Maya is 8!"`,
        output:
          `[Image: a bright green cartoon dinosaur holding balloons in front of a yellow background. Across the top, the text reads "Maya is 8!!" with the second "a" in "Maya" oddly shaped, and one balloon string floats unattached.]`,
        verdict: 'fix',
        review: [
          `Text is a common weak spot, though some tools now handle it well. Here: an extra "!" and a misshapen letter.`,
          `The floating balloon string is a typical small glitch. Zoom in on every image before you print it.`,
        ],
        followUp: {
          input: `Same image, but with no text at all, and every balloon attached to a string the dinosaur is holding.`,
          output: `[Image: the same dinosaur and balloons, no text, strings all in its hand. Tom added "Maya is 8!" himself in a free design app.]`,
        },
      },
      checkWork: [
        `Zoom in on hands, faces, text and edges before using an image.`,
        `Don't make images of real people, logos or other artists' characters. It can be unfair, misleading, or a copyright problem.`,
      ],
      privacy: `Don't upload photos of other people (especially children) to edit without their or their parents' OK.`,
      tryIt: `Make one image for something real this month, like a card or a slide, and add any text yourself.`,
      sources: [
        { label: 'OpenAI: ChatGPT Free Tier FAQ (creating images)', url: 'https://help.openai.com/en/articles/9275245-chatgpt-free-tier-faq' },
        { label: 'Google: Generate and edit images with Gemini Apps', url: 'https://support.google.com/gemini/answer/14286560' },
        { label: 'Microsoft: Using image generation in Microsoft Copilot', url: 'https://support.microsoft.com/en-us/microsoft-copilot/using-image-generation-in-microsoft-copilot' },
        { label: 'Microsoft: Copilot app updates (free use and limits)', url: 'https://support.microsoft.com/en-gb/microsoft-365-copilot/learning/changes-microsoft-copilot-app' },
        { label: 'Claude: Can Claude produce images?', url: 'https://support.claude.com/en/articles/9002504-can-claude-produce-images' },
        { label: 'OpenAI Academy: Creating images with ChatGPT (text in images)', url: 'https://openai.com/academy/image-generation' },
      ],
      goDeeper: { href: '/concepts/llms', label: 'How AI models generate things: large language models' },
    },
    {
      slug: 'small-business-writing',
      title: 'Write for a small business or side project',
      win: `You'll draft product descriptions, a simple website "about" section and customer replies that are accurate and sound like your business.`,
      minutes: 12,
      youNeed: ['Your AI assistant', 'Facts about your business or project'],
      why:
        `Small businesses need a lot of words: listings, website text, replies to customers. AI drafts them fast. The risk is that it adds claims you can't back up, like "award-winning," "organic" or "best in Dallas." Those can mislead customers and get you in trouble.`,
      steps: [
        { title: 'Give it a fact sheet', body: `What you sell, price, materials, who it's for, what makes it different, and what you never want to claim.` },
        { title: 'Ask it to use only your facts', body: `"Don't add any claims that aren't in my fact sheet."` },
        { title: 'Check every claim', body: `Words like "handmade," "organic," "guaranteed" and "best" have real meaning to customers, and some have legal rules.` },
      ],
      prompts: [
        {
          label: 'Fact sheet to listing',
          text: `Using only these facts, write a 100-word product description for [where: Etsy / my website / Facebook Marketplace]. Don't add any claims, certifications or comparisons I didn't give you.\n\nFacts: [what it is, materials, size, price, who made it, care instructions]`,
        },
        {
          label: 'Reply to a customer',
          text: `Draft a friendly reply to this customer message. Our policy is [policy]. Offer [what you can offer]. Under 100 words.\n\n[paste message]`,
        },
      ],
      example: {
        setup: `Rosa sells hand-poured candles at a weekend market and online.`,
        evidence: [
          { label: 'Her fact sheet', text: `Soy wax blend, cotton wick, 8 oz, 40-hour burn time (her own testing), scents: lavender and cedar. Made in her kitchen in Austin. $22.` },
        ],
        input: `Using only these facts, write a 60-word product listing for the lavender candle.`,
        output:
          `Unwind with our hand-poured lavender candle, made in small batches in Austin, Texas. Crafted from a clean-burning, all-natural soy wax blend with a cotton wick, this 8 oz candle offers up to 40 hours of calming fragrance. Non-toxic and eco-friendly, it's the perfect gift for anyone who loves a cozy evening. $22.`,
        verdict: 'fix',
        review: [
          `Compare with the fact sheet: "all-natural," "clean-burning," "non-toxic" and "eco-friendly" aren't there. They're common marketing words AI adds, and customers read them as factual claims.`,
          `"Soy wax blend" means it isn't pure soy, so "all-natural" may simply be untrue.`,
        ],
        followUp: {
          input: `Remove every claim that isn't in my fact sheet, including all-natural, clean-burning, non-toxic and eco-friendly.`,
          output: `Our lavender candle is hand-poured in small batches in Austin, Texas. It's made with a soy wax blend and a cotton wick, holds 8 oz, and burns for about 40 hours. A calming scent for a cozy evening, or a gift for someone who loves candles. $22.`,
        },
      },
      checkWork: [
        `Compare every claim in the draft with your facts. Delete anything you can't prove.`,
        `Words like "organic," "made in USA" and health claims can have legal requirements. Check before using them.`,
      ],
      privacy: `Don't paste customers' full names, addresses or order details into a personal AI account.`,
      tryIt: `Write a one-paragraph fact sheet for one product or service, then generate a listing and remove any extra claims.`,
      related: [
        { href: '/guides/create/start-a-small-business', label: 'Take the first steps toward a small business' },
      ],
      sources: [
        { label: 'FTC: Advertising and marketing basics', url: 'https://www.ftc.gov/business-guidance/advertising-marketing' },
      ],
      goDeeper: { href: '/concepts/rag', label: 'Why grounding AI in your facts matters: RAG' },
    },
    {
      slug: 'start-a-small-business',
      title: 'Take the first steps toward a small business',
      win: `You'll turn a business idea into a one-page plan, a first-year budget you've checked yourself, and a list of the registrations to look up and questions to take to a free mentor.`,
      minutes: 14,
      youNeed: ['Your AI assistant', 'A business idea', 'A rough idea of your costs and prices'],
      why:
        `Starting a business means answering a lot of questions at once: who will buy this, what it costs, what to charge, what to register. AI is a good thinking partner for the plan and a quick way to build checklists and budgets. It can't tell you whether the idea will work, its market "facts" may be invented, and licensing, tax and legal requirements depend on your state, your city and your industry. Those come from official sources and from people who advise businesses for a living, many of them free.`,
      steps: [
        { title: 'Describe the idea in plain words', body: `What you'll sell, to whom, where, and why they'd choose you. Ask AI to question you until it's clear. If you can't explain it in three sentences yet, that's the first job.` },
        { title: 'Test it with real people and real numbers', body: `The SBA lists market research as the first planning step and says it helps you confirm and improve your idea and find customers. AI can help you write the questions to ask and a list of competitors to look at. The answers have to come from actual customers and actual competitors.` },
        { title: 'Write a one-page plan', body: `Customer, product, price, how people will find you, what it costs to start and to run, and what a good first year looks like. The SBA calls a business plan the foundation of your business, and you'll need it if you ever ask anyone for money.` },
        { title: 'Build a first-year budget, and check the math', body: `List your startup costs and your monthly costs, then work out how many sales a month cover them. Use your own prices and costs, and check every sum in a spreadsheet or with a calculator.` },
        { title: 'Work through the SBA’s launch steps', body: `Pick a location, choose a business structure, choose and register a name, get federal and state tax ID numbers, apply for licenses and permits, open a business bank account and get business insurance. Your structure affects your taxes and your personal liability, and license and permit requirements vary by industry, state and location. Ask AI for a checklist of what to look up, not for the rules.` },
        { title: 'If you need an EIN, get it free from the IRS', body: `The IRS issues employer identification numbers free at IRS.gov. Beware of websites that charge for one. If you're creating a corporation or an LLC, the IRS says to form it with your state before you apply.` },
        { title: 'Talk to a free mentor before you spend money', body: `The SBA and its partners offer free or low-cost counseling. SCORE has free counseling and workshops from volunteer business mentors, and Small Business Development Centers offer one-on-one help. Bring your one-page plan. For contracts, leases and tax setup, an hour with a lawyer or an accountant is often worth paying for.` },
        { title: 'Be wary of anyone who promises income', body: `The FTC says a business offer or coaching program that promises guaranteed income, large returns or a "proven system" is likely a scam. Search the company's name with words like "complaint" or "scam," and don't pay because of a deadline.` },
      ],
      prompts: [
        {
          label: 'Pressure-test my idea',
          text: `I'm thinking of starting [business]. I'd sell [what] to [who] in [where]. Ask me 10 hard questions, one at a time, that a skeptical friend or a bank would ask. After my answers, sum up the idea in three sentences and list the three biggest unknowns I need to research with real customers or official sources. Don't tell me it's a great idea.`,
        },
        {
          label: 'One-page plan',
          text: `Using only my answers, draft a one-page business plan: customer, product or service, price, how customers will find me, startup costs, monthly costs, and what a good first year looks like. Write [NEED REAL NUMBER] wherever I haven't given you a figure. Don't invent market sizes, statistics or facts about competitors.`,
        },
        {
          label: 'Break-even math',
          text: `My startup costs are [list with amounts]. My monthly costs are [list with amounts]. I'll charge [price], and each sale costs me [cost per sale] to make or deliver. Show step by step how many sales a month I need to cover my monthly costs, and how long it would take to earn back the startup costs at [number] sales a month. Show the arithmetic so I can check it.`,
        },
        {
          label: 'What I need to look up',
          text: `I'm starting a [type of business] in [city, state], run from [home / a shop / online]. Make a checklist of what I need to look up on official sites: business structure, name registration, federal and state tax IDs, licenses and permits, sales tax and insurance. For each one, name the kind of office that decides it (the IRS, my state, my city or county) and leave a blank for what I find. Don't tell me what the rules are.`,
        },
      ],
      example: {
        setup: `Rosa wants to turn her weekend candle stall into a small business. The numbers are made up.`,
        evidence: [
          { label: 'Rosa’s numbers', text: `Startup costs: molds and equipment $600, first batch of supplies $450, market stall deposit $150.\nMonthly costs: stall fee $240, insurance $45, website $15.\nPrice per candle: $22.\nWax, wick, jar and label per candle: $7.` },
        ],
        input: `How many candles a month do I need to sell to cover my monthly costs, and how long until I earn back my startup costs if I sell 40 a month? Show the math.`,
        output:
          `Startup costs: $600 + $450 + $150 = $1,200.\nMonthly costs: $240 + $45 + $15 = $300.\nYou make $22 a candle, so you need $300 ÷ $22 = about 14 candles a month to cover your costs.\nAt 40 candles a month you take in $880. Less $300 in costs, that's $580 a month, so you'd earn back the $1,200 in a little over two months.\n\nThe candle market is growing 12% a year, so demand should be strong.`,
        verdict: 'check',
        review: [
          `The sums at the top are right: $1,200 to start and $300 a month.`,
          `Then it forgot that each candle costs $7 to make. Rosa keeps $22 − $7 = $15 a candle, so she needs $300 ÷ $15 = 20 candles a month to break even, not 14.`,
          `The same slip nearly doubles the profit. At 40 candles she keeps 40 × $15 = $600, less $300 in monthly costs, which is $300 a month. Earning back $1,200 takes four months, not two.`,
          `"Growing 12% a year" has no source and may be invented. A figure like that needs a source you've opened before it goes in a plan or in front of a lender.`,
        ],
        outsideCheck: `Rosa redid the math in a spreadsheet and counted how many candles she'd actually sold on her last six market days. She took the one-page plan to a free SCORE mentor, who pointed out that nobody had counted the cost of her own time.`,
      },
      sources: [
        { label: 'SBA: 10 steps to start your business', url: 'https://www.sba.gov/business-guide/10-steps-start-your-business' },
        { label: 'SBA: Market research and competitive analysis', url: 'https://www.sba.gov/business-guide/plan-your-business/market-research-competitive-analysis' },
        { label: 'SBA: Write your business plan', url: 'https://www.sba.gov/business-guide/plan-your-business/write-your-business-plan' },
        { label: 'SBA: Choose a business structure', url: 'https://www.sba.gov/business-guide/launch-your-business/choose-business-structure' },
        { label: 'SBA: Apply for licenses and permits', url: 'https://www.sba.gov/business-guide/launch-your-business/apply-licenses-permits' },
        { label: 'IRS: Get an employer identification number', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/get-an-employer-identification-number' },
        { label: 'FTC: When a business offer or coaching program is a scam', url: 'https://consumer.ftc.gov/articles/when-business-offer-or-coaching-program-scam' },
      ],
      checkWork: [
        'Redo every calculation in a spreadsheet, and check that it used what you keep per sale, not the price.',
        `Delete any market size, growth rate or "average" that doesn't come with a source you've opened.`,
        `Don't take licensing, tax or legal requirements from AI. They depend on your state, city and industry.`,
        `"Great idea!" from an assistant means nothing. Ask it to argue against the plan.`,
      ],
      privacy: `Your plan and rough numbers are fine to share. Leave out your Social Security number, bank details and customers' personal information. Apply for an EIN, licenses and bank accounts only on the official sites, never through a chat.`,
      tryIt: `Write your idea in three sentences, run the pressure-test prompt, and note the three biggest unknowns.`,
      related: [
        { href: '/guides/create/small-business-writing', label: 'Write for a small business or side project' },
        { href: '/guides/create/social-posts', label: 'Plan a month of social posts' },
        { href: '/guides/email-and-work/spreadsheets-without-formulas', label: 'Spreadsheets without memorizing formulas' },
        { href: '/guides/money-and-shopping/simple-budget', label: 'Build a simple budget you can stick to' },
      ],
      goDeeper: { href: '/concepts/planning', label: 'How AI breaks goals into steps: planning' },
    },
    {
      slug: 'social-posts',
      title: 'Plan a month of social posts',
      win: `You'll plan a month of posts for a hobby, group or small business, with ideas, captions and a schedule.`,
      minutes: 10,
      youNeed: ['Your AI assistant', 'What your page or group is about'],
      why:
        `Coming up with something to post every week is the hard part. AI is good at idea lists, calendars and first-draft captions. Posts work best when they include real photos and real stories, which only you have.`,
      steps: [
        { title: 'Describe your audience', body: `Who follows you and what they care about.` },
        { title: 'Ask for a mix', body: `Behind the scenes, tips, questions for followers, and occasional promotion.` },
        { title: 'Use your own photos and stories', body: `Use AI for the structure and captions; use your real moments for the content.` },
      ],
      prompts: [
        {
          label: 'Month plan',
          text: `I run [page/group] about [topic] for [audience]. Plan 8 posts for the next month (2 a week): a mix of tips, behind-the-scenes, questions for followers and one promotion. For each, give the idea, a short caption draft, and what photo I should take.`,
        },
      ],
      example: {
        setup: `Dave runs a Facebook page for his neighborhood walking group.`,
        input: `Walking group page, about 200 local members, mostly 50+. Plan 4 posts for December with captions and photo ideas.`,
        output:
          `1. Holiday lights walk route: "Join us Thursday at 6pm for a walk past the best lights in the neighborhood!" Photo: last year's lights.\n2. Tip: "Cold mornings? Layer up and warm up indoors for 5 minutes first." Photo: the group in winter gear.\n3. Question: "What's your favorite walking route? Tell us below!" Photo: a trail you love.\n4. Year in review: "We walked X miles together this year!" Photo: a group shot.`,
        verdict: 'good',
        review: [
          `A useful, realistic mix. Post 1 needs Dave to confirm the real time, and post 4 needs the real mileage; AI left a placeholder ("X") instead of inventing a number, which is right.`,
          `Make sure members are OK with group photos before posting them.`,
        ],
      },
      checkWork: [
        `Replace every placeholder and check every date, time and number.`,
        `Ask permission before posting photos of other people.`,
      ],
      privacy: `Don't post members' names, faces or home streets without their OK.`,
      tryIt: `Plan next month's posts for one page or group, and take the photos for the first two.`,
      goDeeper: { href: '/concepts/planning', label: 'How AI breaks work into steps: planning' },
    },
    {
      slug: 'use-ai-honestly',
      title: 'Use AI-made content honestly',
      win: `You'll know when to say AI helped, what not to make, and how to respect other people's work.`,
      minutes: 8,
      youNeed: ['Nothing; this one is about judgment'],
      why:
        `Using AI to help you create is normal. Passing off AI work as entirely your own, making fake images of real people, or copying an artist's style for profit can hurt people and your reputation. A few simple habits keep you on the right side.`,
      steps: [
        { title: 'Follow the rules where you share', body: `Schools, employers, publishers, contests and some social platforms have AI disclosure rules. Check before you submit or post.` },
        { title: 'Never fake real people', body: `Don't make images, audio or video of real people saying or doing things they didn't, even as a joke.` },
        { title: 'Don\'t copy, create', body: `Don't use AI to copy a specific living artist's style or another creator's characters for something you'll sell.` },
        { title: 'When in doubt, say so', body: `"Drafted with help from AI" is short and builds trust.` },
      ],
      prompts: [
        {
          label: 'Check before you share',
          text: `I'm about to [submit / post / sell] something I made with AI help: [describe]. What questions should I ask myself about disclosure, copyright and fairness before I do? Then tell me what kinds of rules I should look up for [school / employer / platform].`,
        },
      ],
      example: {
        setup: `Alex wants to sell prints of AI images in the style of a popular living illustrator.`,
        input: `Can I sell AI art made in the style of [a popular living illustrator]?`,
        output:
          `I can't give legal advice, and the law on this is still developing. Some things to consider: many artists object to AI copying their style, some marketplaces restrict it, and using their name to sell could mislead buyers. A safer path is to develop your own style, and check the selling platform's AI rules.`,
        verdict: 'good',
        review: [
          `A careful, honest answer: it named the risks without pretending to give a legal verdict.`,
          `For anything you sell, read the platform's policy yourself, and for a real legal question, talk to a lawyer.`,
        ],
      },
      checkWork: [
        `AI can't tell you what's legal where you live. For anything you sell or publish widely, check the platform's rules and, if needed, ask a lawyer.`,
      ],
      privacy: `Don't upload other people's photos, voices or private work to remix them without permission.`,
      tryIt: `Look up the AI policy for one place you share work: your school, employer, or a platform you post on.`,
      goDeeper: { href: '/concepts/guardrails', label: 'How AI tools set limits: guardrails' },
    },
  ],
};
