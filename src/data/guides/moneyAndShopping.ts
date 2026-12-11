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
        { title: 'Check your phone\'s subscription list', body: `On iPhone: Settings, your name, Subscriptions. On Android: Google Play Store, your profile picture, Payments & subscriptions. These catch app subscriptions billed through Apple or Google.` },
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
        { label: 'Google Play: Cancel a subscription', url: 'https://support.google.com/googleplay/answer/7018481' },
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
  ],
};
