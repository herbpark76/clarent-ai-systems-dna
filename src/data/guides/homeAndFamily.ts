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
        `Kids are already using AI. Used badly, it does the homework and nothing is learned. Used well, it's a patient tutor that explains things another way. This lesson is for parents. Age rules differ: ChatGPT is 13+, with a parent's permission under 18; Gemini is 13+ on a teen's own account, or younger only if a parent turns it on through Family Link; Microsoft Copilot is 13+; Claude is 18+ only. Don't create an account with a false age. For younger children, use AI together on your own account. Also check your child's school rules on AI.`,
      steps: [
        { title: 'Use a study mode', body: `ChatGPT has Study mode (the + menu, then Study and learn), Gemini has Guided Learning (under Tools in the message box), and Claude offers a learning mode. These guide with questions instead of giving the answer.` },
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
      ],
      checkWork: [
        'Check that the plan matches what your parent said they want. AI tends to "solve" a problem by taking over.',
        `Don't act on what it says about Medicare rules, benefits, taxes or legal documents until the official source or a professional confirms it.`,
        'Check every date and amount on the list against the real bill or letter.',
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
