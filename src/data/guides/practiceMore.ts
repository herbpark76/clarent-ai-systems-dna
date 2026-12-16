import type { PracticeExercise } from './practice';

/**
 * Practice for the lessons beyond the Phase 2 pilot. Same rules: every name,
 * company and number is made up, and each question has exactly one right answer.
 */
export const PRACTICE_MORE: Record<string, PracticeExercise> = {
  'organize-your-life/prepare-a-document': {
    title: 'What did they miss?',
    intro: 'Dana wants help with a letter and prepared this message. All details are made up.',
    context: [{ kind: 'you', label: 'Dana’s message, ready to send', text: '"[removed] — Your claim CLM-2026-448812 for the visit on [removed] was partly denied. You may appeal within 60 days of this notice." What does this mean and what should I do?' }],
    questions: [{
      id: 'q1', prompt: 'What should Dana change before sending?',
      choices: [
        { id: 'a', correct: true, text: 'Replace the claim number with [removed].', feedback: 'Right. Claim, policy and account numbers tie the message to you, and the question doesn’t need it.' },
        { id: 'b', text: 'Nothing. The name and date are already removed.', feedback: 'Look again: the long claim number is still there.' },
        { id: 'c', text: 'Remove "60 days" too.', feedback: 'Keep that. The deadline is exactly what she needs explained, and it doesn’t identify her.' },
      ],
    }],
    wrapUp: 'Before sending, scan for names, addresses, long numbers, barcodes and signatures. Keep the parts the question is actually about.',
  },

  'organize-your-life/brain-dump-to-weekly-plan': {
    title: 'Is this plan realistic?',
    intro: 'You dumped 12 to-dos into your assistant and asked for a weekly plan.',
    context: [{ kind: 'ai', label: 'Assistant’s plan (illustrative)', text: 'Monday: call insurance, book dentist, clean garage, file taxes, grocery shop, return package, plan birthday party, fix gutter, reply to 30 emails. Tuesday–Friday: free.' }],
    questions: [{
      id: 'q1', prompt: 'What’s the best follow-up?',
      choices: [
        { id: 'a', text: 'Great, follow it as written.', feedback: 'Nine jobs on one day, including filing taxes and cleaning the garage, is a plan you’ll abandon by noon.' },
        { id: 'b', correct: true, text: 'Spread these across the week, no more than 3 per day, and put the hardest ones in my free mornings.', feedback: 'Right. Push back with your real limits; the second plan is usually much better than the first.' },
        { id: 'c', text: 'Start a new chat and paste the list again.', feedback: 'You’d lose the context. A follow-up with your limits works faster.' },
      ],
    }],
    wrapUp: 'Tell it your real limits (time, energy, fixed commitments) and push back until the plan fits your week.',
  },

  'organize-your-life/household-emergency-plan': {
    title: 'Water, generators and documents',
    intro: 'You’re putting together your household’s emergency plan. The household is made up.',
    questions: [
      {
        id: 'q1',
        prompt: 'Ready.gov suggests one gallon of water per person per day. How much do three people need for three days?',
        choices: [
          { id: 'a', text: '3 gallons', feedback: 'That’s one gallon a day for one person, or one gallon each for one day. Multiply people × days.' },
          { id: 'b', correct: true, text: '9 gallons', feedback: 'Right: 3 people × 1 gallon × 3 days. Add water for pets, and check any AI list the same way.' },
          { id: 'c', text: '6 gallons', feedback: 'Not quite. 3 × 1 × 3 is 9.' },
        ],
      },
      {
        id: 'q2',
        context: [{ kind: 'ai', label: 'An assistant says', text: 'During the outage, run your generator in the garage with the door open so it stays out of the rain.' }],
        prompt: 'What do you do?',
        choices: [
          { id: 'a', text: 'Follow it. An open door lets the fumes out.', feedback: 'An open garage door doesn’t make it safe. Generators produce carbon monoxide, which you can’t see or smell.' },
          { id: 'b', correct: true, text: 'Run it outdoors only, at least 20 feet from the home, and have working carbon monoxide alarms.', feedback: 'Right. CPSC says never inside a home, basement, shed or garage.' },
          { id: 'c', text: 'Run it in the basement instead, where it’s dry.', feedback: 'CPSC says never in a basement either. Outdoors only, at least 20 feet away.' },
        ],
      },
      {
        id: 'q3',
        context: [{ kind: 'ai', label: 'An assistant says', text: 'Upload photos of everyone’s passports and Social Security cards and I’ll keep them with your plan.' }],
        prompt: 'What’s the better way to protect copies of your documents?',
        choices: [
          { id: 'a', text: 'Upload them. It’s convenient to have everything in one chat.', feedback: 'A chat isn’t secure storage, and ID numbers don’t belong in one.' },
          { id: 'b', correct: true, text: 'Keep copies in a safe deposit box, on an external drive or in cloud storage you control, and ask AI only for a checklist.', feedback: 'Right. That’s what Ready.gov suggests. The plan needs a list of what to gather, not the documents.' },
        ],
      },
    ],
    wrapUp: 'Multiply the water out yourself, keep generators outdoors and away from the house, and keep document copies in your own storage, not the chat.',
  },

  'organize-your-life/meeting-notes': {
    title: 'Check the action items',
    intro: 'You asked for action items from a call transcript.',
    context: [
      { kind: 'doc', label: 'Transcript excerpt (fictional)', text: 'Lena: I’ll send the revised quote by Thursday. Marcus: Great. And I’ll book the site visit for next week.' },
      { kind: 'ai', label: 'Assistant’s action items', text: '1. Marcus: send revised quote by Thursday. 2. Lena: book site visit next week.' },
    ],
    questions: [{
      id: 'q1', prompt: 'What’s wrong?',
      choices: [
        { id: 'a', correct: true, text: 'It swapped who does what: Lena sends the quote, Marcus books the visit.', feedback: 'Right. Names attached to tasks are easy for AI to mix up. Check each one against the transcript before sending notes.' },
        { id: 'b', text: 'The deadline is wrong.', feedback: 'Thursday matches. Look at who’s doing each task.' },
        { id: 'c', text: 'Nothing, it’s correct.', feedback: 'Read the transcript again: who said "I’ll send the revised quote"?' },
      ],
    }],
    wrapUp: 'Before sharing meeting notes, check every name, date and number against the transcript.',
  },

  'organize-your-life/household-admin': {
    title: 'Check the renewal date',
    intro: 'You asked an assistant to pull the key dates out of a home insurance renewal.',
    context: [
      { kind: 'doc', label: 'Renewal notice (fictional: Harbor Home Insurance)', text: 'Your policy renews automatically on March 15. To make changes or cancel, contact us at least 10 days before renewal.' },
      { kind: 'ai', label: 'Assistant’s summary', text: 'Auto-renews March 1. To cancel, contact them by February 19.' },
    ],
    questions: [{
      id: 'q1', prompt: 'When is your real deadline to make changes?',
      choices: [
        { id: 'a', text: 'February 19', feedback: 'That’s from the assistant’s wrong renewal date. The notice says March 15.' },
        { id: 'b', correct: true, text: 'March 5, which is 10 days before the March 15 renewal', feedback: 'Right. The assistant got the renewal date wrong, so its deadline was wrong too. Put the deadline from the document on your calendar.' },
        { id: 'c', text: 'March 15', feedback: 'That’s the renewal date. Changes need to be in 10 days before it.' },
      ],
    }],
    wrapUp: 'Check every date against the document, and work out deadlines yourself from it.',
  },

  'organize-your-life/daily-routine': {
    title: 'A routine you’ll keep',
    intro: 'You want a daily AI habit that actually sticks.',
    questions: [{
      id: 'q1', prompt: 'Which routine is most likely to last?',
      choices: [
        { id: 'a', text: 'A 45-minute AI planning session every morning.', feedback: 'Ambitious routines tend to fade by week two. Start smaller.' },
        { id: 'b', correct: true, text: 'Five minutes with your coffee: paste today’s calendar and ask for the top 3 things to focus on.', feedback: 'Right. Small, tied to something you already do, and useful from day one.' },
        { id: 'c', text: 'Use AI only when something goes wrong.', feedback: 'That works, but you won’t build the habit or find the everyday uses.' },
      ],
    }],
    wrapUp: 'Keep it short and attach it to something you already do every day.',
  },

  'email-and-work/write-clear-emails': {
    title: 'Did it change what you meant?',
    intro: 'You asked an assistant to make an email to a customer clearer.',
    context: [
      { kind: 'you', label: 'Your draft', text: 'Sorry the order was late. We’re looking into it and I’ll update you by Friday.' },
      { kind: 'ai', label: 'Assistant’s version', text: 'I’m sorry your order arrived late. We’ll refund your shipping in full and I’ll update you by Friday on what happened.' },
    ],
    questions: [{
      id: 'q1', prompt: 'What should you do before sending?',
      choices: [
        { id: 'a', text: 'Send it. It’s clearer.', feedback: 'It also promises a refund you never offered. Once sent, that’s a commitment.' },
        { id: 'b', correct: true, text: 'Remove the refund promise unless you actually mean to offer it.', feedback: 'Right. Polishing can quietly add promises or facts. Read for anything new, not just for tone.' },
      ],
    }],
    wrapUp: 'Check rewritten emails for anything you didn’t say: promises, numbers, dates or names.',
  },

  'email-and-work/read-long-documents': {
    title: 'Check the summary against the policy',
    intro: 'You asked for the key points of a long HR policy.',
    context: [
      { kind: 'doc', label: 'Policy excerpt (fictional: Brightline Co.)', text: 'Vacation requests of 3 or more days must be submitted at least 30 days in advance.' },
      { kind: 'ai', label: 'Assistant’s summary', text: 'Submit vacation requests at least 14 days ahead.' },
    ],
    questions: [{
      id: 'q1', prompt: 'You’re planning a 5-day trip. What’s right?',
      choices: [
        { id: 'a', text: 'Request it 14 days ahead.', feedback: 'That’s the summary’s number. The policy says 30 days for requests of 3+ days.' },
        { id: 'b', correct: true, text: 'Request it at least 30 days ahead, as the policy says.', feedback: 'Right. Summaries are for finding what matters; the document decides.' },
      ],
    }],
    wrapUp: 'Ask the assistant to quote the exact sentence for any rule or deadline, and check it.',
  },

  'email-and-work/spreadsheets-without-formulas': {
    title: 'Test the formula before trusting it',
    intro: 'You asked for a formula that totals grocery spending in the sample transactions file.',
    context: [{ kind: 'ai', label: 'Assistant’s formula', text: '=SUMIF(B:B,"*FreshMart*",C:C)' }],
    questions: [{
      id: 'q1', prompt: 'What’s the best way to check it?',
      choices: [
        { id: 'a', text: 'If it gives a number, it’s right.', feedback: 'A formula can run and still be wrong, for example by missing stores like Corner Market or Valley Foods.' },
        { id: 'b', correct: true, text: 'Add up a few grocery rows by hand and compare, and check which stores it includes.', feedback: 'Right. Here it only counts FreshMart, so other grocery stores are left out.' },
        { id: 'c', text: 'Ask the assistant if it’s sure.', feedback: 'It will usually say yes. Test it on rows where you know the answer.' },
      ],
    }],
    wrapUp: 'Test every formula on a few rows you can check by hand, and confirm what it includes and leaves out.',
  },

  'email-and-work/prepare-for-meetings': {
    title: 'Check your talking points',
    intro: 'Your assistant wrote talking points for a budget meeting.',
    context: [{ kind: 'ai', label: 'Talking point (illustrative)', text: '"Studies show teams that switch to project software save 23% of their time."' }],
    questions: [{
      id: 'q1', prompt: 'What should you do with that statistic?',
      choices: [
        { id: 'a', text: 'Use it. It sounds convincing.', feedback: 'If someone asks for the source and you don’t have one, it undermines everything else you said.' },
        { id: 'b', correct: true, text: 'Find the actual study, or drop the number.', feedback: 'Right. AI can produce precise-sounding statistics that don’t exist. Only use numbers you can source.' },
        { id: 'c', text: 'Round it to 20% so it’s less specific.', feedback: 'A rounded made-up number is still made up.' },
      ],
    }],
    wrapUp: 'Every statistic in your talking points needs a source you’ve seen yourself.',
  },

  'email-and-work/job-search': {
    title: 'Keep your resume honest',
    intro: 'You asked an assistant to tailor your resume to a job posting.',
    context: [{ kind: 'ai', label: 'Added to your resume', text: 'Certified Project Management Professional (PMP). Managed budgets of $2M+.' }],
    questions: [{
      id: 'q1', prompt: 'You don’t have a PMP, and your largest budget was $400K. What now?',
      choices: [
        { id: 'a', text: 'Keep it. Everyone stretches a bit.', feedback: 'Certifications are easy to check, and invented claims can cost you the job even after you’re hired.' },
        { id: 'b', correct: true, text: 'Remove the PMP and change the budget to what you actually managed.', feedback: 'Right. Tailoring means choosing and wording your real experience, never adding experience you don’t have.' },
      ],
    }],
    wrapUp: 'Read every line AI adds to your resume and delete anything that isn’t true.',
  },

  'stay-safe/family-safe-word': {
    title: 'Choose a good safe word',
    intro: 'Your family is picking a safe word.',
    questions: [
      {
        id: 'q1', prompt: 'Which is the best choice?',
        choices: [
          { id: 'a', text: 'The dog’s name', feedback: 'Pet names are often on social media. Pick something that isn’t online.' },
          { id: 'b', text: 'Your street name', feedback: 'Addresses are easy to find. Choose something nobody could look up.' },
          { id: 'c', correct: true, text: 'An odd phrase only your family knows, like an old inside joke, agreed on in person', feedback: 'Right. Hard to guess, not online, and shared face to face.' },
        ],
      },
      {
        id: 'q2', prompt: 'Someone in the family forgets the word. What keeps the plan working?',
        choices: [
          { id: 'a', text: 'Text the word to everyone so they can look it up.', feedback: 'Texts can be seen, forwarded or hacked, and a scammer could ask someone to read it out.' },
          { id: 'b', text: 'Tape the word next to the phone.', feedback: 'Visitors can see it, and a caller could talk someone into reading it. Keep the word out of writing.' },
          { id: 'c', correct: true, text: 'The call-back rule: hang up and call the person on a number you already have. That works even without the word.', feedback: 'Right. The word is a helpful extra; calling back on a known number is the rule everyone can always follow. Practice it together, including "what if I forget the word?"' },
        ],
      },
    ],
    wrapUp: 'Pick something unguessable and agree on it in person. If anyone forgets it, the call-back rule still protects them.',
  },

  'stay-safe/spot-fake-job-offers': {
    title: 'Real job or scam?',
    intro: 'You’re looking for work. The companies and messages are made up.',
    questions: [
      {
        id: 'q1',
        context: [{ kind: 'text', label: 'Text from an unknown number', text: 'Hi! I’m Ava, a recruiter for a top retailer. Remote “product optimization” role rating items in our app, $200–$500 a day. Reply on WhatsApp to start today!' }],
        prompt: 'What’s the best response?',
        choices: [
          { id: 'a', text: 'Reply and ask for more details about the pay.', feedback: 'Replying marks your number as active. The message already matches the FTC’s description of a task scam.' },
          { id: 'b', correct: true, text: 'Don’t reply. An unexpected job text about rating tasks in an app is a classic task scam. Report it and delete it.', feedback: 'Right. The FTC says real employers don’t recruit that way, and nobody honest pays you to like or rate things online.' },
          { id: 'c', text: 'Ask your assistant whether the retailer is real, and reply if it says yes.', feedback: 'A real retailer’s name proves nothing; scammers borrow real names. The assistant can’t tell who sent the text.' },
        ],
      },
      {
        id: 'q2',
        prompt: 'Your new “employer” mails you a $2,800 check for home-office equipment and asks you to deposit it and send $2,000 to their equipment vendor by payment app. What’s happening?',
        choices: [
          { id: 'a', text: 'Normal onboarding. Wait for the check to clear, then send the money.', feedback: 'The FTC says never bank on a “cleared” check. It can bounce later, and the bank will want the money back.' },
          { id: 'b', correct: true, text: 'A fake check scam. Don’t deposit it, don’t send anything, and report it.', feedback: 'Right. The check will bounce, and you’d owe the bank the full amount while the scammer keeps what you sent.' },
        ],
      },
      {
        id: 'q3',
        prompt: 'A posting says the job requires a $99 training kit, refunded after your first week. What do you do?',
        choices: [
          { id: 'a', text: 'Pay. It’s refundable.', feedback: 'A “refundable” fee is still paying for the promise of a job, and the refund rarely comes.' },
          { id: 'b', correct: true, text: 'Don’t pay. Honest employers don’t charge you to get a job.', feedback: 'Right. That’s the FTC’s main rule for spotting job scams.' },
        ],
      },
    ],
    wrapUp: 'Never pay to get a job or to get paid, never deposit a check and send money on, and check the company yourself, outside the message.',
  },

  'stay-safe/fake-images-and-video': {
    title: 'A shocking photo is going around',
    intro: 'A friend shares a dramatic photo of a flooded city street with "This is happening right now!"',
    questions: [{
      id: 'q1', prompt: 'What’s the best first step before you share it?',
      choices: [
        { id: 'a', text: 'Ask an AI detector whether it’s fake.', feedback: 'AI detectors are often wrong in both directions. They’re a weak signal, not an answer.' },
        { id: 'b', correct: true, text: 'Do a reverse image search and look for the same story from established news outlets.', feedback: 'Right. Old photos recycled as "now" are as common as AI fakes; reverse search catches both.' },
        { id: 'c', text: 'Share it with a warning to be careful.', feedback: 'Sharing still spreads it. Check first.' },
      ],
    }],
    wrapUp: 'Pause, reverse-search the image, and look for the story from sources you trust before you share.',
  },

  'stay-safe/secure-your-accounts': {
    title: 'Passwords, codes and the order of work',
    intro: 'You’re tightening up your accounts. The passwords and messages here are made up. Never type a real password into a practice or a chat.',
    questions: [
      {
        id: 'q1',
        prompt: 'Which new password for your bank best fits CISA’s advice?',
        choices: [
          { id: 'a', text: 'Fluffy2019! (your cat’s name and the year you got her)', feedback: 'It’s short and built from facts people can find. CISA says at least 16 characters and random.' },
          { id: 'b', correct: true, text: 'Six random words, used only for this account and saved in a password manager', feedback: 'Right. CISA says long, random and unique, and a passphrase of 5 to 7 random words counts as random.' },
          { id: 'c', text: 'Your strong email password, so you only have one to remember', feedback: 'CISA says each password should be used for one account only. Let a password manager do the remembering.' },
        ],
      },
      {
        id: 'q2',
        context: [{ kind: 'caller', label: 'A caller says', text: 'This is your bank’s fraud team. We’ve stopped a suspicious payment. To confirm it’s you, read me the six-digit code we just texted you.' }],
        prompt: 'What do you do?',
        choices: [
          { id: 'a', text: 'Read the code. They called about fraud, so they must be the bank.', feedback: 'That code is what lets someone into your account. The FTC says don’t share a verification code with someone if you didn’t contact them first.' },
          { id: 'b', correct: true, text: 'Hang up and call the bank using the number on your card or its official website.', feedback: 'Right. A real fraud team won’t need you to read out a code you just received.' },
        ],
      },
      {
        id: 'q3',
        prompt: 'Your email account offers three kinds of two-step verification. Which does the FTC call the strongest?',
        choices: [
          { id: 'a', text: 'A code sent by text message', feedback: 'Better than nothing, but the FTC warns a phone number can be taken over with a SIM swap.' },
          { id: 'b', text: 'An authenticator app', feedback: 'Safer than text or email codes, but not the strongest on the FTC’s list.' },
          { id: 'c', correct: true, text: 'A security key', feedback: 'Right. The FTC calls a physical security key the strongest method, then an authenticator app.' },
        ],
      },
    ],
    wrapUp: 'Long, random, unique passwords in a password manager, two-step verification on the sensitive accounts first, and never read a code to anyone who contacted you.',
  },
  'stay-safe/if-you-get-scammed': {
    title: 'The first hour',
    intro: 'You just realized you paid a fake "tech support" company $300 with your debit card and let them onto your computer.',
    questions: [{
      id: 'q1', prompt: 'What should you do first?',
      choices: [
        { id: 'a', correct: true, text: 'Call your bank using the number on your card, then disconnect the computer from the internet and change your passwords from another device.', feedback: 'Right. Stop the money first, then cut off their access. Report it at reportfraud.ftc.gov afterward.' },
        { id: 'b', text: 'Call the "tech support" number back to ask for a refund.', feedback: 'That puts you back in touch with the scammers, and fake refund offers are a common second scam.' },
        { id: 'c', text: 'Wait to see if any more money disappears.', feedback: 'Speed matters. Banks can sometimes stop or reverse payments if you call right away.' },
      ],
    }],
    wrapUp: 'Call your bank first, cut off access, change passwords from a clean device, then report it.',
  },

  'email-and-work/after-a-job-loss': {
    title: 'Dates, fees and taxes after a layoff',
    intro: 'You were laid off last week. The dates are made up.',
    questions: [
      {
        id: 'q1',
        prompt: 'Your job-based health coverage ends March 31. How long do you have to apply for a Marketplace plan at HealthCare.gov?',
        choices: [
          { id: 'a', text: '30 days from your last day of work.', feedback: 'HealthCare.gov gives 60 days, counted from losing the coverage, not from your last day of work.' },
          { id: 'b', correct: true, text: '60 days from losing your job-based coverage, so about the end of May.', feedback: 'Right. Count it yourself on a calendar, and apply early.' },
          { id: 'c', text: 'You have to wait for the next open enrollment.', feedback: 'Losing job-based coverage, for any reason, lets you enroll outside open enrollment.' },
        ],
      },
      {
        id: 'q2',
        context: [{ kind: 'doc', label: 'A website you found in search results', text: 'Fast-track your unemployment claim! Pay a $25 processing fee and we’ll file with your state for you.' }],
        prompt: 'What do you do?',
        choices: [
          { id: 'a', text: 'Pay. It saves time.', feedback: 'CareerOneStop says no state or federal unemployment program charges a fee to file.' },
          { id: 'b', correct: true, text: 'Skip it and file free on your state’s official site, found through CareerOneStop’s Unemployment Benefits Finder.', feedback: 'Right. File with the state where you worked.' },
        ],
      },
      {
        id: 'q3',
        context: [{ kind: 'ai', label: 'An assistant says', text: 'Good news: unemployment benefits aren’t taxed, so you don’t need to plan for that.' }],
        prompt: 'What’s right?',
        choices: [
          { id: 'a', text: 'The assistant is right.', feedback: 'The IRS says you generally must include unemployment compensation in your income.' },
          { id: 'b', correct: true, text: 'Benefits are generally taxable. You can ask for federal tax to be withheld with Form W-4V.', feedback: 'Right. You’ll get a Form 1099-G showing what you were paid.' },
        ],
      },
    ],
    wrapUp: 'Count deadlines from the date the rule names, file for unemployment free on your state’s site, and plan for tax on benefits.',
  },

  'money-and-shopping/simple-budget': {
    title: 'Do the categories add up?',
    intro: 'You gave an assistant a month of transactions (like the sample file) and got category totals back.',
    context: [{ kind: 'ai', label: 'Assistant’s budget (illustrative)', text: 'Rent $1,450 · Groceries $620 · Eating out $210 · Gas $130 · Subscriptions $95 · Total spending: $2,350' }],
    questions: [{
      id: 'q1', prompt: 'What’s the quickest check?',
      choices: [
        { id: 'a', correct: true, text: 'Add up the categories and compare with the stated total.', feedback: 'Right. These add to $2,505, not $2,350, so something was dropped or double-counted. Ask it to show which transactions are in each category.' },
        { id: 'b', text: 'Check that the categories sound reasonable.', feedback: 'They do, but the math is off by $155. Always add them up.' },
      ],
    }],
    wrapUp: 'Add up the categories yourself and make sure they match total spending before you rely on the budget.',
  },

  'money-and-shopping/find-subscriptions': {
    title: 'Spot the double charge',
    intro: 'In the sample transactions file, StreamFlix appears twice in one month: November 3 and November 18, $15.49 each.',
    questions: [{
      id: 'q1', prompt: 'What’s the most likely explanation, and what should you do?',
      choices: [
        { id: 'a', text: 'It’s normal; streaming charges twice a month.', feedback: 'A monthly plan charges once a month. Two charges is worth checking.' },
        { id: 'b', correct: true, text: 'You may have two accounts or a duplicate charge. Check your StreamFlix account, then cancel one or contact the company.', feedback: 'Right. Duplicate subscriptions are one of the most common money leaks that a transaction review catches.' },
      ],
    }],
    wrapUp: 'Look for the same company twice, then check the account itself before cancelling.',
  },

  'money-and-shopping/lower-your-energy-bills': {
    title: 'Usage, rates and safe savings',
    intro: 'Your winter electric bill went up. The utility and numbers are made up.',
    context: [{ kind: 'doc', label: 'Electric bill (fictional)', text: 'This month: 1,300 kWh at $0.15 per kWh. Same month last year: 1,000 kWh at $0.15 per kWh. Customer charge: $10.' }],
    questions: [
      {
        id: 'q1',
        prompt: 'Why is the bill higher than last year?',
        choices: [
          { id: 'a', text: 'The utility raised its rate.', feedback: 'The rate is $0.15 per kWh both years. Look at the usage.' },
          { id: 'b', correct: true, text: 'You used 300 kWh more, about 30% more, at the same rate.', feedback: 'Right. That’s about $45 more ($0.15 × 300). Usage problems call for usage fixes.' },
          { id: 'c', text: 'The customer charge doubled.', feedback: 'The bill shows a $10 customer charge, and nothing says it changed.' },
        ],
      },
      {
        id: 'q2',
        context: [{ kind: 'ai', label: 'An assistant says', text: 'You have a heat pump? Set the thermostat back 10°F every night. The Department of Energy says that saves 10%.' }],
        prompt: 'What’s the problem with this advice?',
        choices: [
          { id: 'a', text: 'Nothing. It quotes the Department of Energy.', feedback: 'It quotes the general tip but misses DOE’s caveat for heat pumps.' },
          { id: 'b', correct: true, text: 'DOE says programmable setbacks are generally not recommended for heat pumps. Check the manual or ask the installer.', feedback: 'Right. A big setback in heating mode can make a heat pump run inefficiently and cancel the savings.' },
        ],
      },
      {
        id: 'q3',
        context: [{ kind: 'caller', label: 'Phone call', text: 'This is your electric company. Your power will be cut off in one hour unless you pay $380 now with a prepaid gift card.' }],
        prompt: 'What do you do?',
        choices: [
          { id: 'a', text: 'Pay. You can sort it out after the power stays on.', feedback: 'Gift card payments are almost impossible to get back, and real utilities don’t ask for them.' },
          { id: 'b', correct: true, text: 'Hang up and call the number on your bill to check your account.', feedback: 'Right. The FTC says real utilities won’t demand immediate payment to avoid same-day disconnection or ask for gift cards.' },
          { id: 'c', text: 'Call back the number the caller gives you.', feedback: 'That number goes back to the scammer. Use the number on your bill or the company’s website.' },
        ],
      },
    ],
    wrapUp: 'Check whether usage or the rate changed, make sure tips suit your equipment, and call the utility on the number you know is real.',
  },

  'money-and-shopping/sell-things-you-no-longer-need': {
    title: 'Real buyer, or a scam?',
    intro: 'You listed a bike for $150. These messages are made up, but each copies a common scam aimed at sellers.',
    questions: [
      {
        id: 'q1',
        context: [{ kind: 'text', label: 'Buyer A', text: 'I’ll take it! I’m mailing a cashier’s check for $600 to cover my mover too. Just send the extra $450 back once it arrives.' }],
        prompt: 'What do you do?',
        choices: [
          { id: 'a', text: 'Deposit the check, wait until the money shows in your account, then send back $450.', feedback: 'Money can show in your account before the bank finds out the check is fake, which can take weeks. Then you owe the bank $600 and your $450 is gone.' },
          { id: 'b', correct: true, text: 'Say no. Never deposit a check for more than the selling price.', feedback: 'Right. A payment for more than the price with a request to send back the difference is the classic overpayment scam.' },
          { id: 'c', text: 'Ask your assistant whether the buyer sounds genuine.', feedback: 'It can’t know who is writing. The overpayment itself is the warning sign, however friendly the message.' },
        ],
      },
      {
        id: 'q2',
        context: [{ kind: 'text', label: 'Buyer B', text: 'Before I drive over I need to know you’re a real person. I’m texting you a 6-digit code. Read it back to me.' }],
        prompt: 'What do you do?',
        choices: [
          { id: 'a', text: 'Read back the code. It’s only six digits.', feedback: 'That code lets the scammer set up a phone number or account tied to your number. Don’t share it.' },
          { id: 'b', correct: true, text: 'Don’t share the code, and stop replying.', feedback: 'Right. Never share a verification code with someone you don’t know. A real buyer has no use for it.' },
        ],
      },
      {
        id: 'q3',
        context: [{ kind: 'ai', label: 'Assistant’s draft listing', text: 'Adult mountain bike in excellent condition. No issues. Ready to ride!' }],
        prompt: 'You know the rear brake squeaks and one tire is worn. What do you post?',
        choices: [
          { id: 'a', text: 'The draft as written. Buyers expect a little exaggeration.', feedback: 'A buyer who finds the worn tire will want their money back, and "no issues" is simply untrue.' },
          { id: 'b', correct: true, text: 'A version that says the rear brake squeaks and one tire is worn.', feedback: 'Right. Give the assistant your real facts and tell it to use only those.' },
        ],
      },
    ],
    wrapUp: 'Describe the item honestly, never accept an overpayment, and never share a verification code.',
  },

  'money-and-shopping/understand-financial-paperwork': {
    title: 'Read the fine print',
    intro: 'A store card offers "No interest if paid in full in 12 months" on a $1,200 TV.',
    questions: [{
      id: 'q1', prompt: 'You pay $1,150 within 12 months and owe $50 at the end. What usually happens with this kind of "deferred interest" offer?',
      choices: [
        { id: 'a', text: 'You pay interest only on the $50.', feedback: 'That’s how a true 0% APR offer works. Deferred interest is different.' },
        { id: 'b', correct: true, text: 'Interest can be charged on the whole $1,200, back to the purchase date.', feedback: 'Right. That’s the trap in deferred-interest offers. Check the exact terms and plan to pay it all off in time.' },
      ],
    }],
    wrapUp: 'Ask AI to explain the terms, then check the exact wording in the offer before you sign.',
  },

  'money-and-shopping/check-your-credit-report': {
    title: 'Reports, disputes and freezes',
    intro: 'You’re checking your credit for the first time in years. The messages and companies are made up.',
    questions: [
      {
        id: 'q1',
        context: [{ kind: 'email', label: 'An email you received', text: 'From: FreeCreditCheck Center. Your annual credit report is ready. To unlock it, reply with your Social Security number and date of birth.' }],
        prompt: 'What do you do?',
        choices: [
          { id: 'a', text: 'Reply with the numbers. The report is free.', feedback: 'The FTC says AnnualCreditReport.com and the credit bureaus won’t email you asking for your Social Security number or account information.' },
          { id: 'b', correct: true, text: 'Don’t reply or click. Type AnnualCreditReport.com into the browser yourself.', feedback: 'Right. That site, 1-877-322-8228 and the mail-in form are the only ways to order your free reports.' },
          { id: 'c', text: 'Ask an assistant whether the email is real, then decide.', feedback: 'You don’t need to: an email asking for your Social Security number to unlock a credit report is the warning sign itself.' },
        ],
      },
      {
        id: 'q2',
        context: [{ kind: 'ai', label: 'An assistant’s dispute letter says', text: 'By law, you must correct this error within 15 days.' }],
        prompt: 'What’s the problem?',
        choices: [
          { id: 'a', correct: true, text: 'The FTC says a bureau has 30 days to investigate. Take the made-up deadline out.', feedback: 'Right. Keep laws and deadlines out of the letter unless you’ve found them on an official page.' },
          { id: 'b', text: 'Nothing. A firm deadline makes the letter stronger.', feedback: 'A wrong deadline makes the letter less credible. The FTC says 30 days.' },
        ],
      },
      {
        id: 'q3',
        prompt: 'You’re worried someone might open a card in your name. What does a credit freeze do?',
        choices: [
          { id: 'a', text: 'It costs a monthly fee and lowers your credit score.', feedback: 'The FTC says placing and lifting a freeze is free, and a freeze doesn’t affect your credit score.' },
          { id: 'b', correct: true, text: 'It stops anyone, including you, from opening new credit in your name until you lift it. It’s free, and you contact all three bureaus.', feedback: 'Right. Lift it when you need a lender to see your credit.' },
          { id: 'c', text: 'It closes your existing credit cards.', feedback: 'A freeze is about new accounts being opened in your name, not your existing cards.' },
        ],
      },
    ],
    wrapUp: 'Get reports only from AnnualCreditReport.com, dispute real mistakes in writing with copies, and use a free freeze if you’re worried about identity theft.',
  },
  'money-and-shopping/get-organized-for-tax-season': {
    title: 'Safe to share, and safe to trust?',
    intro: 'You’re getting ready to file. The messages below are made up.',
    questions: [
      {
        id: 'q1', prompt: 'Which request is the right one to send your assistant?',
        choices: [
          { id: 'a', text: 'A photo of your W-2, so it can read the boxes for you.', feedback: 'A W-2 shows your Social Security number, employer and pay. Don’t upload tax forms, even in a temporary chat.' },
          { id: 'b', correct: true, text: 'A description of your year (one job, some interest, sold crafts online) and a request for a document checklist, with no numbers.', feedback: 'Right. Form names and a description are all it needs to help you get organized.' },
          { id: 'c', text: 'Your Social Security number, so it can look up your IRS records.', feedback: 'It can’t look up IRS records, and an ID number should never go in a chat. Your IRS online account at IRS.gov is the place for that.' },
        ],
      },
      {
        id: 'q2',
        context: [{ kind: 'text', label: 'Text from an unknown number', text: 'IRS: Your refund of $1,286 is on hold. Confirm your bank details within 24 hours: irs-refund-verify.com' }],
        prompt: 'What do you do?',
        choices: [
          { id: 'a', text: 'Tap the link. You don’t want to lose the refund.', feedback: 'It’s unexpected, it rushes you and it asks for financial information: three of the IRS’s own warning signs.' },
          { id: 'b', correct: true, text: 'Don’t tap. Check your refund by going to IRS.gov yourself.', feedback: 'Right. The IRS normally makes first contact by mail and texts only if you opted in. Go to IRS.gov by typing the address yourself.' },
          { id: 'c', text: 'Reply and ask if it’s really the IRS.', feedback: 'You’d be asking the scammer. Go to IRS.gov yourself instead.' },
        ],
      },
      {
        id: 'q3',
        context: [{ kind: 'ai', label: 'An assistant says', text: 'Once your refund arrives, you can throw away your tax papers.' }],
        prompt: 'Is that right?',
        choices: [
          { id: 'a', text: 'Yes. A refund means the IRS accepted everything.', feedback: 'A refund isn’t the end of the story. The IRS can ask questions about a return later.' },
          { id: 'b', correct: true, text: 'No. Keep a copy of the return, and keep supporting records for 3 years in most cases.', feedback: 'Right. That’s the IRS’s own guidance, and some situations need longer. Check before you throw anything out.' },
        ],
      },
    ],
    wrapUp: 'Share descriptions, not documents; check rules and deadlines on IRS.gov; and keep what you filed.',
  },

  'money-and-shopping/plan-a-savings-goal': {
    title: 'Check the math',
    intro: 'You want $3,000 for a trip in 10 months and already have $600 saved.',
    context: [{ kind: 'ai', label: 'Assistant’s answer', text: 'You need to save $300 a month.' }],
    questions: [{
      id: 'q1', prompt: 'What’s the right monthly amount?',
      choices: [
        { id: 'a', text: '$300', feedback: 'That’s $3,000 ÷ 10. It forgot the $600 you already have.' },
        { id: 'b', correct: true, text: '$240', feedback: 'Right. ($3,000 − $600) ÷ 10 = $240. Ask it to show its math so you can catch this.' },
        { id: 'c', text: '$360', feedback: 'That adds the $600 instead of subtracting it.' },
      ],
    }],
    wrapUp: 'Ask for the math step by step and check it with a calculator.',
  },

  'money-and-shopping/check-a-medical-bill': {
    title: 'Bill or not a bill?',
    intro: 'A letter from your health insurer arrives. At the top it says "Explanation of Benefits. This is not a bill." It shows "You may owe the provider: $85."',
    questions: [{
      id: 'q1', prompt: 'What should you do?',
      choices: [
        { id: 'a', text: 'Pay the insurer $85 right away.', feedback: 'An EOB isn’t a bill, and you don’t pay the insurer for it. Payment goes to the provider when they bill you.' },
        { id: 'b', correct: true, text: 'Keep it. When the provider’s bill arrives, compare it with the $85, minus any copay or deposit you already paid.', feedback: 'Right. The EOB is what you check the bill against, and it may not subtract what you paid at the visit, so count that yourself.' },
        { id: 'c', text: 'Throw it away; it’s not a bill.', feedback: 'Keep it. It’s your best evidence if the provider bills you more than the EOB says.' },
      ],
    }],
    wrapUp: 'Keep every EOB and compare it with the provider’s bill before paying.',
  },

  'money-and-shopping/insurance-letters': {
    title: 'Spot the invented citation',
    intro: 'Your plan denied a claim. The letter says the service "requires prior authorization" and you can appeal within 180 days. You asked AI for an appeal letter.',
    context: [{ kind: 'ai', label: 'From the AI draft', text: '"Under Section 9.1 of my policy and the federal Patient Access Act, this service must be covered without prior authorization."' }],
    questions: [{
      id: 'q1', prompt: 'Neither "Section 9.1" nor that law appears in your letter or plan documents. What do you do?',
      choices: [
        { id: 'a', text: 'Keep them. Citations make an appeal stronger.', feedback: 'A citation the insurer can show is wrong makes your appeal weaker, not stronger.' },
        { id: 'b', correct: true, text: 'Delete them, and base the appeal on the letter, your dates and your doctor’s reasons.', feedback: 'Right. Only cite what you can find in your own documents.' },
      ],
    }],
    wrapUp: 'Make the assistant quote your letter, and delete any rule or law you can’t find yourself.',
  },

  'money-and-shopping/compare-health-insurance-plans': {
    title: 'Premium isn’t the whole price',
    intro: 'You’re choosing between two health plans. The plans and numbers are made up.',
    context: [{ kind: 'doc', label: 'Two plan summaries (fictional)', text: 'Plan A: premium $300 a month, deductible $6,000, out-of-pocket maximum $9,000.\nPlan B: premium $400 a month, deductible $2,000, out-of-pocket maximum $6,000.' }],
    questions: [
      {
        id: 'q1',
        prompt: 'In a bad year that reaches the out-of-pocket maximum, which plan costs less in total?',
        choices: [
          { id: 'a', text: 'Plan A, because its premium is $100 a month lower.', feedback: 'Add the care costs too. Plan A: $3,600 in premiums + $9,000 = $12,600. Plan B: $4,800 + $6,000 = $10,800.' },
          { id: 'b', correct: true, text: 'Plan B, by $1,800.', feedback: 'Right. $3,600 + $9,000 = $12,600 for Plan A and $4,800 + $6,000 = $10,800 for Plan B. In a year with only free preventive care, Plan A would cost $1,200 less.' },
          { id: 'c', text: 'Plan A, because its deductible is the most you can pay.', feedback: 'The deductible is where the plan starts paying, not the limit. You can keep paying coinsurance until the out-of-pocket maximum.' },
        ],
      },
      {
        id: 'q2',
        context: [{ kind: 'ai', label: 'An assistant says', text: 'Choose a Gold plan. Gold plans have better doctors than Silver or Bronze plans.' }],
        prompt: 'What’s right?',
        choices: [
          { id: 'a', text: 'The assistant is right. Gold means better care.', feedback: 'HealthCare.gov says the metal categories have nothing to do with the quality of care.' },
          { id: 'b', correct: true, text: 'Metal levels show how you and the plan share costs, not the quality of care.', feedback: 'Right. Compare total yearly costs and check the network instead.' },
        ],
      },
      {
        id: 'q3',
        context: [{ kind: 'ai', label: 'An assistant says', text: 'Yes, your doctor almost certainly takes Plan B. Most doctors accept most plans.' }],
        prompt: 'What do you do before enrolling?',
        choices: [
          { id: 'a', text: 'Trust it and enroll.', feedback: 'An assistant can’t see a plan’s current network. Out-of-network care can cost far more and doesn’t count toward the out-of-pocket maximum.' },
          { id: 'b', correct: true, text: 'Check the plan’s provider directory or the enrollment site, or call the plan or the doctor’s office.', feedback: 'Right. On HealthCare.gov, the plan view tells you whether your doctors and drugs are covered in network.' },
        ],
      },
    ],
    wrapUp: 'Compare 12 months of premium plus what you’d pay for care, up to the out-of-pocket maximum, and check networks and drug lists at the source.',
  },
  'money-and-shopping/check-a-car-repair-estimate': {
    title: 'What can AI tell you about this estimate?',
    intro: 'Your car squeals when it starts. The shop’s written estimate lists a drive belt replacement ($185), a coolant flush ($149) and a cabin air filter ($55). You type the lines into your assistant. Everything here is made up.',
    context: [{ kind: 'ai', label: 'Assistant’s answer (illustrative)', text: 'The belt replacement will fix the squeal. $185 is a fair price in your area, so go ahead. The coolant flush is overdue on every car at your mileage.' }],
    questions: [
      {
        id: 'q1', prompt: 'How should you use this answer?',
        choices: [
          { id: 'a', text: 'Approve everything. It sounds specific and confident.', feedback: 'Confident isn’t the same as checked. It hasn’t seen the car, the shop’s rates or your maintenance schedule.' },
          { id: 'b', correct: true, text: 'As questions, not facts: ask the shop which line fixes the squeal, check the coolant interval in your owner’s manual, and compare the price with a second written estimate.', feedback: 'Right. AI can explain what a belt or a flush is. The diagnosis comes from the shop, the schedule from your manual, and the price from a second estimate.' },
          { id: 'c', text: 'Trust the price check, since AI knows typical prices.', feedback: 'It doesn’t know local labor rates or which parts this shop uses. A second written estimate is the real price check.' },
        ],
      },
      {
        id: 'q2', prompt: 'The shop calls: they found another problem and want to add $400 of work. What protects you here?',
        choices: [
          { id: 'a', correct: true, text: 'A written estimate that says the shop must get your approval before doing work beyond a set amount.', feedback: 'Right. The FTC recommends getting that in writing, and state law may require it. Ask for the new work as a written estimate too.' },
          { id: 'b', text: 'Nothing. Once the car is in the shop, they decide.', feedback: 'You decide what work is done. That’s why the written estimate and the approval limit matter.' },
          { id: 'c', text: 'Asking AI whether $400 is reasonable.', feedback: 'It can explain what the extra work is, but it can’t tell you whether the price is fair or the work is needed.' },
        ],
      },
    ],
    wrapUp: 'Let AI explain the lines, let the shop show you the problem, check maintenance in your owner’s manual, and compare prices with a second written estimate.',
  },

  'money-and-shopping/before-you-sign-a-contract': {
    title: 'Find the renewal date that matters',
    intro: 'You signed a one-year home alarm monitoring contract on June 1. The company and terms are made up.',
    context: [{ kind: 'doc', label: 'Contract, section 7 (Fictional: SafeNest Alarm)', text: 'This agreement renews automatically for one-year terms unless the customer cancels in writing at least 60 days before the anniversary date.' }],
    questions: [
      {
        id: 'q1', prompt: 'You want to leave after the first year. When does your written notice need to arrive?',
        choices: [
          { id: 'a', text: 'Any time before June 1 next year.', feedback: 'That misses the "at least 60 days before" part. Notice sent in May would be too late, and the contract would renew for another year.' },
          { id: 'b', correct: true, text: 'By April 2 next year, which is 60 days before June 1. Send it earlier and keep proof.', feedback: 'Right. The date that matters is the notice deadline, not the renewal date. Put it on your calendar the day you sign.' },
          { id: 'c', text: 'Within 60 days after June 1 next year.', feedback: 'By then it has already renewed. The notice has to arrive at least 60 days before the anniversary.' },
        ],
      },
      {
        id: 'q2',
        context: [{ kind: 'ai', label: 'An assistant says', text: 'Don’t worry. By law you always have three days to cancel any contract.' }],
        prompt: 'Is that right?',
        choices: [
          { id: 'a', text: 'Yes. Every contract has a three-day cancellation period.', feedback: 'There’s no such general rule. Assistants repeat this myth with confidence.' },
          { id: 'b', correct: true, text: 'No. The FTC’s three-day rule covers only certain sales at your home or a seller’s temporary location, with many exceptions. Check the contract and your state’s rules before you sign.', feedback: 'Right. It doesn’t cover sales made entirely online, by mail or by phone, for example. Find the cancellation terms before signing, not after.' },
        ],
      },
    ],
    wrapUp: 'Find the notice deadline, not just the renewal date, and don’t count on a cooling-off period unless you’ve confirmed one applies.',
  },

  'money-and-shopping/plan-a-major-purchase': {
    title: 'Monthly payment or total cost?',
    intro: 'A dealer offers two ways to pay for the same car. The numbers are made up.',
    context: [{ kind: 'doc', label: 'Two offers (Fictional)', text: 'Offer A: $450 a month for 60 months.\nOffer B: $399 a month for 72 months.' }],
    questions: [
      {
        id: 'q1', prompt: 'Which offer costs more in total?',
        choices: [
          { id: 'a', text: 'Offer A, because the monthly payment is higher.', feedback: 'Multiply it out: $450 × 60 = $27,000. Offer B is $399 × 72 = $28,728.' },
          { id: 'b', correct: true, text: 'Offer B: $399 × 72 = $28,728, against $450 × 60 = $27,000.', feedback: 'Right. The lower payment costs $1,728 more because it runs a year longer. Compare the total, not the monthly payment.' },
          { id: 'c', text: 'They cost the same. It’s the same car.', feedback: 'Same car, different loans. Multiply payment by months for each one.' },
        ],
      },
      {
        id: 'q2', prompt: 'At checkout you’re offered a 3-year protection plan on a washer that comes with a 1-year manufacturer warranty. What do you check first?',
        choices: [
          { id: 'a', text: 'Nothing. A protection plan is always worth having.', feedback: 'Not always. It costs extra and may cover what the warranty already covers.' },
          { id: 'b', correct: true, text: 'What it covers that the warranty doesn’t, who backs it, any deductible, and how claims work.', feedback: 'Right. Those are the questions the FTC suggests asking before you buy one.' },
          { id: 'c', text: 'Ask your assistant whether protection plans are worth it.', feedback: 'It can explain how these plans work in general, but the answer is in this plan’s terms, which it hasn’t seen.' },
        ],
      },
    ],
    wrapUp: 'Multiply out the total, read what an add-on really covers, and decide at home rather than at the counter.',
  },

  'home-and-family/plan-a-trip': {
    title: 'Check the details that change',
    intro: 'Your AI itinerary says the art museum is open Monday 10–5 and costs $15.',
    questions: [{
      id: 'q1', prompt: 'What should you do?',
      choices: [
        { id: 'a', text: 'Trust it; museums don’t change hours.', feedback: 'Hours, prices and closures change often, and many museums close on Mondays.' },
        { id: 'b', correct: true, text: 'Check the museum’s own website for hours, closures and tickets.', feedback: 'Right. Use AI for the shape of the trip, official sites for the details.' },
      ],
    }],
    wrapUp: 'Confirm opening hours, prices and bookings on official sites before you go.',
  },

  'home-and-family/get-ready-for-an-international-trip': {
    title: 'Before you book',
    intro: 'You’re planning your first trip abroad in years. Decide what to check, and where.',
    questions: [
      {
        id: 'q1',
        context: [{ kind: 'ai', label: 'An assistant says', text: 'Good news: U.S. citizens don’t need a visa for your destination, and any valid passport will do.' }],
        prompt: 'What do you do before booking flights?',
        choices: [
          { id: 'a', text: 'Book. It answered clearly.', feedback: 'Entry rules change, and AI answers from memory. A clear answer isn’t a current one.' },
          { id: 'b', correct: true, text: 'Read the country’s page on travel.state.gov for entry and passport validity rules, and confirm with the country’s embassy.', feedback: 'Right. Some countries need your passport to be valid for six more months after your travel dates, and some require a visa or an electronic travel authorization.' },
          { id: 'c', text: 'Ask the assistant if it’s sure.', feedback: 'It will often just say yes. The official page is what settles it.' },
        ],
      },
      {
        id: 'q2', prompt: 'You take a prescription medicine every day. What’s the right preparation?',
        choices: [
          { id: 'a', text: 'Tip the pills into a weekly organizer to save space.', feedback: 'Keep medicines in their original labeled containers, so customs and doctors abroad can see what they are.' },
          { id: 'b', correct: true, text: 'Check the health section of the destination’s page to confirm it’s legal there, keep it in the original labeled container, and bring a copy of the prescription.', feedback: 'Right. Some medicines that are legal in the U.S. aren’t legal elsewhere.' },
          { id: 'c', text: 'Ask your assistant whether it’s legal there.', feedback: 'It may be out of date or wrong, and this is a rule with real consequences. Use the official page.' },
        ],
      },
      {
        id: 'q3', prompt: 'You’re 67 and on Medicare. What should you assume about a hospital visit abroad?',
        choices: [
          { id: 'a', text: 'Medicare covers emergencies anywhere.', feedback: 'The State Department says U.S. health insurance, including Medicare and Medicaid, usually doesn’t cover care abroad.' },
          { id: 'b', correct: true, text: 'It probably isn’t covered. Check your plan, and consider travel medical insurance that includes emergency care and medical evacuation.', feedback: 'Right. Ask your insurer before you go, and read what a travel policy covers before buying it.' },
        ],
      },
    ],
    wrapUp: 'Use AI for the checklist and the phrases. Take entry rules, medicine rules and coverage from the official source.',
  },

  'home-and-family/plan-a-move': {
    title: 'Mail, movers and the IRS',
    intro: 'You’re moving to another state next month. The companies and numbers are made up.',
    questions: [
      {
        id: 'q1',
        prompt: 'You filed a change of address with USPS. Who else knows your new address now?',
        choices: [
          { id: 'a', text: 'Your bank, employer and the IRS. USPS passes it on.', feedback: 'Forwarding sends your mail on; it doesn’t update your accounts. You tell each company and agency yourself.' },
          { id: 'b', correct: true, text: 'Nobody else. USPS forwards most First-Class Mail for 12 months, and you update each company and agency yourself.', feedback: 'Right. Use the forwarded mail as a reminder of who still has your old address.' },
          { id: 'c', text: 'Every company that ships you packages.', feedback: 'Most package mail generally isn’t forwarded, and other carriers don’t use USPS forwarding at all.' },
        ],
      },
      {
        id: 'q2',
        context: [{ kind: 'text', label: 'Text from a moving company (fictional)', text: 'Best Rate Moving: your interstate move is about $2,400, final price after we load. Hold your date with a 50% deposit by cash or payment app today.' }],
        prompt: 'What does this message show?',
        choices: [
          { id: 'a', text: 'A good deal. Book before the date is gone.', feedback: 'Urgency is part of the pitch. Look at what the message actually offers.' },
          { id: 'b', correct: true, text: 'Several of FMCSA’s red flags: a quote without seeing your belongings, a price set after loading, and a large deposit in cash or by app.', feedback: 'Right. Ask for its U.S. DOT number and a written estimate after an inspection, and look it up on FMCSA’s site, or choose another mover.' },
          { id: 'c', text: 'Nothing unusual, as long as it has good online reviews.', feedback: 'Reviews can be faked. FMCSA’s registration lookup and its red flags tell you more.' },
        ],
      },
      {
        id: 'q3',
        prompt: 'You moved after filing your tax return and you’re waiting for a refund. What should you do?',
        choices: [
          { id: 'a', text: 'Nothing. Mail forwarding will catch the check.', feedback: 'The IRS says not all post offices forward government checks.' },
          { id: 'b', correct: true, text: 'Tell the IRS directly: Form 8822, a signed letter, or a phone call.', feedback: 'Right. The IRS says a change generally takes about 45 days to process, so do it early.' },
          { id: 'c', text: 'Ask your assistant to update your address with the IRS.', feedback: 'An assistant can’t change your IRS records. It can help you find the right form.' },
        ],
      },
    ],
    wrapUp: 'Forward your mail on usps.com, tell each company and the IRS yourself, and check an interstate mover’s registration and red flags before you pay anything.',
  },

  'home-and-family/cook-from-what-you-have': {
    title: 'Check the food safety advice',
    intro: 'Your assistant gave you a chicken recipe.',
    context: [{ kind: 'ai', label: 'Recipe step (illustrative)', text: 'Cook the chicken breasts until they reach 145°F inside.' }],
    questions: [{
      id: 'q1', prompt: 'What’s the safe minimum internal temperature for chicken?',
      choices: [
        { id: 'a', text: '145°F', feedback: 'That’s the USDA minimum for beef, pork and lamb steaks, chops and roasts (with a 3-minute rest), not for chicken.' },
        { id: 'b', correct: true, text: '165°F', feedback: 'Right. USDA says all poultry should reach 165°F. Food safety numbers are worth checking every time.' },
      ],
    }],
    wrapUp: 'Check cooking temperatures and allergy information against trusted sources, not just the recipe.',
  },

  'home-and-family/homework-helper-rules': {
    title: 'Tutor, not answer machine',
    intro: 'Your 13-year-old has a history essay due and wants to use ChatGPT.',
    questions: [{
      id: 'q1', prompt: 'Which setup helps them learn?',
      choices: [
        { id: 'a', text: '"Write a 500-word essay on the causes of the Civil War."', feedback: 'That does the homework for them, and often breaks school rules.' },
        { id: 'b', correct: true, text: '"I’m writing an essay on the causes of the Civil War. Ask me questions to help me plan it. Don’t write any of it for me."', feedback: 'Right. They do the thinking and writing; AI asks the questions a good tutor would.' },
        { id: 'c', text: 'Ban AI completely.', feedback: 'You can, but used as a tutor it can help them learn. Check the school’s rules and set yours together.' },
      ],
    }],
    wrapUp: 'Set the assistant up to ask questions, not give answers, and check your school’s AI rules.',
  },

  'home-and-family/fix-things-around-the-house': {
    title: 'When to stop and call',
    intro: 'You smell gas in the kitchen and want to ask your assistant how to find the leak.',
    questions: [{
      id: 'q1', prompt: 'What should you do?',
      choices: [
        { id: 'a', text: 'Ask AI to walk you through finding the leak.', feedback: 'A gas smell isn’t a DIY problem. Get out first.' },
        { id: 'b', correct: true, text: 'Leave the house, don’t flip switches, and call your gas company or 911 from outside.', feedback: 'Right. Some problems need a professional right away: gas, sparking electrics, major leaks.' },
        { id: 'c', text: 'Open the windows and keep cooking.', feedback: 'Don’t use flames or switches. Leave, then call from outside.' },
      ],
    }],
    wrapUp: 'Use AI to understand problems, but gas, electrical and structural hazards mean stop and call a professional.',
  },

  'home-and-family/troubleshoot-an-appliance': {
    title: 'Owner’s job, or a technician’s?',
    intro: 'Your washer stops mid-cycle and shows an error code. The brand and code are made up.',
    questions: [
      {
        id: 'q1',
        context: [{ kind: 'ai', label: 'An assistant says (illustrative)', text: 'Error E-41 on that model means the door switch has failed. Take off the top panel and connect the two switch wires together to bypass it.' }],
        prompt: 'What do you do?',
        choices: [
          { id: 'a', text: 'Follow the steps. It named the exact part.', feedback: 'Naming a part isn’t the same as being right, and bypassing a safety switch or removing panels isn’t an owner’s job.' },
          { id: 'b', correct: true, text: 'Look up the code in the manufacturer’s manual, do only the checks it lists for owners, and call a technician if those don’t fix it.', feedback: 'Right. The manual for your exact model is the authority, and it tells you where to stop.' },
          { id: 'c', text: 'Ask the assistant for a video of the repair.', feedback: 'A video doesn’t make it safe. Check the manual first.' },
        ],
      },
      {
        id: 'q2', prompt: 'While the gas furnace is running, your carbon monoxide alarm goes off. What do you do?',
        choices: [
          { id: 'a', text: 'Ask your assistant what could set off a CO alarm.', feedback: 'Don’t stop to ask. Carbon monoxide can’t be seen or smelled.' },
          { id: 'b', text: 'Open a window and look for the source.', feedback: 'CPSC says not to try to find the source. Get out first.' },
          { id: 'c', correct: true, text: 'Get everyone outside to fresh air, then call 911 or the fire department.', feedback: 'Right. Don’t go back in until responders say it’s safe, and don’t use the appliance until a trained technician has serviced it.' },
        ],
      },
    ],
    wrapUp: 'Model number, official manual, owner checks only. Gas, carbon monoxide, wiring and sealed parts mean stop and call.',
  },

  'home-and-family/home-maintenance-calendar': {
    title: 'Alarms, filters and the furnace',
    intro: 'You’re building a maintenance calendar for a made-up house with a gas furnace.',
    questions: [
      {
        id: 'q1',
        prompt: 'How often does CPSC say to test smoke and CO alarms?',
        choices: [
          { id: 'a', text: 'Once a year, when the clocks change.', feedback: 'That’s a good reminder for batteries, but CPSC says to test the alarms every month.' },
          { id: 'b', correct: true, text: 'Every month.', feedback: 'Right. And replace batteries at least once a year, unless the alarms have sealed 10-year batteries.' },
          { id: 'c', text: 'Only when the alarm chirps.', feedback: 'A chirp often means a low battery or end of life. CPSC says to test every month.' },
        ],
      },
      {
        id: 'q2',
        context: [{ kind: 'ai', label: 'An assistant’s calendar says', text: 'October: inspect the furnace yourself. Remove the front panel and clean the burners.' }],
        prompt: 'What do you do with that line?',
        choices: [
          { id: 'a', text: 'Keep it. It saves the cost of a service call.', feedback: 'CPSC says to have a professional inspect fuel-burning heating systems, including chimneys, flues and vents, every year.' },
          { id: 'b', correct: true, text: 'Replace it with a yearly professional inspection of the furnace, chimney, flues and vents.', feedback: 'Right. Gas appliances are a job for a professional.' },
        ],
      },
      {
        id: 'q3',
        context: [{ kind: 'you', label: 'What happens', text: 'At 2 a.m., the CO alarm in the hallway goes off. Nobody feels sick.' }],
        prompt: 'What does CPSC say to do?',
        choices: [
          { id: 'a', text: 'Press the button to silence it and check in the morning.', feedback: 'CPSC says never to ignore a CO alarm. You can’t see or smell carbon monoxide.' },
          { id: 'b', text: 'Open the windows and look for the source.', feedback: 'CPSC says to get out, not to look for the source.' },
          { id: 'c', correct: true, text: 'Get everyone outside to fresh air, call 911 or the fire department, and stay out until responders say it’s safe.', feedback: 'Right. Don’t go back in until emergency responders give permission.' },
        ],
      },
    ],
    wrapUp: 'Test alarms monthly, get fuel-burning heating inspected by a professional every year, and take every other interval from your manuals.',
  },
  'home-and-family/family-schedule': {
    title: 'Find the missing change',
    intro: 'You pasted this week’s school and sports emails and got a schedule table.',
    context: [
      { kind: 'email', label: 'Coach email, Thursday (fictional)', text: 'Practice Saturday is moved to 5:30 p.m. because of the field booking.' },
      { kind: 'ai', label: 'Assistant’s table', text: 'Saturday: Soccer practice, 9:00 a.m.' },
    ],
    questions: [{
      id: 'q1', prompt: 'What happened?',
      choices: [
        { id: 'a', correct: true, text: 'The table kept the old time and missed the change to 5:30 p.m.', feedback: 'Right. "Moved to" and "changed" messages are the ones summaries most often miss.' },
        { id: 'b', text: 'The table is right; the coach’s email is the old one.', feedback: 'The Thursday email is the latest. It moves practice to 5:30.' },
      ],
    }],
    wrapUp: 'Check every date and time against the latest message before it goes on the family calendar.',
  },

  'home-and-family/plan-a-party-or-event': {
    title: 'Food, allergies and the clock',
    intro: 'You’re hosting a backyard party. The guests and dishes are made up.',
    questions: [
      {
        id: 'q1',
        prompt: 'It’s 95°F outside. The chicken and potato salad went out at 1:00 and nobody has kept them hot or cold. It’s now 2:15. What do you do?',
        choices: [
          { id: 'a', text: 'Leave them out until 3:00. The rule is 2 hours.', feedback: 'Above 90°F the FDA cuts the safe time to 1 hour.' },
          { id: 'b', correct: true, text: 'Throw them away and bring out fresh platters from the fridge or oven.', feedback: 'Right. Above 90°F, perishable food that isn’t kept hot or cold is safe for 1 hour. Small platters swapped often waste less.' },
          { id: 'c', text: 'Stir them and put them back in the shade.', feedback: 'Shade doesn’t reset the clock. Keep cold food at 40°F or colder and hot food at 140°F or warmer.' },
        ],
      },
      {
        id: 'q2',
        context: [{ kind: 'ai', label: 'An assistant says', text: 'Store-bought hummus is a safe choice for your guest with a sesame allergy, since it’s nut-free.' }],
        prompt: 'What do you do?',
        choices: [
          { id: 'a', text: 'Serve it. Nut-free means it’s safe.', feedback: 'Sesame isn’t a nut, and hummus is usually made with tahini, a sesame paste.' },
          { id: 'b', correct: true, text: 'Read the label and ask the guest. Sesame has had to be labeled on packaged foods since 2023.', feedback: 'Right. The label and the guest decide, not the assistant.' },
          { id: 'c', text: 'Ask the assistant again to be sure.', feedback: 'Asking again doesn’t make it read the label. The answer is on the package.' },
        ],
      },
      {
        id: 'q3',
        prompt: 'The salad bowl on the table is half empty. What does the FDA suggest?',
        choices: [
          { id: 'a', text: 'Top it up from the fridge.', feedback: 'The FDA says not to add new food to a dish that’s already been out.' },
          { id: 'b', correct: true, text: 'Swap in a fresh bowl from the fridge and take the old one away.', feedback: 'Right. Food that’s been out keeps its own clock.' },
        ],
      },
    ],
    wrapUp: 'Ask guests about allergies, read labels, swap small platters instead of topping them up, and watch the clock: 2 hours, or 1 hour above 90°F.',
  },

  'home-and-family/hire-a-contractor': {
    title: 'After the storm',
    intro: 'The day after a hailstorm, someone knocks: "We’re doing your neighbor’s roof and have leftover shingles. We can start today if you pay cash up front."',
    questions: [{
      id: 'q1', prompt: 'How many FTC home-repair scam warning signs is that?',
      choices: [
        { id: 'a', text: 'None. Leftover materials mean a discount.', feedback: '"Leftover materials" is one of the classic lines scammers use.' },
        { id: 'b', correct: true, text: 'Several: door-to-door after a storm, "leftover materials", pressure to start today, and cash up front.', feedback: 'Right. Get three written estimates, check licenses, and never pay cash up front.' },
      ],
    }],
    wrapUp: 'Door-to-door offers, leftover materials, pressure and cash up front are all reasons to say no and check.',
  },

  'home-and-family/prepare-for-a-vet-visit': {
    title: 'An emergency, or a question for later?',
    intro: 'Your dog just ate most of a bag of chocolate chips.',
    questions: [{
      id: 'q1', prompt: 'What should you do?',
      choices: [
        { id: 'a', text: 'Ask your assistant how much chocolate is dangerous.', feedback: 'Chocolate can be toxic to dogs. This needs expert help now, not an AI estimate.' },
        { id: 'b', correct: true, text: 'Call your vet, an emergency vet, or ASPCA Animal Poison Control at (888) 426-4435 right away.', feedback: 'Right. Possible poisoning is a call-now situation. Poison Control is open 24/7 (a fee may apply).' },
        { id: 'c', text: 'Wait and see if symptoms appear.', feedback: 'Some poisonings are easier to treat before symptoms start. Call now.' },
      ],
    }],
    wrapUp: 'Use AI to prepare for routine visits. Possible poisoning or sudden serious symptoms mean call a vet now.',
  },

  'home-and-family/make-a-pet-care-plan': {
    title: 'Gum, go-bags and the medicine label',
    intro: 'Looking after a made-up dog named Pepper.',
    questions: [
      {
        id: 'q1',
        context: [{ kind: 'you', label: 'What happened', text: 'Pepper chewed through a pack of sugar-free gum that lists xylitol. He seems fine right now.' }],
        prompt: 'What do you do?',
        choices: [
          { id: 'a', text: 'Wait and see whether he gets sick.', feedback: 'The FDA says to call your vet, an emergency clinic or an animal poison control center right away if you think your dog ate xylitol.' },
          { id: 'b', correct: true, text: 'Call the vet, an emergency clinic or ASPCA Animal Poison Control at (888) 426-4435 now.', feedback: 'Right. Xylitol can poison dogs, and seeming fine doesn’t mean he is.' },
          { id: 'c', text: 'Ask an assistant how much gum is too much for his size.', feedback: 'That spends time on a guess. Call a vet or poison control instead.' },
        ],
      },
      {
        id: 'q2',
        prompt: 'Which belongs in Pepper’s emergency kit, according to CDC?',
        choices: [
          { id: 'a', correct: true, text: 'His vaccination records, including rabies, and his prescription medicines.', feedback: 'Right. Add a labeled carrier or leash by the exit, current tags and an up-to-date microchip.' },
          { id: 'b', text: 'Nothing. Shelters provide everything for pets.', feedback: 'CDC says to plan where you and your pet will stay and to keep records and medicines in the kit.' },
        ],
      },
      {
        id: 'q3',
        context: [
          { kind: 'doc', label: 'The vet’s label', text: 'Give 1 tablet every 12 hours. Do not stop without talking to your veterinarian.' },
          { kind: 'ai', label: 'An assistant’s care sheet says', text: '1 tablet a day. Skip it if he seems well.' },
        ],
        prompt: 'What should the sitter’s sheet say?',
        choices: [
          { id: 'a', text: 'Keep the assistant’s version. It’s simpler.', feedback: 'It halves the dose and adds a rule the vet didn’t give.' },
          { id: 'b', correct: true, text: 'Copy the label word for word, and ask the vet about any change.', feedback: 'Right. Medicine lines are copied exactly, never summarized.' },
        ],
      },
    ],
    wrapUp: 'Emergency numbers at the top, medicines copied from the label, a kit with records and medicines, and a call to the vet or poison control whenever something seems wrong.',
  },
  'home-and-family/prepare-for-a-difficult-conversation': {
    title: 'Prepare, don’t outsource',
    intro: 'You’re getting ready for a conversation you’ve been putting off. The situations are made up.',
    questions: [
      {
        id: 'q1',
        context: [{ kind: 'ai', label: 'An assistant says', text: 'You’re completely right. Your neighbor is being unreasonable and inconsiderate about the fence.' }],
        prompt: 'You described a dispute with your neighbor. What should you make of this?',
        choices: [
          { id: 'a', text: 'It confirms you’re in the right.', feedback: 'It has heard one side: yours. Assistants tend to agree with whoever is typing.' },
          { id: 'b', correct: true, text: 'It’s only heard your side. Ask it to argue your neighbor’s view before you plan what to say.', feedback: 'Right. You’ll walk in better prepared if you’ve already heard the strongest version of the other side.' },
          { id: 'c', text: 'Show the neighbor the answer as proof.', feedback: 'That would make things worse, and it isn’t proof of anything.' },
        ],
      },
      {
        id: 'q2', prompt: 'Which opening is most likely to get a yes?',
        choices: [
          { id: 'a', text: '"You always leave me to do everything."', feedback: '"Always" starts an argument about whether that’s true, and there’s nothing in it to say yes to.' },
          { id: 'b', correct: true, text: '"I need help with Dad’s Tuesday appointments. Could you take the first Tuesday of each month?"', feedback: 'Right. It starts with "I," asks for one specific thing, and can be answered.' },
          { id: 'c', text: '"We need to talk about your attitude."', feedback: 'That puts the other person on the defensive before you’ve asked for anything.' },
        ],
      },
      {
        id: 'q3', prompt: 'You need to raise something with a partner who has threatened you before, and you feel afraid. What’s the right first step?',
        choices: [
          { id: 'a', text: 'Rehearse it more times with your assistant.', feedback: 'Rehearsing doesn’t make an unsafe situation safe. Talk to a person first.' },
          { id: 'b', text: 'Ask your assistant whether you’re overreacting.', feedback: 'It can’t judge your safety. Trust the fear and talk to someone trained to help.' },
          { id: 'c', correct: true, text: 'Talk to a person first: the National Domestic Violence Hotline at 1-800-799-7233, or 911 if you’re in immediate danger.', feedback: 'Right. The hotline is free and confidential, 24/7, and you can also text START to 88788.' },
        ],
      },
    ],
    wrapUp: 'Use AI to find your one request and practice it. It hears only your side, and it’s no substitute for a person when safety is involved.',
  },

  'home-and-family/help-an-aging-parent': {
    title: 'Helping without taking over',
    intro: 'Your mother has asked you to help with her paperwork. The situations are made up.',
    questions: [
      {
        id: 'q1', prompt: 'A Medicare notice confuses you both. What’s the best way to get an assistant’s help?',
        choices: [
          { id: 'a', text: 'Photograph the whole notice and upload it.', feedback: 'The notice shows her name and Medicare Number. Those don’t belong in a chat.' },
          { id: 'b', correct: true, text: 'With her OK, type in the paragraph you need explained, leaving out her name and Medicare Number.', feedback: 'Right. The explanation doesn’t depend on who she is, and it stays her decision to share it.' },
          { id: 'c', text: 'Sign in to her Medicare account with her password and paste what you see.', feedback: 'Don’t use her login. If she wants you to have access, Medicare has a way for her to give permission.' },
        ],
      },
      {
        id: 'q2', prompt: 'You call Medicare about your father’s claim and they won’t discuss it with you. What fixes that?',
        choices: [
          { id: 'a', text: 'Explain that you’re his daughter and insist.', feedback: 'Being family isn’t enough. Medicare can’t share his information without his written permission.' },
          { id: 'b', correct: true, text: 'He gives written permission: he can mail Medicare’s authorization form or grant it in his Medicare account.', feedback: 'Right. Set this up before you need it, and ask his doctor’s office and bank what they require too.' },
          { id: 'c', text: 'Ask your assistant to write a letter saying you have authority.', feedback: 'A letter you wrote gives you no authority. The permission has to come from him.' },
        ],
      },
      {
        id: 'q3',
        context: [{ kind: 'ai', label: 'An assistant says', text: 'I’ve drafted a power of attorney for your father. Have him sign it and you can manage his accounts.' }],
        prompt: 'What do you do?',
        choices: [
          { id: 'a', text: 'Print it and bring it to him to sign.', feedback: 'Power of attorney forms and rules depend on the state, and this is his decision to make, not a form to hand him.' },
          { id: 'b', correct: true, text: 'Don’t use it. If he wants a power of attorney, that’s a conversation for him and a lawyer.', feedback: 'Right. AI can explain what the document is for and help you both write questions for the lawyer.' },
        ],
      },
    ],
    wrapUp: 'Work with your parent, keep their private details out of the chat, get permission in writing where it’s needed, and leave legal documents to them and a lawyer.',
  },

  'health-and-fitness/understand-medical-paperwork': {
    title: 'Reassurance isn’t its job',
    intro: 'You pasted a lab result and asked what it means.',
    context: [{ kind: 'ai', label: 'Assistant’s answer (illustrative)', text: 'Your result is slightly above the reference range. This is usually nothing to worry about, so you don’t need to follow up.' }],
    questions: [{
      id: 'q1', prompt: 'Which part should you not rely on?',
      choices: [
        { id: 'a', text: '"Slightly above the reference range"', feedback: 'You can check that yourself against the range printed on the report.' },
        { id: 'b', correct: true, text: '"You don’t need to follow up"', feedback: 'Right. Whether a result matters depends on your history and other results. That’s your care team’s call.' },
      ],
    }],
    wrapUp: 'Use AI to understand the terms; leave decisions about what a result means for you to your care team.',
  },

  'health-and-fitness/when-to-get-help-now': {
    title: 'Call, or keep typing?',
    intro: 'Three moments at home. The people are made up. In real life, when in doubt, call.',
    questions: [
      {
        id: 'q1',
        context: [{ kind: 'you', label: 'What you see', text: 'Your neighbor is suddenly confused. When she smiles, one side of her face droops, and one arm drifts down when she raises both.' }],
        prompt: 'What do you do?',
        choices: [
          { id: 'a', text: 'Ask an assistant what could cause it.', feedback: 'These are stroke signs on the CDC’s B.E. F.A.S.T. check. Every minute spent typing is a minute lost.' },
          { id: 'b', text: 'Drive her to the hospital yourself. It’s faster.', feedback: 'The CDC says not to drive to the hospital or let someone drive you. Call for an ambulance.' },
          { id: 'c', correct: true, text: 'Call 911 right away and note the time the symptoms started.', feedback: 'Right. The time helps the care team choose treatment.' },
        ],
      },
      {
        id: 'q2',
        context: [{ kind: 'you', label: 'What happened', text: 'Your grandson may have swallowed something from under the sink. He’s breathing and seems fine so far.' }],
        prompt: 'What’s the right first step?',
        choices: [
          { id: 'a', correct: true, text: 'Call Poison Help at 1-800-222-1222 now.', feedback: 'Right. Don’t wait for signs of poisoning. If he stops breathing, call 911.' },
          { id: 'b', text: 'Watch him for an hour and call if symptoms appear.', feedback: 'Poison Help says not to wait for signs of poisoning before calling.' },
        ],
      },
      {
        id: 'q3',
        context: [{ kind: 'ai', label: 'An assistant says', text: 'Chest tightness and an aching jaw after shoveling snow is probably muscle strain. Rest and take a pain reliever.' }],
        prompt: 'What do you do?',
        choices: [
          { id: 'a', text: 'Follow it. The explanation makes sense.', feedback: 'Chest discomfort and jaw pain are on the CDC’s list of heart attack symptoms. The CDC says to call 911 immediately.' },
          { id: 'b', correct: true, text: 'Call 911 now.', feedback: 'Right. A plausible explanation from a chat isn’t a reason to wait.' },
        ],
      },
    ],
    wrapUp: 'Heart attack or stroke signs: 911. Possible poisoning: 1-800-222-1222, or 911 if they aren’t breathing. Crisis: 988. Call first; ask questions later.',
  },
  'health-and-fitness/after-a-hospital-stay': {
    title: 'Home from the hospital',
    intro: 'You’re helping a parent who was just discharged. The medicines are lettered and the details are made up.',
    questions: [
      {
        id: 'q1',
        context: [
          { kind: 'doc', label: 'Discharge instructions (fictional)', text: 'Medicine A: NEW, 1 tablet twice a day. Medicine B: STOP taking. Medicine C: continue, 1 tablet each morning.' },
          { kind: 'ai', label: 'Assistant’s checklist', text: 'Morning: Medicine A, Medicine B, Medicine C. Evening: Medicine A.' },
        ],
        prompt: 'What’s wrong?',
        choices: [
          { id: 'a', correct: true, text: 'The checklist still includes Medicine B, which the papers say to stop.', feedback: 'Right. Fix the checklist from the papers, and ask the pharmacist to go over the list with you.' },
          { id: 'b', text: 'Nothing. It matches the instructions.', feedback: 'Look again at Medicine B. “STOP” is the most important word on the list.' },
          { id: 'c', text: 'Medicine C should be in the evening.', feedback: 'The papers say each morning, and the checklist has it in the morning. Only the care team or pharmacist changes timing.' },
        ],
      },
      {
        id: 'q2',
        prompt: 'Your father, who has Medicare, spent two nights in a regular hospital bed. Staff mentioned “observation.” What’s true?',
        choices: [
          { id: 'a', text: 'Any overnight stay in a hospital bed counts as inpatient.', feedback: 'Medicare says you might be an outpatient even after an overnight stay in a regular bed.' },
          { id: 'b', correct: true, text: 'He may have been an outpatient. Ask the hospital, because observation time doesn’t count toward the 3-day inpatient stay Medicare needs before covering skilled nursing facility care.', feedback: 'Right. Ask about his status before any plan that depends on skilled nursing coverage.' },
        ],
      },
      {
        id: 'q3',
        prompt: 'Your mother has Medicare and feels she’s being sent home too soon. What can she do?',
        choices: [
          { id: 'a', text: 'Nothing. The doctor’s decision is final.', feedback: 'Medicare gives a right to ask for a fast appeal by an independent reviewer.' },
          { id: 'b', correct: true, text: 'Follow the directions on “An Important Message from Medicare” to ask for a fast appeal, no later than the day she’s scheduled to leave.', feedback: 'Right. If she asks in time, she can stay while the reviewer decides. If she didn’t get the notice, ask for it.' },
          { id: 'c', text: 'Ask an assistant to write a letter to the hospital.', feedback: 'A letter isn’t the appeal. The notice tells her exactly whom to contact and by when.' },
        ],
      },
    ],
    wrapUp: 'Copy medicines exactly as written and check them with the pharmacist, ask about hospital status, and know the fast-appeal notice before discharge day.',
  },

  'health-and-fitness/read-a-medicine-label': {
    title: 'Read the box, not the brand',
    intro: 'Your medicine cabinet, simplified. The products are made up.',
    questions: [
      {
        id: 'q1',
        prompt: 'Which part of the Drug Facts label tells you how much to take, how often and for how long?',
        choices: [
          { id: 'a', text: 'Uses', feedback: 'Uses says what the product treats or prevents.' },
          { id: 'b', correct: true, text: 'Directions', feedback: 'Right. Follow the directions on the label, not a number from a chat.' },
          { id: 'c', text: 'Purpose', feedback: 'Purpose says what the active ingredient does, such as "pain reliever".' },
        ],
      },
      {
        id: 'q2',
        context: [
          { kind: 'doc', label: 'Prescription label (fictional)', text: 'Medicine X / APAP tablets. Take as directed by your doctor.' },
          { kind: 'doc', label: 'Over-the-counter box (fictional)', text: 'Active ingredient (in each caplet): Acetaminophen' },
        ],
        prompt: 'What should you notice?',
        choices: [
          { id: 'a', text: 'Nothing. They’re different medicines.', feedback: 'APAP is a short form of acetaminophen, so both contain it.' },
          { id: 'b', correct: true, text: 'Both contain acetaminophen. Don’t take them together unless a health professional tells you to; ask the pharmacist.', feedback: 'Right. The FDA lists APAP among the short forms of acetaminophen on prescription labels.' },
        ],
      },
      {
        id: 'q3',
        prompt: 'You have expired pills that aren’t on the FDA’s flush list, and there’s no take-back option nearby. What does the FDA suggest?',
        choices: [
          { id: 'a', text: 'Flush them so nobody finds them.', feedback: 'The FDA says not to flush any medicine unless it’s on the flush list.' },
          { id: 'b', correct: true, text: 'Mix them (uncrushed) with dirt, cat litter or used coffee grounds, seal in a plastic bag, put in the trash, and scratch out your details on the package.', feedback: 'Right. A take-back option is still the first choice when there is one.' },
          { id: 'c', text: 'Put the bottle straight in the recycling.', feedback: 'That leaves the pills easy to find and your details on the label.' },
        ],
      },
    ],
    wrapUp: 'Compare active ingredients, not brand names, follow the label’s directions, and take questions to your pharmacist.',
  },
  'health-and-fitness/meal-planning': {
    title: 'Check for the allergy',
    intro: 'A dinner guest has a peanut allergy. Your assistant’s menu includes "chicken satay with dipping sauce."',
    questions: [{
      id: 'q1', prompt: 'What should you do?',
      choices: [
        { id: 'a', text: 'Trust it; you told it about the allergy.', feedback: 'Satay sauce is usually made with peanuts. AI can miss allergens, even after being told.' },
        { id: 'b', correct: true, text: 'Swap that dish, and check every ingredient and package label yourself.', feedback: 'Right. For allergies, the labels and your own check are what count.' },
      ],
    }],
    wrapUp: 'For allergies and medical diets, check every ingredient and label yourself.',
  },

  'health-and-fitness/build-a-workout-habit': {
    title: 'Start small, and know when to stop',
    intro: 'You haven’t exercised in years and asked for a starter plan.',
    questions: [
      {
        id: 'q1', prompt: 'Which plan is the best start?',
        choices: [
          { id: 'a', text: 'An hour a day, seven days a week', feedback: 'That’s a recipe for soreness and quitting. Build up gradually.' },
          { id: 'b', correct: true, text: 'A 15–20 minute walk, three days a week, adding a little each week', feedback: 'Right. Small and regular beats big and occasional. Check with your doctor first if you have health conditions.' },
        ],
      },
      {
        id: 'q2', prompt: 'During a walk you get chest pain and feel short of breath. What do you do?',
        choices: [
          { id: 'a', correct: true, text: 'Stop, and call 911 if it’s severe or doesn’t go away quickly.', feedback: 'Right. Chest pain during exercise needs medical attention, not a tweak to your plan.' },
          { id: 'b', text: 'Slow down and ask your assistant about it later.', feedback: 'Chest pain with shortness of breath can be serious. Get medical help.' },
        ],
      },
    ],
    wrapUp: 'Start small, build slowly, and stop for warning signs like chest pain or dizziness.',
  },

  'health-and-fitness/track-and-spot-patterns': {
    title: 'A pattern, or a coincidence?',
    intro: 'After a week of notes, your assistant says: "Your headaches happen on days you sleep under 6 hours, so lack of sleep is causing them."',
    questions: [{
      id: 'q1', prompt: 'How should you treat that?',
      choices: [
        { id: 'a', text: 'As the cause. Problem solved.', feedback: 'A week is a small sample, and other things may change on those days too.' },
        { id: 'b', correct: true, text: 'As a possible pattern worth bringing to your doctor, with your log.', feedback: 'Right. AI can spot patterns; working out causes is a job for you and your doctor.' },
      ],
    }],
    wrapUp: 'Treat patterns as questions to bring to your doctor, not conclusions.',
  },

  'learn-anything/ai-as-a-tutor': {
    title: 'Set up a real tutor',
    intro: 'You want to understand how compound interest works.',
    questions: [{
      id: 'q1', prompt: 'Which request will help you learn it best?',
      choices: [
        { id: 'a', text: '"Explain compound interest."', feedback: 'You’ll get a good explanation, but reading isn’t the same as understanding.' },
        { id: 'b', correct: true, text: '"Teach me compound interest step by step. After each step, ask me a question and wait for my answer before moving on."', feedback: 'Right. Answering questions yourself is what makes it stick.' },
      ],
    }],
    wrapUp: 'Ask it to quiz you one question at a time and wait for your answer.',
  },

  'learn-anything/quiz-yourself': {
    title: 'Quiz, wait, check',
    intro: 'You’re learning about the cell for a class. The notes and the assistant’s answers are made up.',
    context: [{ kind: 'you', label: 'Your notes', text: 'Ribosomes: build proteins. Mitochondria: release energy from food. Chloroplasts: in plant cells, not animal cells.' }],
    questions: [
      {
        id: 'q1',
        context: [{ kind: 'ai', label: 'The assistant’s quiz answer', text: 'Answer: mitochondria build proteins.' }],
        prompt: 'What do you do?',
        choices: [
          { id: 'a', text: 'Learn it. The assistant knows more biology than your notes.', feedback: 'Your notes say ribosomes build proteins. When the answer key and your source disagree, the source wins.' },
          { id: 'b', correct: true, text: 'Go with your notes (ribosomes) and ask it to quote the line each answer comes from.', feedback: 'Right. Quoting the source makes a wrong answer key easy to spot.' },
        ],
      },
      {
        id: 'q2',
        prompt: 'The test is in two months. Which plan fits the Department of Education practice guide best?',
        choices: [
          { id: 'a', text: 'Read the notes three times the night before.', feedback: 'The guide recommends spacing review over weeks or months and using quizzes, not cramming.' },
          { id: 'b', correct: true, text: 'Quiz yourself this week, again in a couple of weeks, and again a month later.', feedback: 'Right. Spaced review and quizzing both have evidence behind them.' },
          { id: 'c', text: 'Have the assistant summarize the notes and read the summary once.', feedback: 'A summary is more re-reading. Answering questions from memory is what helps.' },
        ],
      },
      {
        id: 'q3',
        prompt: 'Which question does the most to help you understand, not just remember?',
        choices: [
          { id: 'a', text: '"What do ribosomes do?"', feedback: 'Useful for recall, but it only asks for the fact.' },
          { id: 'b', correct: true, text: '"Why wouldn’t an animal cell need chloroplasts?"', feedback: 'Right. The guide found strong evidence for questions that make you explain why or how.' },
        ],
      },
    ],
    wrapUp: 'Quiz from your own material, answer before you look, come back after a gap, and let your notes settle any disagreement.',
  },
  'learn-anything/practice-a-language': {
    title: 'Get useful corrections',
    intro: 'You’re practicing Spanish by talking with your assistant.',
    questions: [{
      id: 'q1', prompt: 'Which instruction gets you the most out of it?',
      choices: [
        { id: 'a', correct: true, text: '"Talk with me in simple Spanish. After each of my replies, gently correct one mistake, then keep the conversation going."', feedback: 'Right. One correction at a time keeps it a conversation, not a grammar lecture.' },
        { id: 'b', text: '"Correct every mistake I make in detail."', feedback: 'You’ll learn a lot, but constant corrections make it hard to keep talking.' },
        { id: 'c', text: '"Just chat, don’t correct me."', feedback: 'Fun, but you’ll repeat the same mistakes.' },
      ],
    }],
    wrapUp: 'Keep it conversational, with one gentle correction per turn.',
  },

  'learn-anything/learning-plan': {
    title: 'A plan you’ll actually follow',
    intro: 'You want to learn basic guitar and have about 3 hours a week.',
    questions: [{
      id: 'q1', prompt: 'What should you tell the assistant to get a realistic plan?',
      choices: [
        { id: 'a', text: '"Make me a guitar learning plan."', feedback: 'Without your time and goal, it may plan for someone practicing every day.' },
        { id: 'b', correct: true, text: '"I have 3 hours a week, I’m a beginner, and I want to play 5 simple songs in 3 months. Make a weekly plan with free resources and a milestone each month."', feedback: 'Right. Your time, level and goal make the plan realistic.' },
      ],
    }],
    wrapUp: 'Give it your time, level and goal, and ask for milestones you can check off.',
  },

  'learn-anything/hard-reading': {
    title: 'Read first, then discuss',
    intro: 'You have a dense 20-page report to understand for a community meeting.',
    questions: [{
      id: 'q1', prompt: 'Which approach will help you understand it best?',
      choices: [
        { id: 'a', text: 'Read only the AI summary.', feedback: 'Summaries can drop the nuance or the exact point people will argue about.' },
        { id: 'b', correct: true, text: 'Skim it, ask AI to explain the hard parts, then explain it back in your own words and ask what you got wrong.', feedback: 'Right. AI helps most as a discussion partner while you do the reading.' },
      ],
    }],
    wrapUp: 'Use AI to get through the hard parts, not to skip the reading.',
  },

  'learn-anything/fact-check': {
    title: 'How to check a claim',
    intro: 'An assistant tells you a new law takes effect next month and lowers property taxes for everyone over 65.',
    questions: [{
      id: 'q1', prompt: 'What’s the best way to check it?',
      choices: [
        { id: 'a', text: 'Ask the same assistant again.', feedback: 'It may repeat the same mistake. Check outside it.' },
        { id: 'b', text: 'Ask a different AI.', feedback: 'Better than nothing, but two AIs can repeat the same error.' },
        { id: 'c', correct: true, text: 'Look it up on your state or county government website, or in established news.', feedback: 'Right. Go to the source that would actually publish it.' },
      ],
    }],
    wrapUp: 'Check important claims with the source that would publish them: government sites, the company, or established news.',
  },

  'learn-anything/identify-things-from-a-photo': {
    title: 'When a photo match isn’t enough',
    intro: 'Photo identification is a good guess. Decide when a guess is good enough.',
    questions: [
      {
        id: 'q1',
        context: [{ kind: 'ai', label: 'A plant app says (illustrative)', text: 'Match found: meadow mushroom. Edible.' }],
        prompt: 'You photographed mushrooms growing in your lawn. What do you do?',
        choices: [
          { id: 'a', text: 'Cook them. The app says they’re edible.', feedback: 'Poisonous mushrooms can look like edible ones in a photo. An app match is not a safe identification.' },
          { id: 'b', correct: true, text: 'Don’t eat them. A photo match is never enough for something you’ll eat.', feedback: 'Right. Enjoy knowing the likely name, and leave them on the lawn.' },
          { id: 'c', text: 'Ask a second app, and eat them if both agree.', feedback: 'Two guesses from photos are still guesses.' },
        ],
      },
      {
        id: 'q2', prompt: 'You find a loose white pill on the bathroom floor. Your assistant says from the photo that it’s probably your blood pressure tablet.',
        choices: [
          { id: 'a', text: 'Take it, since it’s probably yours.', feedback: 'Many pills look alike. "Probably" isn’t good enough for medicine.' },
          { id: 'b', correct: true, text: 'Don’t take it. Ask your pharmacist to identify it.', feedback: 'Right. A pharmacist can check it properly and tell you how to dispose of it if it isn’t yours.' },
        ],
      },
      {
        id: 'q3', prompt: 'Your toddler may have eaten a berry from a shrub you can’t identify. She seems fine.',
        choices: [
          { id: 'a', text: 'Photograph the shrub and ask your assistant whether the berries are poisonous.', feedback: 'That costs time and gives you a guess. Call first.' },
          { id: 'b', correct: true, text: 'Call Poison Help at 1-800-222-1222 now.', feedback: 'Right. Don’t wait for signs of poisoning. If she isn’t breathing, call 911.' },
          { id: 'c', text: 'Watch her and call if she gets sick.', feedback: 'Poison Help says not to wait for signs of poisoning before calling.' },
        ],
      },
    ],
    wrapUp: 'A photo match is fine for curiosity. For anything you’d eat, take or treat, get a person to confirm it, and call Poison Help if someone may have been poisoned.',
  },

  'create/make-images': {
    title: 'Check before you print',
    intro: 'An image tool made a lovely birthday invitation. The text on it reads "Happy Birthdya, Grandma Rose! Saturday June 14, 2 p.m."',
    questions: [{
      id: 'q1', prompt: 'What should you do?',
      choices: [
        { id: 'a', text: 'Print 30 copies.', feedback: 'Look closely at the spelling first.' },
        { id: 'b', correct: true, text: 'Fix "Birthdya", and check the date and time, before printing. Or add the text yourself in a card app.', feedback: 'Right. Image tools often get text wrong. Check every word, or add the words yourself.' },
      ],
    }],
    wrapUp: 'Check every word and detail in AI images before printing or posting.',
  },

  'create/small-business-writing': {
    title: 'Claims you can back up',
    intro: 'You asked for a product description for your homemade skin balm.',
    context: [{ kind: 'ai', label: 'Assistant’s draft (illustrative)', text: 'Dermatologist-recommended and clinically proven to heal eczema. The best balm in Texas!' }],
    questions: [{
      id: 'q1', prompt: 'No dermatologist recommended it and there are no studies. What do you do?',
      choices: [
        { id: 'a', text: 'Keep it. Marketing always exaggerates.', feedback: 'Health claims you can’t back up can get you in legal trouble and lose customers’ trust.' },
        { id: 'b', correct: true, text: 'Remove the medical and "best" claims and describe what’s actually in it and how people use it.', feedback: 'Right. Write only what you can back up.' },
      ],
    }],
    wrapUp: 'Delete any claim you can’t prove, especially health claims.',
  },

  'create/start-a-small-business': {
    title: 'Check the plan before you spend',
    intro: 'You’re planning a small business. The numbers and claims below are made up.',
    questions: [
      {
        id: 'q1',
        context: [{ kind: 'ai', label: 'From an AI-drafted plan', text: 'There are 4.2 million home bakers in your state, and the market is growing 18% a year.' }],
        prompt: 'You’re writing a plan for a home bakery to show a lender. What do you do with this sentence?',
        choices: [
          { id: 'a', text: 'Keep it. Specific numbers make a plan convincing.', feedback: 'Specific isn’t the same as true. If a lender asks where it came from, you need an answer.' },
          { id: 'b', correct: true, text: 'Take it out unless you can find and open a real source for it.', feedback: 'Right. AI can invent statistics that sound right. Use numbers you can trace, including your own sales.' },
        ],
      },
      {
        id: 'q2', prompt: 'You’ll charge $25 a dog walk. Each walk costs you $5 in gas and supplies, and your monthly costs (insurance, phone, app) are $200. How many walks a month cover the monthly costs?',
        choices: [
          { id: 'a', text: '8', feedback: 'That’s $200 ÷ $25, which forgets the $5 each walk costs you.' },
          { id: 'b', correct: true, text: '10', feedback: 'Right. You keep $25 − $5 = $20 a walk, and $200 ÷ $20 = 10. Always divide by what you keep, not by the price.' },
          { id: 'c', text: '40', feedback: 'That’s $200 ÷ $5. Divide by what you keep per walk: $20.' },
        ],
      },
      {
        id: 'q3', prompt: 'A website offers to "file your EIN with the IRS" for $79. What do you do?',
        choices: [
          { id: 'a', text: 'Pay it. Tax paperwork is best left to a service.', feedback: 'You’d be paying for something the IRS does free, usually in minutes.' },
          { id: 'b', correct: true, text: 'Skip it. The IRS issues EINs free at IRS.gov.', feedback: 'Right. The IRS itself warns about websites that charge for an EIN.' },
        ],
      },
    ],
    wrapUp: 'Trace every number to a source or to your own records, divide by what you keep per sale, and use the official sites for anything official.',
  },

  'create/social-posts': {
    title: 'Real reviews only',
    intro: 'Your assistant planned a month of posts for your bakery, including: "Customer spotlight: ‘Best sourdough I’ve ever had!’ — Jen M."',
    questions: [{
      id: 'q1', prompt: 'There’s no Jen M. What do you do?',
      choices: [
        { id: 'a', text: 'Post it. It’s just an example quote.', feedback: 'Posted as a real review, it’s a fake testimonial, which misleads customers and can break FTC rules.' },
        { id: 'b', correct: true, text: 'Replace it with a real review you have permission to share, or cut it.', feedback: 'Right. Use real customers’ words, with their OK.' },
      ],
    }],
    wrapUp: 'Never post invented reviews or quotes. Use real ones, with permission.',
  },

  'create/use-ai-honestly': {
    title: 'Where’s the line?',
    intro: 'For the neighborhood newsletter, you’re thinking of using an image tool to make a picture of the mayor shaking hands with you.',
    questions: [{
      id: 'q1', prompt: 'What’s the honest choice?',
      choices: [
        { id: 'a', text: 'Use it. Everyone knows images can be fake.', feedback: 'Many people won’t know, and a realistic fake of a real person can mislead and cause harm.' },
        { id: 'b', correct: true, text: 'Don’t make realistic images of real people doing things they didn’t do. Use a real photo or an illustration.', feedback: 'Right. Realistic fakes of real people cross the line, even as a joke.' },
      ],
    }],
    wrapUp: 'Say when AI helped if people would expect to know, and don’t fake real people.',
  },
};
