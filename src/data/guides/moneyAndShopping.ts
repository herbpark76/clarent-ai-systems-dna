import type { GuideTrack } from './types';

/**
 * Track: Money and shopping. Checked December 2026.
 * No investment, tax or legal advice: lessons teach how to ask better
 * questions and check numbers, and point to professionals for decisions.
 */
export const MONEY_AND_SHOPPING: GuideTrack = {
  slug: 'money-and-shopping',
  title: 'AI for money and shopping',
  tagline: 'Budget, compare and understand, with you checking the math.',
  checked: 'December 2026',
  description:
    `Five lessons on using AI to organize your spending, compare products, find forgotten subscriptions and understand financial paperwork. AI is a helpful calculator and explainer, but it isn't a financial advisor and it makes arithmetic mistakes. Every lesson shows you how to check its numbers.`,
  lessons: [
    {
      slug: 'simple-budget',
      title: 'Build a simple budget you can stick to',
      win: `You'll turn a month of spending into a simple budget with categories and one realistic goal.`,
      minutes: 12,
      youNeed: ['Your AI assistant', 'A month of spending (from your bank app or statements)'],
      why:
        `Most budgets fail because they're too detailed or too strict. AI can sort a month of messy transactions into a few categories and help you set one goal you'll actually keep. You stay in control of the numbers.`,
      steps: [
        { title: 'Export or copy your transactions', body: `Most bank apps can export a month of transactions as a spreadsheet (CSV). Or copy the list from your statement. Delete account numbers first.` },
        { title: 'Ask for 6 to 8 categories', body: `Housing, groceries, eating out, transport, subscriptions, shopping, other. More than that is hard to keep up.` },
        { title: 'Check the totals yourself', body: `Add up the category totals and compare with the month's total spending. If they don't match, ask which transactions it missed or counted twice.` },
        { title: 'Pick one goal', body: `"Eating out under $300" is a goal. "Spend less" isn't.` },
      ],
      prompts: [
        {
          label: 'Sort my spending',
          text: `Here are my transactions for [month] (account numbers removed). Sort them into 6 to 8 categories in a table with the total for each. Then give the grand total, and list any transaction you weren't sure how to categorize.\n\n[paste transactions]`,
        },
        {
          label: 'One realistic goal',
          text: `Based on these category totals, suggest one realistic spending goal for next month and two specific ways to hit it. My income after tax is about [amount] and my priorities are [e.g. saving for a trip].`,
        },
      ],
      example: {
        setup: `Kim pasted 9 transactions from November (a short example).`,
        evidence: [
          { label: 'Her transactions', text: `Rent  $1,450\nH-E-B groceries  $132.40\nH-E-B groceries  $98.15\nChipotle  $14.80\nNetflix  $15.49\nShell gas  $41.20\nTarget  $63.75\nSpotify  $11.99\nPizza Hut  $27.30` },
        ],
        input: `Sort these 9 transactions into categories with totals and a grand total. List anything you weren't sure about.`,
        output:
          `Housing: $1,450.00\nGroceries: $230.55\nEating out: $42.10\nSubscriptions: $27.48\nTransport: $41.20\nShopping: $63.75\n\nGrand total: $1,865.08\n\nNot sure: Target ($63.75) could be groceries or household items.`,
        verdict: 'check',
        review: [
          `Check the math with a calculator: the categories add up to $1,855.08, not $1,865.08. The grand total is $10 too high.`,
          `The category totals themselves are right (for example, $132.40 + $98.15 = $230.55). The error is only in the final sum, which is exactly the kind of slip AI makes.`,
          `Asking it again may or may not fix it. For money, a calculator or your spreadsheet's SUM is the reliable check.`,
        ],
        outsideCheck: `Kim added the six totals on her phone's calculator, got $1,855.08, and used that. She also asked Target for an itemized receipt to decide where the $63.75 belongs.`,
      },
      checkWork: [
        `Always add up AI totals with a calculator or spreadsheet. AI arithmetic is often right and sometimes quietly wrong.`,
        `Check that every transaction appears exactly once, especially in long lists.`,
      ],
      privacy: `Remove account and card numbers before pasting statements. Merchant names and amounts are enough. A temporary or incognito chat keeps it out of your history and memory, but the company may still keep a copy for weeks, so it isn't a safe place for ID or account numbers.`,
      tryIt: `Paste one week of spending, get it categorized, and check the total with a calculator.`,
      goDeeper: { href: '/concepts/tool-calling', label: 'Why AI uses calculators: tool calling' },
    },
    {
      slug: 'compare-products',
      title: 'Compare products before you buy',
      win: `You'll use AI to narrow down a purchase, then check prices and specs on the real product pages.`,
      minutes: 10,
      youNeed: ['Your AI assistant', 'Something you want to buy'],
      why:
        `AI is great at explaining what features matter and building a comparison table. It's less reliable on current prices, stock and the newest models, which change faster than it can keep up. Use it to decide what to look for, then verify on the store or maker's site.`,
      steps: [
        { title: 'Start with your needs, not products', body: `Ask what features matter for how you'll use it. A vacuum for a small apartment with a dog is a different purchase from one for a large house.` },
        { title: 'Ask for a short list with trade-offs', body: `Three options, with what each is best at and what you give up.` },
        { title: 'Verify on the real pages', body: `Check price, model number and specs on the maker's or store's website. If your assistant can search the web, ask it to link its sources.` },
        { title: 'Read the return policy', body: `Ask AI what to check in a return policy, then read the actual policy.` },
      ],
      prompts: [
        {
          label: 'What matters for me',
          text: `I want to buy a [product]. How I'll use it: [details]. Budget: [amount]. Explain the 4 or 5 features that matter most for my situation, and which ones are usually not worth paying extra for.`,
        },
        {
          label: 'Short list with sources',
          text: `Suggest 3 options for a [product] under [budget] for [use]. Make a table: model, approximate price, best at, main drawback. Link the source for each price, and tell me how recent your information is.`,
        },
      ],
      example: {
        setup: `Ray wants a cordless vacuum under $300 for a small apartment with a dog.`,
        input: `Suggest 3 cordless vacuums under $300 for a small apartment with a dog. Table with model, price, best at, drawback. Tell me how recent your info is.`,
        output:
          `Model | Price | Best at | Drawback\nBrand A Pet Stick | ~$249 | Pet hair on carpet | 40-min battery\nBrand B Lite | ~$199 | Light, easy to store | Small bin\nBrand C Plus | ~$289 | Strong suction | Heavier\n\nPrices are from my training data and may be out of date. Check current prices, and whether newer models have replaced these.`,
        verdict: 'good',
        review: [
          `The honest note about dates is the most useful line. Product lists from AI can name discontinued models or old prices.`,
          `Use the table to learn what to compare (battery life, bin size, weight), then look up the current models yourself.`,
          `If your assistant has web search turned on, ask it to search and link the product pages, then open them.`,
        ],
      },
      checkWork: [
        `Verify every price and model number on the store's or maker's site. AI product information goes out of date fast.`,
        `Be wary of "best" claims without sources. Ask where a recommendation comes from.`,
      ],
      privacy: `Shopping questions are low-risk. Don't share card details, and never let an AI tool complete a purchase you haven't reviewed.`,
      tryIt: `For the next thing you plan to buy, ask "what matters for my situation" before looking at any products.`,
      goDeeper: { href: '/concepts/search', label: 'How AI finds current information: search' },
    },
    {
      slug: 'find-subscriptions',
      title: 'Find and cut forgotten subscriptions',
      win: `You'll list every recurring charge, see the yearly cost, and decide what to cancel.`,
      minutes: 10,
      youNeed: ['Your AI assistant', 'Two or three months of statements'],
      why:
        `Small monthly charges add up, and many people pay for something they forgot about. AI can spot charges that repeat across months and total them up. You decide what to keep.`,
      steps: [
        { title: 'Use two or three months', body: `One month misses quarterly and yearly charges. Three months catches more.` },
        { title: 'Ask for repeats', body: `Ask it to find charges from the same merchant that repeat, with the amount and how often.` },
        { title: 'Check your phone\'s subscription list', body: `On iPhone: Settings, your name, Subscriptions. On Android: go to play.google.com/store/account/subscriptions while signed in to your Google Account. (In the Play Store app, the same list is usually under your profile picture, then Payments & subscriptions.) These catch app subscriptions billed through Apple or Google.` },
        { title: 'Cancel at the source', body: `Cancel in the app or on the company's website. Ask AI for the steps if you can't find them, then confirm on the company's help page.` },
      ],
      prompts: [
        {
          label: 'Find recurring charges',
          text: `Here are 3 months of transactions (account numbers removed). Find every charge that repeats: merchant, amount, how often, and the yearly cost. Sort by yearly cost, highest first. Flag any amount that changed between months.\n\n[paste transactions]`,
        },
        {
          label: 'Cancellation message',
          text: `Write a short, polite message to cancel my [service] subscription and ask for confirmation in writing. My account email is [email].`,
        },
      ],
      example: {
        setup: `Sam pasted three months of card transactions.`,
        input: `Find every recurring charge, with the yearly cost, sorted highest first. Flag any amount that changed.`,
        output:
          `Merchant | Monthly | Yearly\nGym membership | $45.00 | $540.00\nStreaming service A | $15.49 → $17.99 (rose in Nov) | about $216\nCloud storage | $9.99 | $119.88\nMeal kit | $69.99 (Sept and Oct only) | ?\nNews app | $4.99 | $59.88\n\nThe meal kit appears in Sept and Oct but not Nov. It may be cancelled, or paused.`,
        verdict: 'good',
        review: [
          `Spot-check the yearly math: $45 × 12 = $540 and $9.99 × 12 = $119.88. Both correct.`,
          `Flagging the price rise and the missing November meal-kit charge is useful. It can't know why; check the meal kit's account to see if it's paused and will restart.`,
          `"About $216" for the streaming service uses the new price ($17.99 × 12 = $215.88). That's the right one to plan with.`,
        ],
      },
      checkWork: [
        'Check yearly totals with a calculator.',
        `AI can't see subscriptions billed to other cards, PayPal or your phone carrier. Check those separately.`,
      ],
      privacy: `Remove account numbers and anything that isn't a merchant name, date or amount.`,
      tryIt: `Find your three most expensive subscriptions by yearly cost and decide whether to keep each one.`,
      sources: [
        { label: 'Apple: View or cancel subscriptions', url: 'https://support.apple.com/en-us/118428' },
        { label: 'Google Play: Cancel, pause or change a subscription', url: 'https://support.google.com/googleplay/answer/7018481' },
      ],
      goDeeper: { href: '/concepts/evaluation', label: 'How to tell if AI got it right: evaluation' },
    },
    {
      slug: 'understand-financial-paperwork',
      title: 'Understand financial paperwork',
      win: `You'll get plain-English explanations of statements, loan terms and tax forms, plus the right questions to ask a professional.`,
      minutes: 10,
      youNeed: ['Your AI assistant', 'A document you find confusing'],
      why:
        `Financial documents are written for lawyers and accountants. AI can translate them into plain English and explain the terms. It can't give you advice tailored to your full situation, and tax and loan rules change, so treat its explanation as preparation for a conversation, not a decision.`,
      steps: [
        { title: 'Cover the numbers that identify you', body: `Account, policy, loan and Social Security numbers. Keep amounts, rates and dates; they're what you need explained.` },
        { title: 'Ask "what does this mean for me?"', body: `Ask what each term means, what it would cost you in dollars, and what to watch for.` },
        { title: 'Ask for questions, not decisions', body: `End with "What should I ask my bank, accountant or lender about this?" Take those questions to a professional.` },
      ],
      prompts: [
        {
          label: 'Explain the terms',
          text: `[Paste the section, with identifying numbers removed] Explain this in plain English. Define any financial term, show what it would cost me in dollars with an example, and list what I should ask the [bank / lender / accountant] before deciding anything.`,
        },
        {
          label: 'Check a calculation',
          text: `Show me step by step how [the interest / payment / fee] in this document is calculated, so I can check it with a calculator.`,
        },
      ],
      example: {
        setup: `Dev is looking at a store credit card offer.`,
        evidence: [
          { label: 'Offer fine print', text: `"0% promotional APR for 12 months on purchases of $500+. If the promotional balance is not paid in full by the end of the promotional period, interest will be charged from the purchase date at the standard APR of 29.99%."` },
        ],
        input: `Explain this in plain English. I'm thinking of buying a $1,200 sofa on it. What could it cost me?`,
        output:
          `This is a "deferred interest" offer. If you pay the full $1,200 within 12 months, you pay no interest. If even $1 is left at the end, they charge interest on the whole original $1,200 going back to the purchase date, at 29.99% a year. That could be roughly $360 in interest for the year.\n\nTo be safe, pay at least $100 a month so it's cleared in 12 months.\n\nAsk the store: exactly when does the promotion end, and how do they apply payments if you have other purchases on the card?`,
        verdict: 'good',
        review: [
          `The key point, interest charged back to day one, matches the fine print above. That's the trap in these offers.`,
          `"Roughly $360" is a simple estimate ($1,200 × 29.99%). The real figure depends on how the card calculates interest; the statement will show the exact amount.`,
          `The questions at the end are the most valuable part. Ask them before signing up.`,
        ],
      },
      checkWork: [
        'Ask it to show any calculation step by step, and redo it with a calculator.',
        `For taxes, loans and investments, confirm with a qualified professional. AI explanations can be outdated or miss your specific situation.`,
      ],
      privacy: `Never paste full account, loan or Social Security numbers. A temporary or incognito chat keeps it out of your history and memory, but the company may still keep a copy for weeks, so it isn't a safe place for ID or account numbers.`,
      tryIt: `Pick one financial document you've only skimmed, get it explained, and write down the questions it suggests.`,
      goDeeper: { href: '/concepts/guardrails', label: 'Why AI adds caveats: guardrails' },
    },
    {
      slug: 'plan-a-savings-goal',
      title: 'Plan a savings goal',
      win: `You'll turn a goal like a trip or an emergency fund into a monthly amount and a simple plan.`,
      minutes: 8,
      youNeed: ['Your AI assistant', 'A goal and a rough budget'],
      why:
        `"Save more" is hard to act on. "Save $250 a month for 8 months" is easy. AI is good at breaking a goal into steps and finding room in a budget. It won't recommend investments here, and shouldn't.`,
      steps: [
        { title: 'Name the goal, amount and date', body: `"$2,000 for a trip in August" works. Include what you already have saved.` },
        { title: 'Ask for the monthly amount and options', body: `Ask what you'd need to save each month, and two or three ways to find that money in your current spending.` },
        { title: 'Automate it', body: `Set up an automatic transfer on payday in your bank app. That's where most savings plans succeed or fail.` },
      ],
      prompts: [
        {
          label: 'Goal to monthly plan',
          text: `I want to save [amount] for [goal] by [date]. I have [amount] saved already. Show the monthly amount needed with the math, then suggest 3 realistic ways to find that money based on these spending categories: [paste your category totals].`,
        },
      ],
      example: {
        setup: `Taylor wants $2,400 for a trip in 8 months and has $400 saved.`,
        input: `Save $2,400 for a trip in 8 months. I have $400 saved. Show the monthly amount with the math.`,
        output:
          `You need $2,400 − $400 = $2,000 more.\n$2,000 ÷ 8 months = $250 a month.\n\nIf you're paid twice a month, that's $125 per paycheck. Set up an automatic transfer on payday into a separate savings account so you don't see it in checking.`,
        verdict: 'good',
        review: [
          `The math is shown, so you can check it: $2,000 ÷ 8 = $250. Correct.`,
          `Showing the steps is the habit to keep. If an answer gives you only a final number, ask for the working.`,
        ],
      },
      checkWork: [
        'Ask for the math and check it.',
        `If an assistant suggests specific investments, products or accounts, treat that as a starting point for research, not advice.`,
      ],
      privacy: `Rough figures are enough. You don't need to share account details or exact balances.`,
      tryIt: `Turn one thing you want into a monthly savings amount and set up the automatic transfer.`,
      goDeeper: { href: '/concepts/planning', label: 'How AI breaks goals into steps: planning' },
    },
    {
      slug: 'check-a-medical-bill',
      title: 'Check a medical bill before you pay it',
      win: `You'll compare a medical bill with your insurer's Explanation of Benefits, spot what doesn't match, and know who to call.`,
      minutes: 12,
      youNeed: ['Your AI assistant', 'The bill', 'The Explanation of Benefits (EOB) from your insurer, if you have insurance'],
      why:
        `Medical bills are often sent before insurance has finished processing, or include charges you didn't get. Your insurer's Explanation of Benefits says what you owe, and it isn't a bill itself. AI is good at lining the two up and explaining the codes, as long as the numbers you check come from the papers.`,
      steps: [
        { title: 'Compare with the EOB before paying', body: `If you have insurance, compare the bill with the matching EOB before you pay. The EOB shows what the provider charged, what the plan allowed and paid, and what you owe. If the EOB hasn't arrived, don't just wait: contact your insurer and the billing office before the bill's due date, ask whether the claim has been processed, and ask them to confirm any hold on payment or collections.` },
        { title: 'Type only what’s needed', body: `Don't upload the original bill. In a new message, type just the service, date and amounts from each document, and write [removed] for your name, date of birth, member ID and account numbers. Drawing over a photo or PDF may not actually remove the text. What's left is still health information, so share only what the question needs.` },
        { title: 'Line them up, including what you’ve paid', body: `Ask AI to put the bill and the EOB side by side, service by service, and flag any difference in what you owe. Add anything you've already paid, like a copay at check-in or a deposit, with your receipts. The EOB may not subtract payments you made directly to the provider.` },
        { title: 'Ask for an itemized bill', body: `If anything is unclear, ask the provider's billing office for an itemized bill with the service codes. You're entitled to know what you're paying for.` },
        { title: 'Know your protections', body: `Federal rules protect most people with insurance from surprise out-of-network bills for emergency care and some care at in-network facilities. If you didn't use insurance, you can ask for a good faith estimate before scheduled care. If the bill is at least $400 more than that estimate, you may be able to dispute it, but act quickly: the federal process requires the first bill to be dated within the last 120 calendar days. Keep the estimate and the bill. The federal help line is 1-800-985-3059.` },
      ],
      prompts: [
        {
          label: 'Bill vs EOB',
          text: `I'm going to paste the amounts from a medical bill and the Explanation of Benefits from my insurer, with personal details removed. Make a table with one row per service: date, service, what the provider billed, what the plan allowed, what the plan paid, what the EOB says I owe, what I've already paid, and what the bill says I owe. Flag every row where the bill doesn't match the EOB minus what I've paid. Don't guess any numbers.\n\nBill: [service, date, amounts]\nEOB: [service, date, amounts]\nAlready paid: [copays or deposits, with dates]`,
        },
        {
          label: 'Call script',
          text: `Write a short, polite script for calling a hospital billing office. My bill says I owe [amount] for [service on date], but my insurer's EOB says I owe [amount]. Ask them to explain the difference, confirm the claim was processed by my insurance, and send an itemized bill. Include a line asking them to hold the bill while it's reviewed.`,
        },
      ],
      example: {
        setup: `Robin got a $410 bill from an imaging center for an MRI. The company and numbers are made up.`,
        evidence: [
          { label: 'Bill (fictional: Northside Imaging)', text: `MRI, lower back, March 3. Total charges $1,850.00. Insurance payment: pending. Amount due: $410.00.` },
          { label: 'EOB from the insurer', text: `MRI, lower back, March 3. Provider charged $1,850.00. Allowed amount $640.00. Plan paid $555.00. You may owe the provider: $85.00.` },
          { label: 'Robin’s receipt', text: `March 3, Northside Imaging. Copay paid at check-in: $50.00.` },
        ],
        input: `Here are the amounts from my bill, my EOB and my receipt, personal details removed. Do they match? What do I actually owe?`,
        output: `They don't match. The EOB says you may owe $85.00 for the March 3 MRI, and you already paid a $50.00 copay at check-in, so the remaining balance should be about $35.00. The bill asks for $410.00, says the insurance payment is "pending," and doesn't show your $50 payment, so it was probably sent before your plan finished processing the claim.\n\nBefore the bill's due date, call the billing office: tell them your EOB shows the claim was processed ($640 allowed, $555 paid by the plan), that you paid $50 at check-in, and ask for an updated bill. You shouldn't owe more than the EOB amount for an in-network provider.`,
        verdict: 'good',
        review: [
          `Every number it uses ($85, $50, $410, $640, $555) is on one of the three documents above, and $85 minus $50 is $35. Check that yourself before calling.`,
          `It counted the copay. The EOB may not subtract payments made directly to the provider, so without the receipt Robin could have paid $85 on top of the $50.`,
          `"You shouldn't owe more than the EOB amount" holds for in-network care. If the provider is out of network, the rules are different, so confirm network status with your insurer.`,
          `It didn't tell you to ignore the bill. It told you to call, which is right: unpaid bills can still go to collections while things get sorted out.`,
        ],
      },
      sources: [
        { label: 'CMS: Your rights and protections against surprise medical bills', url: 'https://www.cms.gov/medical-bill-rights' },
        { label: 'CMS: Reading your Explanation of Benefits (EOB)', url: 'https://www.cms.gov/files/document/printable-explanation-benefits-eob.pdf' },
        { label: 'CMS: Dispute a medical bill (uninsured or self-pay)', url: 'https://www.cms.gov/initiatives/your-patient-rights/medical-bill-rights/get-help/dispute-bill' },
      ],
      checkWork: [
        'Check every amount in the table against the bill and the EOB yourself. AI can misread a column.',
        'Make sure anything you’ve already paid is counted, and keep the receipts.',
        `It may not know whether your provider is in network, or your state's rules. Confirm with your insurer.`,
      ],
      privacy: `Type just the services, dates and amounts, and write [removed] for your name, date of birth, member ID and account numbers rather than uploading the bill. A temporary or incognito chat keeps it out of your history and memory, but the company may still keep a copy for weeks, so it isn't a safe place for ID or account numbers.`,
      tryIt: `Find your most recent medical bill and its EOB, line them up, and check that the amounts match before you pay.`,
      goDeeper: { href: '/concepts/evaluation', label: 'How to tell if AI got it right: evaluation' },
    },
    {
      slug: 'insurance-letters',
      title: 'Understand an insurance letter or denial',
      win: `You'll know what an insurance letter is really telling you, where to find the deadline that applies to you, and how to start an appeal if a claim was denied.`,
      minutes: 12,
      youNeed: ['Your AI assistant', 'The letter, with personal details removed'],
      why:
        `Insurance letters bury the important parts: what changed, what was denied, and how long you have to respond. AI can pull those out and help you draft a clear reply. It can also confidently invent policy rules, so anything it quotes has to come from your letter or your plan documents.`,
      steps: [
        { title: 'First, know which coverage this is', body: `Medicare, a Medicare Advantage plan, Medicaid, a job-based plan, a Marketplace plan, or auto or home insurance. Appeal rules and deadlines are different for each, so the letter itself is your guide.` },
        { title: 'Find the three key facts', body: `What happened (denied, changed, renewed), why, and the deadline to respond. Ask AI to quote the sentences from the letter where it found each one.` },
        { title: 'Use the deadline in your notice', body: `Your letter or notice should say how and by when to appeal. Use that date; don't assume a number you read elsewhere. For example, many job-based and Marketplace health plans give 180 days for an internal appeal, while Original Medicare's deadline is printed on your Medicare Summary Notice. If a health plan still says no after an appeal, you can usually ask for an independent external review.` },
        { title: 'If waiting could harm your health, say so now', body: `Call your insurer and your doctor right away and ask for an expedited (urgent) appeal. For most health plans, in urgent cases you can ask for an external review at the same time.` },
        { title: 'Draft, then fill in the facts yourself', body: `AI can write a clear appeal letter. You add the real details: dates, the treatment, and a letter from your doctor if the denial says the care wasn't medically necessary.` },
        { title: 'Send it the way the letter says', body: `Use the address or portal in the letter, keep a copy, and note the date you sent it. If you're not sure the letter is really from your insurer, check by calling the number on your insurance card first.` },
      ],
      prompts: [
        {
          label: 'What is this letter telling me?',
          text: `Here's a letter from my insurance company with personal details removed: [paste]. In plain English: what happened, why, what I need to do, and by when. For each answer, quote the sentence from the letter it comes from. If the letter doesn't say something, say "not in the letter."`,
        },
        {
          label: 'Draft an appeal',
          text: `Help me draft a short, polite appeal of this denial. Use only facts from the letter and from this list I'm giving you: [dates, treatment, doctor's name, why it's needed]. Leave [brackets] for anything you'd need from me. Don't cite any policy section or law unless it's in the letter.`,
        },
      ],
      example: {
        setup: `Pat's insurer denied coverage for physical therapy. The insurer and details are made up.`,
        evidence: [
          { label: 'Denial letter (fictional: Brightpath Health)', text: `Claim for physical therapy visits 7–12 (Apr 2 – Apr 30) is denied. Reason: services exceed the plan limit of 6 visits without prior authorization. You may file an appeal within 180 days of this notice.` },
        ],
        input: `Explain this denial and draft an appeal.`,
        output: `Your claim for therapy visits 7 to 12 was denied because the plan covers 6 visits unless they're approved in advance ("prior authorization"). You have 180 days from the notice to appeal.\n\nDraft: "I am appealing the denial of physical therapy visits 7–12. Under Section 4.2(b) of my policy, additional visits are covered when medically necessary, and federal law requires coverage of rehabilitative services…"`,
        verdict: 'fix',
        review: [
          `The explanation is right and matches the letter: 6-visit limit, no prior authorization, 180 days to appeal.`,
          `"Section 4.2(b)" isn't in the letter. The assistant made it up, and the claim about federal law is too broad to put in an appeal. Never send a citation you can't find in your own plan documents.`,
          `A stronger appeal: ask your therapist or doctor whether they can request authorization now, and include a short letter from them on why the extra visits were needed.`,
        ],
        followUp: {
          input: `Remove any policy sections or laws that aren't in the letter. Leave [brackets] for the doctor's letter and dates.`,
          output: `"I am appealing the denial of physical therapy visits 7–12 (April 2–30). My [doctor/therapist] recommended these visits because [reason]. A letter from them is enclosed. I am also asking whether these visits can be authorized retroactively. Please review the enclosed information."`,
        },
      },
      sources: [
        { label: 'HealthCare.gov: Internal appeals', url: 'https://www.healthcare.gov/appeal-insurance-company-decision/internal-appeals/' },
        { label: 'Medicare.gov: Appeals in Original Medicare', url: 'https://www.medicare.gov/providers-services/claims-appeals-complaints/appeals/original-medicare' },
      ],
      checkWork: [
        'Make it quote the letter for every fact. If it can’t, the fact isn’t there.',
        'Delete any policy section, law or deadline in a draft that you can’t find in your own documents.',
        'Appeal rules differ for Medicare, Medicaid, auto and home insurance. Use the instructions in your letter.',
      ],
      privacy: `Remove your name, member ID, claim number and date of birth before pasting. Add them back only when you send the final letter to the insurer.`,
      tryIt: `Take an insurance letter you've only skimmed and get the three key facts out of it: what happened, why, and the deadline.`,
      goDeeper: { href: '/concepts/evaluation', label: 'How to tell if AI got it right: evaluation' },
    },
  ],
};
