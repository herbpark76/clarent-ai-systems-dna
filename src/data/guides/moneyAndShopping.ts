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
    `Short lessons on using AI to organize your spending, compare products, find forgotten subscriptions, lower energy bills, and understand bills, estimates, contracts and other paperwork before you pay or sign. AI is a helpful calculator and explainer, but it isn't a financial advisor or a lawyer, and it makes arithmetic mistakes. Every lesson shows you how to check its numbers.`,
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
        { title: 'Export or copy your transactions', body: `Many banks let you download a month of transactions as a spreadsheet (CSV file) from their website or app; look for an option to download or export near your transaction list. If yours doesn't, copy the list from your statement. Delete account numbers first.` },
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
      related: [
        { href: '/guides/money-and-shopping/plan-a-major-purchase', label: 'Think through a major purchase' },
      ],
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
        { title: 'Check your phone\'s subscription list', body: `On iPhone: Settings, your name, Subscriptions. On Android: go to play.google.com/store/account/subscriptions while signed in to your Google Account. (In the Google Play Store app: tap your profile icon at the top right, then Payments & subscriptions, then Subscriptions.) These catch app subscriptions billed through Apple or Google.` },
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
        { label: 'Google Play: Subscribe to services or content (Payments & subscriptions menu)', url: 'https://support.google.com/googleplay/answer/2476088?co=GENIE.Platform%3DAndroid' },
      ],
      goDeeper: { href: '/concepts/evaluation', label: 'How to tell if AI got it right: evaluation' },
    },
    {
      slug: 'lower-your-energy-bills',
      title: 'Understand your energy bill and lower it',
      win: `You'll know what's driving your electric or gas bill, have a short list of changes worth trying in your home, and know where to ask for help if you can't pay.`,
      minutes: 12,
      youNeed: ['Your AI assistant', 'A recent electric or gas bill', 'What heats and cools your home (furnace, heat pump, baseboard, window units)'],
      why:
        `Energy bills mix usage, rates, fixed charges and taxes, and they jump with the weather. AI is good at explaining each line of a bill, comparing this month with last year, and turning a description of your home into a short, realistic list of things to try. It doesn't know your utility's rates or programs, its savings estimates are guesses, and generic tips can be wrong for your equipment. Rules for assistance and shutoffs come from your state and your utility.`,
      steps: [
        { title: 'Read the bill with AI, without the account number', body: `Type or paste the charges, usage and dates, with your name, address and account number removed. Ask it to separate what you used (kWh, therms or CCF) from the rate, the fixed charges and the taxes, and to compare with the same month last year if the bill shows it. Usage going up and the rate going up are different problems with different fixes. Check every number against the bill.` },
        { title: 'Describe your home, then ask what uses the most', body: `Heating type, water heater, size and age of the home, who's home during the day. Ask for the likely biggest uses in a home like yours and three changes to try first, with how you'd know each one worked. Ask it to say when it's guessing.` },
        { title: 'Start with the thermostat, and check your equipment', body: `The Department of Energy says you can save as much as 10% a year on heating and cooling by turning your thermostat back 7°F to 10°F for 8 hours a day from its normal setting, such as while you sleep or are out. In winter it suggests around 68°F to 70°F while you're awake; in summer, as warm as is comfortable. If you have a heat pump, check first: DOE says programmable thermostats are generally not recommended for heat pumps, because a setback in heating mode can make the system run inefficiently. Ask your installer or read the manual.` },
        { title: 'Using a space heater? Use it safely', body: `The Consumer Product Safety Commission says to keep portable heaters at least three feet from drapes, furniture, bedding and anything else that can burn, plug electric heaters directly into a wall outlet (never an extension cord or power strip), and turn them off when you sleep.` },
        { title: 'Check bigger upgrades with your own numbers', body: `Before buying a new thermostat, insulation or an appliance, ask AI to work out how long it would take to pay for itself using your price quote and your bill, and to show the math. Ask your utility about rebates. For work on the home, get written estimates.` },
        { title: 'If you can’t pay, ask early', body: `Call your utility, using the number on your bill, to ask what payment options it offers. The Low Income Home Energy Assistance Program (LIHEAP) helps eligible households with heating and cooling bills and energy emergencies; each state sets its own eligibility, and you apply through your state's office (USA.gov links to it). The Weatherization Assistance Program helps pay for energy-saving home improvements; contact your state's program. Each state has its own rules on when power or gas can be shut off for nonpayment, which can depend on the weather, your age or a disability.` },
        { title: 'Hang up on "pay now or we cut you off" calls', body: `The FTC says real utilities won't demand immediate payment to avoid same-day disconnection, and won't ask you to pay by wire transfer, cryptocurrency, payment app or gift card. Hang up, and check your account using the number on your bill or the company's website. Be careful with search results: the top ones can be paid ads from impersonators.` },
      ],
      prompts: [
        {
          label: 'Explain my bill',
          text: `Here are the charges and usage from my [electric / gas] bill, with my name and account number removed: [paste]. Explain each line in plain English. Separate usage, rate, fixed charges and taxes. If last year's usage for the same month is shown, compare them and tell me whether the change comes from using more or paying more per unit. Show your arithmetic.`,
        },
        {
          label: 'What to try first in my home',
          text: `My home: [size, age, heating and cooling type, water heater type, who's home during the day, climate]. My recent usage: [numbers from the bill]. List the likely biggest energy uses in a home like mine and the three changes worth trying first. For each, say how I'd know it worked on my next bill. Say when you're guessing, and tell me if any common tip doesn't suit my equipment.`,
        },
        {
          label: 'Is this upgrade worth it?',
          text: `I'm considering [upgrade] for [price from a written quote]. My [electric / gas] use is [numbers] at [rate from my bill]. Estimate how many years it would take to pay for itself, show each step of the math, and list what would make the estimate wrong. Don't assume rebates; list questions to ask my utility about them.`,
        },
        {
          label: 'Questions for my utility',
          text: `Write a short list of questions to ask my utility about: payment plans or budget billing, programs for customers who are behind, rebates for [upgrade], and what happens before a shutoff in my state. Polite, under 150 words.`,
        },
      ],
      example: {
        setup: `Jordan's December electric bill jumped. The home is heated with a heat pump. The utility and numbers are made up.`,
        evidence: [
          { label: 'December electric bill (fictional: Prairie Power)', text: `Usage: 1,420 kWh (last December: 1,010 kWh)\nEnergy charge: 1,420 kWh × $0.142 = $201.64 (rate unchanged from last December)\nCustomer charge: $12.00\nTaxes and fees: $10.69\nTotal due: $224.33` },
        ],
        input: `My December electric bill is $224. Why so high, and how do I bring it down? I have a heat pump. [pastes the bill]`,
        output: `Your utility has raised its rates this winter, which is why your bill went up. The best fix: set your thermostat back 10°F every night and while you're at work. The Department of Energy says that saves 10% a year, so you'll save about $22 a month.`,
        verdict: 'fix',
        review: [
          `The bill says the rate is unchanged. Usage went up from 1,010 to 1,420 kWh, about 41% more. The assistant blamed the wrong cause.`,
          `DOE says programmable thermostats are generally not recommended for heat pumps: a big setback in heating mode can cancel the savings. The generic tip may not fit Jordan's system.`,
          `DOE's figure is "as much as 10% a year" on heating and cooling, not 10% off the whole bill every month. "$22 a month" is made up.`,
          `The total checks out: $201.64 + $12.00 + $10.69 = $224.33.`,
        ],
        followUp: {
          input: `Use only the numbers on the bill. Is this from usage or the rate? And give me tips that suit a heat pump, saying where I should check the manual.`,
          output: `It's usage. The rate is the same as last December, and you used 410 kWh more (1,420 vs 1,010, about 41% more). At $0.142 per kWh that's about $58 of the increase.\n\nPossible reasons to look at: a colder month than last year, more people home, a new appliance, or the heat pump relying on its backup heat.\n\nFor a heat pump:\n1. Avoid big overnight setbacks unless your manual or installer says your system and thermostat handle them. Ask whether a small, steady adjustment is better.\n2. Check and replace the air filter as the manual says.\n3. Ask your installer whether the backup (auxiliary) heat is coming on more than it should.\n\nCompare next month's kWh with this one, and with last year's same month, to see whether anything worked.`,
        },
      },
      sources: [
        { label: 'Department of Energy, Energy Saver: Thermostats', url: 'https://www.energy.gov/es/energysaver/thermostats' },
        { label: 'USA.gov: Get help with energy bills (LIHEAP, weatherization, shutoffs)', url: 'https://www.usa.gov/help-with-energy-bills' },
        { label: 'Department of Energy: How to apply for weatherization assistance', url: 'https://www.energy.gov/cmei/scep/wap/how-apply-weatherization-assistance' },
        { label: 'FTC: Scammers pretend to be your utility company', url: 'https://consumer.ftc.gov/articles/scammers-pretend-be-your-utility-company' },
        { label: 'CPSC: Keep warm and safe this winter (2026)', url: 'https://cpsc.gov/Newsroom/News-Releases/2026/Keep-Warm-and-Safe-This-Winter-Tips-for-Using-Generators-Furnaces-and-Space-Heaters' },
      ],
      checkWork: [
        'Check whether a higher bill came from more usage or a higher rate, using the numbers on the bill itself.',
        `Savings figures from AI are estimates. Judge a change by your next bills, compared with the same month last year.`,
        `Generic tips can be wrong for your equipment, especially heat pumps. Check the manual or ask your installer.`,
        `Assistance programs, rebates and shutoff rules vary by state and utility. Confirm them with your utility and your state's office.`,
      ],
      privacy: `Remove your name, service address and account number before pasting a bill. Usage, rates and charges are all AI needs. Never give an account number or payment details to someone who calls you; call the utility back on the number on your bill. A temporary or incognito chat keeps it out of your history and memory, but the company may still keep a copy for weeks.`,
      tryIt: `Find this month's usage and the same month last year on your bill. Ask AI whether the change comes from usage or the rate, and check its arithmetic.`,
      related: [
        { href: '/guides/money-and-shopping/simple-budget', label: 'Build a simple budget you can stick to' },
        { href: '/guides/organize-your-life/prepare-a-document', label: 'Get a letter or bill ready to ask AI about' },
        { href: '/guides/home-and-family/hire-a-contractor', label: 'Compare contractor estimates and avoid scams' },
        { href: '/guides/stay-safe/screen-calls-and-texts', label: 'Let your phone screen scam calls and texts' },
      ],
      goDeeper: { href: '/concepts/evaluation', label: 'How to tell if AI got it right: evaluation' },
    },
    {
      slug: 'sell-things-you-no-longer-need',
      title: 'Sell things you no longer need',
      win: `You'll write an honest listing that answers buyers' questions, set a price from real sold listings, and recognize the common scams aimed at sellers.`,
      minutes: 10,
      youNeed: ['Your AI assistant', 'The item and a few photos of it', 'The marketplace you plan to use'],
      why:
        `Clearing out a closet or garage goes faster when the listing is easy to write. AI is good at turning your notes into a clear description and a list of what buyers will ask. It's unreliable on what things actually sell for, it adds flattering details that aren't true, and it can't tell a real buyer from a scammer. You check the facts and the price, and you handle the money carefully.`,
      steps: [
        { title: 'Check for a recall first', body: `Search for the item at CPSC.gov/Recalls. Selling a recalled product is unlawful unless the recall remedy has been applied, and many marketplaces prohibit it. If the fix has been done, say so in the listing.` },
        { title: 'Give AI the facts, flaws included', body: `Brand, model, size, age, condition, what's included and every flaw. Ask it to use only your facts. A buyer who finds a scratch you didn't mention will want their money back.` },
        { title: 'Price from sold listings, not from AI', body: `On the site you'll use, search for the same item and look at what it actually sold for, where the site shows that. An AI price is a guess and is often out of date.` },
        { title: 'Check your photos', body: `Look for your address, mail, license plates, faces, screens and reflections before you post. If you're selling a phone, tablet or computer, back it up, sign out of your accounts and erase it first, following the maker's instructions.` },
        { title: 'Decide how you’ll be paid before you list', body: `Many sites recommend selling to a local buyer you can meet in person and taking cash. If you'll ship, read what seller protection the site offers. The FTC's advice is not to accept a mobile payment from someone you don't know: scammers send fake "payment sent" notices, or claim they paid twice and ask for a refund.` },
        { title: 'Know the scams aimed at sellers', body: `Overpayment: the buyer sends a check for more than the price and asks you to send back the difference. Never deposit a check for more than the selling price. Money can show up in your account and the check can still turn out to be fake weeks later, leaving you to repay the bank.\n\nVerification codes: a "buyer" texts you a code and asks you to read it back to prove you're real. Never share a verification code with anyone. Report scams at ReportFraud.ftc.gov.` },
        { title: 'Meet with care', body: `Meet in a busy public place in daylight, tell someone where you're going, and bring a friend for anything valuable.` },
        { title: 'Keep a simple record', body: `Note what you sold and for how much. A loss on your own used things can't be deducted, and you don't owe tax on it. If you sell something for more than you paid, the profit is taxable. If a marketplace or payment app sends you a Form 1099-K, don't ignore it: the IRS explains how to show a personal item sold at a loss on your return. If you start buying or making things to sell, that's a business; ask a tax preparer.` },
      ],
      prompts: [
        {
          label: 'Honest listing',
          text: `Write a listing for [marketplace] using only these facts. Don't add features, condition claims or a price I didn't give you. Put the flaws in the description, not at the end. Give me a title under 60 characters and a description under 120 words, then list any question a buyer would ask that my facts don't answer.\n\nFacts: [brand, model, size, age, condition, what's included, every flaw, pickup or shipping]`,
        },
        {
          label: 'What can you see in this photo?',
          text: `[Attach a photo with nothing personal in the background] Describe what you can see of this item's condition: scratches, wear, missing parts. Describe only what's visible, and tell me which details I should check by hand because a photo can't show them.`,
        },
        {
          label: 'Is this buyer message a scam?',
          text: `A buyer sent me this message about something I'm selling: "[paste the message, without names or phone numbers]". Which parts match common scams aimed at sellers, such as overpayment, fake payment notices, refund requests or verification codes? Suggest a safe reply. I'll decide what to do.`,
        },
      ],
      example: {
        setup: `Tom is selling a stand mixer he's had for six years. The details are made up.`,
        evidence: [
          { label: 'Tom’s notes', text: `5-quart stand mixer, red, bought in 2020. Works fine. Small chip in the paint on the base. Missing the whisk attachment; has the bowl, flat beater and dough hook. Pickup only.` },
        ],
        input: `Write a marketplace listing from these notes.`,
        output:
          `Title: Like-New 5-Quart Stand Mixer, Red, Barely Used!\n\nThis beautiful stand mixer is in excellent condition and works perfectly. Comes with all original attachments. Retails for $450, yours for only $200. A steal! Pickup only.`,
        verdict: 'fix',
        review: [
          `Compare it with the notes. "Like new," "barely used" and "excellent condition" aren't there. The mixer is six years old with a chipped base.`,
          `"All original attachments" is false: the whisk is missing. That's the line that gets a sale reversed.`,
          `Tom never gave a price. "$450 retail" and "$200" are invented. He should look up what the same model has actually sold for before choosing one.`,
        ],
        followUp: {
          input: `Use only my notes. No price, no "like new." Put the chip and the missing whisk in the description, not at the end.`,
          output: `Title: 5-Quart Stand Mixer, Red, Works Well (No Whisk)\n\n5-quart stand mixer in red, bought in 2020 and working fine. Includes the bowl, flat beater and dough hook. The whisk attachment is missing, and there's a small paint chip on the base (see photo). Pickup only.\n\nBuyers may ask: the exact model number, and whether they can see it running at pickup.`,
        },
      },
      sources: [
        { label: 'FTC: Selling stuff online? Here’s how to avoid a scam', url: 'https://consumer.ftc.gov/consumer-alerts/2022/07/selling-stuff-online-heres-how-avoid-scam' },
        { label: 'FTC: How to spot, avoid and report fake check scams', url: 'https://consumer.ftc.gov/articles/how-spot-avoid-and-report-fake-check-scams' },
        { label: 'CPSC: Buying and selling products online', url: 'https://www.cpsc.gov/About-CPSC/Division-of-Field-Operations/FAQs-For-Buying-and-Selling-Products-Online' },
        { label: 'CPSC: Recalls and product safety warnings', url: 'https://www.cpsc.gov/Recalls' },
        { label: 'IRS: What to do with Form 1099-K', url: 'https://www.irs.gov/businesses/what-to-do-with-form-1099-k' },
      ],
      checkWork: [
        `Read the listing against your notes. Delete anything you didn't say, especially condition words and "includes everything."`,
        `Don't use a price from AI. Check what the same item actually sold for on the site you're using.`,
        `If AI says a buyer's message looks fine, that isn't clearance. An overpayment, a refund request or a verification code is a scam however polite the buyer is.`,
      ],
      privacy: `Check photos for your address, mail, license plates, faces and reflections before you share them with an assistant or a marketplace. Don't paste buyers' names, phone numbers or addresses into AI. Never share a verification code with anyone, including a chatbot.`,
      tryIt: `Pick one thing you've been meaning to sell, write five honest facts about it, flaws included, and get a listing drafted.`,
      related: [
        { href: '/guides/create/small-business-writing', label: 'Write for a small business or side project' },
        { href: '/guides/stay-safe/screen-calls-and-texts', label: 'Let your phone screen scam calls and texts' },
        { href: '/guides/stay-safe/if-you-get-scammed', label: 'What to do if you think you’ve been scammed' },
        { href: '/guides/money-and-shopping/get-organized-for-tax-season', label: 'Get organized for tax season' },
      ],
      goDeeper: { href: '/concepts/rag', label: 'Why grounding AI in your facts matters: RAG' },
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
      related: [
        { href: '/guides/money-and-shopping/before-you-sign-a-contract', label: 'Understand a contract before you sign' },
      ],
      goDeeper: { href: '/concepts/guardrails', label: 'Why AI adds caveats: guardrails' },
    },
    {
      slug: 'check-your-credit-report',
      title: 'Check your credit report and fix mistakes',
      win: `You'll get your free credit reports from the official site, go through them with a checklist, and dispute anything that's wrong, in writing.`,
      minutes: 15,
      youNeed: ['Your AI assistant (it never needs your Social Security number)', 'Your credit reports from AnnualCreditReport.com', 'Your own statements or receipts for anything that looks wrong'],
      why:
        `The three nationwide credit bureaus, Equifax, Experian and TransUnion, collect information about your accounts and how you pay them. The FTC says to check that it's accurate, complete and up to date, and that mistakes can be a sign of identity theft. AI is good at turning a dense report into a checklist and drafting a clear dispute letter from facts you give it. It can't see your report, it can't tell whether a debt is yours, and it can make up legal rules and deadlines, so those come from the FTC and your own records.`,
      steps: [
        { title: 'Get your reports from the official site only', body: `The FTC says the only ways to order your free reports are AnnualCreditReport.com, 1-877-322-8228, or the mail-in request form. You can check your report from each of the three bureaus once a week for free. Type the address yourself: other sites pretend to be connected to AnnualCreditReport.com, and neither it nor the bureaus will email you asking for your Social Security number or account information.` },
        { title: 'Go through each section against your own records', body: `Check your name and addresses, each account, balances, late payments and collections, and the list of who has looked at your report. Ask AI for a checklist of what to look for in each section. Don't paste or upload the report; when you want help with one line, type the creditor's name and what the report says, with account numbers removed.` },
        { title: 'Treat an account you don’t recognize as a warning', body: `An account or address you don't know can be a sign of identity theft. Don't wait: follow the steps in What to do if you think you've been scammed, and consider a credit freeze (below).` },
        { title: 'Dispute errors with the bureau, in writing', body: `The FTC says to dispute with each credit bureau that has the mistake. Include your full name and address, each mistake and why it's wrong, copies (not originals) of documents that back you up, and a copy of the report with the mistakes circled. Send it by certified mail with a return receipt, or dispute online or by phone, and keep records of everything you send. The bureau has 30 days to investigate, and must give you the results in writing, plus a free copy of your report if something changed. The FTC has sample letters for this.` },
        { title: 'Tell the business that reported it, too', body: `The FTC says to also write to the business that supplied the information, with the same details and copies. If it keeps reporting the item after your dispute, it has to tell the bureau that you dispute it.` },
        { title: 'Know what a freeze and a fraud alert do', body: `A credit freeze is free to place and lift. While it's in place nobody can open a new credit account in your name, including you, and it doesn't affect your credit score. You contact all three bureaus to place it, and lift it when you need a lender to see your credit. An initial fraud alert lasts one year and can be renewed; contacting one bureau is enough.` },
      ],
      prompts: [
        {
          label: 'Report checklist',
          text: `I'm about to read my credit report from one of the three bureaus. Make a checklist of what to check in each section (personal information, accounts, payment history, collections, and the list of companies that looked at my report) and what a mistake in each section might look like. Don't ask me for my Social Security number, birth date or account numbers.`,
        },
        {
          label: 'Dispute letter draft',
          text: `Draft a short dispute letter to a credit bureau about one item. Use only these facts: [creditor or collection agency name], what the report says: [status, balance, date], what's actually true: [for example, paid in full on a date], and the copies I'll enclose: [list]. Leave [brackets] for my name and address. Ask them to correct or delete the item. Don't cite any law, section number or deadline, and don't dispute anything I haven't listed.`,
        },
      ],
      example: {
        setup: `Lee's report shows a collection for a dental bill she already paid. The companies, amounts and dates are made up.`,
        evidence: [
          { label: 'Credit report item (fictional)', text: `Collection account: Brightline Collections\nOriginal creditor: Maple Dental\nBalance: $240\nStatus: Unpaid\nReported: August 2026` },
          { label: 'Lee’s receipt (fictional)', text: `Maple Dental. Payment received June 3, 2026: $240.00. Account balance: $0.00.` },
        ],
        input: `This collection is wrong, I paid it in June. Write a dispute letter.`,
        output: `"To whom it may concern: Under Section 611 of the Fair Credit Reporting Act, you must remove this item within 15 days. The Brightline Collections account was paid in full. While you're reviewing my file, please also remove all other negative items, including late payments. My Social Security number is [SSN]."`,
        verdict: 'fix',
        review: [
          `"Within 15 days" is wrong. The FTC says a bureau has 30 days to investigate. A deadline you can't find on an official page doesn't belong in your letter, and neither does a law section you haven't checked.`,
          `"Remove all other negative items" disputes things Lee hasn't said are wrong. A dispute is for mistakes. The FTC says a bureau can stop investigating a dispute it decides is frivolous or irrelevant, as long as it tells you why.`,
          `It left out what makes a dispute strong: the date and amount she paid, a copy (not the original) of the receipt, and a copy of the report with the item circled.`,
          `It asked for her Social Security number. Never type it into a chat. If a bureau's own dispute form asks for identifying information, fill that in on the form yourself.`,
          `Lee should also write to Brightline Collections, the business that reported the item.`,
        ],
        followUp: {
          input: `Remove the law citation, the deadline, the SSN line and the request about other items. Dispute only the Brightline Collections item, say when I paid, and list the enclosed copies.`,
          output: `"[Your name]\n[Your address]\n\nI am writing to dispute one item on my credit report. The collection account from Brightline Collections (original creditor: Maple Dental), shown as unpaid with a $240 balance, is inaccurate. I paid this balance in full on June 3, 2026. Please correct or delete this item.\n\nEnclosed:\n1. A copy of the Maple Dental receipt showing $240.00 paid on June 3, 2026\n2. A copy of my credit report with the item circled\n\nSincerely,\n[Your name]"`,
        },
      },
      sources: [
        { label: 'FTC: Free credit reports', url: 'https://consumer.ftc.gov/articles/free-credit-reports' },
        { label: 'FTC: Disputing errors on your credit reports', url: 'https://consumer.ftc.gov/articles/disputing-errors-your-credit-reports' },
        { label: 'FTC: Credit freezes and fraud alerts', url: 'https://consumer.ftc.gov/articles/what-know-about-credit-freezes-and-fraud-alerts' },
      ],
      checkWork: [
        'Type AnnualCreditReport.com yourself instead of clicking a link or a search ad.',
        'Check every item AI flags against your own statements and receipts. It can’t tell whether a debt is yours.',
        'Delete any law, section number or deadline in a draft that you can’t find on the FTC’s pages.',
        'Dispute only what’s actually wrong, and keep copies of everything you send and the date you sent it.',
      ],
      privacy: `Never paste or upload a credit report. It holds your Social Security number, birth date, addresses and account numbers. Type only the creditor's name and what's wrong, and add your name and address to the final letter yourself. A temporary or incognito chat keeps it out of your history and memory, but the company may still keep a copy for weeks, so it isn't a safe place for ID or account numbers.`,
      tryIt: `Order your free report from one of the three bureaus at AnnualCreditReport.com this week, go through it with the checklist, and put a reminder on your calendar to check the other two.`,
      related: [
        { href: '/guides/stay-safe/if-you-get-scammed', label: 'What to do if you think you’ve been scammed' },
        { href: '/guides/stay-safe/spot-phishing', label: 'Spot AI-written phishing emails' },
        { href: '/guides/money-and-shopping/understand-financial-paperwork', label: 'Understand financial paperwork' },
      ],
      goDeeper: { href: '/concepts/evaluation', label: 'How to tell if AI got it right: evaluation' },
    },
    {
      slug: 'get-organized-for-tax-season',
      title: 'Get organized for tax season',
      win: `You'll have a checklist of the tax documents to expect, a way to spot what's missing, and a list of questions for your preparer or tax software.`,
      minutes: 12,
      youNeed: ['Your AI assistant', 'Last year’s return, if you have it', 'A list of what changed this year: jobs, home, family, side income'],
      why:
        `Most tax-time stress comes from hunting for documents. AI is good at turning "what happened in my year" into a checklist and a tidy set of questions. It isn't a tax preparer: the rules change every year, AI answers are often out of date, and you're the one who signs the return. So AI organizes, and IRS.gov, your tax software or a preparer answers the tax questions.`,
      steps: [
        { title: 'Keep the numbers that identify you out of the chat', body: `No Social Security numbers, bank account or routing numbers, IRS PINs, and no photos or scans of a W-2, 1099 or tax return. For this lesson you only need the names of forms and a description of your year.` },
        { title: 'Describe your year and ask for a checklist', body: `Jobs, gig or self-employed work, unemployment, retirement income, interest and dividends, a home bought or sold, marriage, a new child, tuition, Marketplace health coverage. Ask which documents usually go with each, who sends them, and add a "got it" column. Typical ones are W-2s from employers, 1099s for unemployment, dividends, retirement payments, gig work and interest, and Form 1095-A for Marketplace coverage.` },
        { title: 'Compare with last year', body: `Anything on last year's return should show up again this year, or you should know why it didn't. Ask AI what might be missing, using form names only.` },
        { title: 'Check your IRS online account', body: `At IRS.gov/account you can view W-2s and certain 1099s, details from past returns such as your adjusted gross income, and your payments. Use it as the reference, not an AI summary.` },
        { title: 'Remember income that comes without a form', body: `Income from goods or services has to be reported whether or not a form arrives. For 2026, payment apps and online marketplaces send a Form 1099-K only if you received over $20,000 in more than 200 transactions, so keep your own records of side income.` },
        { title: 'Ask AI for questions, not answers', body: `"What should I ask a preparer about working from home?" is a good use. "Can I deduct my home office?" can get a confident, wrong answer. Take tax questions to IRS.gov, your tax software or a preparer.` },
        { title: 'Know the free help', body: `The IRS says almost everyone can file electronically for free through IRS Free File, which is only on IRS.gov. VITA sites prepare basic returns free for people who generally make about $70,244 or less (the IRS's figure in December 2026), people with disabilities and limited English speakers. TCE focuses on people 60 and older. Find a site with the IRS locator or call 800-906-9887. A paid preparer must have an IRS Preparer Tax Identification Number (PTIN).` },
        { title: 'Keep what you filed, and expect scams', body: `Keep a copy of your return. The IRS says to keep supporting records for 3 years in most cases and longer in some, and to check whether an insurer or lender needs them longer before you throw anything out.\n\nThe IRS normally makes first contact by mail. It emails and texts only if you opted in, and a social media direct message is never from the IRS. A call, email or text that is unexpected, rushes or threatens you, or demands payment now is not the IRS.` },
      ],
      prompts: [
        {
          label: 'My document checklist',
          text: `Help me get organized to file my [year] U.S. taxes. Don't give tax advice and don't ask me for any numbers. Here's what happened in my year: [jobs, side work, retirement income, home, family changes, education, health coverage]. Make a checklist table: document or form name, who sends it, and a blank "got it" column. Add a short list of records I should gather myself, like receipts or mileage. Mark anything you're unsure about so I can check it on IRS.gov.`,
        },
        {
          label: 'What’s missing compared with last year?',
          text: `Last year my return included these forms and schedules: [form names only, e.g. W-2, 1099-INT, Schedule C]. So far this year I have: [form names only]. What might be missing, and who would I contact for each one? Don't guess amounts.`,
        },
        {
          label: 'Questions for my preparer',
          text: `Based on this description of my year, write 8 questions I should ask a tax preparer or look up on IRS.gov. Group them by topic. Don't answer them.\n\n[describe your year, with no names, numbers or account details]`,
        },
      ],
      example: {
        setup: `Lena has a salaried job and a savings account, and in 2026 she sold handmade crafts online for the first time. The details are made up.`,
        input: `Make a document checklist for my 2026 taxes. One job all year, some bank interest, and about $3,000 from selling crafts through an online marketplace. No numbers needed.`,
        output:
          `Form W-2: from your employer.\nForm 1099-INT: from your bank, if you earned enough interest.\nForm 1099-K: from the marketplace. They send one if you were paid more than $600.\nYour own records: sales, marketplace fees, materials and shipping costs.\nLast year's return: useful for comparison.\n\nSince you made $3,000, expect a 1099-K in January. If it doesn't arrive, you don't need to report that income.`,
        verdict: 'check',
        review: [
          `The checklist shape is useful, and "your own records" is the most important row for a new side business.`,
          `"$600" is out of date. The IRS's page for the 2026 tax year says payment apps and marketplaces send a 1099-K when you received over $20,000 in more than 200 transactions, so Lena probably won't get one.`,
          `"If it doesn't arrive, you don't need to report that income" is wrong, and it's the kind of mistake that causes real trouble. The IRS says income must be reported whether or not you get a form.`,
          `Asking the assistant again won't settle a tax rule. The current rule is on IRS.gov.`,
        ],
        outsideCheck: `Lena opened the IRS's "Get ready to file your taxes" page and found the current 1099-K threshold and the line about reporting income with or without a form. She kept the checklist, crossed out the 1099-K row, and added "How do I report craft sales and expenses?" to her questions for a VITA volunteer.`,
      },
      sources: [
        { label: 'IRS: Get ready to file your taxes', url: 'https://www.irs.gov/individuals/get-ready-to-file-your-taxes' },
        { label: 'IRS: Free tax return preparation (VITA and TCE)', url: 'https://www.irs.gov/individuals/free-tax-return-preparation-for-qualifying-taxpayers' },
        { label: 'IRS: How long should I keep records?', url: 'https://www.irs.gov/businesses/small-businesses-self-employed/how-long-should-i-keep-records' },
        { label: 'IRS: How to know it’s the IRS', url: 'https://www.irs.gov/help/how-to-know-its-the-irs' },
        { label: 'IRS: Choosing a tax professional', url: 'https://www.irs.gov/tax-professionals/choosing-a-tax-professional' },
      ],
      checkWork: [
        'Check every dollar limit, deadline and rule on IRS.gov. Tax thresholds change, and AI often repeats an old one.',
        'Compare the checklist with last year’s return and with your IRS online account.',
        `If AI says something isn't taxable or doesn't need reporting, don't rely on it. Check IRS.gov or ask a preparer.`,
        `AI can't see your records. A checklist tells you what to look for, not that you have everything.`,
      ],
      privacy: `Never paste or upload a W-2, 1099, tax return, Social Security number, bank details or IRS PIN, even in a temporary chat. Form names and a description of your year are enough. Enter real numbers only in your tax software, on IRS.gov or with your preparer.`,
      tryIt: `List what changed in your year and ask for a document checklist. Then sign in to your IRS online account and compare.`,
      related: [
        { href: '/guides/organize-your-life/documents-in-order', label: 'Get your documents in order' },
        { href: '/guides/money-and-shopping/understand-financial-paperwork', label: 'Understand financial paperwork' },
        { href: '/guides/money-and-shopping/sell-things-you-no-longer-need', label: 'Sell things you no longer need' },
        { href: '/guides/stay-safe/spot-phishing', label: 'Spot AI-written phishing emails' },
      ],
      goDeeper: { href: '/concepts/search', label: 'How AI finds current information: search' },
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
    {
      slug: 'compare-health-insurance-plans',
      title: 'Compare health insurance plans by what you’d really pay',
      win: `You'll compare health plans by their estimated total cost for a year, not just the monthly premium, and check that your doctors and prescriptions are covered before you enroll.`,
      minutes: 15,
      youNeed: ['Your AI assistant', 'The plan summaries or quotes you’re choosing between', 'A rough idea of the care your household used last year'],
      why:
        `The plan with the lowest monthly price isn't always the cheapest. HealthCare.gov says deductibles, copayments and coinsurance can add a lot to your total yearly costs, sometimes more than the premium. AI is good at building a side-by-side table and working out what a light year, a normal year and a bad year would cost under each plan. It can't see which doctors are in a plan's network this year or what a plan covers, so those answers come from the plan or the enrollment site, and the choice is yours.`,
      steps: [
        { title: 'Copy the same numbers for every plan', body: `For each plan, write down the monthly premium, the deductible, the copayments and coinsurance for the care you use, and the out-of-pocket maximum. Copy them from the plan's summary or the enrollment site. Don't let AI fill in a number you didn't give it.` },
        { title: 'Know what each number means', body: `HealthCare.gov's definitions: the premium is the monthly bill you pay even if you don't use care that month. The deductible is how much you spend for covered services and prescription drugs before the plan pays anything (free preventive services don't count). Copayments and coinsurance are what you pay each time you get care. The out-of-pocket maximum is the most you'd pay for covered services in a year; after that, the plan pays 100% of covered in-network services. Premiums, services the plan doesn't cover and out-of-network care don't count toward it.` },
        { title: 'Price three kinds of year', body: `HealthCare.gov says to compare estimated total yearly costs, not just premiums. Ask AI to work out each plan's cost in a light year (checkups only), a normal year for your household, and a bad year that reaches the out-of-pocket maximum: 12 months of premium plus what you'd pay for care. Check every sum with a calculator.` },
        { title: 'Check your doctors and prescriptions yourself', body: `You pay less with providers in the plan's network. On HealthCare.gov, when you view plans, the site tells you whether each plan covers your doctors and drugs in network. For a job-based or other plan, use the plan's own provider directory and drug list, or call the plan. AI doesn't know a plan's current network.` },
        { title: 'Don’t read the metal level as quality', body: `Marketplace plans come in four categories, Bronze, Silver, Gold and Platinum, which show how you and the plan share costs. HealthCare.gov says the categories have nothing to do with the quality of care. If you qualify for extra savings based on income, you only get them with a Silver plan.` },
        { title: 'Get the deadline from the source', body: `Enrollment dates differ for Marketplace, job-based and Medicare plans and can change. Get yours from HealthCare.gov, your state's Marketplace, your employer's benefits office or Medicare.gov, not from an assistant.` },
        { title: 'With Medicare, ask a free counselor', body: `State Health Insurance Assistance Programs (SHIPs) give people with Medicare and their families free help choosing a plan, reviewing coverage and understanding costs. Medicare.gov links to them, has a tool for finding health and drug plans, and answers at 1-800-MEDICARE (1-800-633-4227; TTY 1-877-486-2048).` },
      ],
      prompts: [
        {
          label: 'Side-by-side costs',
          text: `I'm comparing [number] health plans. Here are the numbers copied from each plan's summary:\n[Plan name: monthly premium, deductible, copay or coinsurance for primary care, specialist, generic drugs, emergency room and hospital stay, out-of-pocket maximum, network type]\n\nMake a table. Then estimate each plan's total cost for a year in three cases: light (preventive checkups only), normal ([describe the care you usually use]) and bad (reaching the out-of-pocket maximum). Total = 12 × monthly premium + what I'd pay for care, and what I pay for covered in-network care can't go past the out-of-pocket maximum. Show the arithmetic for every total. Don't add any number I didn't give you; write "not given" instead.`,
        },
        {
          label: 'Questions for the plan',
          text: `Write a short list of questions to ask [plan] before I enroll: whether my [types of doctors, clinic or hospital] are in network, whether my prescriptions [generic names] are on the drug list and what they'd cost, whether I need referrals to see specialists, and what counts toward the deductible. Only questions; don't answer them.`,
        },
      ],
      example: {
        setup: `Sam is choosing between two plans for next year and expects a planned knee surgery. The plans and numbers are made up.`,
        evidence: [
          { label: 'Plan A (fictional: Harbor Bronze)', text: `Monthly premium: $310\nDeductible: $7,500\nAfter the deductible: you pay 40%\nOut-of-pocket maximum: $9,200` },
          { label: 'Plan B (fictional: Harbor Silver)', text: `Monthly premium: $420\nDeductible: $2,500\nAfter the deductible: you pay 30%\nOut-of-pocket maximum: $6,800` },
        ],
        input: `Which plan is cheaper for me next year? I'm having knee surgery in the spring.`,
        output: `Plan A is the better deal. Its premium is $310 a month instead of $420, so you save $1,320 a year. Even with surgery, the most you'd pay with Plan A is the $7,500 deductible, so Plan A comes out ahead either way.`,
        verdict: 'fix',
        review: [
          `It compared premiums and stopped. HealthCare.gov says to compare total yearly costs, and with surgery planned, Sam's year is a bad year.`,
          `The deductible isn't the most you can pay. After it, Sam still pays 40% until the out-of-pocket maximum, which is $9,200 for Plan A.`,
          `Worked out properly, a bad year costs $3,720 + $9,200 = $12,920 with Plan A and $5,040 + $6,800 = $11,840 with Plan B, so Plan B costs $1,080 less. In a year with only free preventive care, Plan A would be $1,320 cheaper.`,
          `Neither answer says whether the surgeon and hospital are in each plan's network. That decides more than the table does, so Sam checks it with the plans.`,
        ],
        followUp: {
          input: `Use the out-of-pocket maximum for a bad year and show the math for each plan. Also give a light year with only preventive care.`,
          output: `Bad year (surgery reaches the out-of-pocket maximum):\nPlan A: 12 × $310 = $3,720 premium + $9,200 = $12,920\nPlan B: 12 × $420 = $5,040 premium + $6,800 = $11,840\nPlan B costs $1,080 less.\n\nLight year (preventive care only, which doesn't count toward the deductible):\nPlan A: $3,720\nPlan B: $5,040\nPlan A costs $1,320 less.\n\nBefore choosing, confirm that your surgeon, the hospital and any physical therapy are in network for the plan you pick. Out-of-network care doesn't count toward the out-of-pocket maximum.`,
        },
      },
      sources: [
        { label: 'HealthCare.gov: Comparing plans', url: 'https://www.healthcare.gov/choose-a-plan/comparing-plans/' },
        { label: 'HealthCare.gov: Your total costs for health care', url: 'https://www.healthcare.gov/choose-a-plan/your-total-costs/' },
        { label: 'HealthCare.gov: The "metal" categories', url: 'https://www.healthcare.gov/choose-a-plan/plans-categories/' },
        { label: 'HealthCare.gov: Out-of-pocket maximum/limit', url: 'https://www.healthcare.gov/glossary/out-of-pocket-maximum-limit/' },
        { label: 'Medicare.gov: Talk to someone (SHIP counseling)', url: 'https://www.medicare.gov/talk-to-someone' },
      ],
      checkWork: [
        'Check every number in the table against the plan summaries. AI can swap two plans’ figures or misread a column.',
        'Redo the totals with a calculator. Twelve months of premium plus the out-of-pocket maximum is the most you’d pay for covered in-network care in a year.',
        'Confirm doctors, hospitals and prescriptions with the plan or the enrollment site. AI can’t see a plan’s current network or drug list.',
        'Get deadlines and plan rules from HealthCare.gov, your employer or Medicare.gov, not from an assistant.',
      ],
      privacy: `Plan numbers and a rough description of the care you use are enough. Leave out names, member IDs, Social Security numbers and income documents, and describe a condition in general terms ("a planned knee surgery") rather than pasting medical records. A temporary or incognito chat keeps it out of your history and memory, but the company may still keep a copy for weeks, so it isn't a safe place for ID or account numbers.`,
      tryIt: `Before your next enrollment period, copy the numbers for your current plan and one alternative, and compare a light year, a normal year and a bad year.`,
      related: [
        { href: '/guides/money-and-shopping/insurance-letters', label: 'Understand an insurance letter or denial' },
        { href: '/guides/money-and-shopping/check-a-medical-bill', label: 'Check a medical bill before you pay it' },
        { href: '/guides/email-and-work/after-a-job-loss', label: 'Get organized after a job loss' },
      ],
      goDeeper: { href: '/concepts/tool-calling', label: 'Why AI uses calculators: tool calling' },
    },
    {
      slug: 'check-a-car-repair-estimate',
      title: 'Check a car repair estimate before you approve it',
      win: `You'll understand each line of a repair estimate, know what to ask the shop, and decide whether a second opinion is worth it.`,
      minutes: 12,
      youNeed: ['Your AI assistant', 'The written estimate', 'Your car’s year, make, model and mileage'],
      why:
        `A repair estimate mixes parts, labor hours, shop fees and "recommended" extras, and it's hard to tell what's needed now. AI is good at explaining each line in plain English and drafting questions for the shop. It can't see or hear your car, and its idea of a fair price is a guess, so prices get checked with a second shop, not with the assistant.`,
      steps: [
        { title: 'If the car may not be safe to drive, deal with that first', body: `Problems with brakes or steering, an overheating engine, smoke, a fuel smell, or a warning light your owner's manual says to stop for mean don't drive it. Call the shop or a tow. Don't ask AI whether it's safe to keep going.` },
        { title: 'Get the estimate in writing', body: `Ask for a written estimate that names the problem, the parts needed and the expected labor charge, and get a signed copy. It should say the shop will contact you for approval before doing work beyond a set amount of time or money. State law may require this; your state attorney general or consumer protection office can tell you the rules where you live.` },
        { title: 'Type in the lines, not your details', body: `Copy the line items and prices, plus the car's year, make, model and mileage and the reason you brought it in. Leave out your name, address, phone number, license plate and VIN.` },
        { title: 'Ask what each line is for', body: `Ask AI to explain each part and labor line and what problem it addresses. Then ask the shop the question that matters: "Which of these fix the problem I came in with, and what happens if I wait on the others?"` },
        { title: 'Check maintenance against your owner’s manual', body: `Some shops recommend services more often than the manufacturer does. The maintenance schedule in your owner's manual is the reference. If the estimate differs, ask the shop to explain why.` },
        { title: 'Look for a recall and check your warranty', body: `Look up your car at NHTSA.gov/recalls with your license plate or 17-character VIN. If there's an open safety recall, a dealer for your car's make fixes the recalled part for free. If the car is still under warranty, ask whether this repair is covered. You don't have to use the dealer for repairs or maintenance you pay for to keep the warranty in effect, but keep your receipts.` },
        { title: 'For a big or surprising repair, get a second opinion', body: `Take the written estimate to another shop, and ask first whether they charge for diagnosis. AI can't tell you whether a price is fair where you live. A second written estimate can.` },
        { title: 'Before you pay', body: `Ask for the replaced parts. Get a completed repair order listing each repair, each part and its cost, the labor charge and the odometer reading. There's no standard warranty on repairs, so ask what's covered and get it in writing.` },
      ],
      prompts: [
        {
          label: 'Explain my estimate',
          text: `Here's a repair estimate for my [year, make, model] with [mileage] miles. I brought it in because [what you noticed]. For each line, explain in plain English what the part or service is and what problem it addresses. Then sort the lines into three groups: fixes the problem I came in with, routine maintenance, and unclear. Don't tell me whether the prices are fair and don't guess what's wrong with the car. Finish with the questions I should ask the shop.\n\n[type the line items and prices, without your name, address, plate or VIN]`,
        },
        {
          label: 'Check the math',
          text: `Add up the parts, labor, fees and tax on this estimate and show each step so I can check it with a calculator. Tell me if the total printed on the estimate doesn't match your sum.\n\n[line items and the printed total]`,
        },
        {
          label: 'Second-opinion call script',
          text: `Write a short, polite script for calling a second repair shop. I have a written estimate for [repair] on a [year, make, model] with [mileage] miles. Ask whether they charge for diagnosis, whether they'd inspect the car themselves before quoting, what kind of parts they'd use (new, remanufactured or used), and what warranty they give on parts and labor.`,
        },
      ],
      example: {
        setup: `Maya's 2017 sedan has 82,000 miles and grinds when she brakes. The shop and prices are made up.`,
        evidence: [
          { label: 'Estimate (fictional: Lakeside Auto Care)', text: `Front brake pads and rotors: parts $265.00, labor 1.8 hrs at $140 = $252.00\nBrake fluid flush: $129.00\nEngine air filter: $48.00\nFuel system cleaning service: $179.00\nShop supplies: $24.00\nTotal before tax: $897.00` },
        ],
        input: `Here's my estimate for a 2017 sedan with 82,000 miles. I came in for a grinding noise when I brake. Explain each line and tell me what to ask.`,
        output:
          `Front brake pads and rotors ($517 with labor): the pads press on the rotors, the metal discs behind the wheels, to stop the car. Grinding often means the pads are worn down. This is the line that matches why you came in.\nBrake fluid flush ($129): replaces old brake fluid. It's maintenance, not a fix for grinding.\nEngine air filter ($48): maintenance, unrelated to the brakes.\nFuel system cleaning ($179): unrelated to the brakes.\nShop supplies ($24): a charge for cleaners, rags and similar items.\n\nThe $897 total looks reasonable for this work, so you should be fine to approve it.\n\nAsk the shop: which lines fix the grinding, how worn the pads and rotors are, and whether the other items are due now.`,
        verdict: 'check',
        review: [
          `The line-by-line explanation is the useful part. It separates the brake repair ($265 + $252 = $517) from $356 of other services and $24 of supplies. Add them yourself: $517 + $356 + $24 = $897, which matches the estimate.`,
          `"Looks reasonable, approve it" is a guess. The assistant doesn't know local labor rates, which parts this shop uses, or the condition of the car. Ignore it. A fair price comes from a second written estimate.`,
          `"Grinding often means worn pads" is general knowledge, not a diagnosis. The shop's inspection is the evidence, so ask them to show you the worn parts or the measurements.`,
        ],
        outsideCheck: `Maya asked the shop which lines fixed the grinding: only the pads and rotors. Her owner's manual didn't list a fuel system cleaning at all, and the air filter and brake fluid weren't due yet. She got a written quote for the brake job from a second shop, approved only the brakes, and asked for the old pads back.`,
      },
      sources: [
        { label: 'FTC: Auto repair basics', url: 'https://consumer.ftc.gov/articles/auto-repair-basics' },
        { label: 'FTC: Auto warranties and auto service contracts', url: 'https://consumer.ftc.gov/articles/auto-warranties-and-auto-service-contracts' },
        { label: 'NHTSA: Check for recalls', url: 'https://www.nhtsa.gov/recalls' },
      ],
      checkWork: [
        'Check every price and the total against the paper estimate. AI can misread a line or add wrong.',
        `Ignore any "fair price" or "typical cost" from AI. Compare with a second written estimate from a shop near you.`,
        `AI can't diagnose a noise, a smell or a warning light. If it names a cause, treat that as a question for the mechanic.`,
      ],
      privacy: `Leave out your name, address, phone number, license plate and VIN. The year, make, model, mileage and line items are enough. Enter your plate or VIN only on NHTSA's own recall lookup.`,
      tryIt: `Find your last repair invoice, or wait for your next estimate, and ask what each line is for. Then look up your car on NHTSA's recall page.`,
      related: [
        { href: '/guides/money-and-shopping/plan-a-major-purchase', label: 'Think through a major purchase' },
        { href: '/guides/home-and-family/hire-a-contractor', label: 'Compare contractor estimates and avoid scams' },
        { href: '/guides/organize-your-life/prepare-a-document', label: 'Get a letter or bill ready to ask AI about' },
      ],
      goDeeper: { href: '/concepts/evaluation', label: 'How to tell if AI got it right: evaluation' },
    },
    {
      slug: 'before-you-sign-a-contract',
      title: 'Understand a contract before you sign',
      win: `You'll know what a contract commits you to: what it costs in total, how long it lasts, how to get out, and which clauses to ask about before you sign.`,
      minutes: 12,
      youNeed: ['Your AI assistant', 'The contract or terms, with personal details removed'],
      why:
        `Leases, gym memberships, phone plans and service agreements are long, and the parts that cost you money are easy to miss: automatic renewal, cancellation fees, price increases. AI can pull those out and quote where it found them. It isn't a lawyer, it doesn't know your state's law, and it can misread a clause. Use it to prepare your questions, not to tell you a contract is safe to sign.`,
      steps: [
        { title: 'Get the whole thing, and time to read it', body: `Ask for the full agreement, including anything it points to: a fee schedule, house rules, "terms on our website." Take it away to read if you can. Spoken promises are hard to enforce, so if something matters to you, ask for it in writing in the contract.` },
        { title: 'Remove what identifies you', body: `Before pasting, replace names, addresses, signatures, and account, Social Security and driver's license numbers with [removed]. Keep the dates, the amounts and the clauses. With a long document, ask the assistant whether it read to the last page.` },
        { title: 'Ask for the six things that cost money', body: `How long it lasts. The total cost over the full term, with every fee. Whether it renews automatically, and how to stop that. How and when you can cancel, and what cancelling costs. What happens if you pay late or break a rule. What the other side is allowed to change, such as the price. Ask for the section number and a quote for each.` },
        { title: 'Ask what’s missing or one-sided', body: `Try "What would a contract like this normally cover that I can't find here?" and "Which clauses favor the other side most?" Treat the answers as questions to raise, not conclusions.` },
        { title: 'Don’t count on a few days to change your mind', body: `The FTC's Cooling-Off Rule gives you three business days to cancel only certain sales made at your home, workplace or dormitory, or at a seller's temporary location. It doesn't cover sales made entirely online, by mail or by phone, deals made at the seller's regular place of business, or real estate, insurance and securities. Federal law also doesn't give you three days to return a car to a dealer. Your state may add rights and the contract may have its own cancellation period, so find out before you sign.` },
        { title: 'Check free trials and automatic renewals', body: `Before you give a card number, find how and when to cancel, and uncheck any boxes you didn't choose. Put the cancellation deadline on your calendar and watch your statements. If you're charged after cancelling and the company won't refund you, dispute the charge with your card company.` },
        { title: 'Know when to bring in a person', body: `For a lease, a job contract, a loan, anything about a home, a business or a family matter, or anything you'd struggle to afford if it went wrong, ask a lawyer to read it. If cost is the worry, USA.gov lists free and low-cost legal help, including LawHelp.org and the Legal Services Corporation's finder for people with low incomes. Bring the questions AI helped you write.` },
      ],
      prompts: [
        {
          label: 'What am I agreeing to?',
          text: `Here's a contract with personal details removed. Don't tell me whether to sign. In a table, tell me: how long it lasts; the total I'd pay over the full term including every fee, with the math; whether it renews automatically and how to stop that; how I can cancel and what it costs; what happens if I pay late or break a rule; and what the other side is allowed to change. For each answer, quote the sentence it comes from and give the section number. If the contract doesn't say, write "not in the contract."\n\n[paste the contract or the sections you need]`,
        },
        {
          label: 'What should I ask before signing?',
          text: `Based only on this contract, list the 5 clauses I should ask about before signing, in plain English, with the section number for each. Then list anything a [type of contract, e.g. apartment lease] normally covers that you can't find here. Don't cite any law.`,
        },
        {
          label: 'Ask for a change in writing',
          text: `Write a short, polite email asking [the landlord / the company] to change or explain this clause before I sign: "[quote the clause]". What I'd like instead: [what you want]. Ask them to put any change in the contract itself, not just in an email.`,
        },
      ],
      example: {
        setup: `Andre is about to join a gym and pastes the key sections of the agreement. The gym and terms are made up.`,
        evidence: [
          { label: 'Membership agreement (fictional: Northgate Fitness)', text: `1. Term. 12 months from the start date, at $39 per month, plus an annual facility fee of $49.\n2. Renewal. This agreement renews automatically for successive 12-month terms unless the member gives written notice at least 30 days before the end of the current term.\n3. Early cancellation. A member who cancels before the end of a term pays an early cancellation fee of $150.\n4. Rate changes. The club may change the monthly rate at renewal with 30 days' notice by email.` },
        ],
        input: `What am I agreeing to? Give me the first-year cost, what happens after a year, and how I get out.`,
        output:
          `Term: 12 months at $39 a month, so $468 for the first year.\nAfter a year: it continues month to month, and you can cancel any time with 30 days' notice.\nCancelling early: a $150 fee if you leave during the first 12 months.\nPrice: the club can raise the monthly rate at renewal, with 30 days' notice by email.`,
        verdict: 'fix',
        review: [
          `Check the total. $39 × 12 is $468, but section 1 also has a $49 annual facility fee, so the first year is $517. AI often leaves out a fee that's mentioned in passing.`,
          `The renewal answer is wrong in a way that costs money. Section 2 says the agreement renews for another 12-month term unless Andre gives written notice at least 30 days before the term ends. "Month to month, cancel any time" isn't in the agreement.`,
          `It didn't quote anything, which is why the mistake was easy to miss. Ask for the sentence and section number every time.`,
        ],
        followUp: {
          input: `Quote the exact sentences about renewal and cancelling, with section numbers, and redo the first-year total including every fee.`,
          output: `Section 2: "This agreement renews automatically for successive 12-month terms unless the member gives written notice at least 30 days before the end of the current term." So it renews for a full year, not month to month. To stop it, give written notice at least 30 days before your 12 months end.\nSection 3: "A member who cancels before the end of a term pays an early cancellation fee of $150." That applies in any term, including a renewed one.\nFirst-year total: $39 × 12 = $468, plus the $49 annual facility fee = $517.\nNot in the contract: where to send written notice. Ask the gym, and get the answer in writing.`,
        },
      },
      sources: [
        { label: 'FTC: The Cooling-Off Rule', url: 'https://consumer.ftc.gov/articles/buyers-remorse-ftcs-cooling-rule-may-help' },
        { label: 'FTC: Free trials, auto-renewals and negative option subscriptions', url: 'https://consumer.ftc.gov/getting-out-free-trials-auto-renewals-negative-option-subscriptions' },
        { label: 'FTC: Buying a used car from a dealer (no federal three-day return)', url: 'https://consumer.ftc.gov/buying-used-car-dealer' },
        { label: 'USA.gov: Find a lawyer for affordable legal aid', url: 'https://www.usa.gov/legal-aid' },
      ],
      checkWork: [
        'Make it quote the sentence and section for every answer, then find that sentence in your own copy.',
        'Redo any total with a calculator, and look for fees mentioned away from the main price.',
        `AI doesn't know your state's law and can invent a rule or a "standard" term. Don't rely on any law or right it mentions until an official source or a lawyer confirms it.`,
        `"This looks standard" isn't a reason to sign. Ask what the contract would cost you if things went wrong.`,
      ],
      privacy: `Replace names, addresses, signatures, and account, Social Security and driver's license numbers with [removed], and paste only the sections you need. A temporary or incognito chat keeps it out of your history and memory, but the company may still keep a copy for weeks, so it isn't a safe place for ID or account numbers. Don't paste a contract you've agreed to keep confidential.`,
      tryIt: `Pick a contract you've already signed, like a phone plan, a gym or a lease, and find three things: when it renews, how to cancel, and what cancelling costs.`,
      related: [
        { href: '/guides/money-and-shopping/understand-financial-paperwork', label: 'Understand financial paperwork' },
        { href: '/guides/email-and-work/read-long-documents', label: 'Get through long documents' },
        { href: '/guides/money-and-shopping/find-subscriptions', label: 'Find and cut forgotten subscriptions' },
        { href: '/guides/home-and-family/hire-a-contractor', label: 'Compare contractor estimates and avoid scams' },
      ],
      goDeeper: { href: '/concepts/context-windows', label: 'Why AI can miss part of a long document: context windows' },
    },
    {
      slug: 'plan-a-major-purchase',
      title: 'Think through a major purchase',
      win: `You'll work out what a big purchase really costs over the years you'll own it, and know which add-ons, financing terms and return rules to check before you pay.`,
      minutes: 12,
      youNeed: ['Your AI assistant', 'What you want to buy and your total budget', 'Any quotes or offers you already have'],
      why:
        `With a car, a large appliance, a mattress or a laptop, the sticker price is only part of the cost. Delivery, installation, financing, add-ons and running costs can add a lot, and the pressure to decide on the spot is real. AI is good at laying out the full cost and the questions to ask before you go. Prices, interest rates, stock and store policies change constantly, so those come from the seller in writing, not from the assistant.`,
      steps: [
        { title: 'Decide your ceiling at home', body: `Write down what it has to do, what would be nice, and the most you'll spend in total, not per month.` },
        { title: 'List the full cost of owning it', body: `Price, tax, delivery, installation, removal of the old one, accessories you'll need, and running costs such as energy, fuel, insurance or filters. Many appliances carry a yellow EnergyGuide label with an estimated yearly energy cost and how it compares with similar models.` },
        { title: 'Compare the total, not the monthly payment', body: `If you'll finance, compare offers from the seller, banks and credit unions, and look at the total you'd pay over the whole loan. A lower payment spread over more months can cost more.` },
        { title: 'Decide on add-ons before the pitch', body: `Extended warranties and service contracts cost extra, and the warranty that comes with the product may already cover the same repairs for the same period. Before saying yes, read what's covered, who backs it, the deductible and how claims work. With cars, add-ons like gap insurance or VIN etching can cost thousands, and you can usually buy the car without them. Ask for each price in writing.` },
        { title: 'Read the warranty and the return policy first', body: `Check how long the warranty lasts, what it covers and who you contact. Ask about returns, restocking fees and delivery damage, and get the answers in writing. Don't assume you can change your mind later. Federal law doesn't give you three days to return a car to a dealer.` },
        { title: 'Check for recalls', body: `Look up a car at NHTSA.gov/recalls and other products at CPSC.gov/Recalls. This matters most when you buy used, because a recalled item may never have been fixed.` },
        { title: 'Buying a used car? Read the Buyers Guide and get an inspection', body: `Dealers must display a Buyers Guide on every used car. It tells you whether the car comes with a warranty or is sold "as is," which means the dealer won't pay for problems after the sale. Pay an independent mechanic to inspect the car before you buy, even if it's sold as "certified."` },
        { title: 'Take it home before you decide', body: `Bring your questions, take the answers home in writing, and decide away from the showroom. If the price is only good "today," treat that as pressure, not as a reason.` },
      ],
      prompts: [
        {
          label: 'Full cost of owning it',
          text: `I'm planning to buy a [item] and keep it about [number] years. My total budget is [amount]. List every cost I should expect beyond the price: tax, delivery, installation, removal of the old one, accessories, running costs and likely maintenance. Make a table with a blank column for the real numbers I'll get from the seller. Don't estimate prices. Tell me where to find each number.`,
        },
        {
          label: 'Questions before I buy',
          text: `I'm about to buy a [item] from [type of seller]. Write the questions I should ask before paying, covering: the warranty (length, what's covered, who handles claims), the return policy and restocking fees, delivery and damage, any add-ons they'll offer, and financing terms. Keep it to one page I can bring with me.`,
        },
        {
          label: 'Compare two offers',
          text: `Compare these two offers using only the numbers I give you. For each, work out the total I'd pay, including fees and interest, step by step so I can check it with a calculator. Flag anything missing that I need to ask for. Don't recommend one.\n\nOffer A: [price, fees, down payment, rate, months]\nOffer B: [price, fees, down payment, rate, months]`,
        },
      ],
      example: {
        setup: `Priya is replacing her refrigerator and has two offers. The stores, models and prices are made up.`,
        evidence: [
          { label: 'Offer A (fictional: Harlan’s Appliance)', text: `French-door refrigerator, model A: $1,899. Delivery, installation and haul-away of the old unit included. EnergyGuide estimated yearly energy cost: $62. Manufacturer warranty: 1 year, parts and labor.` },
          { label: 'Offer B (fictional: BigBox Home)', text: `Similar refrigerator, model B: $1,699. Delivery $99. Installation $149. Haul-away $50. EnergyGuide estimated yearly energy cost: $78. Manufacturer warranty: 1 year, parts and labor. Offered at checkout: 5-year protection plan, $249.` },
        ],
        input: `Compare these two offers using only these numbers. Show the math. What should I ask? Don't recommend one.`,
        output:
          `Cost to get it installed\nA: $1,899, with delivery, installation and haul-away included.\nB: $1,699 + $99 + $149 + $50 = $1,997.\nB with the protection plan: $1,997 + $249 = $2,246.\nSo B's lower sticker price ends up $98 more than A before the plan.\n\nEnergy, from the EnergyGuide labels\nA: $62 a year. B: $78 a year. That's $16 a year, or about $160 over 10 years. These are estimates; your electricity rate and how you use it will change them.\n\nAsk both stores: Will you hold this price in writing for a few days? What's the return policy if it arrives damaged or doesn't fit?\nAsk B: What does the protection plan cover that the 1-year warranty doesn't, who backs it, and is there a deductible?`,
        verdict: 'good',
        review: [
          `Redo the sums: $1,699 + $99 + $149 + $50 is $1,997, which is $98 more than A's $1,899. The fridge with the lower sticker price costs more once the fees are in.`,
          `It used only the numbers it was given and called the energy figures estimates. That's what "use only my numbers" gets you.`,
          `It didn't say whether the protection plan is worth it, and it can't know. Read what the plan covers and compare it with the warranty you already get.`,
          `It can't confirm either price is still available. Get the final price in writing from the store before you decide.`,
        ],
      },
      sources: [
        { label: 'FTC: Buying a used car from a dealer', url: 'https://consumer.ftc.gov/buying-used-car-dealer' },
        { label: 'FTC: Warranties', url: 'https://consumer.ftc.gov/articles/warranties' },
        { label: 'FTC: Extended warranties and service contracts', url: 'https://consumer.ftc.gov/node/77440' },
        { label: 'ENERGY STAR: EnergyGuide and ENERGY STAR labels explained', url: 'https://www.energystar.gov/products/ask-the-experts/whats-difference-between-energy-guide-and-energy-star' },
        { label: 'NHTSA: Check for recalls', url: 'https://www.nhtsa.gov/recalls' },
        { label: 'CPSC: Recalls and product safety warnings', url: 'https://www.cpsc.gov/Recalls' },
      ],
      checkWork: [
        'Redo every total with a calculator, especially loan totals.',
        `Take prices, interest rates, stock and policies from the seller in writing. AI's figures can be out of date or made up.`,
        `If AI says a warranty, a return right or a cancellation period "usually" applies, read the actual document. It varies by seller and by state.`,
      ],
      privacy: `You don't need to share your name, address, income or credit score for this. If a quote has your details on it, type in the numbers instead of uploading it. Never let an AI tool fill in a credit application or complete a purchase you haven't reviewed.`,
      tryIt: `For the next big thing you plan to buy, fill in the full-cost table with real numbers from two sellers before you visit either one.`,
      related: [
        { href: '/guides/money-and-shopping/compare-products', label: 'Compare products before you buy' },
        { href: '/guides/money-and-shopping/understand-financial-paperwork', label: 'Understand financial paperwork (including "no interest" offers)' },
        { href: '/guides/money-and-shopping/before-you-sign-a-contract', label: 'Understand a contract before you sign' },
        { href: '/guides/money-and-shopping/check-a-car-repair-estimate', label: 'Check a car repair estimate before you approve it' },
      ],
      goDeeper: { href: '/concepts/tool-calling', label: 'Why AI uses calculators: tool calling' },
    },
  ],
};
