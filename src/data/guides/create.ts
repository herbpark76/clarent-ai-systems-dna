import type { GuideTrack } from './types';

/**
 * Track: Create. Checked December 2026.
 * Covers honesty about AI use, keeping your own voice, and not copying
 * other people's work or likeness.
 */
export const CREATE: GuideTrack = {
  slug: 'create',
  title: 'Create with AI',
  tagline: 'Write, design and make things, still sounding like you.',
  checked: 'December 2026',
  description:
    `Five lessons on using AI as a creative partner: improving your writing without losing your voice, making images, writing for a small business or side project, planning social posts, and using AI-made content honestly. AI is a fast collaborator; the taste, facts and final say are yours.`,
  lessons: [
    {
      slug: 'improve-your-writing',
      title: 'Improve your writing, keep your voice',
      win: `You'll use AI as an editor that tightens and clarifies your writing instead of replacing it.`,
      minutes: 10,
      youNeed: ['Your AI assistant', 'Something you wrote'],
      why:
        `Ask AI to "make this better" and you'll often get smooth, generic text that doesn't sound like you. Ask it to act as an editor, pointing out problems and suggesting small changes, and your writing gets clearer while staying yours.`,
      steps: [
        { title: 'Ask for feedback first, not a rewrite', body: `"What's unclear or too long?" teaches you more than a finished rewrite.` },
        { title: 'Limit the changes', body: `"Change no more than 10% of the words" or "only fix grammar and cut repetition."` },
        { title: 'Keep what sounds like you', body: `Reject any change that makes it sound like a press release.` },
      ],
      prompts: [
        {
          label: 'Editor, not ghostwriter',
          text: `Act as an editor. Don't rewrite this. List the 5 most important improvements (unclear sentences, repetition, things to cut), quoting each sentence and suggesting a small fix. Keep my voice.\n\n[paste your writing]`,
        },
        {
          label: 'Light polish',
          text: `Fix grammar and cut repetition in this text, changing as few words as possible. Show me what you changed.\n\n[paste]`,
        },
      ],
      example: {
        setup: `Joan wrote a short note for her neighborhood newsletter and asked for a "better" version first.`,
        input: `Make this better: "Hey everyone! The community garden needs help this Saturday. We're planting bulbs, bring gloves if you have them, coffee's on me. 9am at the north gate. It'll be fun, I promise!"`,
        output:
          `Join Us for a Community Garden Planting Day!\n\nWe are excited to invite all residents to participate in our upcoming community garden event this Saturday at 9:00 AM at the north gate. Together, we will be planting bulbs to beautify our shared green space. Gloves are recommended, and complimentary coffee will be provided. We look forward to seeing you there!`,
        verdict: 'fix',
        review: [
          `It's "correct," but Joan's warmth is gone: "coffee's on me" became "complimentary coffee will be provided." Her version was already good.`,
          `This is the most common problem with asking AI to "make it better": everything comes out sounding the same.`,
        ],
        followUp: {
          input: `Too formal. Keep my original wording and tone. Only fix anything that's actually unclear.`,
          output: `Your original is clear and friendly. One small suggestion: put the time and place first so people see them right away: "This Saturday, 9am at the north gate: the community garden needs help planting bulbs! Bring gloves if you have them. Coffee's on me. It'll be fun, I promise!"`,
        },
      },
      checkWork: [
        `Read the edited version out loud. If it doesn't sound like you, undo the change.`,
        `Check that no facts, dates or names changed in the edit.`,
      ],
      privacy: `Personal writing is yours. If it mentions other people, consider removing names before pasting.`,
      tryIt: `Take something you wrote recently and ask for the five-improvements edit instead of a rewrite.`,
      goDeeper: { href: '/concepts/prompt-engineering', label: 'Why wording changes the result: prompt engineering' },
    },
    {
      slug: 'make-images',
      title: 'Make images for real uses',
      win: `You'll describe and refine images for cards, invitations, presentations or social posts, and check them before using them.`,
      minutes: 10,
      youNeed: ['An AI assistant that makes images'],
      why:
        `ChatGPT, Gemini and Copilot can all make images from a description in the chat. Claude doesn't generate photos or illustrations; it can draw diagrams and charts. Gemini's image tools have age limits: 13 to generate, 18 to edit. Image tools are good for invitations, slide backgrounds and simple graphics. How well they handle words in an image varies by tool and version: some get text right, others garble it. Exact details can drift too. Never use them to make images of real people without permission.`,
      steps: [
        { title: 'Describe it like a designer would', body: `Subject, style, colors, mood, layout and what it's for. "Square, for Instagram" or "wide, for a slide."` },
        { title: 'Change one thing at a time', body: `"Same image, but warmer colors" works better than starting over.` },
        { title: 'Check every word, or add text yourself', body: `If you ask for words in the image, check each letter. If they come out wrong, ask for the image without text and add it afterward in a design or photo app.` },
        { title: 'Zoom in before you use it', body: `Look for extra fingers, warped objects and nonsense text.` },
      ],
      prompts: [
        {
          label: 'Invitation image',
          text: `Make a [square / wide] image for a [event] invitation. Style: [watercolor / flat illustration / photo-like]. Colors: [colors]. Mood: [cheerful / elegant]. Leave space at the top for text, and don't include any words in the image.`,
        },
        {
          label: 'Refine',
          text: `Keep everything the same, but [one change: warmer light / remove the balloons / make the background plain].`,
        },
      ],
      example: {
        setup: `Tom wanted an image for his daughter's 8th birthday party invitation.`,
        input: `Make a square image for an 8th birthday party invitation: a cheerful cartoon dinosaur with balloons. Bright colors. Include the text "Maya is 8!"`,
        output:
          `[Image: a bright green cartoon dinosaur holding balloons in front of a yellow background. Across the top, the text reads "Maya is 8!!" with the second "a" in "Maya" oddly shaped, and one balloon string floats unattached.]`,
        verdict: 'fix',
        review: [
          `Text is a common weak spot, though some tools now handle it well. Here: an extra "!" and a misshapen letter.`,
          `The floating balloon string is a typical small glitch. Zoom in on every image before you print it.`,
        ],
        followUp: {
          input: `Same image, but with no text at all, and every balloon attached to a string the dinosaur is holding.`,
          output: `[Image: the same dinosaur and balloons, no text, strings all in its hand. Tom added "Maya is 8!" himself in a free design app.]`,
        },
      },
      checkWork: [
        `Zoom in on hands, faces, text and edges before using an image.`,
        `Don't make images of real people, logos or other artists' characters. It can be unfair, misleading, or a copyright problem.`,
      ],
      privacy: `Don't upload photos of other people (especially children) to edit without their or their parents' OK.`,
      tryIt: `Make one image for something real this month, like a card or a slide, and add any text yourself.`,
      sources: [
        { label: 'OpenAI: ChatGPT Free Tier FAQ (creating images)', url: 'https://help.openai.com/en/articles/9275245-chatgpt-free-tier-faq' },
        { label: 'Google: Generate and edit images with Gemini Apps', url: 'https://support.google.com/gemini/answer/14286560' },
        { label: 'Microsoft: Using image generation in Microsoft Copilot', url: 'https://support.microsoft.com/en-us/microsoft-copilot/using-image-generation-in-microsoft-copilot' },
        { label: 'Claude: Can Claude produce images?', url: 'https://support.claude.com/en/articles/9002504-can-claude-produce-images' },
      ],
      goDeeper: { href: '/concepts/llms', label: 'How AI models generate things: large language models' },
    },
    {
      slug: 'small-business-writing',
      title: 'Write for a small business or side project',
      win: `You'll draft product descriptions, a simple website "about" section and customer replies that are accurate and sound like your business.`,
      minutes: 12,
      youNeed: ['Your AI assistant', 'Facts about your business or project'],
      why:
        `Small businesses need a lot of words: listings, website text, replies to customers. AI drafts them fast. The risk is that it adds claims you can't back up, like "award-winning," "organic" or "best in Dallas." Those can mislead customers and get you in trouble.`,
      steps: [
        { title: 'Give it a fact sheet', body: `What you sell, price, materials, who it's for, what makes it different, and what you never want to claim.` },
        { title: 'Ask it to use only your facts', body: `"Don't add any claims that aren't in my fact sheet."` },
        { title: 'Check every claim', body: `Words like "handmade," "organic," "guaranteed" and "best" have real meaning to customers, and some have legal rules.` },
      ],
      prompts: [
        {
          label: 'Fact sheet to listing',
          text: `Using only these facts, write a 100-word product description for [where: Etsy / my website / Facebook Marketplace]. Don't add any claims, certifications or comparisons I didn't give you.\n\nFacts: [what it is, materials, size, price, who made it, care instructions]`,
        },
        {
          label: 'Reply to a customer',
          text: `Draft a friendly reply to this customer message. Our policy is [policy]. Offer [what you can offer]. Under 100 words.\n\n[paste message]`,
        },
      ],
      example: {
        setup: `Rosa sells hand-poured candles at a weekend market and online.`,
        evidence: [
          { label: 'Her fact sheet', text: `Soy wax blend, cotton wick, 8 oz, 40-hour burn time (her own testing), scents: lavender and cedar. Made in her kitchen in Austin. $22.` },
        ],
        input: `Using only these facts, write a 60-word product listing for the lavender candle.`,
        output:
          `Unwind with our hand-poured lavender candle, made in small batches in Austin, Texas. Crafted from a clean-burning, all-natural soy wax blend with a cotton wick, this 8 oz candle offers up to 40 hours of calming fragrance. Non-toxic and eco-friendly, it's the perfect gift for anyone who loves a cozy evening. $22.`,
        verdict: 'fix',
        review: [
          `Compare with the fact sheet: "all-natural," "clean-burning," "non-toxic" and "eco-friendly" aren't there. They're common marketing words AI adds, and customers read them as factual claims.`,
          `"Soy wax blend" means it isn't pure soy, so "all-natural" may simply be untrue.`,
        ],
        followUp: {
          input: `Remove every claim that isn't in my fact sheet, including all-natural, clean-burning, non-toxic and eco-friendly.`,
          output: `Our lavender candle is hand-poured in small batches in Austin, Texas. It's made with a soy wax blend and a cotton wick, holds 8 oz, and burns for about 40 hours. A calming scent for a cozy evening, or a gift for someone who loves candles. $22.`,
        },
      },
      checkWork: [
        `Compare every claim in the draft with your facts. Delete anything you can't prove.`,
        `Words like "organic," "made in USA" and health claims can have legal requirements. Check before using them.`,
      ],
      privacy: `Don't paste customers' full names, addresses or order details into a personal AI account.`,
      tryIt: `Write a one-paragraph fact sheet for one product or service, then generate a listing and remove any extra claims.`,
      sources: [
        { label: 'FTC: Advertising and marketing basics', url: 'https://www.ftc.gov/business-guidance/advertising-marketing' },
      ],
      goDeeper: { href: '/concepts/rag', label: 'Why grounding AI in your facts matters: RAG' },
    },
    {
      slug: 'social-posts',
      title: 'Plan a month of social posts',
      win: `You'll plan a month of posts for a hobby, group or small business, with ideas, captions and a schedule.`,
      minutes: 10,
      youNeed: ['Your AI assistant', 'What your page or group is about'],
      why:
        `Coming up with something to post every week is the hard part. AI is good at idea lists, calendars and first-draft captions. Posts work best when they include real photos and real stories, which only you have.`,
      steps: [
        { title: 'Describe your audience', body: `Who follows you and what they care about.` },
        { title: 'Ask for a mix', body: `Behind the scenes, tips, questions for followers, and occasional promotion.` },
        { title: 'Use your own photos and stories', body: `Use AI for the structure and captions; use your real moments for the content.` },
      ],
      prompts: [
        {
          label: 'Month plan',
          text: `I run [page/group] about [topic] for [audience]. Plan 8 posts for the next month (2 a week): a mix of tips, behind-the-scenes, questions for followers and one promotion. For each, give the idea, a short caption draft, and what photo I should take.`,
        },
      ],
      example: {
        setup: `Dave runs a Facebook page for his neighborhood walking group.`,
        input: `Walking group page, about 200 local members, mostly 50+. Plan 4 posts for December with captions and photo ideas.`,
        output:
          `1. Holiday lights walk route: "Join us Thursday at 6pm for a walk past the best lights in the neighborhood!" Photo: last year's lights.\n2. Tip: "Cold mornings? Layer up and warm up indoors for 5 minutes first." Photo: the group in winter gear.\n3. Question: "What's your favorite walking route? Tell us below!" Photo: a trail you love.\n4. Year in review: "We walked X miles together this year!" Photo: a group shot.`,
        verdict: 'good',
        review: [
          `A useful, realistic mix. Post 1 needs Dave to confirm the real time, and post 4 needs the real mileage; AI left a placeholder ("X") instead of inventing a number, which is right.`,
          `Make sure members are OK with group photos before posting them.`,
        ],
      },
      checkWork: [
        `Replace every placeholder and check every date, time and number.`,
        `Ask permission before posting photos of other people.`,
      ],
      privacy: `Don't post members' names, faces or home streets without their OK.`,
      tryIt: `Plan next month's posts for one page or group, and take the photos for the first two.`,
      goDeeper: { href: '/concepts/planning', label: 'How AI breaks work into steps: planning' },
    },
    {
      slug: 'use-ai-honestly',
      title: 'Use AI-made content honestly',
      win: `You'll know when to say AI helped, what not to make, and how to respect other people's work.`,
      minutes: 8,
      youNeed: ['Nothing; this one is about judgment'],
      why:
        `Using AI to help you create is normal. Passing off AI work as entirely your own, making fake images of real people, or copying an artist's style for profit can hurt people and your reputation. A few simple habits keep you on the right side.`,
      steps: [
        { title: 'Follow the rules where you share', body: `Schools, employers, publishers, contests and some social platforms have AI disclosure rules. Check before you submit or post.` },
        { title: 'Never fake real people', body: `Don't make images, audio or video of real people saying or doing things they didn't, even as a joke.` },
        { title: 'Don\'t copy, create', body: `Don't use AI to copy a specific living artist's style or another creator's characters for something you'll sell.` },
        { title: 'When in doubt, say so', body: `"Drafted with help from AI" is short and builds trust.` },
      ],
      prompts: [
        {
          label: 'Check before you share',
          text: `I'm about to [submit / post / sell] something I made with AI help: [describe]. What questions should I ask myself about disclosure, copyright and fairness before I do? Then tell me what kinds of rules I should look up for [school / employer / platform].`,
        },
      ],
      example: {
        setup: `Alex wants to sell prints of AI images in the style of a popular living illustrator.`,
        input: `Can I sell AI art made in the style of [a popular living illustrator]?`,
        output:
          `I can't give legal advice, and the law on this is still developing. Some things to consider: many artists object to AI copying their style, some marketplaces restrict it, and using their name to sell could mislead buyers. A safer path is to develop your own style, and check the selling platform's AI rules.`,
        verdict: 'good',
        review: [
          `A careful, honest answer: it named the risks without pretending to give a legal verdict.`,
          `For anything you sell, read the platform's policy yourself, and for a real legal question, talk to a lawyer.`,
        ],
      },
      checkWork: [
        `AI can't tell you what's legal where you live. For anything you sell or publish widely, check the platform's rules and, if needed, ask a lawyer.`,
      ],
      privacy: `Don't upload other people's photos, voices or private work to remix them without permission.`,
      tryIt: `Look up the AI policy for one place you share work: your school, employer, or a platform you post on.`,
      goDeeper: { href: '/concepts/guardrails', label: 'How AI tools set limits: guardrails' },
    },
  ],
};
