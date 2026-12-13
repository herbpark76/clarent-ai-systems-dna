/**
 * Phase 2 practice exercises. Every name, number, company and message here is
 * made up for practice. Exercises run entirely in the browser: no AI calls.
 *
 * Each question has exactly one correct choice. Feedback explains why, for the
 * right answer and for each wrong one, so a retry teaches something.
 */

import { PRACTICE_MORE } from './practiceMore';

export interface PracticeChoice {
  id: string;
  text: string;
  correct?: boolean;
  feedback: string;
}

export interface PracticeContext {
  /** Who or what this is: a document, an AI answer, a caller, a text message. */
  kind: 'doc' | 'ai' | 'you' | 'caller' | 'text' | 'email';
  label: string;
  text: string;
}

export interface PracticeQuestion {
  id: string;
  /** Extra material shown just for this question (e.g. the next turn of a call). */
  context?: PracticeContext[];
  prompt: string;
  choices: PracticeChoice[];
}

export interface PracticeExercise {
  title: string;
  intro: string;
  /** Material shown once above all the questions. */
  context?: PracticeContext[];
  questions: PracticeQuestion[];
  /** Shown when every question has been answered correctly. */
  wrapUp: string;
}

const PRACTICE_PILOT: Record<string, PracticeExercise> = {
  'organize-your-life/pick-your-assistant': {
    title: 'What goes in your "about me"?',
    intro: 'Most assistants let you save a few lines about yourself so you don’t repeat them every time. Decide what belongs there.',
    questions: [
      {
        id: 'q1',
        prompt: 'Which of these is the best thing to save?',
        choices: [
          { id: 'a', correct: true, text: 'I live near Dallas, use an iPhone and Gmail, and like short answers with numbered steps.', feedback: 'Right. It’s useful every time, and nothing in it would hurt you if the company kept a copy.' },
          { id: 'b', text: 'My Social Security number, so it can help fill in forms.', feedback: 'Never save ID numbers in an assistant. If a form needs one, type it into the official form yourself.' },
          { id: 'c', text: 'My email password, so it can sort my inbox.', feedback: 'No assistant needs your password in a chat. Apps that connect to email use a separate sign-in, never a pasted password.' },
          { id: 'd', text: 'Nothing. It learns everything about me automatically.', feedback: 'Some assistants remember things over time, but a few lines you write yourself are clearer and you control exactly what they say.' },
        ],
      },
      {
        id: 'q2',
        prompt: 'You moved from Dallas to Austin. What should you do?',
        choices: [
          { id: 'a', text: 'Nothing. It will notice from your questions.', feedback: 'It might not. Old details lead to answers aimed at the wrong place.' },
          { id: 'b', correct: true, text: 'Edit the saved details, or ask it to forget the old city.', feedback: 'Right. Treat it like a contact card: update it when life changes.' },
          { id: 'c', text: 'Start a new account.', feedback: 'There’s no need. Saved details can be edited or deleted in settings.' },
        ],
      },
    ],
    wrapUp: 'Save details that are useful every time and harmless if kept, and keep them current.',
  },

  'organize-your-life/how-to-ask': {
    title: 'Turn a vague request into a useful one',
    intro: 'You want help planning a birthday dinner for your mom.',
    questions: [
      {
        id: 'q1',
        prompt: 'Which request will get the most useful first answer?',
        choices: [
          { id: 'a', text: 'Birthday dinner ideas', feedback: 'You’ll get a generic list. It doesn’t know who, how many, where or what budget.' },
          { id: 'b', text: 'Plan the perfect birthday dinner for my mom.', feedback: 'Better, but "perfect" means nothing to it. Add the details that change the answer.' },
          { id: 'c', correct: true, text: 'My mom turns 75 Saturday. 8 people, at my house, about $150, she doesn’t eat spicy food. Suggest 3 menus I can cook in 2 hours, with a shopping list for the one I pick.', feedback: 'Right. Who, how many, where, budget, limits and the format you want: that’s what turns a list into a plan.' },
        ],
      },
      {
        id: 'q2',
        context: [{ kind: 'ai', label: 'The assistant replies', text: 'Here are three menus… (one includes a shrimp curry)' }],
        prompt: 'Your brother is allergic to shellfish. What’s the best next message?',
        choices: [
          { id: 'a', correct: true, text: 'One guest can’t eat shellfish. Swap the curry for something else and update the shopping list.', feedback: 'Right. Follow up in the same chat with the new fact and what to change. You don’t need to start over.' },
          { id: 'b', text: 'Start a new chat and ask again from the beginning.', feedback: 'That works, but you lose the context you’ve built. A follow-up is faster.' },
          { id: 'c', text: 'Just skip the shrimp when you cook.', feedback: 'You could, but the shopping list and quantities would be off. Let it redo the plan.' },
        ],
      },
    ],
    wrapUp: 'Say who, what, limits and the format you want, then refine with follow-ups instead of starting over.',
  },

  'organize-your-life/what-not-to-share': {
    title: 'Safe to paste, or not?',
    intro: 'For each item, pick what you should do before asking an assistant about it.',
    questions: [
      {
        id: 'q1',
        prompt: 'A letter from your car insurer that you don’t understand. It shows your name, address and policy number.',
        choices: [
          { id: 'a', text: 'Paste it as is. It’s just a letter.', feedback: 'The policy number and address identify you. Remove them first: the meaning of the letter doesn’t depend on them.' },
          { id: 'b', correct: true, text: 'Remove the name, address and policy number, then paste the paragraphs you need explained.', feedback: 'Right. You still get the explanation, without sharing what identifies you.' },
          { id: 'c', text: 'Never ask AI about insurance.', feedback: 'Explaining confusing paperwork is a great use for AI. Just remove the identifying details.' },
        ],
      },
      {
        id: 'q2',
        prompt: 'Your online banking keeps logging you out and you want help fixing it.',
        choices: [
          { id: 'a', text: 'Paste your username and password so it can test the login.', feedback: 'Never. An assistant can’t log in for you, and a password in a chat is a password stored somewhere you don’t control.' },
          { id: 'b', correct: true, text: 'Describe what happens (browser, device, error message) without any login details.', feedback: 'Right. The problem is in the details of what happens, not in your password.' },
          { id: 'c', text: 'Use a temporary chat, then paste the password.', feedback: 'A temporary chat keeps it out of your history, but the company may still keep a copy for weeks. Never paste passwords.' },
        ],
      },
      {
        id: 'q3',
        prompt: 'A photo of your fridge contents, to get dinner ideas.',
        choices: [
          { id: 'a', correct: true, text: 'Fine to share as is.', feedback: 'Right. Nothing in it identifies you. Glance at the edges of any photo for mail or screens before sending.' },
          { id: 'b', text: 'Never share photos with AI.', feedback: 'Harmless photos are fine and very useful. Just check what else is in the frame.' },
        ],
      },
    ],
    wrapUp: 'Remove what identifies you, never share passwords or ID numbers, and remember a temporary chat is more private, not secret.',
  },

  'organize-your-life/tame-your-inbox': {
    title: 'Check an inbox summary against the emails',
    intro: 'A parent asked an assistant to summarize a school email thread. Compare the summary with the emails.',
    context: [
      { kind: 'email', label: 'Email 1, Mon: Ms. Rivera (Fictional)', text: 'Field trip to the science museum on Friday Oct 10. Permission slip and $12 due Thursday Oct 9. Bus leaves at 8:30. Pack a lunch.' },
      { kind: 'email', label: 'Email 2, Tue: Parent volunteer', text: 'Can anyone drive two kids? Reply to me directly.' },
      { kind: 'email', label: 'Email 3, Wed: Ms. Rivera (Fictional)', text: 'Update: the museum asked us to arrive early. Bus now leaves at 8:15. Everything else is the same.' },
      { kind: 'ai', label: 'Assistant’s summary', text: 'Science museum trip Friday Oct 10. Permission slip and $12 due Thursday Oct 9. Bus leaves at 8:30. Bring a packed lunch. A parent is looking for volunteer drivers.' },
    ],
    questions: [
      {
        id: 'q1',
        prompt: 'Which detail in the summary is wrong?',
        choices: [
          { id: 'a', text: 'The trip date', feedback: 'Friday Oct 10 matches Email 1, and nothing changed it.' },
          { id: 'b', text: 'The $12 fee', feedback: '$12 due Thursday matches Email 1.' },
          { id: 'c', correct: true, text: 'The bus time', feedback: 'Right. Email 3 moved it to 8:15. Summaries often keep the first version of a detail and miss a later update.' },
          { id: 'd', text: 'The volunteer drivers', feedback: 'That matches Email 2.' },
        ],
      },
      {
        id: 'q2',
        prompt: 'What’s the best habit after reading any thread summary?',
        choices: [
          { id: 'a', correct: true, text: 'Check times, dates and amounts against the latest email before acting.', feedback: 'Right. Summaries are for speed; the emails are the record.' },
          { id: 'b', text: 'Ask it to summarize again until it looks right.', feedback: 'It may make the same mistake. Check the key details yourself.' },
          { id: 'c', text: 'Trust it. Summaries of short threads are always accurate.', feedback: 'Even short threads trip it up when something changes later.' },
        ],
      },
    ],
    wrapUp: 'Look for "update" or "change" in later messages, and check every time, date and amount before you act.',
  },

  'organize-your-life/find-any-photo': {
    title: 'Free up space without losing photos',
    intro: 'Your phone says storage is full. You have photos backed up to Google Photos or iCloud.',
    questions: [
      {
        id: 'q1',
        prompt: 'What should you do first?',
        choices: [
          { id: 'a', text: 'Select all photos and delete them from the phone.', feedback: 'If anything hasn’t finished backing up, it’s gone once the trash empties. Check the backup first.' },
          { id: 'b', correct: true, text: 'Check that backup has finished and your photos show up in the app on the web or another device.', feedback: 'Right. Once you can see them somewhere else, it’s safe to use the app’s free-up-space option.' },
          { id: 'c', text: 'Empty the "Recently deleted" or Trash folder.', feedback: 'That’s the one place deleted photos can still be recovered. Leave it until you’re sure.' },
        ],
      },
      {
        id: 'q2',
        context: [{ kind: 'ai', label: 'An assistant suggests', text: 'Deleting a photo in Google Photos only removes it from this phone, so it’s always safe.' }],
        prompt: 'Is that right?',
        choices: [
          { id: 'a', text: 'Yes, deleting only affects the phone.', feedback: 'Not quite. In a synced app, deleting usually removes it from your account too. The app’s "free up space" option is the one that removes only the phone copy.' },
          { id: 'b', correct: true, text: 'No. With backup on, a normal delete removes it everywhere. Use the space-saving option that fits your setup: Optimize Storage for iCloud Photos, or Google’s Free up space if you don’t use iCloud Photos.', feedback: 'Right. This is exactly why you check AI advice against the app’s own help page.' },
        ],
      },
    ],
    wrapUp: 'Confirm the backup, know which service syncs your photos, use the space-saving option that fits it, and leave the trash alone until you’re sure.',
  },

  'organize-your-life/documents-in-order': {
    title: 'Spot the wrong number',
    intro: 'You asked an assistant to pull the key facts out of an insurance renewal. Compare its answer with the letter.',
    context: [
      { kind: 'doc', label: 'Renewal letter (Fictional: Lakeview Mutual)', text: 'Annual premium: $2,400. Deductible: $5,000 per claim. Payment due: January 15.' },
      { kind: 'ai', label: 'Assistant’s summary', text: 'Your premium is $200 a month. Your deductible is $500. Payment is due January 15.' },
    ],
    questions: [
      {
        id: 'q1',
        prompt: 'Which detail is wrong?',
        choices: [
          { id: 'a', correct: true, text: 'The deductible', feedback: 'Right. The letter says $5,000, not $500. One dropped zero changes what you’d pay after a claim by $4,500. Always check important numbers against the original.' },
          { id: 'b', text: 'The due date', feedback: 'January 15 matches the letter.' },
          { id: 'c', text: 'Nothing. It all matches.', feedback: 'Look again at the deductible: $5,000 vs $500.' },
        ],
      },
      {
        id: 'q2',
        prompt: 'The summary says "$200 a month." What does the letter actually tell you?',
        choices: [
          { id: 'a', text: 'You can pay $200 each month.', feedback: 'The letter doesn’t say that. $2,400 divided by 12 is $200, but whether monthly billing exists (and whether it costs extra) is a question for the insurer.' },
          { id: 'b', correct: true, text: 'Only that the yearly premium is $2,400, due January 15. Monthly payment isn’t mentioned.', feedback: 'Right. The assistant turned a yearly cost into a monthly one, which sounds like a payment plan that may not exist.' },
        ],
      },
    ],
    wrapUp: 'Check every amount against the document, and notice when an answer says something the document doesn’t.',
  },

  'stay-safe/screen-calls-and-texts': {
    title: 'Scam call and text practice',
    intro: 'Three messages arrive in one afternoon. None of these are real, but each copies a common scam. Decide what to do.',
    questions: [
      {
        id: 'q1',
        context: [{ kind: 'text', label: 'Text from an unknown number', text: 'USPS: Your package is on hold due to an incomplete address. Pay a $1.99 redelivery fee within 12 hours: usps-redelivery-help.com' }],
        prompt: 'What do you do?',
        choices: [
          { id: 'a', text: 'Tap the link. It’s only $1.99.', feedback: 'The goal isn’t the $1.99: it’s your card number. Real delivery services don’t text links demanding fees.' },
          { id: 'b', correct: true, text: 'Don’t tap. If you’re expecting a package, check the tracking number on the carrier’s official site or app. Report the text as junk.', feedback: 'Right. Go to the real site yourself, by typing it or using the app, never through a link in the text.' },
          { id: 'c', text: 'Reply STOP to unsubscribe.', feedback: 'Replying tells scammers your number is active. Report it as junk and delete it instead.' },
        ],
      },
      {
        id: 'q2',
        context: [{ kind: 'caller', label: 'Call from "Bank Fraud Dept" (caller ID shows your bank)', text: 'We’ve blocked a suspicious $940 charge. To reverse it, read me the 6-digit code we just texted you.' }],
        prompt: 'What do you do?',
        choices: [
          { id: 'a', text: 'Read the code. The caller ID shows it’s your bank.', feedback: 'Caller ID can be faked. That code is what lets someone into your account. Banks don’t ask you to read it back.' },
          { id: 'b', correct: true, text: 'Hang up and call the number on the back of your card.', feedback: 'Right. If there really is a problem, the bank will tell you when you call them on a number you trust.' },
          { id: 'c', text: 'Ask the caller to prove they’re from the bank first.', feedback: 'Scammers are good at sounding convincing. Don’t debate: hang up and call back yourself.' },
        ],
      },
      {
        id: 'q3',
        context: [{ kind: 'caller', label: 'Call from an unknown number, a voice that sounds like your grandson', text: 'Grandma, it’s me. I’m in trouble and I need $2,000 for bail. Please don’t tell Mom. A lawyer will call you about gift cards.' }],
        prompt: 'What do you do?',
        choices: [
          { id: 'a', text: 'Send the money quickly. It sounds just like him.', feedback: 'Voices can be cloned from a short online clip. Urgency, secrecy and gift cards are three classic warning signs at once.' },
          { id: 'b', correct: true, text: 'Ask for the family safe word, then hang up and call him or his parents on numbers you already have.', feedback: 'Right. Even if the caller knew the word, still call back yourself. If someone may be in immediate danger, call 911.' },
          { id: 'c', text: 'Keep it secret like he asked and wait for the lawyer’s call.', feedback: '"Don’t tell anyone" is how scammers stop you checking. Telling family is exactly the right move.' },
        ],
      },
    ],
    wrapUp: 'Don’t use the link or number they give you. Hang up and contact the person or company yourself. Urgency, secrecy and unusual payment methods are red flags.',
  },

  'stay-safe/spot-phishing': {
    title: 'Is this email real?',
    intro: 'This email has perfect spelling and grammar. It’s fictional, but built like real phishing.',
    context: [
      { kind: 'email', label: 'From: Microsoft Account Team <security@micros0ft-account.co>', text: 'We detected an unusual sign-in to your account from Lagos, Nigeria. If this wasn’t you, verify your identity within 24 hours or your account will be suspended. [Verify my account]' },
    ],
    questions: [
      {
        id: 'q1',
        prompt: 'What’s the strongest sign this is phishing?',
        choices: [
          { id: 'a', text: 'The grammar is too good.', feedback: 'Good grammar doesn’t tell you much either way: AI makes polished phishing easy.' },
          { id: 'b', correct: true, text: 'The sender’s address isn’t a real Microsoft domain ("micros0ft" with a zero, ".co"), plus a 24-hour threat.', feedback: 'Right. A look-alike address plus pressure to act fast is the classic pattern.' },
          { id: 'c', text: 'It mentions another country.', feedback: 'Real security alerts can mention locations too. Look at who sent it and what it wants you to do.' },
        ],
      },
      {
        id: 'q2',
        prompt: 'You’re still not sure. What’s the safe way to check?',
        choices: [
          { id: 'a', text: 'Click the button but don’t enter anything.', feedback: 'Even opening a phishing page can be risky, and it’s built to make you type a password.' },
          { id: 'b', correct: true, text: 'Open the Microsoft site or app yourself (type the address) and check recent sign-in activity there.', feedback: 'Right. If there’s a real problem, you’ll see it in your account.' },
          { id: 'c', text: 'Reply and ask if it’s real.', feedback: 'You’d be asking the scammer. Go to the real site yourself.' },
        ],
      },
    ],
    wrapUp: 'Check the sender’s actual address, be suspicious of deadlines, and go to the real site yourself instead of clicking.',
  },

  'health-and-fitness/prepare-for-appointments': {
    title: 'What to keep from an AI answer',
    intro: 'You asked for a one-minute summary of three weeks of headaches to bring to your doctor. Part of the answer goes further than you asked.',
    context: [
      { kind: 'ai', label: 'Assistant’s answer (illustrative)', text: 'Summary: headaches 3–4 times a week for 3 weeks, mostly afternoons, worse after screen time, eased by rest. Questions to ask: … Also, this sounds like tension headaches or migraines. You could take 600 mg of ibuprofen up to four times a day.' },
    ],
    questions: [
      {
        id: 'q1',
        prompt: 'What should you do with this answer?',
        choices: [
          { id: 'a', text: 'Use all of it, including the dose, until your appointment.', feedback: 'An assistant can’t examine you or check your other medicines. Dosing advice should come from your doctor or pharmacist.' },
          { id: 'b', correct: true, text: 'Keep the summary and questions; ignore the diagnosis and dose, and ask your doctor or pharmacist about medicine.', feedback: 'Right. You asked for organization, and that part is useful. The guessing and dosing aren’t its job.' },
          { id: 'c', text: 'Throw the whole thing out.', feedback: 'The summary and questions are useful. Just drop the parts that go beyond organizing your notes.' },
        ],
      },
      {
        id: 'q2',
        prompt: 'Tonight a headache comes on suddenly. It’s the worst you’ve ever had and one side of your face feels numb.',
        choices: [
          { id: 'a', correct: true, text: 'Call 911.', feedback: 'Right. A sudden severe headache with numbness can be a stroke. Don’t ask AI and don’t wait for the appointment.' },
          { id: 'b', text: 'Add it to your notes for the appointment.', feedback: 'This needs emergency care now. Call 911.' },
          { id: 'c', text: 'Ask your assistant what it could be.', feedback: 'Every minute matters with stroke symptoms. Call 911.' },
        ],
      },
    ],
    wrapUp: 'Use AI to organize what you’ll tell your doctor, not to diagnose or dose. Sudden or severe symptoms mean 911.',
  },

  'money-and-shopping/compare-products': {
    title: 'Check a comparison against the real page',
    intro: 'An assistant compared two cordless vacuums for you. You open the maker’s product page for one of them.',
    context: [
      { kind: 'ai', label: 'Assistant’s comparison (illustrative)', text: 'BrightHome X200: $199, 60-minute battery, 2-year warranty. CleanWave S5: $229, 45-minute battery, 1-year warranty. Pick the X200: cheaper and lasts longer.' },
      { kind: 'doc', label: 'BrightHome X200 product page (Fictional)', text: 'Price: $249. Runtime: up to 40 minutes on low. Warranty: 1 year.' },
    ],
    questions: [
      {
        id: 'q1',
        prompt: 'What changes your decision?',
        choices: [
          { id: 'a', correct: true, text: 'The X200 costs more, runs shorter and has a shorter warranty than the assistant said, so its recommendation doesn’t hold.', feedback: 'Right. Every number for the X200 was off. Assistants can mix up models, use old prices or invent specs.' },
          { id: 'b', text: 'Nothing: small differences in specs don’t matter.', feedback: 'Here they flip the recommendation: the X200 is now more expensive and weaker on paper.' },
        ],
      },
      {
        id: 'q2',
        prompt: 'What’s the best way to use AI for the rest of this purchase?',
        choices: [
          { id: 'a', text: 'Ask it to double-check its own numbers.', feedback: 'It may repeat the same mistake confidently. Use the real pages for numbers.' },
          { id: 'b', correct: true, text: 'Use it to decide what matters to you, then copy the real specs from both product pages into the chat and ask it to compare those.', feedback: 'Right. You supply the facts, AI helps you think them through.' },
        ],
      },
    ],
    wrapUp: 'Let AI help you decide what matters, but take prices and specs from the real product pages.',
  },

  'create/improve-your-writing': {
    title: 'Which edit keeps your voice?',
    intro: 'You wrote a note for a neighborhood newsletter and asked for help tightening it. Both edits below were written for this lesson as examples.',
    context: [
      { kind: 'you', label: 'Your draft', text: 'Hey everyone! So the community garden is finally back after the big freeze last winter, which honestly was pretty rough on the tomatoes. We’re looking for a few folks who can water on weekends, even just one Saturday a month would be huge. Ping me at the yellow house on Elm!' },
      { kind: 'ai', label: 'Edit A', text: 'The community garden is back after last winter’s big freeze (sorry, tomatoes). Could you water one weekend a month? Even one Saturday helps a lot. Find me at the yellow house on Elm!' },
      { kind: 'ai', label: 'Edit B', text: 'We are pleased to announce the reopening of the community garden following significant weather-related challenges. We are currently seeking volunteers to assist with weekend irrigation duties. Interested parties should contact the organizer.' },
    ],
    questions: [
      {
        id: 'q1',
        prompt: 'Which edit should you use?',
        choices: [
          { id: 'a', correct: true, text: 'Edit A', feedback: 'Right. It’s shorter and clearer but still sounds like you, and it kept the yellow house.' },
          { id: 'b', text: 'Edit B', feedback: 'It’s "polished" but sounds like a press release, and it dropped how to find you. Ask for edits that keep your tone.' },
        ],
      },
      {
        id: 'q2',
        prompt: 'What could you add to your request to get edits like A the first time?',
        choices: [
          { id: 'a', correct: true, text: 'Keep my casual tone and any details like names and places; just make it shorter and clearer.', feedback: 'Right. Tell it what to keep, not just what to fix.' },
          { id: 'b', text: 'Make it sound professional.', feedback: 'That’s how you get Edit B.' },
        ],
      },
    ],
    wrapUp: 'Ask for edits that keep your tone and details, and read the result aloud: if it doesn’t sound like you, say so.',
  },
};

export const PRACTICE: Record<string, PracticeExercise> = { ...PRACTICE_PILOT, ...PRACTICE_MORE };

export const PRACTICE_COUNT = Object.keys(PRACTICE).length;
