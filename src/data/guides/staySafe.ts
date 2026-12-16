import type { GuideTrack } from './types';

/**
 * Track: Stay safe. Checked December 2026.
 * Facts from FTC consumer alerts and Apple/Google help pages.
 */
export const STAY_SAFE: GuideTrack = {
  slug: 'stay-safe',
  title: 'Stay safe from AI scams',
  tagline: 'Spot fakes, protect your accounts, help your family.',
  checked: 'December 2026',
  description:
    `Short lessons on the scams and fakes that AI has made more convincing: cloned voices, phishing messages, fake job offers, fake images and video, and account takeovers. You'll set up a few simple protections and learn to use AI itself as a second opinion, while remembering that no tool, AI included, can promise something is safe.`,
  lessons: [
    {
      slug: 'family-safe-word',
      title: 'Beat voice-cloning scams with a family safe word',
      win: `Your family will have a safe word and a plan for any urgent call asking for money, even if the voice sounds exactly right.`,
      minutes: 8,
      youNeed: ['A few minutes with your family'],
      why:
        `Scammers can copy a voice from a short clip posted online, then call a parent or grandparent sounding exactly like a loved one in trouble. The FTC's advice is simple: don't trust the voice. A family safe word plus a habit of always calling back makes these scams much harder to pull off.`,
      steps: [
        { title: 'Pick a safe word, in person', body: `Something no one would guess and that isn't online: not a pet's name or street. Say it out loud once so everyone remembers it. Don't text or post it.` },
        { title: 'Agree on the rule', body: `Any call or message asking for money urgently, from anyone, needs the safe word, even if the voice sounds right.` },
        { title: 'Always hang up and call back', body: `Call the person on the number you already have for them, or another family member. Do this even if the caller knows the safe word, since a word can leak. Scammers can also fake the caller ID.` },
        { title: 'Watch for the payment method', body: `Requests for gift cards, wire transfers, crypto or cash pickup are classic scam signs.` },
      ],
      prompts: [
        {
          label: 'Explain it to your parents',
          text: `Help me explain AI voice-cloning scams to a family member in under 150 words, in a calm, non-scary way. Include why we need a family safe word and what to do if they get an urgent call.`,
        },
        {
          label: 'Practice script',
          text: `Role-play a scam call pretending to be my grandson in trouble, so I can practice asking for the safe word and hanging up. Keep it short and obviously a practice.`,
        },
      ],
      example: {
        setup: `Margaret, 74, practices with her daughter using the role-play prompt.`,
        input: `Role-play a scam call from my "grandson" so I can practice. Keep it short.`,
        output:
          `[Practice] "Grandma? It's me, Jake. I'm in trouble. I was in a car accident and they're saying I need bail money. Please don't tell Mom. Can you send $2,000 in gift cards?"\n\n[Margaret] "What's our family word?"\n\n[Practice] "Grandma, there's no time for that, please!"\n\n[Margaret] "I'm going to hang up and call you back on your number."`,
        verdict: 'good',
        review: [
          `The practice hits all the warning signs: urgency, secrecy ("don't tell Mom"), and gift cards.`,
          `Pushing back on the safe word is exactly what a scammer does. Practicing that moment makes it easier to hold firm for real.`,
        ],
      },
      checkWork: [
        `If anyone asks for money urgently, hang up and call back on a number you already know, even if the voice and caller ID look right.`,
        `If someone may be in immediate danger, call 911. For anything involving money, verify independently first, whatever the caller says about time pressure.`,
      ],
      privacy: `Keep the safe word offline. Never type it into an AI chat, text, email or social media post, and never into a website. This site will never ask for it.`,
      tryIt: `Choose a family safe word this week, in person or on a call you start yourself using a number you trust, and agree on the call-back rule.`,
      sources: [
        { label: 'FTC: Family emergency scams', url: 'https://consumer.ftc.gov/scams/family-emergency-scams' },
        { label: 'FTC: Scammers use AI to enhance family emergency schemes', url: 'https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes' },
      ],
      goDeeper: { href: '/concepts/security', label: 'How AI is misused, and defended: security' },
    },
    {
      slug: 'screen-calls-and-texts',
      title: 'Let your phone screen scam calls and texts',
      win: `Your phone will screen unknown callers and flag likely scam messages before they reach you.`,
      minutes: 8,
      youNeed: ['Your phone'],
      why:
        `Both iPhone and Android now use built-in tools to screen unknown callers and flag suspicious messages. Turning them on takes a minute and filters out a lot of scam attempts. They aren't perfect, so the habits from the other lessons still matter.`,
      toolSections: [
        {
          kind: 'phone',
          title: 'Turn on call and message screening',
          steps: {
            iphone: [
              'Calls: open Settings, then Apps, then Phone.',
              'Under Screen Unknown Callers, choose Ask Reason for Calling. Your iPhone answers calls from numbers that aren\'t in your contacts without ringing, asks the caller for their name and why they\'re calling, then rings and shows you the answer so you can decide.',
              'Texts: open Messages, tap the Filter button, then Manage Filtering, and turn on Screen Unknown Senders. It is off by default. Messages from people you don\'t know then go to their own Unknown Senders list.',
              'In the same place, check that Filter Spam is on. It is on by default and moves likely junk to a Spam folder without notifying you.',
            ],
            android: [
              'Calls (Pixel phones): open the Phone app (Phone by Google), tap More, then Settings, then Scam Detection, and turn it on. It\'s off by default, and it beeps at the start of calls and every few minutes so the other person knows it\'s on.',
              'Texts: in Google Messages, tap your profile picture, then Messages settings, then Protection & Safety, then Spam and scam protection. Standard protection is on by default; you can switch to Enhanced protection here.',
              'On Pixel phones, also open Settings, Security & privacy, More security & privacy, Scam Detection, and check that Message scams is on. It is on by default and warns you about suspicious messages in supported chat apps.',
              'If Scam Detection thinks a call is likely a scam, it alerts you with a notification, sound and vibration. Tap End call (in the notification or at the bottom of the call screen); tap Not a scam only if you know who it is. If a message is flagged, don\'t reply or tap its links.',
            ],
          },
          requires: {
            iphone: 'iOS 26 or later. Call screening is offered only in some languages and regions; US English is one of them.',
            android: 'Scam Detection for calls: Google Pixel only. Pixel 6 and later in the US; Pixel 9 and later in Australia, Canada, France, Germany, India, Ireland, Italy, Japan, Mexico, Singapore, Spain and the UK. Text protection: the Google Messages app, where your phone offers it.',
          },
          help: {
            iphone: { label: 'Apple: Manage unknown callers on iPhone', url: 'https://support.apple.com/en-us/111106' },
            android: { label: 'Google: Use Scam Detection (Phone app)', url: 'https://support.google.com/phoneapp/answer/15654065' },
          },
          notFound: {
            iphone: 'If you don\'t see Ask Reason for Calling, choose Silence instead: calls from numbers you haven\'t saved are silenced and sent to voicemail. On iOS 18, the setting in the same place is called Silence Unknown Callers.',
            android: 'Scam Detection for calls is only on Pixel phones. On other Android phones, look in your Phone app\'s settings for a spam or caller ID option; the name varies by phone maker. If Google Messages doesn\'t show Spam and scam protection, it isn\'t available on your device yet.',
          },
          checked: { iphone: 'December 11, 2026', android: 'November 23, 2026' },
        },
      ],
      prompts: [
        {
          label: 'Is this text a scam?',
          text: `I got this text. Without clicking anything, tell me the warning signs of a scam you see, how confident you are, and what I should do. Remind me how to check with the company directly.\n\n[paste the text, without clicking any link]`,
        },
      ],
      example: {
        setup: `Luis gets a text and pastes it into his assistant without clicking the link.`,
        input: `Is this a scam? "USPS: Your package could not be delivered due to an incomplete address. Update within 24 hrs: usps-redelivery-help.com"`,
        output:
          `This has strong signs of a scam:\n• Urgency ("within 24 hrs").\n• The link isn't usps.com. Real USPS links use usps.com.\n• USPS doesn't usually text you to fix an address unless you signed up for text tracking for that package.\n\nDon't click. If you're expecting a package, go to usps.com yourself and enter the tracking number from the seller.`,
        verdict: 'good',
        review: [
          `The advice to go to usps.com directly, rather than "use the link carefully," is the key point.`,
          `AI can be wrong in either direction. Even if it says a message looks fine, check with the company using a number or website you find yourself.`,
        ],
      },
      checkWork: [
        `No screening tool catches everything. Treat unexpected requests for money, codes or passwords as scams until proven otherwise.`,
        `Never click links in messages to "check" them. Go to the company's site yourself.`,
      ],
      privacy: `Apple says call screening and spam filtering on iPhone work on the device. Google says Scam Detection for calls on Pixel is processed on the device, and that call audio and transcripts aren't stored or sent to Google. Google Messages checks texts on your phone in Standard protection, but it does send links from messages to Google to check whether they're safe.`,
      tryIt: `Turn on call screening and message protection on your phone today, and help one family member do the same.`,
      sources: [
        { label: 'Apple: Manage unknown callers on iPhone', url: 'https://support.apple.com/en-us/111106' },
        { label: 'Apple: View conversations from unknown senders in Messages', url: 'https://support.apple.com/en-us/125068' },
        { label: 'Apple: View and recover spam messages on iPhone', url: 'https://support.apple.com/en-us/124159' },
        { label: 'Apple: iOS feature availability (Call Screening languages)', url: 'https://www.apple.com/ios/feature-availability/' },
        { label: 'Google: Use Scam Detection (Phone app)', url: 'https://support.google.com/phoneapp/answer/15654065' },
        { label: 'Google: Spam and scam protection in Google Messages', url: 'https://support.google.com/messages/answer/9327903' },
        { label: 'Google: Spam and scam detection on Pixel phones', url: 'https://support.google.com/pixelphone/answer/16704479' },
        { label: 'Apple Newsroom: scam and fraud protections (announcement, context only)', url: 'https://www.apple.com/sg/newsroom/2025/10/apple-helps-safeguard-users-from-scams-and-fraud-while-protecting-personal-data/' },
      ],
      goDeeper: { href: '/concepts/guardrails', label: 'How AI filters and protects: guardrails' },
    },
    {
      slug: 'spot-phishing',
      title: 'Spot AI-written phishing emails',
      win: `You'll recognize phishing emails even when the spelling and grammar are perfect, and know how to check safely.`,
      minutes: 10,
      youNeed: ['Your email', 'Your AI assistant (optional)'],
      why:
        `The old advice was "look for bad spelling." AI now writes scam emails with perfect grammar, in your language, sometimes mentioning your real bank or employer. You need to look at what the email asks you to do, not how it's written.`,
      steps: [
        { title: 'Look at the request, not the writing', body: `Sign in, pay, confirm details, buy gift cards, open an attachment, or act fast. Any of these in an unexpected email is a warning sign.` },
        { title: 'Check the sender\'s real address', body: `Tap or hover over the sender's name to see the actual address. "Chase Support <alerts@chase-secure-mail.co>" is not Chase.` },
        { title: 'Go around the email', body: `Open the company's app or type its website yourself. Never use the email's links or phone numbers to check.` },
        { title: 'Turn on two-step verification', body: `Even if you're fooled once, a second step (a code or approval on your phone) can stop someone getting into your account.` },
      ],
      prompts: [
        {
          label: 'Second opinion on an email',
          text: `Here's an email I got (I haven't clicked anything). List the warning signs, what the sender wants me to do, and how I can check safely without using any link or number in the email.\n\n[paste email text, including the sender address]`,
        },
      ],
      example: {
        setup: `Pat got a convincing email that looked like it was from her company's IT team.`,
        input: `Is this phishing? From: "IT Service Desk" <it-support@company-helpdesk-portal.com> Subject: Action required: password expires today. "Hi Pat, your Microsoft 365 password expires at 5:00 PM today. To avoid losing access to email and Teams, confirm your credentials here: [link]. Thanks, IT Service Desk"`,
        output:
          `This is very likely phishing:\n• The sender domain (company-helpdesk-portal.com) doesn't look like your company's real domain.\n• It creates urgency ("expires at 5:00 PM today").\n• It asks you to "confirm your credentials" through a link. Real password resets usually happen through your normal sign-in page or IT portal.\n\nDon't click. Forward it to your IT or security team using your company's usual reporting method, and if you're worried about your password, go to your normal sign-in page directly.`,
        verdict: 'good',
        review: [
          `Notice the email was well written and used her real name. Spelling is no longer a reliable sign.`,
          `"Report it to IT" matters at work: your IT team can warn colleagues who got the same email.`,
        ],
      },
      checkWork: [
        `AI can't confirm an email is safe. If in doubt, contact the company or your IT team through a channel you already trust.`,
        `If you did click or enter a password, change it right away from the real site and tell your bank or IT team.`,
      ],
      privacy: `Pasting a suspicious email into AI is fine, but remove your own account numbers and anything personal in it first.`,
      tryIt: `Turn on two-step verification for your main email account, if it isn't already.`,
      goDeeper: { href: '/concepts/security', label: 'How AI is misused, and defended: security' },
    },
    {
      slug: 'secure-your-accounts',
      title: 'Lock down your most important accounts',
      win: `You'll put long, unique passwords and two-step verification on the accounts that matter most, and have a short plan for the rest.`,
      minutes: 20,
      youNeed: ['Your phone and computer', 'Your AI assistant, for the plan only (never for passwords or codes)', 'About 20 minutes per account group'],
      why:
        `A reused password puts every account that shares it at risk, and a code you're tricked into reading out can open an account even when the password is strong. The fixes are well known: long, unique passwords, a password manager to remember them, two-step verification and updates. AI is good at turning a messy list of accounts into an order of work and a checklist. It should never see a password, a recovery code, a verification code or a security answer, and its menu directions can be out of date, so the steps inside each account come from that company's own help pages.`,
      steps: [
        { title: 'List your accounts, not your passwords', body: `Write down the kinds of accounts you have. The FTC suggests starting with the most sensitive: bank, credit cards, email, social media, tax filing sites and payment apps, then the rest, such as shopping sites. Ask AI to put your list in that order. A list of account types is all it needs.` },
        { title: 'Make each password long, random and unique', body: `CISA, the federal cybersecurity agency, says in its Secure Our World guidance that a strong password is at least 16 characters, random (a mix of upper and lower case letters, numbers and symbols, or a passphrase of 5 to 7 random words) and used for one account only. The FTC adds: avoid common phrases, song lyrics and movie quotes. Don't ask an assistant to invent or check a password; anything typed into a chat may be kept.` },
        { title: 'Let a password manager remember them', body: `CISA says a good password manager creates, stores and fills in passwords for you, so you only remember one strong password for the manager itself. The FTC suggests reading expert reviews to find a reputable one, and making the manager's own password strong.` },
        { title: 'Turn on two-step verification', body: `CISA says to turn it on for every account that offers it. Look in the account's Settings (it may be called Account Settings or Settings & Privacy) for two-factor authentication, two-step authentication or similar. The FTC ranks the methods: a security key is strongest, then an authenticator app (a code or an approve/deny prompt on your phone), and text or email codes are better than nothing but can be stolen if someone takes over your phone number.` },
        { title: 'Never read out or forward a code', body: `Scammers try to trick people into handing over the code they just received. The FTC says don't share a verification code with someone if you didn't contact them first. If a caller or message asks for one, hang up and contact the company using a number or website you know is real.` },
        { title: 'Fix security questions and turn on updates', body: `The FTC says to avoid security questions whose answers are easy to find online or in public records; if you have to use them, give random, long answers that you don't reuse on other sites, and save them in your password manager. CISA says to turn on automatic updates, install all updates, especially for web browsers and antivirus, and install critical ones as soon as possible instead of choosing "Remind me later".` },
      ],
      prompts: [
        {
          label: 'Order of work',
          text: `Here are the kinds of accounts I have, with no usernames or passwords: [for example: email, bank, credit card, phone carrier, tax filing site, payment app, social media, shopping sites, streaming]. Put them in order, most sensitive first: bank, credit cards, email, social media, tax filing sites and payment apps, then the rest. For each, give me a checklist: new long unique password saved in my password manager, two-step verification on, recovery email and phone number checked. Never ask me for a password, code or security answer.`,
        },
        {
          label: 'Explain the options',
          text: `In plain words, explain the difference between a text-message code, an authenticator app and a security key for two-step verification, and what I'd need for each. Don't recommend a specific product, and if you mention where a setting is in a particular app, tell me to confirm it on that company's own help page.`,
        },
      ],
      example: {
        setup: `Ruth wants to spend a Saturday morning making her accounts safer. The password in the example is made up.`,
        input: `I have email, online banking, a credit card, Amazon, Netflix, Facebook and a payment app. I use the same password for most of them. Give me a plan for Saturday.`,
        output: `Start with Netflix and Amazon, since those are the accounts you use most. To keep it simple, make one strong password like Sunflower2026! and use it everywhere, and keep it in your phone's notes app. Then turn on text-message codes, the most secure kind of two-step verification.`,
        verdict: 'fix',
        review: [
          `The order is backwards. The FTC says to start with the most sensitive accounts: bank, credit card, email, social media and payment apps. Streaming and shopping come later.`,
          `"Use it everywhere" repeats the problem Ruth wants to fix. CISA says each password should be used for one account only.`,
          `Sunflower2026! is 14 characters with a word, a year and a symbol on the end, a common pattern. CISA says at least 16 characters, random, or a passphrase of 5 to 7 random words.`,
          `A notes app isn't a password manager. And text codes aren't the most secure: the FTC ranks security keys first, then authenticator apps.`,
        ],
        followUp: {
          input: `Redo it: most sensitive accounts first, a unique password for each saved in a password manager, and the two-step options in the order the FTC gives.`,
          output: `Saturday plan\n1. Set up a password manager, with one long passphrase you'll remember.\n2. Email: new unique password from the manager; turn on two-step verification (authenticator app if offered, a security key if you have one, a text code if that's all there is); check the recovery phone and email.\n3. Bank, credit card, payment app: same steps, one at a time.\n4. Facebook: same steps.\n\nAnother day: Amazon, Netflix and anything else that shared the old password.\n\nFor where each setting lives, use each company's own help page. Never read a code to anyone who contacts you.`,
        },
      },
      sources: [
        { label: 'CISA: Use strong passwords', url: 'https://www.cisa.gov/secure-our-world/require-strong-passwords' },
        { label: 'CISA: Turn on multifactor authentication', url: 'https://www.cisa.gov/secure-our-world/turn-mfa' },
        { label: 'CISA: Update software', url: 'https://www.cisa.gov/secure-our-world/update-software' },
        { label: 'FTC: Use two-factor authentication to protect your accounts', url: 'https://consumer.ftc.gov/articles/use-two-factor-authentication-protect-your-accounts' },
        { label: 'FTC: Password checklist', url: 'https://consumer.ftc.gov/articles/password-checklist' },
      ],
      checkWork: [
        'If a plan ever asks for a password, code or security answer, stop. No assistant needs one.',
        'Check menu directions against the company’s own help page. Settings move, and AI can describe an old layout.',
        'Make sure every account ends up with its own password. One reused password undoes the rest.',
        'Anyone who contacts you and asks for a code is a scammer, however official they sound.',
      ],
      privacy: `Never type passwords, recovery codes, verification codes or security answers into any chat, including a temporary or incognito one. A list of account types (email, bank, shopping) is all the assistant needs, and you can leave out usernames and email addresses.`,
      tryIt: `Today, give your main email account a new long, unique password saved in a password manager, and turn on two-step verification.`,
      related: [
        { href: '/guides/stay-safe/spot-phishing', label: 'Spot AI-written phishing emails' },
        { href: '/guides/stay-safe/if-you-get-scammed', label: 'What to do if you think you’ve been scammed' },
        { href: '/guides/organize-your-life/what-not-to-share', label: 'What never to paste into AI' },
        { href: '/guides/family-safety-card', label: 'Family safety card' },
      ],
      goDeeper: { href: '/concepts/security', label: 'How AI is misused, and defended: security' },
    },
    {
      slug: 'spot-fake-job-offers',
      title: 'Spot fake job offers and recruiter scams',
      win: `You'll check a job posting or recruiter message before you share personal details or money, and recognize the fake-check and "task" scams aimed at job seekers.`,
      minutes: 10,
      youNeed: ['Your AI assistant', 'A job posting or recruiter message you’re unsure about'],
      why:
        `Scammers post fake jobs and send messages pretending to be recruiters from companies you know. Their goal is your money or your personal information, and with AI their messages are as polished as real ones. An assistant is useful for pointing out warning signs in a message and drafting questions to ask, but it can't confirm that a company or recruiter is real. That check happens outside the chat.`,
      steps: [
        { title: 'Remember the rule that catches most of them', body: `The FTC's advice is simple: don't pay for the promise of a job. Honest employers don't ask you to pay to get hired, whatever the fee is called.` },
        { title: 'Never deposit a check and send money back', body: `A common scam sends a new "employee" a check for equipment or supplies and asks them to send part of it on. The FTC says the check will bounce and the bank will want you to repay it. Never bank on a check that seems to have "cleared".` },
        { title: 'Ignore job offers that arrive out of the blue by text', body: `In a "task" scam, an unexpected text, WhatsApp or Telegram message offers easy online work like "product boosting" or "optimization". You click through tasks in an app that shows growing earnings and may even pay out a few dollars to build trust. Then you're told to deposit your own money, usually in crypto, to unlock more tasks or withdraw your earnings, and that money is gone. The FTC says to never pay to get paid, and not to trust anyone who'll pay you to like or rate things online.` },
        { title: 'Know the classic fake jobs', body: `The FTC says reshipping goods is never a real job, and that a work-from-home offer promising a lot of money for little work in a short time is almost certainly a scam.` },
        { title: 'Check the company outside the message', body: `Search the company's or the recruiter's name with the words "scam", "review" or "complaint". Find the company's careers page yourself, not through a link in the message, and see whether the job is listed. If you're unsure, contact the company through its own website. The FTC also suggests talking it over with someone you trust before you go further.` },
        { title: 'Use AI as a second pair of eyes', body: `Paste the posting or message, with your own details removed, and ask it to list warning signs and the questions to ask before going further. Treat "this looks legitimate" from an assistant as an opinion, not a check: it can't see who sent the message.` },
        { title: 'Keep your bank and ID numbers to yourself until it’s real', body: `Don't give your bank account or Social Security number to someone you haven't verified. A real employer needs them for payroll and tax forms after you've accepted an offer from a company you've checked, not to "hold your spot".` },
        { title: 'Report it', body: `Report job scams to the FTC at ReportFraud.ftc.gov, and to your state attorney general. If you've already paid, see the lesson on what to do if you think you've been scammed. If you gave a fake recruiter your Social Security number or bank details, call your bank and go to IdentityTheft.gov, the FTC's site for reporting identity theft and getting a recovery plan.` },
      ],
      prompts: [
        {
          label: 'Check this job message',
          text: `I got this job posting or recruiter message. My own name and contact details are removed. [paste]\n\nList anything in it that matches common job-scam signs: asking me to pay, a check to deposit and send on, tasks that pay for likes or ratings, reshipping, unexpected contact by text or messaging app, pay that seems too high for the work, vague job duties. Then list what I should check outside this chat. Don't tell me it's safe.`,
        },
        {
          label: 'Questions for a recruiter',
          text: `Write five polite questions I can ask a recruiter to confirm a job is real: the company's official website and careers page listing, the hiring manager's name, the interview process, how and when I'd be paid, and whether there are any costs to me. Under 100 words.`,
        },
        {
          label: 'Research plan',
          text: `I'm checking whether [company name] and [recruiter name] are real before I reply. Give me a step-by-step plan I can do myself in 15 minutes using sources outside this message. Don't search for me or tell me what you think the answer is.`,
        },
      ],
      example: {
        setup: `Tanya, who is looking for remote work, got a text out of the blue. The company name and message are made up.`,
        evidence: [
          { label: 'Text message (fictional)', text: `Hi Tanya! I'm Ava from Brightline Retail HR. We found your resume online. Remote "product optimization" role: complete simple rating tasks in our app, earn $200–$500 a day, paid daily. Reply on WhatsApp to start today!` },
        ],
        input: `Is this a real job? [pastes the text]`,
        output: `This looks like a legitimate remote opportunity. Brightline Retail is a well-known company, and many retailers hire remote product testers. Reply to get more details, and ask about the pay schedule.`,
        verdict: 'check',
        review: [
          `The assistant can't see who sent the text or check the company, so "legitimate" is a guess.`,
          `The message matches the FTC's description of a task scam: an unexpected text, "optimization" tasks rating products in an app, high daily pay, and a move to WhatsApp.`,
          `Asking the assistant again won't settle it. The answer is outside the chat.`,
        ],
        outsideCheck: `Tanya searched "Brightline Retail product optimization scam" and found warnings about the same message. She went to the company's own careers page, typed in herself, and found no such job. She didn't reply, reported the text at ReportFraud.ftc.gov, and deleted it.`,
      },
      sources: [
        { label: 'FTC: Job scams', url: 'https://consumer.ftc.gov/articles/job-scams' },
        { label: 'FTC: How to spot and avoid task scams', url: 'https://consumer.ftc.gov/consumer-alerts/2025/08/how-spot-and-avoid-task-scams' },
        { label: 'FTC: Report fraud', url: 'https://reportfraud.ftc.gov/' },
        { label: 'FTC: IdentityTheft.gov (report and recovery plan)', url: 'https://www.identitytheft.gov/' },
      ],
      checkWork: [
        `An assistant saying a job "looks legitimate" isn't a check. Verify the company and the job on the company's own site.`,
        'If any step involves you paying, depositing a check or sending money on, stop. That alone is enough.',
        `Polished writing proves nothing. Scammers use AI too.`,
      ],
      privacy: `Remove your name, address, phone number and email before pasting a message. Never paste your Social Security number, bank details or a photo of your ID, and don't send them to a recruiter you haven't verified. A temporary or incognito chat keeps it out of your history and memory, but the company may still keep a copy for weeks.`,
      tryIt: `Take the last recruiter message or job ad you weren't sure about and check it three ways: the "scam/review/complaint" search, the company's own careers page, and the prompt above.`,
      related: [
        { href: '/guides/email-and-work/job-search', label: 'Job search and career help' },
        { href: '/guides/email-and-work/after-a-job-loss', label: 'Get organized after a job loss' },
        { href: '/guides/stay-safe/spot-phishing', label: 'Spot AI-written phishing emails' },
        { href: '/guides/stay-safe/if-you-get-scammed', label: 'What to do if you think you’ve been scammed' },
      ],
      goDeeper: { href: '/concepts/guardrails', label: 'How AI is kept on track: guardrails' },
    },
    {
      slug: 'fake-images-and-video',
      title: 'Spot fake images, video and news',
      win: `You'll have a quick routine for checking a shocking image, video or story before you believe or share it.`,
      minutes: 10,
      youNeed: ['A web browser'],
      why:
        `AI can now make realistic photos, video and audio of events that never happened and people saying things they never said. Looking closely for glitches still sometimes works, but the better habit is checking where something came from.`,
      steps: [
        { title: 'Pause on strong emotions', body: `Fakes are designed to make you angry, scared or excited. That feeling is the cue to check before sharing.` },
        { title: 'Find the source', body: `Who first posted it? Is a reputable news organization reporting it? Search the claim plus "fact check."` },
        { title: 'Do a reverse image search', body: `Use Google Lens or another reverse image search to see which websites carry the same or a similar image, and whether it's been debunked.` },
        { title: 'Look for content labels', body: `Some platforms and AI tools label AI-made content. A label helps, but no label doesn't mean it's real.` },
      ],
      prompts: [
        {
          label: 'How do I check this?',
          text: `I saw this [image / video / story]: [describe it and where you saw it]. Give me a checklist to verify it: what to search, which kinds of sources to trust, and signs it might be fake. Don't tell me whether it's real unless you can point to a reliable source.`,
        },
      ],
      example: {
        setup: `A friend shares a dramatic "photo" of a shark swimming on a flooded highway during a hurricane.`,
        input: `My friend shared a photo of a shark on a flooded highway after the hurricane. How do I check it?`,
        output:
          `Good instinct to check. "Shark on a flooded highway" images have circulated during many past storms and have repeatedly been shown to be edited or fake.\n\n1. Do a reverse image search (Google Lens). If the same photo appears from earlier storms, it's recycled.\n2. Search "shark highway hurricane fact check."\n3. Check whether local news or official agencies mention it.`,
        verdict: 'check',
        review: [
          `It gave a sensible checking routine and useful background, without declaring this specific image fake.`,
          `It can't see the image or know about recent events for certain, so the answer has to come from your own search.`,
        ],
        outsideCheck: `The reverse image search showed the same photo had been posted during several earlier storms, years apart. That settled it. A fact-checking site had already flagged it as edited.`,
      },
      checkWork: [
        `AI can't reliably tell you whether an image or video is fake. Use the source and reverse search instead.`,
        `When unsure, don't share it. Not sharing has no downside.`,
      ],
      privacy: `Low risk. Be careful about uploading private photos to detection tools you don't know.`,
      tryIt: `The next time something shocking crosses your feed, run a reverse image search before reacting.`,
      sources: [
        { label: 'Google: Search with an image (Google Lens)', url: 'https://support.google.com/websearch/answer/1325808' },
      ],
      goDeeper: { href: '/concepts/evaluation', label: 'How to judge AI outputs: evaluation' },
    },
    {
      slug: 'if-you-get-scammed',
      title: 'What to do if you think you\'ve been scammed',
      win: `You'll know the first steps to take in the first hour, and where to report it.`,
      minutes: 8,
      youNeed: ['Nothing yet. Save this page for when you need it.'],
      why:
        `Scams happen to careful people. Acting quickly can stop more money leaving, and reporting helps authorities spot patterns. Being embarrassed is normal; it's not a reason to wait.`,
      steps: [
        { title: 'Stop contact', body: `Hang up, stop replying, and don't send anything else, even if they promise a refund.` },
        { title: 'Call your bank or card company', body: `Use the number on the back of your card. Ask them to stop or reverse payments and watch your account.` },
        { title: 'Secure your accounts', body: `If you shared a password or code, change it from the real site, turn on two-step verification, and sign out of other devices.` },
        { title: 'Report it', body: `In the US, report to the FTC at ReportFraud.ftc.gov. For internet crimes, also report to the FBI at ic3.gov. Report gift card scams to the card company too.` },
        { title: 'Tell someone you trust', body: `Scammers often come back with "recovery" offers. Having someone else know helps you avoid a second scam.` },
      ],
      prompts: [
        {
          label: 'Help me make a plan (calm)',
          text: `I think I've been scammed. Here's what happened: [describe, without account numbers or passwords]. Help me make a calm, step-by-step plan for the next hour: who to call first, what to say, and what to report where. Keep it short.`,
        },
        {
          label: 'Write down what happened',
          text: `Help me write a clear timeline of what happened for my bank and a police or FTC report: [details]. Include dates, amounts, how they contacted me and what I sent.`,
        },
      ],
      example: {
        setup: `Carl paid $500 in gift cards to someone pretending to be from his utility company.`,
        input: `I just paid $500 in gift cards to a scammer pretending to be the electric company. What do I do right now?`,
        output:
          `I'm sorry. This happens to a lot of people. Right now:\n1. Stop all contact with the caller.\n2. Call the gift card company's number (on the back of the card or their website) right away. Tell them the cards were used in a scam and ask if any money can be frozen. Keep the cards and receipts.\n3. Report it to the FTC at ReportFraud.ftc.gov.\n4. Call your electric company on the number on your bill to confirm your account is fine.\n5. Watch out for anyone who calls offering to "recover" your money. That's often a second scam.`,
        verdict: 'good',
        review: [
          `Calm, ordered and specific to gift cards. Calling the card company quickly is the step most likely to save money.`,
          `Check the official reporting sites yourself (ReportFraud.ftc.gov and ic3.gov) rather than trusting any link in a search result.`,
        ],
      },
      checkWork: [
        `Use official websites and phone numbers you find yourself. Scammers advertise fake "recovery" services.`,
        `No legitimate agency will ask you to pay to get your money back.`,
      ],
      privacy: `Never paste passwords, PINs or full account numbers into an AI chat, even while sorting out a scam.`,
      tryIt: `Save ReportFraud.ftc.gov and your bank's fraud number in your phone now.`,
      sources: [
        { label: 'FTC: ReportFraud.ftc.gov', url: 'https://reportfraud.ftc.gov/' },
        { label: 'FBI: Internet Crime Complaint Center', url: 'https://www.ic3.gov/' },
      ],
      goDeeper: { href: '/concepts/security', label: 'How AI is misused, and defended: security' },
    },
  ],
};
