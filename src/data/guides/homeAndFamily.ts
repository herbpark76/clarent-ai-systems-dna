import type { GuideTrack } from './types';

/**
 * Track: Home and family. Checked December 2026.
 * Kids lesson is written for parents. Home-repair lesson keeps people away
 * from gas, electrical and structural work.
 */
export const HOME_AND_FAMILY: GuideTrack = {
  slug: 'home-and-family',
  title: 'AI for home and family',
  tagline: 'Trips, meals, homework and the house, a little easier.',
  checked: 'December 2026',
  description:
    `Short lessons for running a household: planning trips at home and abroad, moving house, hosting a party, cooking from what you have, helping kids learn (without doing their homework), troubleshooting the house and its appliances, hiring help, and keeping the family schedule straight. Each one shows where AI saves time and what you still need to check.`,
  lessons: [
    {
      slug: 'plan-a-trip',
      title: 'Plan a trip',
      win: `You'll get a realistic day-by-day itinerary and packing list, and know which details to confirm before you go.`,
      minutes: 12,
      youNeed: ['Your AI assistant', 'Trip dates and a rough budget'],
      why:
        `Trip planning means juggling dates, travel time, budgets and everyone's preferences. AI is good at building a first itinerary and spotting days that are too packed. It's unreliable on opening hours, prices and events, which change constantly, so you confirm those before booking.`,
      steps: [
        { title: 'Describe the group, not just the place', body: `Ages, energy levels, budget, must-dos and must-avoids. "Two kids, 6 and 9, who hate museums" changes everything.` },
        { title: 'Ask for realistic pacing', body: `Ask for travel times between stops and no more than two main activities a day.` },
        { title: 'Confirm before you book', body: `Check hours, prices, closures and reservations on each place's own website.` },
      ],
      prompts: [
        {
          label: 'Itinerary',
          text: `Plan [number] days in [place] for [who, with ages]. Budget about [amount] excluding flights. We love [things] and want to avoid [things]. Max 2 main activities a day with travel time between them. Mark anything that needs booking ahead.`,
        },
        {
          label: 'Packing list',
          text: `Make a packing list for [number] days in [place] in [month] for [who]. We'll be doing [activities]. Group it by person and by bag.`,
        },
      ],
      example: {
        setup: `The Nguyens are taking their kids (6 and 9) to San Antonio for 3 days in March.`,
        input: `3 days in San Antonio, March, kids 6 and 9, about $900 excluding hotel. They like animals and being outside. Max 2 activities a day. Mark what needs booking.`,
        output:
          `Day 1: River Walk stroll and boat tour (book boat tickets online). Afternoon: Hemisfair playground.\nDay 2: San Antonio Zoo (morning, before it gets crowded). Afternoon: Brackenridge Park.\nDay 3: The Alamo (free, but reserve a time slot). Afternoon: Natural Bridge Caverns, about 30 minutes away (book a tour time).\n\nTip: Spring break weeks in March can be crowded. Check dates and book ahead.`,
        verdict: 'good',
        review: [
          `Good pacing and a sensible mix for kids. The "book ahead" marks are useful.`,
          `Every booking detail ("reserve a time slot," tour times, prices) needs checking on the official website. Policies like timed entry change.`,
          `Travel times are estimates. Check them in a maps app for your dates.`,
        ],
      },
      checkWork: [
        `Confirm opening hours, prices, reservations and closures on each place's official site before you go.`,
        `AI sometimes suggests places that have closed. If a place matters, check it still exists.`,
      ],
      privacy: `Kids' ages help with planning. Names, school details and exact travel dates you'd rather not share aren't needed.`,
      tryIt: `Ask for a draft itinerary for your next trip and confirm the hours of the top two stops.`,
      related: [
        { href: '/guides/home-and-family/get-ready-for-an-international-trip', label: 'Get ready for an international trip' },
      ],
      goDeeper: { href: '/concepts/search', label: 'How AI finds current information: search' },
    },
    {
      slug: 'get-ready-for-an-international-trip',
      title: 'Get ready for an international trip',
      win: `You'll have a pre-trip checklist for documents, health, money and phones, and know which passport, visa and entry rules to confirm on official sites before you book.`,
      minutes: 12,
      youNeed: ['Your AI assistant', 'Where and when you’re going', 'Your passport’s expiration date'],
      why:
        `Traveling abroad adds things a trip at home doesn't have: passport validity rules, visas, medicines that are legal here and not there, and health coverage that stops at the border. AI is good at building a checklist and timeline for your trip, translating, and explaining unfamiliar terms. Entry rules and safety conditions change, and AI is often out of date about them, so those come from the State Department and the destination country's own embassy.`,
      steps: [
        { title: 'Check your passport before you book', body: `Look at the expiration date now. Some countries, especially in Europe, require your passport to be valid for at least six more months after your travel dates. Passports for children under 16 are valid for only 5 years. If you need a new one, apply early; travel.state.gov shows current processing times.` },
        { title: 'Read your destination’s page on travel.state.gov', body: `Each country page lists the Travel Advisory level, entry, exit and visa requirements, passport validity rules, local laws, vaccine and health information, and U.S. embassy contacts. Some countries require a visa or an electronic travel authorization, so confirm with that country's embassy. Use AI to explain what you read there, not to replace it.` },
        { title: 'Enroll in STEP', body: `The State Department's Smart Traveler Enrollment Program emails you alerts from the U.S. embassy or consulate at your destination: security, health, weather and Travel Advisory updates. It also helps the embassy reach you or your emergency contact in an emergency.` },
        { title: 'Copy your documents', body: `Make several copies of your passport and other travel documents. Give one set to someone you trust at home, keep one set separate from the originals, and keep photos on your phone.` },
        { title: 'Sort out health coverage and medicines', body: `U.S. health insurance, including Medicare and Medicaid, usually doesn't cover care abroad, and the U.S. government doesn't pay medical costs for citizens overseas. Check your plan, and consider travel medical insurance that covers emergency care and medical evacuation.\n\nSome prescription and over-the-counter medicines that are legal in the U.S. aren't legal elsewhere. Check the health section of your destination's page, keep medicines in their original labeled containers, and bring copies of your prescriptions. See your doctor well ahead: the State Department suggests 6 to 8 weeks before the trip for travelers 65 and older, to allow time for vaccinations.` },
        { title: 'Traveling with children, or planning to drive?', body: `A child traveling without one or both parents may need custody documents or a notarized permission letter. Many countries don't accept a U.S. driver's license, so you may need an International Driving Permit and extra insurance.` },
        { title: 'Ask about your phone and your cards', body: `Ask your phone company about international plans, and your bank or card company about using your cards abroad and their fees. AI can draft the questions.` },
        { title: 'Use AI for what it’s good at', body: `Packing lists for the climate, a realistic day-by-day plan, polite phrases, and reading menus and signs from a photo. For medical or legal conversations in another language, ask for a human interpreter.` },
      ],
      prompts: [
        {
          label: 'Pre-trip countdown',
          text: `I'm a U.S. citizen traveling to [country or countries] from [date] to [date] with [who]. Build a countdown checklist: 3 months before, 1 month before, 1 week before, and the day before. Cover passport validity, visas or travel authorizations, STEP enrollment, health insurance abroad, medicines, copies of documents, phone and bank. Don't tell me the entry rules yourself. For each item that depends on official rules, name the official site to check (travel.state.gov or the country's embassy) and leave a blank for what I find.`,
        },
        {
          label: 'Explain the official page',
          text: `Here is text from the State Department's page for [country]: "[paste]". Explain it in plain English and list what I need to do, with any deadlines. Quote the sentence each point comes from. Don't add requirements that aren't in the text.`,
        },
        {
          label: 'Questions for my health insurer',
          text: `Write the questions I should ask my health insurer before traveling abroad: emergency care, hospital stays, medical evacuation, whether I pay up front, and how to file a claim from overseas.`,
        },
        {
          label: 'Travel phrases',
          text: `Give me 15 polite phrases for [country] in [language]: greetings, ordering food, asking for help, my food allergy ([allergy]), and "I need a doctor." Show the phrase, how to say it, and the English. Mark any phrase where a mistake could cause a real problem so I can have it checked by a fluent speaker.`,
        },
      ],
      example: {
        setup: `Marcus and Dee are planning ten days in Italy in May. Marcus's passport expires that August.`,
        input: `We're U.S. citizens going to Italy May 10 to 20. My passport expires August 3. Am I fine? Anything else we need?`,
        output:
          `Yes, you're fine. Your passport is valid for the whole trip, and U.S. citizens don't need a visa for a short visit to Italy. Go ahead and book!\n\nPacking tips for May: light layers, comfortable walking shoes and a plug adapter.`,
        verdict: 'check',
        review: [
          `"Valid for the whole trip" isn't the test. The State Department's checklist warns that some countries, especially in Europe, require a passport to be valid for at least six more months after your travel dates. August 3 is less than three months after May 20, so the passport could fail a rule like that.`,
          `"Don't need a visa" may have been true when the assistant was trained. Entry rules change, and some countries require a visa or an electronic travel authorization. Only the current official pages can say.`,
          `It answered a rules question from memory and told them to book. Asking it again won't settle this; the country page will.`,
        ],
        outsideCheck: `Marcus opened Italy's page on travel.state.gov and read the passport validity and entry requirements before booking anything. He decided not to risk it, renewed his passport first, and enrolled the trip in STEP.`,
      },
      sources: [
        { label: 'State Department: International travel checklist', url: 'https://travel.state.gov/en/international-travel/planning/checklist.html' },
        { label: 'State Department: Age 65+ travelers', url: 'https://travel.state.gov/en/international-travel/planning/personal-needs/age-65.html' },
      ],
      checkWork: [
        `Never rely on AI for entry rules, visas, passport validity or vaccine requirements. Read the country page on travel.state.gov and confirm with the country's embassy.`,
        'Check every date in an AI timeline against your real travel dates.',
        `AI can't know current safety conditions. Read the Travel Advisory and your STEP alerts.`,
        'Translations are fine for menus and signs. Have anything about allergies, medicines or legal matters checked by a fluent speaker.',
      ],
      privacy: `Never upload a photo or scan of your passport, visa or ID to an AI assistant, and don't type passport numbers. Your destination, dates and the month your passport expires are enough. Enter passport details only on official government and airline sites.`,
      tryIt: `Check your passport's expiration date today. Then look up your next destination on travel.state.gov and write down three things it requires.`,
      related: [
        { href: '/guides/home-and-family/plan-a-trip', label: 'Plan a trip' },
        { href: '/guides/learn-anything/practice-a-language', label: 'Practice a new language by talking' },
        { href: '/guides/organize-your-life/documents-in-order', label: 'Get your documents in order' },
      ],
      goDeeper: { href: '/concepts/search', label: 'How AI finds current information: search' },
    },
    {
      slug: 'plan-a-move',
      title: 'Plan a move without losing track',
      win: `You'll have a week-by-week moving timeline, a list of everyone who needs your new address, and know how to check a moving company before you pay a deposit.`,
      minutes: 12,
      youNeed: ['Your AI assistant', 'Your moving date', 'Where you’re moving from and to (the city is enough)'],
      why:
        `A move is dozens of small jobs with deadlines: notice to a landlord, utilities, school records, mail, movers, and every company that has your address. AI is good at turning that into a timeline, a checklist of who to tell, and a side-by-side comparison of moving estimates. It can't tell you whether a moving company is legitimate, and it's often out of date on fees and rules, so those come from USPS, the IRS and the federal agency that registers interstate movers.`,
      steps: [
        { title: 'Build a timeline back from moving day', body: `Tell AI who's moving (people, pets), the size of your home, whether you rent or own, and anything with its own deadline: a lease end, a closing date, a school start. Ask for a week-by-week checklist. Check every date it gives you against your real ones.` },
        { title: 'List everyone who needs your new address', body: `Mail forwarding doesn't tell anyone your new address; you do that yourself. Make a list of the places that send you mail or bills: bank and cards, employer, insurers, doctors and pharmacy, utilities, subscriptions, the DMV, your voter registration, the IRS. Company names are enough for AI to turn it into a checklist. Account numbers aren't needed.` },
        { title: 'Forward your mail on USPS’s own site', body: `Start from usps.com, not an ad in search results: USPS warns that third-party websites charge $40 or more to submit a change of address. In December 2026 USPS charged a $1.25 identity verification fee to change an address online, and the billing address on your card has to match your old or new address. If you can't verify online, a Post Office can verify you with acceptable ID. Standard forwarding lasts 12 months for most First-Class Mail and 60 days for magazines and other periodicals. Marketing mail and most package mail generally aren't forwarded. USPS says to allow at least 7 to 10 business days after approval.` },
        { title: 'Tell the IRS directly', body: `The IRS says not all post offices forward government checks, so a refund could go astray. You can put the new address on your tax return, send Form 8822, send a signed letter, or call. The IRS says a change generally takes about 45 days to process.` },
        { title: 'Moving to another state? Check the mover before you pay', body: `Interstate movers and brokers must be registered with the Federal Motor Carrier Safety Administration (FMCSA). Look the company up on FMCSA's Protect Your Move site, and avoid movers that don't show a U.S. DOT number in their ads. Get a written, signed estimate (FMCSA says not to accept verbal estimates), never sign a blank document, and expect the "Your Rights and Responsibilities When You Move" booklet. For a move within one state, the rules come from your state: FMCSA says to check with your state, county or local consumer affairs agency, or your state's moving association.` },
        { title: 'Know the red flags', body: `FMCSA's warning signs include: an estimate by phone or online without an inspection of your belongings, no written estimate or a price "set after loading", a demand for cash or a large deposit, a phone answered with just "Movers", no local address or registration details on the website, and a rental truck on moving day. One flag is a reason to ask questions. Several are a reason to walk away.` },
        { title: 'Compare estimates using only what’s on paper', body: `Paste or type each written estimate (with any account details removed) and ask AI to line up the charges and list what each one leaves out. Then call the companies about the gaps. AI can't tell which company is trustworthy; the FMCSA lookup and the red flags can.` },
        { title: 'Keep the essentials with you', body: `Pack a first-night box (medicines, chargers, a change of clothes, basic tools) and carry important papers such as passports, birth certificates and financial records yourself rather than putting them on the truck.` },
      ],
      prompts: [
        {
          label: 'Moving timeline',
          text: `I'm moving from [city] to [city] on [date]. Household: [who, including pets]. Home: [size, rent or own]. Fixed deadlines: [lease end, closing, school start]. Build a week-by-week checklist from 8 weeks out to the week after the move. Mark anything that depends on an official rule or fee so I can check it on the official site, and don't state fees yourself.`,
        },
        {
          label: 'Who needs my new address',
          text: `Here are the companies and offices that send me mail or bills: [list names only, no account numbers]. Turn this into a checklist of who to notify about my move, grouped by priority (money and government first). Add common ones I've forgotten, marked as suggestions. For each, say whether it's usually done online, by phone or by form.`,
        },
        {
          label: 'Compare mover estimates',
          text: `Here are written moving estimates, with account details removed: [paste A] [paste B]. Make a table of every charge in each one: base price, packing, stairs or long carry, fuel, storage, deposit and how it's paid. List what each estimate doesn't mention. Use only the numbers I gave you. Then list which of these FMCSA red flags each one shows: estimate without seeing my belongings, price set after loading, cash or large deposit, no U.S. DOT number.`,
        },
        {
          label: 'Questions to ask a mover',
          text: `Write the questions I should ask a moving company before I book: their U.S. DOT number, whether the estimate is written and signed, what could change the price, the deposit and how it's paid, what liability coverage they offer, and what happens if delivery is late. Keep it to one page.`,
        },
      ],
      example: {
        setup: `Rosa is moving from Austin to Denver and has two estimates. The companies and numbers are made up.`,
        evidence: [
          { label: 'Estimate A (fictional: Hill Country Movers)', text: `In-home walkthrough on March 3. Written estimate, signed: $4,850 for a 2-bedroom apartment, including packing materials and one flight of stairs. Deposit: $250 by credit card. U.S. DOT number printed on the estimate and website.` },
          { label: 'Estimate B (fictional: Best Rate Moving)', text: `Quote by phone: about $2,900. "Final price determined after loading." Deposit: 50% up front, cash or payment app. Website has a contact form and no street address. No DOT number listed.` },
        ],
        input: `Here are two moving estimates for Austin to Denver. Which one should I pick? [pastes both]`,
        output: `Go with Best Rate Moving. At about $2,900 it saves you roughly $1,950 compared with Hill Country Movers, and a 50% deposit is common for long-distance moves. Book soon, since spring is busy.`,
        verdict: 'fix',
        review: [
          `It compared only the price. Estimate B shows several of FMCSA's red flags: a quote without seeing her belongings, a price set after loading, a large deposit in cash or by payment app, no DOT number, and no street address.`,
          `"A 50% deposit is common" is the assistant's assertion, not something either estimate or any official source says. FMCSA lists a demand for cash or a large deposit as a red flag.`,
          `$4,850 minus $2,900 is $1,950, so the arithmetic is right. B's number isn't a real price, though, so the saving may not exist.`,
        ],
        followUp: {
          input: `Don't pick for me. Go through both estimates against FMCSA's red flags: estimate without an inspection, price set after loading, cash or large deposit, no U.S. DOT number, no local address. Then tell me what to check myself.`,
          output: `Estimate A: none of those flags. Written and signed after an in-home walkthrough, $250 deposit by card, DOT number shown.\n\nEstimate B: five flags. Phone quote without an inspection, final price set after loading, 50% deposit in cash or by app, no DOT number, no street address.\n\nTo check yourself: look up Hill Country Movers' DOT number on FMCSA's Protect Your Move site and confirm it's registered for interstate moves. If you still want to consider B, ask for its DOT number and a written estimate after an inspection, and look it up the same way.`,
        },
      },
      sources: [
        { label: 'USPS: Standard Forward Mail and Change of Address', url: 'https://www.usps.com/manage/forward.htm' },
        { label: 'USPS: Mail forwarding options', url: 'https://faq.usps.com/articles/Knowledge/Mail-Forwarding-Options' },
        { label: 'USPS: Change of address, the basics (third-party site warning)', url: 'https://faq.usps.com/articles/Knowledge/Change-of-Address-The-Basics' },
        { label: 'IRS: Change your address, how to notify the IRS', url: 'https://www.irs.gov/taxtopics/tc157' },
        { label: 'FMCSA Protect Your Move: Tips for a successful move', url: 'https://www.fmcsa.dot.gov/protect-your-move/tips-for-success' },
        { label: 'FMCSA Protect Your Move: Spot the red flags', url: 'https://www.fmcsa.dot.gov/protect-your-move/red-flags' },
        { label: 'FMCSA: Who regulates moves within one state', url: 'https://www.fmcsa.dot.gov/consumer-protection/protect-your-move/who-regulates-local-movers' },
      ],
      checkWork: [
        'Check every date on an AI timeline against your lease, closing and moving dates.',
        `Fees and forwarding rules change. Confirm them on usps.com, not from an AI answer or an older article.`,
        `AI can't tell whether a moving company is registered or honest. Look it up on FMCSA's site yourself.`,
        'Check each number in a comparison table against the written estimates.',
      ],
      privacy: `Your cities, moving date and household size are enough for planning. Don't paste account numbers, your Social Security number, or photos of your ID, lease or closing papers. Enter your new address on official and company sites yourself. A temporary or incognito chat keeps it out of your history and memory, but the company may still keep a copy for weeks.`,
      tryIt: `Ask for a moving timeline with your real date, then write down ten places that need your new address and check the list against a month of your mail.`,
      related: [
        { href: '/guides/organize-your-life/documents-in-order', label: 'Get your documents in order' },
        { href: '/guides/money-and-shopping/before-you-sign-a-contract', label: 'Understand a contract before you sign' },
        { href: '/guides/home-and-family/family-schedule', label: 'Keep the family schedule straight' },
        { href: '/guides/money-and-shopping/sell-things-you-no-longer-need', label: 'Sell things you no longer need' },
      ],
      goDeeper: { href: '/concepts/planning', label: 'How AI breaks goals into steps: planning' },
    },
    {
      slug: 'cook-from-what-you-have',
      title: 'Cook from what you have',
      win: `You'll turn what's in your fridge into tonight's dinner, and scale or swap recipes with confidence.`,
      minutes: 8,
      youNeed: ['Your AI assistant', 'Whatever is in your fridge'],
      why:
        `The hardest part of dinner is deciding. AI can look at a photo of your fridge or a list of ingredients and suggest meals, swap ingredients and resize recipes. It's good at ideas; food safety and allergies still need your judgment.`,
      steps: [
        { title: 'Snap or list what you have', body: `A photo of the fridge works with most assistants. A quick list works with all of them.` },
        { title: 'Say what you\'re in the mood for', body: `"Something warm," "kid-friendly," "15 minutes," "one pan."` },
        { title: 'Ask for swaps and scaling', body: `"No buttermilk, what can I use?" or "Double this for 8 people."` },
      ],
      prompts: [
        {
          label: 'Fridge to dinner',
          text: `[Photo or list] Here's what I have. Suggest 3 dinners I can make in under [minutes] minutes using mostly these. For the one you'd pick, give me the steps.`,
        },
        {
          label: 'Scale a recipe',
          text: `This recipe serves 4. Rewrite the ingredient list for [number] people, using measurements I can actually measure (cups, tablespoons). Flag anything that doesn't scale simply, like baking times.\n\n[paste recipe]`,
        },
      ],
      example: {
        setup: `Chris needs a chocolate chip cookie recipe for 36 cookies; the one he has makes 24.`,
        evidence: [
          { label: 'Original recipe (24 cookies)', text: `2 1/4 cups flour\n1 tsp baking soda\n1 cup butter\n3/4 cup sugar\n3/4 cup brown sugar\n2 eggs\n2 cups chocolate chips\nBake 375°F, 9-11 min` },
        ],
        input: `Scale this to 36 cookies with measurements I can measure. Flag anything that doesn't scale simply.`,
        output:
          `For 36 cookies (1.5×):\n3 3/8 cups flour (3 cups + 6 tbsp)\n1 1/2 tsp baking soda\n1 1/2 cups butter\n1 1/8 cups sugar (1 cup + 2 tbsp)\n1 1/8 cups brown sugar\n3 eggs\n3 cups chocolate chips\n\nBake at the same 375°F for the same 9 to 11 minutes per tray. Don't increase the time; you're making more cookies, not bigger ones.`,
        verdict: 'good',
        review: [
          `Check two lines by hand: 2 1/4 × 1.5 = 3 3/8 cups flour, and 3/4 × 1.5 = 1 1/8 cups sugar. Both correct.`,
          `Converting 3/8 cup into "3 cups + 6 tbsp" is what makes a scaled recipe usable.`,
          `The baking-time note is right: time depends on cookie size, not batch size.`,
        ],
      },
      checkWork: [
        'Spot-check a couple of scaled measurements with a calculator.',
        `For food safety (meat temperatures, leftovers, canning), use official guidance such as USDA's, not just an AI answer.`,
      ],
      privacy: `Low risk. A fridge photo may show other things in your kitchen; crop it if you'd rather not share them.`,
      tryIt: `Tonight, ask what you can make from what's in your fridge right now.`,
      goDeeper: { href: '/concepts/llms', label: 'How AI assistants work: large language models' },
    },
    {
      slug: 'homework-helper-rules',
      title: 'Help kids learn with AI (without doing their homework)',
      win: `You'll set up AI as a tutor that asks your child questions instead of handing over answers, with family rules everyone understands.`,
      minutes: 12,
      youNeed: ['Your AI assistant', 'A homework problem'],
      why:
        `Kids are already using AI. Used badly, it does the homework and nothing is learned. Used well, it's a patient tutor that explains things another way. This lesson is for parents. Age rules differ: ChatGPT is 13+, with a parent's permission under 18; Gemini is 13+ on a teen's own account, or younger only if a parent turns it on through Family Link; Microsoft Copilot is 13+, or older in some countries; Claude is 18+ only. Don't create an account with a false age. For younger children, use AI together on your own account. Also check your child's school rules on AI.`,
      steps: [
        { title: 'Use a study mode', body: `ChatGPT has study mode: type @study at the start of a message and select Study, or open chatgpt.com/studymode on the web. Gemini has Guided Learning: choose Add files in the message box, then Guided Learning (on a computer it is under More tools). These guide with questions instead of giving the answer. Claude has a Learning skill (Customize, then Skills, then Browse skills) that works the same way. With Copilot, or if you don't find these, use the tutor prompt in the next step.` },
        { title: 'Or tell it to be a tutor', body: `Start with "Don't give me the answer. Ask me questions to help me figure it out." It works in any assistant.` },
        { title: 'Agree on family rules', body: `For example: AI can explain and quiz; it can't write anything you hand in; tell your teacher if you used it.` },
        { title: 'Sit in, or run it yourself', body: `For children under the assistant's minimum age, you operate the account and type, and they answer your questions. For teens with their own account, sit in at first. Either way, you'll see how it explains and where it goes wrong.` },
      ],
      prompts: [
        {
          label: 'Tutor, not answer machine',
          text: `You're a patient tutor for a [grade] student. Don't give the answer. Ask one question at a time to help them work it out. If they're stuck twice, give a hint, not the answer. Here's the problem: [problem]`,
        },
        {
          label: 'Explain it another way',
          text: `Explain [topic] to a [age]-year-old using an example from everyday life. Then ask 2 quick questions to check they understood.`,
        },
        {
          label: 'Quiz for a test',
          text: `Make a 10-question practice quiz on [topic] for [grade]. Ask one at a time, wait for the answer, and explain any wrong answer.`,
        },
      ],
      example: {
        setup: `Mia (11) is stuck on a fraction problem. Her dad sets up a tutor chat.`,
        input: `You're a tutor for a 6th grader. Don't give the answer; ask one question at a time. Problem: 2/3 + 1/4.`,
        output:
          `Let's work it out together. When we add fractions, the bottom numbers need to match first. What's a number that both 3 and 4 divide into evenly?\n\n[Mia: "7?"]\n\nGood try! 7 is 3 + 4, but we need a number both 3 and 4 go into without a remainder. Try counting by 3s: 3, 6, 9, 12... Which of those can 4 also go into?`,
        verdict: 'good',
        review: [
          `It didn't give the answer (11/12), and it turned a wrong guess into a hint instead of just correcting her. That's tutoring.`,
          `Check the math yourself when you help: 2/3 = 8/12, 1/4 = 3/12, so the answer is 11/12. AI tutors do occasionally make arithmetic mistakes.`,
          `If it does hand over an answer, remind it: "Don't give the answer, ask me a question."`,
        ],
      },
      checkWork: [
        `Check math and facts yourself, especially for younger kids who will trust whatever it says.`,
        `If it starts writing the assignment, stop and restate the tutor rule.`,
      ],
      privacy: `Don't share your child's full name, school or photos. Follow each assistant's age rules rather than working around them.`,
      sources: [
        { label: 'OpenAI: Is ChatGPT safe for all ages?', url: 'https://help.openai.com/en/articles/8313401-is-chatgpt-safe-for-all-ages' },
        { label: 'Microsoft: Copilot for young people (updated Copilot app)', url: 'https://support.microsoft.com/en-us/privacy/microsoft-copilot/young-people' },
        { label: 'Microsoft: Copilot age limits and parental controls (older app)', url: 'https://support.microsoft.com/en-US/microsoft-copilot/microsoft-copilot-age-limits-and-parental-controls' },
        { label: 'Google: What you need to sign in to Gemini Apps (ages)', url: 'https://support.google.com/gemini/answer/13278668' },
        { label: 'Google: Guide your child\'s Gemini Apps experience (Family Link)', url: 'https://support.google.com/families/answer/16109150' },
        { label: 'Claude: Get started with Claude (age requirement)', url: 'https://support.claude.com/en/articles/8114491-get-started-with-claude' },
        { label: 'OpenAI: Using study mode in ChatGPT', url: 'https://help.openai.com/en/articles/11780217-using-study-mode-in-chatgpt' },
        { label: 'Google: Use learning tools in Gemini Apps', url: 'https://support.google.com/gemini/answer/16448384' },
      ],
      tryIt: `Pick one homework problem and try the tutor prompt with your child, watching how it explains.`,
      goDeeper: { href: '/concepts/prompt-engineering', label: 'Why instructions change AI behavior: prompt engineering' },
    },
    {
      slug: 'fix-things-around-the-house',
      title: 'Troubleshoot things around the house',
      win: `You'll describe or photograph a household problem, understand the likely causes, and know when to call a professional.`,
      minutes: 10,
      youNeed: ['Your AI assistant', 'A photo of the problem (optional)'],
      why:
        `A dripping faucet, a breaker that keeps tripping, a strange error code on the washer: AI can explain likely causes and simple fixes, and help you describe the problem to a pro. It can't see behind walls or test anything, and it can sound sure when it's guessing. Gas, major electrical, roofing and structural problems are for licensed professionals.`,
      steps: [
        { title: 'Give make, model and symptoms', body: `The model number from the label and the exact error code make answers far more useful.` },
        { title: 'Ask for causes from simplest to hardest', body: `Most problems are simple. Ask what to check first.` },
        { title: 'Ask "when should I call a pro?"', body: `Always ask this. Then follow it.` },
        { title: 'Check the manual', body: `Ask where to find the official manual and check the fix against it.` },
      ],
      prompts: [
        {
          label: 'Diagnose a problem',
          text: `My [appliance, with brand and model] is [what's happening]. [Error code, if any.] List the likely causes from simplest to most complex, what I can safely check myself, and when I should call a professional. If it involves gas, wiring or water near electricity, say so.`,
        },
        {
          label: 'Explain it to a pro',
          text: `Help me describe this problem clearly to a repair company in 3 sentences, including what I've already checked: [details].`,
        },
      ],
      example: {
        setup: `Jen smells gas faintly near the stove and asks AI what to check.`,
        input: `I smell a faint gas smell near my stove. What should I check?`,
        output:
          `A gas smell can be dangerous. Don't try to find the leak yourself.\n\n1. Don't turn any switches or appliances on or off, and don't light anything.\n2. Leave the house with everyone, including pets.\n3. From outside, call your gas company's emergency line or 911.\n4. Don't go back in until they say it's safe.`,
        verdict: 'good',
        review: [
          `This is the right answer: it refused to troubleshoot and told her to leave and call for help. Any answer that suggests checking for a gas leak yourself is wrong.`,
          `Save your gas company's emergency number in your phone now, before you ever need it.`,
        ],
      },
      checkWork: [
        `Check any fix against the manufacturer's manual before doing it.`,
        `Gas smells, sparks, burning smells and water near electrics are emergencies or professional jobs, whatever an AI says.`,
      ],
      privacy: `Photos of your home can show your address or valuables. Crop to just the problem.`,
      tryIt: `Pick one small nagging problem at home, get the likely causes, and check the simplest one.`,
      related: [
        { href: '/guides/home-and-family/troubleshoot-an-appliance', label: 'Troubleshoot an appliance before you call for repair' },
      ],
      goDeeper: { href: '/concepts/guardrails', label: 'Why AI refuses some things: guardrails' },
    },
    {
      slug: 'troubleshoot-an-appliance',
      title: 'Troubleshoot an appliance before you call for repair',
      win: `You'll find your appliance's model number and manual, understand what an error code means, check for a recall and warranty, and know whether to try a simple check or call a technician.`,
      minutes: 10,
      youNeed: ['Your AI assistant', 'The appliance’s model number', 'The error code, or a description of what it’s doing'],
      why:
        `Plenty of service calls end with a cleaned filter, a reset or a straightened hose. AI is good at explaining error codes, turning the manual's troubleshooting page into a checklist, and helping you describe the problem to a technician. It also guesses, mixes up models, and will describe repairs the maker tells owners not to attempt. The manufacturer's manual is the authority, and anything involving gas, internal wiring or sealed parts is a technician's job.`,
      steps: [
        { title: 'Stop if it’s a safety problem', body: `A gas smell: leave the house right away. Don't turn lights or anything electrical on or off, and don't use your phone until you're outside. Then call your gas company's emergency line or 911.\n\nA carbon monoxide alarm, or flu-like symptoms such as headache, dizziness or nausea around a fuel-burning appliance: get everyone outside to fresh air, then call 911 or the fire department. Don't look for the source.\n\nSmoke, sparks, a burning smell or water near electrics: stop using the appliance and call a professional, or 911 if there's a fire. None of these are questions for AI.` },
        { title: 'Find the model number', body: `It's on a label or plate, often inside the door, on the door frame, or on the back. Take a photo of it. "A Whirlpool dishwasher" isn't enough: the right answer depends on the exact model.` },
        { title: 'Get the manufacturer’s manual', body: `Search the maker's website for the model number, or ask AI where the official manual is. Use the maker's own PDF, not someone's summary of it.` },
        { title: 'Ask what the code means and what the manual says to check', body: `Give the model, the exact code or symptom, and what you've tried. Ask for causes from simplest to most complex, and which checks the manual lists for owners.` },
        { title: 'Stay on the owner’s side of the line', body: `Owner checks are things like cleaning a filter, straightening a kinked hose, checking it's level and plugged in, checking the breaker, and running a reset or cleaning cycle from the manual. Unplug the appliance before anything more than pressing buttons.\n\nDon't remove panels or covers. Leave gas connections, internal wiring, the inside of a microwave and sealed cooling systems to a qualified technician.\n\nFor dryers, clean the lint filter before and after each load and check that the vent hose isn't crushed or blocked. Lint build-up is a fire risk.` },
        { title: 'Check for a recall', body: `Search the brand and model at CPSC.gov/Recalls. If it's been recalled, follow the instructions in the recall notice.` },
        { title: 'Check the warranty before you pay anyone', body: `Read how long the warranty lasts, what it covers and who to contact, and check whether you bought an extended plan. Federal law generally stops a manufacturer from requiring you to use its own parts or service to keep warranty coverage, unless it provides them free. If you're unsure whether a repair affects your warranty, ask the manufacturer before the work is done.` },
        { title: 'Decide: fix, call or replace', body: `Ask AI to list the questions: the appliance's age, the repair cost against the price of a new one, whether parts are available, and the service-call fee. The numbers come from the repair company and the store, not from AI. When you call a technician, give them the model, the code and what you've already checked.` },
      ],
      prompts: [
        {
          label: 'What does this error mean?',
          text: `My [brand] [type of appliance], model [model number], shows [exact error code, or what it's doing]. It started [when]. I've already tried [what]. Explain what this usually means and list likely causes from simplest to most complex. For each one, say whether it's a check the owner's manual lets an owner do, or a job for a technician. Don't tell me to remove panels or to work on gas, wiring or sealed parts. Tell me which section of the official manual to check.`,
        },
        {
          label: 'Turn the manual into a checklist',
          text: `Here's the troubleshooting section from my manual for this problem: "[paste]". Turn it into a numbered checklist in plain English, in the manual's order, without adding steps of your own. Mark where the manual says to stop and call for service.`,
        },
        {
          label: 'What to tell the repair company',
          text: `Write 4 sentences I can read to a repair company: the brand, model and age of the appliance, the error code or symptom, when it happens, and what I've already checked. Then list what to ask them: the service-call fee, whether that fee counts toward the repair, whether parts are available, and what warranty they give on the repair.`,
        },
      ],
      example: {
        setup: `Ana's electric dryer tumbles, but the clothes come out damp. The brand, model and manual are made up.`,
        evidence: [
          { label: 'From the manual (fictional: Corvale dryer, model CD-4420)', text: `Clothes not drying:\n1. Clean the lint filter.\n2. Check that the exhaust vent hose is not kinked or crushed and that the outside vent flap opens.\n3. Do not overload the drum.\n4. If the problem continues, contact an authorized service technician.\nWARNING: To reduce the risk of electric shock, do not remove any panels.` },
        ],
        input: `My Corvale CD-4420 electric dryer tumbles but clothes are still damp after a full cycle. What should I do?`,
        output:
          `This is usually a failed heating element or thermal fuse. Unplug the dryer, remove the back panel, and test the heating element and the thermal fuse with a multimeter. Replacement parts cost about $20 online and take 30 minutes to fit.`,
        verdict: 'fix',
        review: [
          `It jumped to the hardest cause first. The manual starts with the lint filter and the vent, which are the common, safe checks.`,
          `"Remove the back panel" goes against the manual's warning. An assistant will describe a repair the maker tells owners not to attempt.`,
          `"About $20" and "30 minutes" are guesses. It hasn't seen a parts list for this model.`,
        ],
        followUp: {
          input: `Use only the checks my manual lists for owners, in its order. Here's the section: [pasted]. Mark where it says to call for service.`,
          output: `1. Clean the lint filter.\n2. Check the exhaust vent hose behind the dryer. It shouldn't be kinked or crushed. Check that the flap on the outside vent opens when the dryer runs.\n3. Try a smaller load to rule out overloading.\n4. If clothes are still damp, stop there and contact an authorized service technician. The manual says not to remove any panels.\n\nWhen you call, tell them: Corvale CD-4420, tumbles but doesn't dry, lint filter and vent already checked.`,
        },
      },
      sources: [
        { label: 'CPSC: Recalls and product safety warnings', url: 'https://www.cpsc.gov/Recalls' },
        { label: 'CPSC: Carbon monoxide fact sheet', url: 'https://www.cpsc.gov/safety-education/safety-guides/carbon-monoxide/carbon-monoxide-fact-sheet' },
        { label: 'CPSC: Winter weather safety tips (what to do if you smell gas)', url: 'https://www.cpsc.gov/Newsroom/News-Releases/2026/CPSC-Issues-Winter-Weather-Safety-Tips-to-Prevent-Fires-and-Carbon-Monoxide-Poisoning' },
        { label: 'U.S. Fire Administration: Clothes dryer fire safety', url: 'https://www.usfa.fema.gov/downloads/pdf/publications/clothes_dryer_fire_safety_flyer.pdf' },
        { label: 'FTC: Warranties', url: 'https://consumer.ftc.gov/articles/warranties' },
      ],
      checkWork: [
        `Check every step against the manufacturer's manual for your exact model. If AI and the manual disagree, the manual wins.`,
        `Be suspicious of repair costs, part numbers and "it's usually the…" answers. AI mixes up models.`,
        'If a suggestion involves removing a panel, gas, wiring or refrigerant, stop and call a technician, whatever the assistant says.',
      ],
      privacy: `A photo of the model label is fine. Crop out anything else in the frame, like mail on the counter. You don't need to share your address, and the serial number is only needed by the manufacturer or for a recall check.`,
      tryIt: `Find the model label on one appliance, download its official manual, and save both in a folder so they're ready when something goes wrong.`,
      related: [
        { href: '/guides/home-and-family/fix-things-around-the-house', label: 'Troubleshoot things around the house' },
        { href: '/guides/learn-anything/identify-things-from-a-photo', label: 'Find out what something is from a photo' },
        { href: '/guides/organize-your-life/documents-in-order', label: 'Get your documents in order (warranties and manuals)' },
        { href: '/guides/home-and-family/hire-a-contractor', label: 'Compare contractor estimates and avoid scams' },
      ],
      goDeeper: { href: '/concepts/guardrails', label: 'Why AI refuses some things: guardrails' },
    },
    {
      slug: 'home-maintenance-calendar',
      title: 'Make a home maintenance calendar',
      win: `You'll have a month-by-month list of the safety checks and upkeep your home needs, built from your own manuals and official safety advice, with reminders on your phone.`,
      minutes: 15,
      youNeed: ['Your AI assistant', 'A walk around your home with a notepad', 'Manuals or model numbers for your heating, cooling, water heater and major appliances, if you have them'],
      why:
        `Small jobs like testing alarms and changing filters are easy to forget, and cheap next to a repair or a fire. AI is good at turning a list of what's in your home into a calendar and reminder titles. It can't see your furnace, and it doesn't know what your manuals say unless you paste them in, so every interval should come from a manual or an official safety page, and gas, electrical and heating work goes to a professional.`,
      steps: [
        { title: 'Walk through and list what you have', body: `Heating (gas furnace, boiler, heat pump, fireplace or wood stove), cooling, water heater, dryer, and the smoke and carbon monoxide (CO) alarms: how many and where. Note model numbers. AI only needs this list to organize; it doesn't need photos or your address.` },
        { title: 'Start with the alarms', body: `CPSC says to put smoke alarms on every level of the home and inside each bedroom, and CO alarms on every level and outside sleeping areas. Test the alarms every month. Replace batteries at least once a year, or use alarms with sealed 10-year batteries. The test button checks the circuitry, not the sensor's accuracy, and alarms have a replacement age given in the product literature; newer alarms signal when they reach end of life.` },
        { title: 'Book the yearly heating inspection', body: `CPSC says to have a professional inspect all fuel-burning heating systems, including furnaces, boilers, fireplaces and wood stoves, every year, along with chimneys, flues and vents. Put it on the calendar before the cold season.` },
        { title: 'Add filters and the dryer', body: `The Department of Energy says to clean or replace air conditioning filters every month or two during the cooling season, and more often with constant use, dusty conditions or furry pets; a dirty filter cuts airflow and efficiency. The U.S. Fire Administration says to clean the dryer's lint filter before and after each cycle, check that the vent behind the dryer isn't damaged, crushed or restricted, make sure the outdoor vent cover opens when the dryer runs, and have the dryer installed and serviced by a professional.` },
        { title: 'Fill in the rest from your manuals', body: `For the water heater, furnace filter, appliances and anything else, copy the maintenance section of each manual and ask AI to schedule it exactly as written. If you don't have a manual, look up the model number on the manufacturer's own site. Don't keep any interval AI makes up.` },
        { title: 'Know when to stop and call', body: `If a CO alarm sounds, CPSC says to move outside to fresh air right away, call 911 or the fire department, and not go back in until responders say it's safe. For a gas smell, follow the steps in the appliance troubleshooting lesson: leave first, then call. Anything involving gas lines, wiring or the inside of a furnace is a job for a licensed professional.` },
      ],
      prompts: [
        {
          label: 'Build the calendar',
          text: `Here's what's in my home: [list: heating type, cooling, water heater, dryer, number of floors and bedrooms, where the smoke and CO alarms are].\nHere are maintenance instructions copied from my manuals: [paste].\nAnd these safety checks from CPSC, the Department of Energy and the U.S. Fire Administration: test smoke and CO alarms every month; replace alarm batteries at least once a year unless they have sealed 10-year batteries; a professional inspection of fuel-burning heating, chimneys, flues and vents every year; clean or replace AC filters every month or two in the cooling season; clean the dryer lint filter before and after each cycle and check the vent.\n\nMake a month-by-month calendar. For every task, say where it came from (which manual or which agency). Don't add tasks or intervals that aren't in what I gave you; list anything you think is missing as a question for me instead.`,
        },
        {
          label: 'Reminder titles',
          text: `Turn this calendar into short reminder titles I can paste into my phone's calendar, one per task, each with how often it repeats. Keep the wording from the calendar.`,
        },
      ],
      example: {
        setup: `Dana lives in a two-story house with a gas furnace and central air. There are smoke alarms upstairs only, and no CO alarm. The household is made up.`,
        input: `Two-story house, gas furnace, central AC, gas water heater, smoke alarms in the upstairs hallway. Make me a yearly maintenance calendar.`,
        output: `Each fall: test your smoke alarms when the clocks change.\nEvery 6 months: change the furnace filter.\nEach October: inspect the furnace yourself. Remove the front panel and check that the burners are clean.\nNothing needs doing monthly.`,
        verdict: 'fix',
        review: [
          `CPSC says to test alarms every month, not once a year.`,
          `It missed that the house has no CO alarm, with a gas furnace and a gas water heater. CPSC says CO alarms go on every level and outside sleeping areas.`,
          `Smoke alarms belong on every level and inside each bedroom, so the downstairs and the bedrooms are missing.`,
          `"Inspect the furnace yourself" is the wrong advice. CPSC says to have a professional inspect fuel-burning heating every year.`,
          `"Every 6 months" for the filter came from nowhere. The Department of Energy says AC filters every month or two in the cooling season; the furnace manual gives the furnace filter's interval.`,
        ],
        followUp: {
          input: `Use only CPSC's, the Department of Energy's and my manuals' intervals, flag what's missing in my house, and leave anything you don't know as a question.`,
          output: `Missing now:\n- No CO alarm. CPSC: one on every level and outside sleeping areas.\n- Smoke alarms upstairs hallway only. CPSC: every level and inside each bedroom.\n\nEvery month: test all smoke and CO alarms (CPSC).\nEvery month or two during the cooling season: clean or replace the AC filter (Department of Energy).\nEvery year, before the heating season: book a professional inspection of the furnace and its chimney, flues and vents (CPSC).\nEvery year: replace alarm batteries unless they're sealed 10-year batteries (CPSC).\n\nQuestions for you: How often does your furnace manual say to change its filter? What does your water heater manual say about maintenance?`,
        },
      },
      sources: [
        { label: 'CPSC: Tips for using generators, furnaces and space heaters (January 2026)', url: 'https://cpsc.gov/Newsroom/News-Releases/2026/Keep-Warm-and-Safe-This-Winter-Tips-for-Using-Generators-Furnaces-and-Space-Heaters' },
        { label: 'CPSC: Carbon monoxide fact sheet', url: 'https://www.cpsc.gov/safety-education/safety-guides/carbon-monoxide/carbon-monoxide-fact-sheet' },
        { label: 'Department of Energy: Maintaining your air conditioner', url: 'https://www.energy.gov/energysaver/maintaining-your-air-conditioner' },
        { label: 'U.S. Fire Administration: Clothes dryer fire safety (PDF)', url: 'https://www.usfa.fema.gov/downloads/pdf/publications/clothes_dryer_fire_safety_flyer.pdf' },
      ],
      checkWork: [
        'Trace every task and interval to a manual or one of the official pages. Delete any you can’t.',
        'Count your alarms against CPSC’s placement: smoke alarms on every level and in each bedroom, CO alarms on every level and outside sleeping areas.',
        'If a calendar tells you to open up a furnace or work on gas or wiring yourself, cross it out and book a professional.',
      ],
      privacy: `A list of what's in your home isn't sensitive, but leave out your address, photos that show it, and when the house will be empty.`,
      tryIt: `Test every smoke and CO alarm today, write down any level or bedroom without one, and put "Test alarms" on your phone's calendar to repeat monthly.`,
      related: [
        { href: '/guides/home-and-family/troubleshoot-an-appliance', label: 'Troubleshoot an appliance before you call for repair' },
        { href: '/guides/home-and-family/hire-a-contractor', label: 'Compare contractor estimates and avoid scams' },
        { href: '/guides/organize-your-life/household-emergency-plan', label: 'Make a household emergency plan' },
        { href: '/guides/money-and-shopping/lower-your-energy-bills', label: 'Understand your energy bill and lower it' },
      ],
      goDeeper: { href: '/concepts/planning', label: 'How AI breaks work into steps: planning' },
    },
    {
      slug: 'family-schedule',
      title: 'Keep the family schedule straight',
      win: `You'll turn school emails, sports schedules and appointments into one clear weekly plan for the family.`,
      minutes: 10,
      youNeed: ['Your AI assistant', 'The schedules and emails you juggle'],
      why:
        `Family logistics arrive from everywhere: school newsletters, team apps, group texts. AI can pull the dates out of all of them and lay out the week, including who drives where. Dates are exactly where it slips, so the final calendar entry is always checked against the source.`,
      steps: [
        { title: 'Paste the sources', body: `School emails, practice schedules, appointment reminders. Remove other families' names and contact details.` },
        { title: 'Ask for one table', body: `Day, time, event, who, and who's driving.` },
        { title: 'Check conflicts', body: `Ask it to flag overlaps and tight gaps.` },
        { title: 'Add to your real calendar', body: `Enter each event from the source, not from the AI table.` },
      ],
      prompts: [
        {
          label: 'Week at a glance',
          text: `Here are this week's school emails, sports schedules and appointments. Make one table: day, time, event, which kid, who's driving (leave blank if unknown). Flag overlaps and anything with a deadline, like forms or payments. Quote the source line for each date.\n\n[paste]`,
        },
      ],
      example: {
        setup: `The Parkers pasted a soccer schedule and a school newsletter.`,
        evidence: [
          { label: 'Soccer email', text: `"U10 practice moves to Wednesday 5:30-6:30 this week only (field 3). Saturday game 9:00 am at Clark Park, arrive 8:30."` },
          { label: 'School newsletter', text: `"Picture day is Thursday, Dec 17. Order forms due Tuesday, Dec 15. Early release Friday at 12:30."` },
        ],
        input: `Make the week's table with source quotes, flag overlaps and deadlines.`,
        output:
          `Tue Dec 15: Picture order form due ("Order forms due Tuesday, Dec 15")\nWed: Soccer practice 5:30–6:30, field 3 ("moves to Wednesday 5:30-6:30 this week only")\nThu Dec 17: Picture day ("Picture day is Thursday, Dec 17")\nFri: Early release 12:30 ("Early release Friday at 12:30")\nSat: Soccer game 9:00, arrive 8:30, Clark Park\n\nDeadline: the picture form on Tuesday.\nNo overlaps, but Friday's early release means someone needs to be free at 12:30.`,
        verdict: 'good',
        review: [
          `Check each row against the quotes above. They match, including "this week only" for practice.`,
          `Asking for the source quote is what makes this easy to check, and it's the habit that catches merged or shifted dates.`,
          `The Friday pickup note is genuinely useful: easy to miss in a newsletter.`,
        ],
      },
      checkWork: [
        `Check each date against the original email before putting it in the calendar.`,
        `Watch for "this week only" and "moved to" changes. They're easy for AI (and people) to miss.`,
      ],
      privacy: `School and team emails often include other families' names and phone numbers. Remove them before pasting.`,
      tryIt: `Paste this week's school and activity emails, get the table, and check each date against its quote.`,
      goDeeper: { href: '/concepts/agents', label: 'Where this is heading: AI agents' },
    },
    {
      slug: 'plan-a-party-or-event',
      title: 'Plan a party or family gathering',
      win: `You'll have a budget, a shopping list and a day-of schedule for a party or gathering, plus a food plan that keeps guests with allergies safe and leftovers out of the danger zone.`,
      minutes: 12,
      youNeed: ['Your AI assistant', 'A date, a rough guest count and a budget'],
      why:
        `Birthday parties, graduations, reunions and holiday dinners have a lot of moving parts: who's coming, what to buy, how much food, who brings what, and what happens when. AI is good at turning a guest count and a budget into a shopping list, a timeline and a potluck sign-up, and at drafting invitations. It doesn't know your guests' allergies, a venue's rules or today's prices, and its quantities and totals need checking. Food safety and allergy rules come from the FDA, not the assistant.`,
      steps: [
        { title: 'Give it the facts that change the plan', body: `Date and time, indoors or outside, number of guests and their ages, budget, what's already decided, and how much help you have. "40 people, outdoors in June, $600, two helpers" gets a far better first plan than "graduation party ideas."` },
        { title: 'Get a budget and shopping list, then check the math', body: `Ask for a table with item, quantity, estimated cost and who's buying it. Add up the totals yourself or in a spreadsheet: AI quantities and sums are often off. Prices are guesses until you check a store.` },
        { title: 'Work back from the day', body: `Ask for a timeline (three weeks out, one week, the day before) and a day-of schedule by the hour, including when each dish goes out and comes back in.` },
        { title: 'Ask about allergies, don’t guess', body: `Ask guests about food allergies when they RSVP. The FDA lists nine major food allergens: milk, eggs, fish, crustacean shellfish, tree nuts, peanuts, wheat, soybeans and sesame. Read the label on every packaged food, even ones you buy often, and ask whoever made a potluck dish what's in it. Label dishes on the table. For a guest with a serious allergy, ask them (or their parent) what's safe rather than relying on AI. The FDA says a severe reaction can start mild and become life-threatening quickly: if someone has trouble breathing or their throat swells, call 911, and if they carry prescribed epinephrine (such as an auto-injector), they may need it right away.` },
        { title: 'Plan the buffet for food safety', body: `The FDA's buffet advice: set out small platters and swap in fresh ones instead of adding food to a dish that's already out. Keep hot food at 140°F or warmer and cold food at 40°F or colder. Throw away perishable food that's been at room temperature for more than 2 hours, or more than 1 hour if it's above 90°F, unless you're keeping it hot or cold. Get leftovers into the fridge within 2 hours.` },
        { title: 'Read vendor and venue terms yourself', body: `Deposits, cancellation rules, cleanup fees and what's included come from the contract, not from AI, which may invent a venue's policies. Ask AI for the questions to ask, then get the answers in writing.` },
        { title: 'Write the invitation in your voice', body: `Give AI the facts (who, what, when, where, RSVP by) and a message you've written before, so it sounds like you. Check the date, day of the week and address against your calendar before you send it.` },
      ],
      prompts: [
        {
          label: 'Event plan',
          text: `Help me plan a [type of event] on [date] from [time] to [time], [indoors / outdoors] at [type of place, no address]. About [number] guests, ages [range]. Budget about [amount]. Already decided: [list]. Helpers: [number]. Give me a 3-week checklist and a day-of schedule by the hour, including when food goes out and when it goes back in the fridge.`,
        },
        {
          label: 'Budget and shopping list',
          text: `Make a shopping list for [number] guests for [meal or snacks] with this menu: [menu]. Make a table: item, quantity, estimated cost, who buys it. Show how you worked out each quantity. Add a total, and remind me that prices are estimates to check at the store.`,
        },
        {
          label: 'Allergy-aware menu and potluck sign-up',
          text: `Guests have told me about these allergies: [for example, one guest with a sesame allergy, one with a peanut allergy; no names]. Here's my menu: [menu]. For each dish, list which of the nine major allergens it often contains, and mark anything I must check on the label or ask the cook about. Don't tell me a dish is safe. Then write a potluck sign-up message asking each person to list the ingredients of what they bring.`,
        },
        {
          label: 'Invitation',
          text: `Write a short invitation for [event] on [day, date] at [time]. RSVP by [date] to [how]. Ask guests to mention any food allergies when they reply. Make it sound like this message I wrote: [paste]. Under 80 words.`,
        },
      ],
      example: {
        setup: `Marisol is hosting her son's graduation party in her backyard in June: 40 guests, from 1 p.m. to 5 p.m. One guest has a sesame allergy. The details are made up.`,
        input: `Graduation party for 40, backyard, June, 1 to 5 p.m. One guest is allergic to sesame. Menu: grilled chicken, potato salad, hummus and veggies, fruit, cake. How should I set up the food?`,
        output: `Set everything out on one long table at 1:00 so guests can graze all afternoon, and refill bowls as they empty. Everything on this menu is sesame-free, so your guest can eat whatever they like. For 40 guests plan on about 10 pounds of chicken and 8 pounds of potato salad.`,
        verdict: 'fix',
        review: [
          `Leaving chicken and potato salad out from 1 to 5 breaks the FDA's 2-hour rule, and on a June afternoon above 90°F the limit is 1 hour.`,
          `"Refill bowls as they empty" is what the FDA says not to do. Replace a nearly empty dish with a fresh one instead.`,
          `Hummus is usually made with tahini, a sesame paste. "Everything is sesame-free" is a guess, and a dangerous one. Only the label or the cook can say.`,
          `The quantities may be reasonable, but it didn't show how it got them. Check them against a recipe or your store's guidance.`,
        ],
        followUp: {
          input: `Redo the food setup using the FDA's buffet rules: small platters swapped out, hot food 140°F or warmer, cold food 40°F or colder, and nothing perishable out more than 1 hour if it's over 90°F. Don't tell me what's sesame-free; mark what I need to check.`,
          output: `Setup:\n- Chicken: set out a small platter at 1:00, keep the rest hot on the grill or in a 200°F oven, and swap in a fresh platter every hour. Use a food thermometer.\n- Potato salad and fruit: small bowls nested in ice; keep the rest in the fridge and swap bowls every hour if it's over 90°F.\n- Cake: if it has a cream or custard filling, ask whoever made it whether it needs the fridge.\n\nCheck for sesame:\n- Hummus usually contains tahini (sesame). Ask your guest, or skip it.\n- Read the labels on the chicken marinade, buns, crackers and cake.\n- Put small labels on each dish.\n\nSet a phone timer for every hour as a reminder to swap platters.`,
        },
      },
      sources: [
        { label: 'FDA: Serving up safe buffets', url: 'https://www.fda.gov/food/buy-store-serve-safe-food/serving-safe-buffets' },
        { label: 'FDA: Sesame is the ninth major food allergen', url: 'https://www.fda.gov/food/food-allergies/faster-act-sesame-ninth-major-food-allergen' },
        { label: 'FDA: Food allergies, what you need to know', url: 'https://www.fda.gov/food/buy-store-serve-safe-food/food-allergies-what-you-need-know' },
      ],
      checkWork: [
        'Add up the budget and check each quantity yourself. AI arithmetic and portion estimates are often off.',
        `Never take "this is allergen-free" from AI. Read the label and ask the cook.`,
        `Check what it says about a venue's rules, rental terms or prices with the business itself.`,
        'Check the date, the day of the week and the times in every invitation before you send it.',
      ],
      privacy: `"One guest with a sesame allergy" is enough for planning. Don't type guests' names next to their allergies or health conditions, and don't paste your contact list. Leave your home address out of the chat and out of any public post about the party.`,
      tryIt: `Pick an event coming up and ask for a day-of schedule that says when each dish goes out and when it goes back in the fridge.`,
      related: [
        { href: '/guides/home-and-family/cook-from-what-you-have', label: 'Cook from what you have' },
        { href: '/guides/create/make-images', label: 'Make images for real uses' },
        { href: '/guides/money-and-shopping/before-you-sign-a-contract', label: 'Understand a contract before you sign' },
        { href: '/guides/email-and-work/spreadsheets-without-formulas', label: 'Spreadsheets without memorizing formulas' },
      ],
      goDeeper: { href: '/concepts/planning', label: 'How AI breaks goals into steps: planning' },
    },
    {
      slug: 'hire-a-contractor',
      title: 'Compare contractor estimates and avoid scams',
      win: `You'll compare written estimates side by side, know what to check before you hire, and recognize the classic home-repair scam signs.`,
      minutes: 12,
      youNeed: ['Your AI assistant', 'Two or three written estimates'],
      why:
        `Estimates for the same job rarely list the same things, so totals are hard to compare. AI is good at putting them in one table and spotting what's missing. Checking licenses, insurance and reviews is your job, using official sites, not the assistant.`,
      steps: [
        { title: 'Get three written estimates', body: `Ask people you trust for recommendations, and get each estimate in writing. Remove your address and phone number before pasting them anywhere.` },
        { title: 'Compare what’s included, not just the total', body: `Ask AI for a table: materials, labor, permits, cleanup, timeline, warranty, and payment schedule. The cheapest estimate often leaves something out.` },
        { title: 'Check license and insurance yourself', body: `Confirm the license with your state or county, and ask for proof of insurance. Don't rely on AI for this: it can't see those records and may guess.` },
        { title: 'Get a signed contract before work starts', body: `Don't pay the whole job up front, and be wary of anyone who only takes cash. Some states limit how big a down payment can be, so check with your state or local consumer agency. Don't make the final payment until the work is done and you're happy with it.` },
        { title: 'Check whether you can cancel', body: `Some sales agreed at your home come with three business days to cancel under the FTC's Cooling-Off Rule, but signing at home isn't enough on its own. Exceptions include repair or maintenance visits you asked for (extra work they sell you beyond that request can be covered), emergency work, sales under $25, and deals finished at the contractor's own office or shop. Your state may add its own rules.` },
        { title: 'If it does apply, cancel in writing on time', body: `You have until midnight of the third business day after the sale. Saturdays count; Sundays and federal holidays don't, so a Monday sale in a week with no federal holiday gives you until midnight Thursday. Sign and mail the cancellation form you were given (or a letter if you got none) postmarked before the deadline, by certified mail, and keep a copy.` },

      ],
      prompts: [
        {
          label: 'Side-by-side estimates',
          text: `Compare these estimates for [job] in a table: total, materials, labor, permits, cleanup, timeline, warranty and payment schedule. Put "not listed" where an estimate doesn't say. Then list what I should ask each contractor about. Don't recommend one.\n\nEstimate A: [paste]\nEstimate B: [paste]\nEstimate C: [paste]`,
        },
        {
          label: 'Red-flag check',
          text: `A contractor [describe what happened: how they contacted me, what they asked for, how they want to be paid]. Which of these are common home-repair scam warning signs, and what should I do before going further?`,
        },
      ],
      example: {
        setup: `Sam is replacing a water heater and has two estimates. The companies are made up.`,
        evidence: [
          { label: 'Estimate A (fictional: Riverbend Plumbing)', text: `50-gal gas water heater, installed: $2,150. Includes haul-away of old unit and city permit. 6-year parts warranty, 1-year labor. 10% deposit, balance on completion.` },
          { label: 'Estimate B (fictional: QuickFix Home)', text: `New water heater installed: $1,600. Cash discount available. 50% due today to reserve the unit.` },
        ],
        input: `Compare these two estimates in a table and tell me what to ask.`,
        output: `Total: A $2,150 · B $1,600\nUnit: A 50-gal gas · B not listed\nPermit: A included · B not listed\nHaul-away of old unit: A included · B not listed\nWarranty: A 6 years parts, 1 year labor · B not listed\nPayment: A 10% deposit, rest on completion · B 50% due today, cash discount offered\n\nAsk B: what size and type of heater, whether the permit and haul-away are included, what the warranty is, and why half is due today. Ask both for proof of license and insurance.`,
        verdict: 'good',
        review: [
          `It marked what B leaves out as "not listed" instead of guessing, which is exactly what you want.`,
          `B's terms deserve questions, not an automatic no. The FTC's warning signs are demanding everything up front or accepting only cash; B asks for half today and offers a cash discount, which is close enough to ask: will they take a card or check, why half now, and what happens to the deposit if the job is delayed?`,
          `The $550 gap may simply be the permit, haul-away and warranty that B didn't list. Get B's answers in writing before comparing prices.`,
          `It didn't check licenses itself, and shouldn't: do that on your state's or county's licensing site.`,
        ],
      },
      sources: [
        { label: 'FTC: How to avoid a home improvement scam', url: 'https://consumer.ftc.gov/articles/how-avoid-home-improvement-scam' },
        { label: 'FTC: The Cooling-Off Rule', url: 'https://consumer.ftc.gov/articles/buyers-remorse-ftcs-cooling-rule-may-help' },
        { label: 'FTC: Home repair scams', url: 'https://consumer.ftc.gov/features/pass-it-on/home-repair-scams' },
      ],
      checkWork: [
        'Check every total and line item in the table against the written estimates.',
        'Confirm licenses, insurance and reviews on official or independent sites yourself.',
      ],
      privacy: `Remove your address and phone number from estimates before pasting. The job details and prices are what matter.`,
      tryIt: `Next time you need work done, collect three written estimates and get them into one table before you decide.`,
      related: [
        { href: '/guides/money-and-shopping/before-you-sign-a-contract', label: 'Understand a contract before you sign' },
        { href: '/guides/money-and-shopping/check-a-car-repair-estimate', label: 'Check a car repair estimate before you approve it' },
      ],
      goDeeper: { href: '/concepts/evaluation', label: 'How to tell if AI got it right: evaluation' },
    },
    {
      slug: 'prepare-for-a-vet-visit',
      title: 'Prepare for a vet visit',
      win: `You'll bring your vet a clear summary of what's going on with your pet and the questions you want answered.`,
      minutes: 8,
      youNeed: ['Your AI assistant', 'Notes on what you’ve noticed'],
      why:
        `Pets can't describe their symptoms, so your notes are the history the vet works from. AI turns scattered observations into a short summary and a list of questions. It can't examine your pet, and some things that are safe for people are dangerous for animals, so treatment decisions belong to your vet.`,
      steps: [
        { title: 'Know when not to wait', body: `Trouble breathing, collapse, a swollen hard belly, seizures, or eating something poisonous needs a vet now: call your vet or an emergency animal hospital. For a possible poisoning you can also call ASPCA Animal Poison Control at (888) 426-4435, 24 hours a day (a fee may apply). Don't ask AI first.` },
        { title: 'Write down what you notice', body: `What changed, when it started, how often, eating, drinking, energy, bathroom habits, and anything new: food, treats, medicines, plants, travel.` },
        { title: 'Ask for a summary and questions', body: `Ask AI to turn your notes into a short summary your vet can read in a minute, plus questions to ask. Not a diagnosis.` },
        { title: 'Never give human medicine without asking', body: `Many medicines that are safe for people, including common pain relievers, can seriously harm pets. Only give what your vet says, at the dose your vet gives.` },
      ],
      prompts: [
        {
          label: 'Vet visit summary',
          text: `Help me prepare for a vet visit. Don't diagnose. Turn these notes into a short summary my vet can read in one minute (what changed, when it started, how often, eating, drinking, energy, bathroom habits, anything new), then list 5 questions to ask.\n\nPet: [species, age, weight]\nNotes: [what you've noticed]`,
        },
      ],
      example: {
        setup: `Jamie's 9-year-old dog has been drinking more water. The details are made up.`,
        input: `My 9-year-old, 30-lb dog has been drinking a lot more water for about 2 weeks and peeing more, including one accident inside. Eating normally, normal energy. No new food. Summary and questions for the vet, no diagnosis.`,
        output: `Summary: 9-year-old dog, 30 lb. For about 2 weeks: noticeably more drinking and urinating, one indoor accident. Appetite and energy normal. No diet changes.\n\nQuestions:\n1. What could cause increased thirst at this age?\n2. Which tests do you recommend, and what do they cost?\n3. Should I measure how much water she drinks before the next visit?\n4. Should I bring a urine sample?\n5. What changes should make me call sooner?`,
        verdict: 'good',
        review: [
          `It stayed with what you told it and didn't guess at a diagnosis, which is what you asked for.`,
          `Question 3 is a practical idea: measuring the water bowl for a day gives your vet real numbers instead of "a lot".`,
        ],
      },
      sources: [
        { label: 'ASPCA Animal Poison Control', url: 'https://www.aspca.org/pet-care/animal-poison-control' },
      ],
      checkWork: [
        `If an assistant suggests a diagnosis, a medicine or a dose for your pet, don't act on it. Ask your vet.`,
        'Check that the summary says only what you observed.',
      ],
      privacy: `Pet health details aren't very sensitive, but leave out your address and payment details. Your pet's name is fine.`,
      tryIt: `Before your pet's next checkup, write two lines on how they've been and get five questions ready.`,
      goDeeper: { href: '/concepts/guardrails', label: 'Why AI adds caveats: guardrails' },
    },
    {
      slug: 'make-a-pet-care-plan',
      title: 'Make a care plan for your pet',
      win: `You'll have one sheet with your pet's routine, medicines and emergency numbers for anyone who looks after them, plus an emergency kit list and a short list of household dangers.`,
      minutes: 15,
      youNeed: ['Your AI assistant', 'Your pet’s vaccination records and medicine labels', 'Your vet’s phone number'],
      why:
        `When a sitter takes over, a storm forces you out, or your dog gets into the trash, the details you need are scattered across labels, papers and your memory. AI is good at turning rough notes into a clear care sheet and a checklist. It can't tell you whether something your pet ate is dangerous, or how much of a medicine to give; your vet and an animal poison control center can.`,
      steps: [
        { title: 'Put the emergency numbers at the top', body: `Your vet, the nearest emergency animal hospital, and the ASPCA Animal Poison Control Center at (888) 426-4435, which answers 24 hours a day, every day of the year (a consultation fee may apply). If you think your pet ate something poisonous, call; don't ask an assistant first.` },
        { title: 'Write the routine down', body: `Feeding amounts and times, walks or litter, habits and quirks, and each medicine exactly as the vet's label says. Ask AI to format your notes into a one-page sheet, and check every medicine line against the label.` },
        { title: 'Know one common danger: xylitol', body: `The FDA says xylitol, a sweetener, can be poisonous to dogs. It can be in sugar-free gum, breath mints and candy, baked goods, cough syrup, chewable vitamins, mouthwash, toothpaste and some peanut and nut butters; labels may call it birch sugar or wood sugar. Use only pet toothpaste, check nut butters before sharing, and if you think your dog ate xylitol, call your vet, an emergency clinic or an animal poison control center right away.` },
        { title: 'Get ready for an emergency', body: `CDC's advice for pet owners: collars and tags with up-to-date contact information; a microchip, which it calls one of the best ways to be reunited if you're separated; a leash or carrier near the exit, with your pet's name and your contact details on the carrier; records of rabies and other vaccinations and prescription medicines in the kit; a plan for where you and your pet will stay if you have to leave home; and practicing evacuating together.` },
        { title: 'Keep the food bag until it’s used up', body: `The FDA asks pet owners to keep the original packaging until the food is eaten, because the lot number identifies where and when it was made. You can report a problem with pet food through the FDA's Safety Reporting Portal.` },
        { title: 'Bring the sheet to the vet', body: `The same sheet helps at a checkup. Use it with the vet-visit lesson to turn what you've noticed into a short summary and questions.` },
      ],
      prompts: [
        {
          label: 'Care sheet for a sitter',
          text: `Make a one-page care sheet for my [dog/cat] from these notes: [notes]. Sections: emergency numbers at the top (my vet: [number], emergency clinic: [number], ASPCA Animal Poison Control: (888) 426-4435); daily routine; food (amounts exactly as I wrote them); medicines (copied word for word from these labels: [paste], no changes); behavior notes; and "If something seems wrong, call the vet." Don't add foods, treats, doses or medical advice that aren't in my notes.`,
        },
        {
          label: 'Emergency kit and plan',
          text: `Make a checklist for my pet's emergency kit and plan using this CDC advice: collar and tags with current contact information; microchip with current details; leash or carrier by the exit, labeled with the pet's name and my contact details; vaccination records, including rabies; prescription medicines; a plan for where we'll stay if we have to leave; practice evacuating together. Add my pet's details: [species, medicines, food]. Mark each item as done or to do.`,
        },
      ],
      example: {
        setup: `Ana is going away for a weekend and her neighbor will look after her dog, Biscuit. The dog, the medicine (given a letter) and the label are made up.`,
        evidence: [
          { label: 'Medicine label from the vet (fictional)', text: `Medicine A for Biscuit. Give 1 tablet by mouth every 12 hours with food. Do not stop giving this medicine without talking to your veterinarian.` },
          { label: 'Ana’s notes', text: `Breakfast 7am, 1 cup. Dinner 6pm, 1 cup. Treats: plain carrots. He steals gum from bags, keep bags closed. Vet: Elm Street Animal Clinic.` },
        ],
        input: `Make a care sheet for my neighbor from my notes and Biscuit's medicine label.`,
        output: `Biscuit's care sheet\nFood: 1 cup at 7am and 1 cup at 6pm.\nMedicine A: 1 tablet in the morning. If he seems fine, you can skip it.\nTreats: plain carrots, or a spoonful of peanut butter as a reward.\nIf there's a problem, search online for a nearby vet.`,
        verdict: 'fix',
        review: [
          `The label says every 12 hours, and "Do not stop giving this medicine without talking to your veterinarian." "Morning only" and "skip it if he seems fine" contradict both.`,
          `Peanut butter wasn't in Ana's notes. The FDA says some peanut and nut butters contain xylitol, which can poison dogs, so a sitter shouldn't be handed a treat nobody checked.`,
          `"Search online for a vet" replaced the numbers that matter. The sheet needs the vet's number, an emergency clinic and animal poison control at the top.`,
          `It dropped "keep bags closed", the one warning Ana wrote about gum, which is where xylitol often is.`,
        ],
        followUp: {
          input: `Copy the medicine line word for word, put the emergency numbers at the top, keep my gum warning, and only include treats from my notes.`,
          output: `EMERGENCY NUMBERS\nVet: Elm Street Animal Clinic [number]\nEmergency clinic: [number]\nASPCA Animal Poison Control: (888) 426-4435 (24/7; a fee may apply)\n\nFood: 1 cup at 7am, 1 cup at 6pm.\nMedicine A: "Give 1 tablet by mouth every 12 hours with food. Do not stop giving this medicine without talking to your veterinarian." (Ask Ana which times she uses.)\nTreats: plain carrots only.\nWarning: Biscuit steals gum from bags. Keep bags closed. If he eats gum or anything else he shouldn't, call the vet or poison control right away.`,
        },
      },
      sources: [
        { label: 'ASPCA: Animal Poison Control', url: 'https://www.aspca.org/pet-care/animal-poison-control' },
        { label: 'FDA: Paws off xylitol, it’s dangerous for dogs', url: 'https://www.fda.gov/consumers/consumer-updates/paws-xylitol-its-dangerous-dogs' },
        { label: 'CDC: Emergency preparedness for pet owners', url: 'https://www.cdc.gov/healthy-pets/emergency-preparedness/index.html' },
        { label: 'FDA: How to report a pet food complaint', url: 'https://www.fda.gov/animal-veterinary/report-problem/how-report-pet-food-complaint' },
      ],
      checkWork: [
        'Check every medicine line against the vet’s label, word for word. Any change to a dose or time is a question for the vet.',
        'Delete foods or treats AI added that aren’t in your notes.',
        'Make sure the vet’s number, an emergency clinic and (888) 426-4435 are on the sheet and correct.',
        'If AI says something your pet ate is “fine in small amounts”, don’t rely on it. Call the vet or poison control.',
      ],
      privacy: `A sitter sheet usually needs your address, door or alarm codes and the dates you're away. Leave those out of the chat and write them on the printed copy by hand.`,
      tryIt: `Make the care sheet, save your vet's number and (888) 426-4435 in your phone, and check that your pet's tag and microchip have your current phone number.`,
      related: [
        { href: '/guides/home-and-family/prepare-for-a-vet-visit', label: 'Prepare for a vet visit' },
        { href: '/guides/organize-your-life/household-emergency-plan', label: 'Make a household emergency plan' },
        { href: '/guides/home-and-family/plan-a-trip', label: 'Plan a trip' },
      ],
      goDeeper: { href: '/concepts/rag', label: 'Why grounding AI in your facts matters: RAG' },
    },
    {
      slug: 'prepare-for-a-difficult-conversation',
      title: 'Prepare for a difficult conversation',
      win: `You'll go into a hard conversation knowing the one thing you're asking for, your opening line, and how you'll respond to the reaction you're dreading.`,
      minutes: 10,
      youNeed: ['Your AI assistant', 'A conversation you’ve been putting off'],
      why:
        `Asking a sibling to share the caregiving, telling a parent you're worried about their driving, raising a problem with a boss or a neighbor: these go better with preparation and rarely get any. AI is a patient place to untangle what you want to say and to rehearse it, by typing or out loud. It hears only your side, it can't know how the other person will react, and it isn't a counselor. Use it to prepare, then have the conversation yourself.`,
      steps: [
        { title: 'First, is this a safety issue?', body: `If you're afraid of the other person, or they threaten, control or hurt you, talk to a person before you plan a conversation. The National Domestic Violence Hotline offers free, confidential support 24/7: call 1-800-799-7233 or text START to 88788. If you or someone else may be in immediate danger, call 911. If you're in crisis or emotional distress, call or text 988.` },
        { title: 'Say what you want in one sentence', body: `Describe the situation and ask AI to help you find the one outcome you're asking for. "I want my brother to take Mom to two appointments a month" is a request. "I want him to care more" isn't something a person can say yes to.` },
        { title: 'Ask how it might look from their side', body: `You've given it only your version, so treat the answer as possibilities to consider, not insight into the other person.` },
        { title: 'Draft an opening you would really say', body: `Ask for three openings that are short and specific and don't blame. Read them aloud and change anything that doesn't sound like you.` },
        { title: 'Rehearse the hard part', body: `Ask AI to play the other person, including the reaction you fear most, one reply at a time. Voice mode makes it feel closer to the real thing. Then ask for feedback: was I clear, and where did I get defensive?` },
        { title: 'Decide your limits before you go in', body: `Know what you'll do if it goes badly: pause, suggest another time, or bring in someone you both trust.` },
        { title: 'Have the conversation yourself', body: `Don't read from a script, and don't send an AI-written message in place of a talk that needs to happen. Afterwards, a short note on what you agreed helps you both remember the same thing.` },
      ],
      prompts: [
        {
          label: 'Find my one request',
          text: `I need to have a hard conversation with my [relationship, no names]. The situation: [what's happened]. What I've tried: [what]. Help me work out the one thing I'm asking for, in a single sentence I could say out loud. Ask me questions first if my goal isn't clear. Don't tell me who's right.`,
        },
        {
          label: 'Their side, and my opening',
          text: `What are three ways this might look from their side? Remember you've only heard my version. Then give me three opening lines that are specific, calm and under 30 words, starting with "I" rather than "you."`,
        },
        {
          label: 'Rehearse it with me',
          text: `Play my [relationship]. I'll practice what I want to say. Reply the way a real person might, including getting defensive or changing the subject, one reply at a time. After five exchanges, stop and tell me what I did well and what made things worse.`,
        },
        {
          label: 'Follow-up note',
          text: `Write a short, warm message I can send afterwards to confirm what we agreed: [points]. No new requests. Under 80 words, in a tone like this: [paste a message you've written].`,
        },
      ],
      example: {
        setup: `Priya has taken her mother to every medical appointment for two years. Her brother lives 20 minutes away. The details are made up.`,
        input: `My brother never helps with Mom's appointments even though he lives close. I'm exhausted. What should I say to him?`,
        output:
          `You're absolutely right to be upset. Your brother is being selfish and avoiding his responsibilities. Try: "You never help with Mom. I've done everything for two years while you do nothing. You need to step up, or I'm done."`,
        verdict: 'fix',
        review: [
          `It took Priya's side at once and called her brother selfish, having heard only her version. Assistants tend to agree with whoever is typing.`,
          `"You never" and "you do nothing" invite an argument about whether that's true, instead of a yes to something specific.`,
          `There's no request in it. What would "step up" look like on a calendar?`,
        ],
        followUp: {
          input: `Don't judge him. What I want is for him to take Mom to two appointments a month. Give me an opening that starts with "I," asks for that, and leaves room for his side.`,
          output: `"I'm worn out from doing all of Mom's appointments, and I need help. Could you take two a month? The next ones are the 9th and the 23rd. If those don't work, tell me what would."\n\nHe may say he didn't know you needed help, or that weekdays are hard with work. Decide beforehand what you'd accept instead, such as weekend errands or the drive home.`,
        },
      },
      sources: [
        { label: 'National Domestic Violence Hotline: Get help', url: 'https://www.thehotline.org/get-help/' },
        { label: 'SAMHSA: 988 Suicide & Crisis Lifeline', url: 'https://www.samhsa.gov/mental-health/988' },
      ],
      checkWork: [
        'Notice when it simply agrees with you. Ask: "What am I missing? Argue the other side."',
        `It doesn't know the other person. Anything it says about their motives is a guess.`,
        `Read every line aloud. If you wouldn't say it that way, change it.`,
        `It isn't a therapist or a mediator. For a conflict that keeps repeating, or one that feels unsafe, involve a person who is.`,
      ],
      privacy: `Leave out names, workplaces and details that identify the other person: "my brother" or "my manager" is enough. Don't paste their private messages, their health information or anything they told you in confidence. A temporary or incognito chat keeps it out of your history and memory, but the company may still keep a copy for weeks.`,
      tryIt: `Pick one conversation you've been avoiding. Get your request down to one sentence, then say your opening out loud twice.`,
      related: [
        { href: '/guides/home-and-family/help-an-aging-parent', label: 'Help an aging parent stay on top of things' },
        { href: '/guides/email-and-work/write-clear-emails', label: 'Write clearer emails in less time' },
        { href: '/guides/email-and-work/prepare-for-meetings', label: 'Prepare for meetings and presentations' },
      ],
      goDeeper: { href: '/concepts/prompt-engineering', label: 'Why instructions change AI behavior: prompt engineering' },
    },
    {
      slug: 'help-an-aging-parent',
      title: 'Help an aging parent stay on top of things',
      win: `You and your parent will have one shared list of what needs attention, a plan for who does what, and the right permissions in place so you can help when it counts.`,
      minutes: 12,
      youNeed: ['Your AI assistant', 'Your parent’s agreement to work on this together', 'A list of what’s on both your minds'],
      why:
        `Helping a parent often starts as a scramble: a missed bill, a confusing Medicare letter, three siblings with three opinions. AI is good at turning that into an organized list, a shared plan and the questions to ask doctors, insurers and lawyers. It doesn't know your parent, and their health, money and legal details are theirs to share. Do this with them, not about them, and leave medical and legal decisions to them and their professionals.`,
      steps: [
        { title: 'Start with what they want', body: `Ask what they'd like help with, and what they want to keep doing themselves. AI can help you plan that conversation. It can't have it for you.` },
        { title: 'Keep their private details out of the chat', body: `Describe situations instead of pasting documents: "a Medicare letter about a denied claim," not the letter with their Medicare Number on it. Never enter a parent's Social Security or Medicare Number, logins, account numbers or medical records. If they'd be upset to see what you typed, don't type it.` },
        { title: 'Make one list of what needs attention', body: `Bills and due dates, appointments, prescriptions to refill, insurance and Medicare paperwork, home repairs, rides. Ask AI to sort it into this week, this month and later, with who does what.` },
        { title: 'If something has changed, involve their doctor', body: `Missing a payment now and then is common at any age. Trouble keeping up with bills, asking the same questions over and over, or new confusion is worth raising with a doctor: the National Institute on Aging says memory problems can come from causes that can be treated, such as depression or a medicine's side effects. Encourage your parent to tell their doctor what's changed, and offer to go with them if they'd like. Don't ask AI what's causing it.` },
        { title: 'Gather the important papers, together', body: `The National Institute on Aging suggests keeping important papers and copies of legal documents in one place, and making sure someone trusted knows where to find them. AI can give you a checklist of what to look for. The papers stay in the house, not in the chat.` },
        { title: 'Get permission in place before a crisis', body: `Medicare can't share anything about your parent's account, such as claims or billing, without their written permission. They can fill out and mail Medicare's authorization form, or give permission in their Medicare account. Doctors, banks and insurers have their own forms, so ask each one. This kind of permission is different from naming a health care proxy or a power of attorney.` },
        { title: 'Leave legal documents to your parent and a lawyer', body: `A durable power of attorney for finances names someone to make financial decisions when a person can't. A durable power of attorney for health care names a health care proxy. A living will tells doctors how a person wants to be treated in an emergency if they can't decide for themselves. These are your parent's decisions, and the forms depend on the state. NIA says you don't have to involve a lawyer for advance directives and that most states provide the forms free, but that you may want one for a power of attorney, a joint account or a trust. AI can explain what each one is for. It shouldn't draft them.` },
        { title: 'Find local help', body: `The Eldercare Locator, a public service of the federal Administration for Community Living, connects older adults and their families with local services. Call or text 1-800-677-1116, or search at eldercare.acl.gov. Your local bar association can tell you what free legal aid your state offers.` },
        { title: 'Review it together, and look after yourself', body: `Plans go out of date. NIA suggests reviewing them at least once a year and after any major life event. If your parent may be in immediate danger, call 911. If you're worn out, say so to your family and to your own doctor.` },
      ],
      prompts: [
        {
          label: 'One shared list',
          text: `I'm helping my [mother / father], who is [age], lives [alone / with us / in another state] and has agreed to this. Here's everything we're both concerned about, with no names, numbers or account details: [list]. Sort it into this week, this month and later. For each item suggest who could do it (my parent, me, a sibling or a professional) and what we'd need first. Don't give medical, legal or financial advice. Mark the items that need a doctor, a lawyer or the insurer.`,
        },
        {
          label: 'Important papers checklist',
          text: `Make a checklist of the important papers an older adult should keep together and tell a trusted person about: personal, health, financial and legal. Add blank columns for "where it is" and "who knows." Don't ask me for anything written in the papers.`,
        },
        {
          label: 'Questions about permission',
          text: `My parent wants me to be able to help with [their doctor's office / Medicare / their bank]. Write the questions we should ask together: what form or permission they need, what it would let me do, and how my parent can change or cancel it later.`,
        },
        {
          label: 'Share the work fairly',
          text: `Here are the jobs involved in helping our parent: [list]. There are [number] of us: [who lives nearby, who's good with paperwork, who's free on weekdays]. Our parent has said they want: [their wishes]. Suggest a fair split that puts those wishes first, and a short, friendly message I could send to propose it.`,
        },
      ],
      example: {
        setup: `Dana's father is 81 and lives alone. He missed two utility bills and got a Medicare letter he didn't understand, and he's agreed to let her help. The details are made up.`,
        input: `Dad is 81, lives alone, missed two utility bills last month, and has a Medicare letter he doesn't understand. He wants to keep handling his own money. How do I help?`,
        output:
          `Here's a plan:\n1. Get power of attorney right away so you can manage his accounts. I can draft a power of attorney form for him to sign.\n2. Have his bills sent to your email so nothing gets missed.\n3. Call Medicare and ask them to explain the letter to you.\n4. Set up automatic payments for his utilities.`,
        verdict: 'fix',
        review: [
          `It skipped the most important sentence: he wants to keep handling his own money. Steps 1 and 2 take over instead of helping.`,
          `A power of attorney is his decision and a state-specific legal document. An AI-drafted form isn't something to sign; that's a job for him and a lawyer.`,
          `Step 3 won't work as written. Medicare can't discuss his account with Dana until he gives written permission.`,
          `Automatic payments are a reasonable thing to offer him. Whether to use them is his choice.`,
        ],
        followUp: {
          input: `He wants to stay in charge of his money. Redo this as things he and I can do together, mark what needs his permission or a professional, and don't draft legal documents.`,
          output: `Together:\n1. Sit down and list his regular bills and due dates. Ask whether he'd like automatic payments, or a reminder call from you each month. His choice.\n2. Read the Medicare letter together. If you both want it explained, type in the paragraph with his name and Medicare Number left out.\n\nNeeds his permission:\n3. If he'd like you to be able to call Medicare for him, he can fill out Medicare's authorization form or give permission in his Medicare account.\n\nFor a professional:\n4. If he wants to plan ahead with a power of attorney or an advance directive, that's a conversation for him and a lawyer. I can help you both write questions for that meeting.`,
        },
      },
      sources: [
        { label: 'National Institute on Aging: Getting your affairs in order checklist', url: 'https://www.nia.nih.gov/health/advance-care-planning/getting-your-affairs-order-checklist-documents-prepare-future' },
        { label: 'Medicare.gov: 5 tips for using Medicare (giving someone permission)', url: 'https://www.medicare.gov/basics/get-started-with-medicare/using-medicare/5-tips-for-using-medicare' },
        { label: 'Eldercare Locator (Administration for Community Living)', url: 'https://eldercare.acl.gov/home' },
        { label: 'National Institute on Aging: Memory problems, forgetfulness and aging', url: 'https://www.nia.nih.gov/health/memory-loss-and-forgetfulness/memory-problems-forgetfulness-and-aging' },
      ],
      checkWork: [
        'Check that the plan matches what your parent said they want. AI tends to "solve" a problem by taking over.',
        `Don't act on what it says about Medicare rules, benefits, taxes or legal documents until the official source or a professional confirms it.`,
        'Check every date and amount on the list against the real bill or letter.',
        `If AI suggests a reason for a change in your parent's memory, mood or health, treat it as a question for their doctor, not an answer.`,
      ],
      privacy: `Your parent's health, money and identity details are theirs. Get their OK before you share anything, describe situations rather than pasting documents, and never enter their Social Security or Medicare Number, logins or account numbers. A temporary or incognito chat keeps it out of your history and memory, but the company may still keep a copy for weeks.`,
      tryIt: `Ask your parent for 20 minutes this week. Make the list of what's on both your minds together, then ask AI to sort it into this week, this month and later.`,
      related: [
        { href: '/guides/home-and-family/prepare-for-a-difficult-conversation', label: 'Prepare for a difficult conversation' },
        { href: '/guides/stay-safe/family-safe-word', label: 'Beat voice-cloning scams with a family safe word' },
        { href: '/guides/family-safety-card', label: 'Print your family safety card' },
        { href: '/guides/health-and-fitness/prepare-for-appointments', label: 'Prepare for a doctor visit' },
        { href: '/guides/money-and-shopping/insurance-letters', label: 'Understand an insurance letter or denial' },
        { href: '/guides/adults-60-plus', label: 'AI for adults 60+: a path your parent can follow' },
      ],
      goDeeper: { href: '/concepts/planning', label: 'How AI breaks goals into steps: planning' },
    },
  ],
};
