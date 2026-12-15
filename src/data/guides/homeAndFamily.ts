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
    `Five lessons for running a household: planning trips, cooking from what you have, helping kids learn (without doing their homework), troubleshooting things around the house, and keeping the family schedule straight. Each one shows where AI saves time and what you still need to check.`,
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
      goDeeper: { href: '/concepts/search', label: 'How AI finds current information: search' },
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
        { title: 'Use a study mode', body: `ChatGPT has study mode: type @study at the start of a message and select Study, or open chatgpt.com/studymode on the web. Gemini has Guided Learning: choose Add files in the message box, then Guided Learning (on a computer it is under More tools). These guide with questions instead of giving the answer. Claude's learning mode is part of Claude for Education, so with Claude on a personal account, or with Copilot, use the tutor prompt in the next step.` },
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
        { label: 'Microsoft: Copilot age limits and parental controls', url: 'https://support.microsoft.com/en-US/microsoft-copilot/microsoft-copilot-age-limits-and-parental-controls' },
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
      goDeeper: { href: '/concepts/guardrails', label: 'Why AI refuses some things: guardrails' },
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
  ],
};
