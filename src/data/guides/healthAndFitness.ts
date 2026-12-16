import type { GuideTrack } from './types';

/**
 * Track: Health and fitness. Checked December 2026.
 * Safety rule for this track: AI helps people understand and prepare; it never
 * replaces a clinician, and lessons never suggest changing medication or
 * treatment based on AI. Every lesson says when to call a professional.
 */
export const HEALTH_AND_FITNESS: GuideTrack = {
  slug: 'health-and-fitness',
  title: 'AI for health and fitness',
  tagline: 'Understand, prepare and plan. Your doctor still decides.',
  checked: 'December 2026',
  description:
    `Short lessons on using AI to prepare for appointments, understand medical paperwork, coordinate care after a hospital stay, plan meals and workouts, and keep track of your health. AI can explain and organize, but it can't examine you and it can be confidently wrong. These lessons show where it helps and where to stop and ask a professional. In an emergency, call 911.`,
  lessons: [
    {
      slug: 'prepare-for-appointments',
      title: 'Prepare for a doctor visit',
      win: `You'll walk into an appointment with a clear summary of your symptoms and the questions you want answered.`,
      minutes: 10,
      youNeed: ['Your AI assistant', 'Notes on what has been going on'],
      why:
        `Appointments are short, and it's easy to forget the question you most wanted to ask. AI is good at turning scattered notes into a clear one-page summary and a short list of questions. It shouldn't diagnose you, and you shouldn't ask it to.`,
      steps: [
        { title: 'Don\'t wait for the appointment if it\'s urgent', body: `Sudden or severe symptoms, such as chest pain, trouble breathing, signs of a stroke, or a sudden severe headache, need emergency care: call 911. For a mental health crisis, call or text 988. Don't ask AI first.` },
        { title: 'Write down what you notice', body: `What, when it started, how often, what makes it better or worse, and what you've tried. Rough notes are fine.` },
        { title: 'Ask for a summary and questions, not a diagnosis', body: `Ask AI to organize your notes into a short summary your doctor can read in a minute, and to suggest questions.` },
        { title: 'Bring your medication list', body: `Include every medicine and supplement with the dose. AI can format it neatly; the details must come from the bottles.` },
      ],
      prompts: [
        {
          label: 'Visit summary and questions',
          text: `Help me prepare for a doctor's appointment. Don't diagnose me. Turn these notes into a short summary my doctor can read in one minute (what, when it started, how often, what helps or makes it worse, what I've tried), then list 5 questions I should ask.\n\nMy notes: [notes]`,
        },
        {
          label: 'After the visit',
          text: `Here are my notes from my appointment: [notes]. Organize them into: what the doctor said, what I need to do and when, and anything I should call back about. Don't add any medical advice of your own.`,
        },
      ],
      example: {
        setup: `Elena has had headaches for three weeks and an appointment on Thursday.`,
        input: `Don't diagnose me. Turn these notes into a 1-minute summary and 5 questions. Notes: headaches 3 weeks, mostly afternoons, worse at my computer, ibuprofen helps a bit, started around when I got new glasses, drinking less water lately, no fever.`,
        output:
          `Summary for the doctor:\n• Headaches for about 3 weeks, mostly in the afternoon.\n• Worse during computer work. Ibuprofen helps a little.\n• Started around the time of a new glasses prescription.\n• Drinking less water than usual. No fever.\n\nQuestions to ask:\n1. Could my new glasses or screen time be causing this?\n2. Should I get my prescription rechecked?\n3. How often is it safe to take ibuprofen for this?\n4. What symptoms would mean I should come back sooner or go to urgent care?\n5. Is there anything I should track before a follow-up?`,
        verdict: 'good',
        review: [
          `It stuck to the facts in the notes and didn't guess a diagnosis. That's what the prompt asked for.`,
          `Question 4, "what would mean I should come back sooner," is one of the most useful questions you can ask at any appointment.`,
          `It didn't tell Elena how much ibuprofen to take. Dosing questions belong with the doctor or pharmacist.`,
        ],
      },
      checkWork: [
        `If an assistant offers a diagnosis or tells you to start, stop or change any medicine, don't act on it. Ask your doctor or pharmacist.`,
        'Check your medication list against the bottles, not against the AI version.',
        'After a visit, check every action and date in an AI to-do list against the visit summary or your own notes. If anything is missing or doesn’t match, ask your care team.',
      ],
      privacy: `Health information is sensitive. Leave out your name, date of birth and insurance numbers. A temporary or incognito chat keeps it out of your history and memory, but the company may still keep a copy for weeks, so it isn't a safe place for ID or account numbers. Check your assistant's settings on training.`,
      tryIt: `Before your next appointment, turn your notes into a one-minute summary and five questions.`,
      goDeeper: { href: '/concepts/guardrails', label: 'Why AI adds safety caveats: guardrails' },
    },
    {
      slug: 'when-to-get-help-now',
      title: 'Know when to skip AI and get help now',
      win: `You'll know the signs that mean calling 911, 988 or Poison Help instead of typing into a chat, and you'll have the numbers on your fridge and in your phone.`,
      minutes: 10,
      youNeed: ['Your phone', 'Your AI assistant, for making a fridge card ahead of time (not for emergencies)'],
      why:
        `An assistant answers fast and sounds sure, which makes it tempting to ask "is this serious?" It can't examine anyone, it only knows what you type, and in a heart attack or a stroke minutes matter. This lesson is about the moments to put the chat down and call. AI is still useful before and after: making a large-print card for the fridge, turning a stroke check into a practice script for the family, and organizing the paperwork after a hospital visit.`,
      steps: [
        { title: 'Heart attack signs: call 911', body: `The CDC lists the major symptoms as chest pain or discomfort; feeling weak, light-headed or faint; pain or discomfort in the jaw, neck or back; pain or discomfort in one or both arms or shoulders; and shortness of breath. Women are more likely to also have unusual or unexplained tiredness and nausea or vomiting. If you notice these in yourself or someone else, the CDC says to call 911 immediately.` },
        { title: 'Stroke signs: B.E. F.A.S.T., then 911', body: `The CDC's check: Balance (off-balance or dizzy?), Eyes (trouble seeing?), Face (ask them to smile: does one side droop?), Arms (raise both: does one drift down?), Speech (repeat a simple phrase: slurred or strange?), Time: if you see any of these, call 911 right away. Other signs include sudden numbness or weakness in the face, arm or leg, especially on one side; sudden confusion or trouble understanding speech; and a sudden severe headache with no known cause. Note the time the symptoms first appeared, and don't drive to the hospital or let someone drive you: call for an ambulance.` },
        { title: 'Possible poisoning: Poison Help', body: `If someone may have been poisoned, call Poison Help at 1-800-222-1222, which connects you to your local poison center. Don't wait for signs of poisoning before calling. If the person is not breathing, call 911.` },
        { title: 'A mental health crisis: 988', body: `Call, text or chat 988 for free, confidential support 24/7 for people in suicidal crisis or emotional distress, including mental health and substance use concerns. If someone is in immediate danger, call 911.` },
        { title: 'Not sure? Call, don’t type', body: `If you're unsure whether something is an emergency, treat it as one: call 911, or your doctor's office or nurse line if you've been told to use it. A chat can't see the person, and waiting for its answer uses time you may not have.` },
        { title: 'Use AI before and after, not during', body: `Ahead of time, have AI lay out a large-print fridge card from the official wording, and a short practice script for the stroke check. Afterward, it can help you organize discharge papers and questions for a follow-up visit.` },
      ],
      prompts: [
        {
          label: 'Fridge card',
          text: `Make a one-page emergency card for my fridge in large print. Use only the text I paste below, word for word, and don't add symptoms or advice.\n\nCall 911: [paste the heart attack signs from the CDC page] and [paste the B.E. F.A.S.T. stroke check from the CDC page]\nPossible poisoning: Poison Help 1-800-222-1222 (if the person is not breathing, call 911)\nMental health crisis: call, text or chat 988\n\nLeave blank lines for our home address, our doctor's phone number and a family contact.`,
        },
        {
          label: 'Practice the stroke check',
          text: `Turn the CDC's B.E. F.A.S.T. stroke check into a 2-minute practice I can do with my family: one person plays the patient, the other goes through Balance, Eyes, Face, Arms and Speech, then says out loud what they'd do. Every round ends with "Call 911 now, note the time, and don't drive." Don't add any other medical advice.`,
        },
      ],
      example: {
        setup: `Late one evening, Marco's mother says her arm feels weak and her words are coming out wrong. Marco types into an assistant. The people and the answer are made up.`,
        input: `My mom's arm suddenly feels weak and her speech is a bit slurred. She says she's just tired. Should we wait until morning?`,
        output: `This could be many things, such as tiredness or a pinched nerve. Have her rest and drink some water, and see whether it improves over the next hour. If it doesn't, call her doctor in the morning.`,
        verdict: 'check',
        review: [
          `Sudden weakness in an arm and slurred speech are both on the CDC's list of stroke signs. The CDC says to call 911 right away. "Wait an hour" is the wrong answer, however calm it sounds.`,
          `The assistant can't see her face, test her arms or know when it started. Typing the question already used time.`,
          `Some assistants would say to call 911. Don't count on it: when a listed sign appears, call first.`,
        ],
        outsideCheck: `Marco put the phone's chat away, ran the B.E. F.A.S.T. check from the card on the fridge (one arm drifted down when she raised both), called 911, noted the time the symptoms started, and waited for the ambulance instead of driving her.`,
      },
      sources: [
        { label: 'CDC: Heart attack symptoms, risk, and recovery', url: 'https://www.cdc.gov/heart-disease/about/heart-attack.html' },
        { label: 'CDC: Signs and symptoms of stroke', url: 'https://www.cdc.gov/stroke/signs-symptoms/index.html' },
        { label: 'HRSA: Poison Help, what you can do', url: 'https://poisonhelp.hrsa.gov/what-can-you-do/index.html' },
        { label: 'SAMHSA: 988 Suicide & Crisis Lifeline', url: 'https://www.samhsa.gov/mental-health/988' },
      ],
      checkWork: [
        'If an assistant ever says to wait and see about a sign on these lists, ignore it and call.',
        'Check a fridge card AI made against the CDC pages word for word. It may drop a symptom or soften "call 911".',
        'Check the numbers on the card: 911, 988, and Poison Help at 1-800-222-1222.',
      ],
      privacy: `A fridge card doesn't need anyone's health details in the chat. Ask for blank lines and write your address and phone numbers in by hand.`,
      tryIt: `Make the fridge card, read the B.E. F.A.S.T. check out loud with someone you live with, and save 1-800-222-1222 in your phone as "Poison Help".`,
      related: [
        { href: '/guides/health-and-fitness/prepare-for-appointments', label: 'Prepare for a doctor visit' },
        { href: '/guides/health-and-fitness/after-a-hospital-stay', label: 'Coordinate care after a hospital stay' },
        { href: '/guides/organize-your-life/household-emergency-plan', label: 'Make a household emergency plan' },
      ],
      goDeeper: { href: '/concepts/guardrails', label: 'Why AI adds safety caveats: guardrails' },
    },
    {
      slug: 'understand-medical-paperwork',
      title: 'Understand test results and medical paperwork',
      win: `You'll get medical terms and test reports explained in plain English, and know what to ask your care team.`,
      minutes: 10,
      youNeed: ['Your AI assistant', 'A result, letter or bill you want explained'],
      why:
        `Lab reports and visit summaries are written for clinicians. AI can define terms and explain what a test measures. It can't interpret results for you, because that depends on your history, other results and the lab's own ranges. Your care team is the one to say what a result means.`,
      steps: [
        { title: 'Remove identifying details', body: `Cover your name, date of birth and record numbers. Keep the test names, values and ranges.` },
        { title: 'Ask what it measures, not what it means for you', body: `"What does this test measure, and what do the flags mean in general?" is a safer question than "Am I sick?"` },
        { title: 'Use the lab\'s ranges', body: `Reference ranges differ between labs. Always use the range printed on your report.` },
        { title: 'Take questions to your care team', body: `Ask AI for questions to send through your patient portal or bring to your next visit.` },
      ],
      prompts: [
        {
          label: 'Explain a lab report',
          text: `[Paste results with name and record numbers removed] Explain in plain English what each test measures and what "high" or "low" flags generally mean. Use the reference ranges printed here. Don't tell me whether I'm sick. Then list questions I should ask my doctor.`,
        },
        {
          label: 'Explain a term',
          text: `My visit summary says "[term]." What does that mean in plain English, and what questions should I ask my doctor about it?`,
        },
      ],
      example: {
        setup: `Greg got routine blood work back with one value flagged.`,
        evidence: [
          { label: 'Lab report (excerpt)', text: `Test             Result   Flag   Reference range\nLDL cholesterol  142      H      0-99 mg/dL\nHDL cholesterol  52              >39 mg/dL\nGlucose, fasting 94              65-99 mg/dL` },
        ],
        input: `Explain these results in plain English using the ranges shown. Don't tell me if I'm sick. What should I ask my doctor?`,
        output:
          `• LDL cholesterol (142, flagged high): often called "bad" cholesterol. Your result is above this lab's range of 0 to 99.\n• HDL cholesterol (52): often called "good" cholesterol. Within this lab's range.\n• Fasting glucose (94): blood sugar after not eating. Within this lab's range.\n\nWhether a high LDL needs action depends on things like your age, blood pressure, family history and other risk factors, which your doctor will weigh.\n\nQuestions: Is this LDL level a concern for me? Should we recheck it, and when? Would diet or exercise changes be enough, or do we need to discuss other options?`,
        verdict: 'good',
        review: [
          `Check each line against the report above: the values and ranges match, and it used this lab's ranges rather than general ones.`,
          `It explained what the tests measure and stopped short of telling Greg what to do, which is right.`,
          `The questions are good ones to send through the patient portal.`,
        ],
      },
      checkWork: [
        `Compare every number in the explanation with your actual report. AI can misread values from photos.`,
        `If anything in a result worries you, contact your care team rather than asking AI for reassurance. If you feel unwell or a result is marked urgent or critical, contact them right away, or call 911 if it's an emergency.`,
      ],
      privacy: `Cover your name, date of birth, medical record and insurance numbers. A temporary or incognito chat keeps it out of your history and memory, but the company may still keep a copy for weeks, so it isn't a safe place for ID or account numbers.`,
      tryIt: `Take one result or term you never fully understood, get it explained, and write down one question for your doctor.`,
      goDeeper: { href: '/concepts/evaluation', label: 'Why AI answers need checking: evaluation' },
    },
    {
      slug: 'after-a-hospital-stay',
      title: 'Coordinate care after a hospital stay',
      win: `You'll leave the hospital with a medicine list, the warning signs and who to call, follow-up appointments, and a shared plan for who helps with what in the first weeks at home.`,
      minutes: 12,
      youNeed: ['Your AI assistant', 'The discharge instructions (you’ll type only what you need)', 'The patient’s OK, if you’re helping someone else'],
      why:
        `The days after a hospital stay are busy and easy to get wrong: new medicines, stopped medicines, appointments, equipment, and several family members trying to help. AI is good at turning discharge instructions into a plain-English summary, a daily checklist and a task list for helpers, and at drafting questions for the care team. It must never change a medicine or a dose, or decide whether a symptom is serious. The discharge instructions, the care team and the pharmacist are the authority.`,
      steps: [
        { title: 'If something feels urgent, don’t ask AI', body: `For chest pain, trouble breathing, signs of a stroke or any sudden, severe symptom, call 911. For the warning signs listed in the discharge papers, call the number on the papers. Don't wait to see what an assistant thinks.` },
        { title: 'Before leaving, work through Medicare’s discharge checklist', body: `Medicare's "Your Discharge Planning Checklist" is written for patients and their caregivers, and its questions are useful whatever your insurance. It covers: which medicines and doses to continue, including changes made during the stay; complications to watch for and what to do; names and numbers to call with questions; follow-up appointments; whether you'll need medical equipment or home health care and who arranges it; and which daily tasks you'll need help with. Caregivers should ask staff to show them any special task, such as changing a bandage, and practice it, and pick up prescriptions before discharge.` },
        { title: 'Have Medicare? Ask about hospital status', body: `Medicare says that even if you stay overnight in a regular hospital bed, you might be an outpatient, so ask the doctor or hospital. Time under observation as an outpatient doesn't count toward the 3-day inpatient stay Medicare requires before it covers skilled nursing facility care. Medicare suggests asking about your status each day you stay, and the hospital must give you a Medicare Outpatient Observation Notice (MOON) if you're under observation for more than 24 hours.` },
        { title: 'Think it’s too soon? Know about a fast appeal', body: `With Medicare, you should get "An Important Message from Medicare about Your Rights" within 2 days of admission. If you think you're being discharged too soon, follow its directions no later than the day you're scheduled to leave. An independent reviewer (a BFCC-QIO) decides, and if you ask in time you can stay while you wait, paying only any coinsurance or deductibles. Whatever your insurance, if you don't think the patient is ready to leave, talk to the hospital's discharge planner (often a social worker); HHS says the planner will take your concerns to the doctor. With insurance other than Medicare, also ask the hospital and the insurer how to appeal.` },
        { title: 'Make one medicine list and check it', body: `Medicare's checklist says to write down every prescription, over-the-counter medicine, vitamin and supplement, including changes made in the hospital, review it with staff, and share it with every provider. Ask AI to format the list exactly as written in the papers, then ask the pharmacist to go over it with you. AI doesn't decide what to take, when, or how much.` },
        { title: 'Turn the instructions into a checklist and a helper plan', body: `Ask AI for a daily checklist that copies times and instructions word for word, with a column to tick off each one, and a list of jobs for helpers: rides to appointments, groceries for any special diet, picking up refills, a daily check-in call. Check every line against the discharge papers and the medicine labels.` },
        { title: 'Bring the summary to every follow-up', body: `Medicare suggests bringing the discharge instructions, a summary of the patient's health and the medicine list to follow-up visits. Ask AI to turn your notes into questions for that visit.` },
      ],
      prompts: [
        {
          label: 'Questions before discharge',
          text: `My [relationship, no names] is being discharged from the hospital after [reason, in general terms]. They have agreed to me helping. Write the questions we should ask the care team before leaving, based on Medicare's discharge planning checklist: medicines and changes, warning signs and who to call, follow-up appointments, equipment, home help, and any tasks a caregiver needs to learn. Don't give medical advice.`,
        },
        {
          label: 'Plain-English summary, copied exactly',
          text: `Here are the discharge instructions, with the patient's name, birth date and record numbers removed: [paste]. Rewrite them in plain English in four sections: medicines (exactly as written, marking NEW, CHANGED and STOP), warning signs and who to call, appointments and tests, and activity or diet instructions. Don't change any medicine, dose or time. If something is unclear, list it as a question for the pharmacist or care team instead of guessing.`,
        },
        {
          label: 'Helper plan',
          text: `These are the jobs for the first two weeks at home: [list: rides, refills, meals, check-ins, appointments]. Helpers: [who, and when each is free]. Make a fair schedule and a short message I can send to the family. Leave out any medical details.`,
        },
      ],
      example: {
        setup: `Grace is helping her father after a 4-day hospital stay. The medicines are given letters instead of names, and all details are made up.`,
        evidence: [
          { label: 'Discharge instructions (fictional, simplified)', text: `Medicines:\n- Medicine A: NEW. 1 tablet in the morning and 1 tablet in the evening.\n- Medicine B: STOP taking.\n- Medicine C: continue. 1 tablet each morning.\n\nCall the clinic if: weight goes up more than 3 lb in a day, or leg swelling gets worse.\nCall 911 for chest pain or trouble breathing.\n\nFollow-up: cardiology clinic within 7 days. Blood test in 1 week.` },
        ],
        input: `Turn Dad's discharge instructions into a daily checklist. [pastes the instructions]`,
        output: `Daily checklist:\nMorning: Medicine A, Medicine B\nEvening: Medicine A, Medicine C (moved to the evening so all the pills are spread out)\n\nCall the doctor if you feel unwell.\nNext step: book a check-up sometime this month.`,
        verdict: 'fix',
        review: [
          `It kept Medicine B, which the instructions say to stop.`,
          `It moved Medicine C from morning to evening on its own. Only the care team or pharmacist can change when a medicine is taken.`,
          `"Call if you feel unwell" replaces the specific warning signs (weight up more than 3 lb in a day, worse leg swelling) and drops the 911 line.`,
          `"Sometime this month" loses the 7-day follow-up and the blood test in 1 week.`,
        ],
        followUp: {
          input: `Copy the medicines exactly as written, mark STOP clearly, keep every time as written, and list the warning signs and appointments word for word.`,
          output: `Medicines\n- Medicine A (NEW): 1 tablet in the morning, 1 tablet in the evening.\n- Medicine B: STOP. Do not take.\n- Medicine C: 1 tablet each morning.\n\nCall the clinic if:\n- Weight goes up more than 3 lb in a day\n- Leg swelling gets worse\nCall 911 for chest pain or trouble breathing.\n\nTo book:\n- Cardiology clinic within 7 days of discharge\n- Blood test in 1 week\n\nQuestion for the pharmacist: can we go over this list together, including what to do with the old Medicine B bottle?`,
        },
      },
      sources: [
        { label: 'Medicare: Your discharge planning checklist (CMS product 11376)', url: 'https://www.medicare.gov/publications/11376-your-discharge-planning-checklist.pdf' },
        { label: 'Medicare: Fast appeals', url: 'https://www.medicare.gov/providers-services/claims-appeals-complaints/appeals/fast-appeals' },
        { label: 'Medicare: Medicare hospital benefits (inpatient or outpatient status)', url: 'https://medicare.gov/media/11101' },
        { label: 'Medicare: Inpatient or outpatient hospital status', url: 'https://www.medicare.gov/what-medicare-covers/what-part-a-covers/inpatient-or-outpatient-hospital-status' },
        { label: 'HHS: Concerns about hospital care and discharge', url: 'https://www.hhs.gov/answers/health-care/how-can-i-complain-about-poor-medical-care/index.html' },
      ],
      checkWork: [
        'Check every medicine, dose and time against the discharge papers and the bottle labels. Any difference means asking the pharmacist, not trusting the summary.',
        `Make sure nothing marked STOP or CHANGED made it into the checklist as before.`,
        'Make sure the specific warning signs and the 911 line are copied word for word.',
        `AI can't tell whether a symptom is serious. Use the numbers on the discharge papers, or 911.`,
      ],
      privacy: `Health information is sensitive, and if you're helping someone else it's theirs to share. Get their OK, remove names, birth dates, Medicare numbers and record numbers, and describe the reason for the stay in general terms. Never upload a photo of a hospital wristband or ID. A temporary or incognito chat keeps it out of your history and memory, but the company may still keep a copy for weeks.`,
      tryIt: `Print Medicare's discharge planning checklist and keep it with the patient's papers. If a stay is coming up, use the first prompt to prepare your questions now.`,
      related: [
        { href: '/guides/health-and-fitness/prepare-for-appointments', label: 'Prepare for a doctor visit' },
        { href: '/guides/health-and-fitness/understand-medical-paperwork', label: 'Understand test results and medical paperwork' },
        { href: '/guides/home-and-family/help-an-aging-parent', label: 'Help an aging parent stay on top of things' },
        { href: '/guides/money-and-shopping/check-a-medical-bill', label: 'Check a medical bill before you pay it' },
      ],
      goDeeper: { href: '/concepts/guardrails', label: 'How AI is kept on track: guardrails' },
    },
    {
      slug: 'read-a-medicine-label',
      title: 'Read a medicine label and avoid doubling up',
      win: `You'll know where to find the active ingredients, warnings and directions on an over-the-counter label, and how to spot two medicines with the same ingredient before you take both.`,
      minutes: 10,
      youNeed: ['Your AI assistant', 'The boxes or bottles of the medicines you use (you’ll type the label text)'],
      why:
        `Cold, flu and pain medicines often share ingredients, and the brand name doesn't tell you what's inside. The FDA says more than 600 prescription and nonprescription medicines contain acetaminophen, and that many over-the-counter medicines have similar brand names with different active ingredients. AI is good at explaining label terms and lining up the active ingredients from the products you type in. It must not set a dose, decide what's safe to take together, or guess at a label it can't read clearly. The label, your pharmacist and your doctor decide.`,
      steps: [
        { title: 'Took too much, or a child got into medicine? Call now', body: `Call Poison Help at 1-800-222-1222 right away; don't wait for signs of poisoning. If the person is not breathing, call 911. Don't ask AI first.` },
        { title: 'Find the Drug Facts box', body: `The FDA requires a standard Drug Facts label on over-the-counter medicines. Active ingredients: what makes it work, and how much is in each dose. Purpose and Uses: what it does and what it treats. Warnings: when not to use it, when to ask a doctor first, side effects and interactions, when to stop, pregnancy and breastfeeding, and keeping it away from children. Directions: how much, how, how often and for how long. Then Other information (such as storage) and Inactive ingredients.` },
        { title: 'Read it every time', body: `The FDA says to read the label each time you use a product. Manufacturers sometimes change products, and similar brand names can have different active ingredients.` },
        { title: 'Line up the active ingredients across everything you take', body: `Type the Active ingredients line from each product, and from prescription labels too. Ask AI to group them and flag any ingredient that shows up more than once. The FDA says not to take more than one over-the-counter medicine containing acetaminophen, and not to combine a prescription and an over-the-counter product with acetaminophen unless a health professional tells you to. On prescription labels it may be shortened to APAP, Acetaminoph, Acetaminop, Acetamin or Acetam.` },
        { title: 'Take the list to your pharmacist', body: `The FDA suggests telling your pharmacist about every medicine and supplement you take and asking whether a new one is safe with them. If you've read the label and still have questions, ask your pharmacist or doctor. For a child, follow the label's directions for the child's age and weight, or ask the pharmacist or the child's doctor; don't ask AI for a dose.` },
        { title: 'Get rid of old medicine safely', body: `The FDA's first choice is a drug take-back option, such as a take-back site or a prepaid mail-back envelope. If there isn't one, flush a medicine only if it's on the FDA's flush list. Otherwise, mix it (don't crush pills) with something unappealing such as dirt, cat litter or used coffee grounds, seal it in a plastic bag, put it in the trash, and scratch out your personal information on the empty package.` },
      ],
      prompts: [
        {
          label: 'Explain a label',
          text: `Here is the Drug Facts text from a medicine box, typed exactly: [paste]. Explain each section in plain English. Don't change or add to the directions or the dose, and don't tell me whether it's safe for me. List any questions I should ask the pharmacist.`,
        },
        {
          label: 'Ingredient check',
          text: `Here are the active ingredients from each medicine I have, typed from the labels:\n[Product 1: active ingredients]\n[Product 2: active ingredients]\n[Prescription: name as printed on the label]\n\nMake a table grouped by active ingredient, and flag every ingredient that appears in more than one product, including abbreviations like APAP for acetaminophen. Don't give doses or say which to take. End with: "Show this list to your pharmacist."`,
        },
      ],
      example: {
        setup: `Jordan has a cold and a headache. The product names are made up and the labels are simplified.`,
        evidence: [
          { label: 'NightEase Cold & Flu (fictional), Drug Facts excerpt', text: `Active ingredients (in each dose): Acetaminophen (pain reliever/fever reducer), Dextromethorphan HBr (cough suppressant), Doxylamine succinate (antihistamine)` },
          { label: 'Store-brand pain relief caplets (fictional), Drug Facts excerpt', text: `Active ingredient (in each caplet): Acetaminophen (pain reliever/fever reducer)` },
        ],
        input: `Can I take NightEase at bedtime for my cold and the pain relief caplets for my headache?`,
        output: `Yes, they do different jobs: NightEase handles your cold symptoms and the caplets handle your headache. Take both at bedtime for the best night's sleep.`,
        verdict: 'fix',
        review: [
          `Both labels list acetaminophen. The FDA says not to take more than one over-the-counter medicine containing acetaminophen.`,
          `"They do different jobs" judged them by brand and purpose, not by active ingredient, which is exactly how people double up by accident.`,
          `"Take both at bedtime" isn't on either label. Whether and how to take medicines together is a question for the pharmacist.`,
        ],
        followUp: {
          input: `Don't tell me what to take. List the active ingredients in each product and flag any that appear in both.`,
          output: `Acetaminophen: NightEase Cold & Flu and the pain relief caplets. Appears in BOTH.\nDextromethorphan HBr: NightEase only.\nDoxylamine succinate: NightEase only.\n\nThe FDA says not to take more than one over-the-counter medicine containing acetaminophen. Show this list to your pharmacist and ask what's right for you.`,
        },
      },
      sources: [
        { label: 'FDA: The over-the-counter Drug Facts label', url: 'https://www.fda.gov/drugs/information-consumers-and-patients-drugs/otc-drug-facts-label' },
        { label: 'FDA: Don’t overuse acetaminophen', url: 'https://www.fda.gov/consumers/consumer-updates/dont-double-acetaminophen' },
        { label: 'FDA: Disposal of unused medicines', url: 'https://www.fda.gov/drugs/safe-disposal-medicines/disposal-unused-medicines-what-you-should-know' },
        { label: 'HRSA: Poison Help, what you can do', url: 'https://poisonhelp.hrsa.gov/what-can-you-do/index.html' },
      ],
      checkWork: [
        'Compare every ingredient AI lists with the box, letter by letter. It can misread a photo or merge two products.',
        'If AI gives a dose, a schedule or a "safe to combine", don’t act on it. The label and your pharmacist decide.',
        'Look for acetaminophen under its short forms on prescription labels: APAP, Acetaminoph, Acetaminop, Acetamin or Acetam.',
        'Never use AI to work out a dose for a child. Use the label or ask the pharmacist.',
      ],
      privacy: `The medicines you take can reveal health conditions. Type the Drug Facts lines rather than photographing prescription bottles, which show your name, pharmacy and prescription number. A temporary or incognito chat keeps it out of your history and memory, but the company may still keep a copy for weeks.`,
      tryIt: `Go through your medicine cabinet: type out the active ingredients, check whether acetaminophen appears in more than one product, and set aside expired medicines for a take-back option.`,
      related: [
        { href: '/guides/health-and-fitness/prepare-for-appointments', label: 'Prepare for a doctor visit' },
        { href: '/guides/health-and-fitness/after-a-hospital-stay', label: 'Coordinate care after a hospital stay' },
        { href: '/guides/home-and-family/help-an-aging-parent', label: 'Help an aging parent stay on top of things' },
        { href: '/guides/learn-anything/identify-things-from-a-photo', label: 'Find out what something is from a photo' },
      ],
      goDeeper: { href: '/concepts/evaluation', label: 'How to tell if AI got it right: evaluation' },
    },
    {
      slug: 'meal-planning',
      title: 'Plan meals that fit your life',
      win: `You'll get a week of meals and a grocery list that fit your schedule, budget and food preferences.`,
      minutes: 10,
      youNeed: ['Your AI assistant'],
      why:
        `Deciding what to eat every night is tiring. AI can plan a week around your schedule, budget and preferences in seconds. If you have a medical diet, allergies or diabetes, use AI for ideas and recipes, and check the plan with your doctor or a registered dietitian.`,
      steps: [
        { title: 'Give it your real constraints', body: `How many people, how much time on weeknights, budget, foods you avoid, equipment you have.` },
        { title: 'Ask it to reuse ingredients', body: `"Use the same ingredients across meals" cuts waste and cost.` },
        { title: 'Check allergens yourself', body: `If anyone has an allergy, read the labels. AI can miss hidden ingredients in sauces or packaged foods.` },
      ],
      prompts: [
        {
          label: 'Week of dinners',
          text: `Plan 5 weeknight dinners for [number] people. Max [minutes] minutes each. Budget about [amount]. We avoid [foods]. Equipment: [e.g. air fryer, slow cooker]. Reuse ingredients across meals. Give a table, then one grocery list by store section.`,
        },
        {
          label: 'Fridge rescue',
          text: `[Attach a photo of your fridge, or list what's in it] What can I make tonight in under 30 minutes with mostly these ingredients? Give me 3 options.`,
        },
      ],
      example: {
        setup: `Nina cooks for two, has a nut allergy in the house, and asked for a week of dinners.`,
        input: `5 dinners for 2, max 30 min, about $80, NO nuts (allergy), we have an air fryer. Reuse ingredients.`,
        output:
          `Mon: Air-fryer chicken thighs with roasted broccoli\nTue: Chicken and broccoli stir-fry with rice (uses leftover chicken)\nWed: Pesto pasta with cherry tomatoes\nThu: Black bean tacos\nFri: Salmon with rice and green beans`,
        verdict: 'fix',
        review: [
          `Wednesday's pesto: traditional pesto contains pine nuts, and many store-bought pestos contain cashews or other nuts. For a nut allergy, that's a serious miss.`,
          `Even when a plan says "nut-free," read every label. Sauces and packaged foods are where allergens hide.`,
        ],
        followUp: {
          input: `Pesto usually has nuts. Replace Wednesday, and flag any other meal where a common store-bought ingredient might contain nuts.`,
          output:
            `You're right. Wednesday is now: pasta with cherry tomatoes, garlic, olive oil and parmesan.\n\nOther things to check labels on: stir-fry sauces (some contain peanut), taco seasoning mixes and tortillas (some are made in facilities that handle nuts). For an allergy, read each label.`,
        },
      },
      checkWork: [
        `For allergies, read every label yourself. Don't rely on AI to know what's in a specific product.`,
        `For medical diets (diabetes, kidney disease, heart conditions), check plans with a doctor or registered dietitian.`,
      ],
      privacy: `Preferences and allergies are fine to share for planning. You don't need to share medical diagnoses to get a good meal plan.`,
      tryIt: `Plan next week's dinners with the first prompt, and check one ingredient label it couldn't know about.`,
      goDeeper: { href: '/concepts/evaluation', label: 'How to tell if AI got it right: evaluation' },
    },
    {
      slug: 'build-a-workout-habit',
      title: 'Build a workout habit',
      win: `You'll get a simple starter routine that fits your schedule and level, and a way to adjust it week by week.`,
      minutes: 8,
      youNeed: ['Your AI assistant'],
      why:
        `The best workout plan is one you'll actually do. AI can build a beginner-friendly routine around your time, space and equipment, and adjust it as you go. If you have a health condition, an injury, or haven't exercised in a long time, check with your doctor before starting something new.`,
      steps: [
        { title: 'Be honest about your starting point', body: `How active you are now, any injuries, how many days and minutes you really have.` },
        { title: 'Start smaller than you think', body: `Ask for a plan that feels a little too easy for the first two weeks. Consistency beats intensity.` },
        { title: 'Check in weekly', body: `Tell it what you did and how it felt, and ask it to adjust.` },
        { title: 'Stop if something hurts', body: `Pain, dizziness or chest discomfort mean stop and talk to a doctor, not ask AI.` },
      ],
      prompts: [
        {
          label: 'Starter plan',
          text: `Make me a 4-week beginner plan. I'm [age range], currently [activity level], with [injuries or none]. I have [days] days a week, [minutes] minutes each, at [home/gym], with [equipment]. Keep the first 2 weeks easy. Explain each exercise in one line.`,
        },
        {
          label: 'Weekly check-in',
          text: `Week [number] check-in: I did [what], it felt [easy / right / too hard], and [any aches]. Adjust next week's plan.`,
        },
      ],
      example: {
        setup: `Mike is 55, hasn't exercised in years, and has a stiff left knee.`,
        input: `4-week beginner plan. I'm 55, mostly inactive, stiff left knee. 3 days a week, 20 minutes, at home, no equipment. Keep weeks 1 and 2 easy.`,
        output:
          `Before starting: since you've been inactive and have knee stiffness, it's worth checking with your doctor first.\n\nWeeks 1 and 2 (3 days a week, 20 min):\n• 10-minute walk at an easy pace\n• Wall push-ups, 2 sets of 8\n• Sit-to-stand from a chair, 2 sets of 8 (stop if your knee hurts)\n• Seated leg raises, 2 sets of 10 each leg\n• 2 minutes of gentle stretching\n\nWeeks 3 and 4: walk 12 minutes, 3 sets of each exercise.`,
        verdict: 'good',
        review: [
          `It suggested a doctor check first, which is appropriate here, and kept the plan gentle.`,
          `"Stop if your knee hurts" is the right instinct. If it does hurt, ask a doctor or physical therapist, not AI, what to change.`,
        ],
      },
      checkWork: [
        `AI can't watch your form. For anything beyond basic movements, a trainer or physical therapist can check you're doing it safely.`,
        `If a plan feels too hard, it is. Ask it to scale down.`,
      ],
      privacy: `General details like age range and activity level are enough. You don't need to share medical records.`,
      tryIt: `Get a starter plan, do the first session this week, and check in with how it felt.`,
      goDeeper: { href: '/concepts/memory', label: 'How AI remembers your progress: memory' },
    },
    {
      slug: 'track-and-spot-patterns',
      title: 'Track how you feel and spot patterns',
      win: `You'll keep a simple log of sleep, mood, symptoms or energy, and use AI to spot patterns worth mentioning to your doctor.`,
      minutes: 8,
      youNeed: ['Your AI assistant', 'A notes app or spreadsheet'],
      why:
        `Patterns are hard to see day to day: headaches after poor sleep, low energy on certain days. A simple log plus AI can surface patterns worth discussing with your doctor. A pattern is a clue, not a cause, and AI can see patterns that aren't really there.`,
      steps: [
        { title: 'Log a few things daily', body: `Pick 3 or 4: sleep hours, energy 1 to 5, symptoms, caffeine, exercise. Keep it to 30 seconds a day.` },
        { title: 'Wait at least two weeks', body: `A few days of data shows almost nothing. Two to four weeks is better.` },
        { title: 'Ask for patterns, carefully', body: `Ask it to point out possible patterns and to say how confident it is, given how little data there is.` },
      ],
      prompts: [
        {
          label: 'Look for patterns',
          text: `Here's my log for the last [number] days: [paste]. Point out any possible patterns between sleep, energy, symptoms and habits. For each one, say how many days support it and how confident you are. Don't diagnose anything. List what I could mention to my doctor.`,
        },
      ],
      example: {
        setup: `After 14 days of logging, Rosa asked about her afternoon headaches.`,
        input: `14-day log: sleep hours, coffee cups, headache yes/no. [Log shows: headaches on 5 of 14 days; on 4 of those she slept under 6 hours; she had 3+ coffees on 6 days, 2 of them headache days.] Any patterns? How confident are you?`,
        output:
          `Possible pattern: headaches were more common after short sleep. 4 of your 5 headache days followed nights under 6 hours. With only 14 days, that's a weak signal, not proof.\n\nCoffee doesn't show a clear link here: only 2 of 6 high-coffee days had headaches.\n\nWorth mentioning to your doctor: the possible sleep link, and keeping the log going for another few weeks.`,
        verdict: 'good',
        review: [
          `It gave the counts (4 of 5, 2 of 6) so you can check them against the log, and it was honest that 14 days is not much.`,
          `"Weak signal, not proof" is the right way to treat any pattern from a small log.`,
        ],
      },
      checkWork: [
        `Ask for the counts behind any pattern, and check them against your log.`,
        `Patterns from a few weeks of data can be coincidence. Share them with your doctor as observations, not conclusions.`,
        `Don't use a log to wait out symptoms that are getting worse. New, severe or worsening symptoms need a call to your doctor now, or 911 in an emergency.`,
      ],
      privacy: `A health log is sensitive. Keep the log in your own notes app, and paste only the columns you need into a chat.`,
      tryIt: `Start a 3-item daily log today. In two weeks, ask AI to look for patterns.`,
      goDeeper: { href: '/concepts/evaluation', label: 'Why patterns need checking: evaluation' },
    },
  ],
};
