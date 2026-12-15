/**
 * Beginner-friendly explanations for every concept on the map.
 *
 *   plain    – one sentence, no jargon. Shown under the concept name.
 *   analogy  – an everyday comparison that makes the idea stick.
 *   example  – what this looks like in a tool people already use.
 *   lesson   – slug of the Deep Dive that serves as the full lesson (optional).
 *   advancedLesson – a more technical Deep Dive, used instead of `lesson` in the
 *                    builder-level paths (optional).
 *   whyPlain / mistakesPlain – jargon-free "Why it matters" and "Common mistakes",
 *                    shown in the Beginner path (optional).
 */
export interface PlainEnglish {
  plain: string;
  analogy: string;
  example: string;
  lesson?: string;
  advancedLesson?: string;
  whyPlain?: string;
  mistakesPlain?: string[];
}

export const PLAIN_ENGLISH: Record<string, PlainEnglish> = {
  // ── FOUNDATION ──────────────────────────────────────────
  llms: {
    plain: 'An LLM is the AI model behind ChatGPT, Claude and Gemini. It reads text and writes text back.',
    analogy: 'Think of a very well-read autocomplete. It has seen so much writing that it can finish almost any sentence, and that turns out to be enough to answer questions, draft emails and write code.',
    example: 'When you ask ChatGPT to summarize a report, an LLM is writing the summary one word-piece at a time.',
    lesson: 'what-is-an-llm',
    whyPlain: 'Almost every AI tool you use has one of these models inside it. Once you know it writes by predicting text, both what it does well and where it slips up make more sense, and you can judge when to trust an answer and when to check it.',
    mistakesPlain: [
      'Believing an answer because it sounds confident. The model sounds just as sure when it is wrong.',
      'Asking about your own company or about recent news without pasting in the details. The model has never seen them.',
      'Using it like a search engine for exact facts such as figures, dates and citations. Those are the details it most often makes up.',
      'Sending out its first draft without reading it carefully.',
    ],
  },
  tokens: {
    plain: 'Tokens are the small pieces of text a model reads and writes. A word can be one token or several.',
    analogy: 'Like syllables for a computer. "Unbelievable" might be split into "un", "believ" and "able".',
    example: 'AI services charge by the token, and a chat limit like "200K tokens" is a token count, not a word count.',
    lesson: 'what-are-tokens',
    whyPlain: 'Tokens are how AI is measured and billed. Limits on how much you can paste in, how long an answer can be and what a service costs are all counted in tokens, so knowing roughly what one is helps you read a price list or a usage limit.',
    mistakesPlain: [
      'Assuming one token is one word. In English, 100 tokens is about 75 words.',
      'Forgetting that the answer counts too. You pay for what the model writes as well as what it reads.',
      'Pasting in far more text than the question needs, then being surprised by the cost or the limit.',
      'Comparing AI prices without checking that both are quoted per million tokens.',
    ],
  },
  'context-windows': {
    plain: 'The context window is how much text a model can look at in one go: your question, the conversation so far and any documents you pasted in.',
    analogy: 'It\'s the model\'s desk. It can see everything on the desk. Anything that falls off, it has no memory of.',
    example: 'When a long chat starts "forgetting" what you said at the start, the early messages have slid off the desk.',
    lesson: 'what-is-a-context-window',
    whyPlain: 'This limit explains a lot of odd AI behavior: why a long chat loses track of what you said earlier, and why you cannot paste in an entire library. Knowing it is there helps you decide what to include and when to start a fresh conversation.',
    mistakesPlain: [
      'Carrying on one very long chat and expecting it to remember the beginning.',
      'Pasting in everything you have, when only a few pages are relevant.',
      'Assuming that more text always means a better answer. Past a point, the important part gets lost.',
      'Not repeating key instructions after a long back-and-forth.',
    ],
  },
  embeddings: {
    plain: 'An embedding turns a piece of text into a list of numbers so a computer can tell which texts mean similar things.',
    analogy: 'Like giving every document a spot on a map, so documents about the same topic sit close together even when they use different words.',
    example: 'Searching your help center for "can\'t log in" and finding the article titled "Reset your password" works because of embeddings.',
    lesson: 'what-are-embeddings',
    whyPlain: 'Embeddings are what let a computer search by meaning as well as by exact words. That is how an assistant finds the right help article or policy even when your question is phrased differently from the document.',
    mistakesPlain: [
      'Expecting search-by-meaning to find exact codes, such as part numbers or invoice IDs. Plain keyword search is better for those.',
      'Forgetting to refresh the system after documents change, so it keeps finding the old versions.',
      'Filing whole long documents as a single item, so the search cannot point to the passage that matters.',
      'Assuming a "close match" is always a correct match. Similar wording can still be about a different thing.',
    ],
  },
  'prompt-engineering': {
    plain: 'Prompt engineering is writing instructions for an AI clearly enough that you get the answer you need, every time.',
    analogy: 'Like briefing a smart new hire. A clear brief with an example gets you much closer to what you wanted.',
    example: 'Adding "answer in three bullet points and say when you are unsure" to a request is prompt engineering.',
    lesson: 'what-is-prompt-engineering',
    advancedLesson: 'prompt-engineering-that-holds-up-in-production',
    whyPlain: 'How you ask changes what you get. A clear request with background and an example often improves an answer more than switching to a newer or more expensive AI tool, and it is a skill anyone can pick up in an afternoon.',
    mistakesPlain: [
      'Asking a one-line question and expecting the model to guess the audience, length and tone.',
      'Leaving out the document or data you want it to work from.',
      'Not saying what the answer should look like, such as "three bullets" or "a table".',
      'Giving up after the first reply when a short follow-up ("shorter", "less formal") would fix it.',
    ],
  },
  'context-engineering': {
    plain: 'Context engineering is choosing what an AI gets to see at each step of a job: the instructions, the right documents and tools, and a tidy summary of what has happened so far.',
    analogy: 'Like packing a briefing folder for a colleague before a meeting. Too little and they are guessing. Too much and the one page that matters is buried.',
    example: 'When a long chat is "compacted" or summarized so the assistant can keep going, that is context engineering happening behind the scenes.',
    lesson: 'context-engineering-for-agents',
  },

  // ── KNOWLEDGE ───────────────────────────────────────────
  'vector-databases': {
    plain: 'A vector database stores embeddings and finds the ones closest to a question, fast.',
    analogy: 'Like a library that shelves books by topic, so the librarian can grab the five most relevant in seconds.',
    example: 'A support chatbot uses one to pull the right help articles from thousands before it answers.',
    lesson: 'vector-dbs-vs-knowledge-graphs',
  },
  'knowledge-graphs': {
    plain: 'A knowledge graph stores facts as things and the links between them, like "Product A is sold in Texas".',
    analogy: 'Like a family tree, except the boxes can be customers, products or rules, and the lines say how they relate.',
    example: 'Asking "which of our products are affected by the new Texas rule?" is a question a knowledge graph answers well.',
    lesson: 'vector-dbs-vs-knowledge-graphs',
  },
  rag: {
    plain: 'RAG means looking up the right information first, then having the AI answer using it.',
    analogy: 'Like handing someone the relevant pages of the manual before you ask them a question.',
    example: 'A company assistant that answers HR questions from the actual employee handbook, and links to the page, is using RAG.',
    lesson: 'what-is-rag',
    whyPlain: 'On its own, a model only knows what it was trained on. Looking things up first is how an assistant can answer from your handbook, your contracts or last week\'s numbers, and show you where each answer came from.',
    mistakesPlain: [
      'Assuming the assistant has read everything. It only sees the few passages that were looked up for your question.',
      'Trusting an answer without opening the source it points to.',
      'Blaming the AI model when the real problem is that the wrong passage, or an out-of-date one, was retrieved.',
      'Loading in messy or outdated documents and expecting clean, current answers.',
    ],
  },
  chunking: {
    plain: 'Chunking is cutting long documents into smaller passages so the AI can find and use just the part it needs.',
    analogy: 'Like adding section tabs to a thick binder. You flip straight to the right section instead of reading the whole thing.',
    example: 'A 60-page policy gets split into sections so a question about travel expenses retrieves only the travel section.',
    lesson: 'what-is-chunking',
    advancedLesson: 'chunking-strategies-for-rag',
    whyPlain: 'An assistant can only answer from the passages it is handed. If documents are cut in awkward places, it gets half a rule or the wrong section, and the answer comes out wrong or incomplete even when the AI model is very good.',
    mistakesPlain: [
      'Cutting pieces too big, so the useful sentence is buried in pages of unrelated text.',
      'Cutting pieces too small, so a sentence loses the heading or paragraph that explained it.',
      'Cutting at a fixed length that splits sentences and tables in half.',
      'Ignoring the document\'s own headings and sections, which are the natural places to cut.',
    ],
  },
  metadata: {
    plain: 'Metadata is the labels attached to each piece of content, like date, author, department or region.',
    analogy: 'Like the label on a file folder, which tells you what\'s inside and how current it is before you open it.',
    example: 'Filtering to "only policies effective this year" stops the AI from quoting last year\'s rules.',
  },
  search: {
    plain: 'Search is how an AI system finds the passages it needs, using keywords, meaning, or both.',
    analogy: 'Like a researcher who checks both the index at the back of a book for exact words and the table of contents for topics.',
    example: 'Finding a part number like "AX-4410" needs keyword search; finding "how do I return something" needs meaning-based search.',
  },

  // ── INTELLIGENCE ────────────────────────────────────────
  'tool-calling': {
    plain: 'Tool calling lets an AI use other software, for example to look up an order or check a calendar.',
    analogy: 'Like an assistant with a phone who knows which department to call and what to ask.',
    example: 'When an assistant checks the live weather or your order status before answering, it is calling a tool.',
    lesson: 'how-tool-calling-works',
  },
  mcp: {
    plain: 'MCP (Model Context Protocol) is a standard way to plug AI assistants into apps and data, so each connection is built once and works everywhere.',
    analogy: 'USB for AI. Before USB every device needed its own cable; MCP gives AI tools one common plug.',
    example: 'Connecting Claude to Google Drive, Slack or your CRM through a "connector" usually runs on MCP.',
    lesson: 'what-is-mcp',
  },
  'agent-skills': {
    plain: 'A skill is a saved set of instructions, sometimes with small scripts, that an AI agent pulls out only when a task needs it.',
    analogy: 'Like a shelf of how-to binders. The assistant reads the labels on the spines and opens a binder only when the job matches.',
    example: 'An assistant that follows your team\'s exact steps for writing release notes, without being told each time, is probably using a skill.',
    lesson: 'agent-skills-and-reusable-instructions',
  },
  'coding-agents': {
    plain: 'A coding agent is an AI that works on software the way a developer does: it reads the code, makes changes, runs the tests and tries again.',
    analogy: 'Like handing a job to a capable contractor who has the keys to one workshop. You say what done looks like, and you inspect the work before it ships.',
    example: 'Assigning a bug to an AI tool and getting back a pull request to review is a coding agent at work.',
    lesson: 'ai-coding-agents-and-how-teams-use-them',
  },
  agents: {
    plain: 'An agent is an AI that works through a task step by step, deciding what to do next and using tools along the way.',
    analogy: 'Asking a chatbot something is like asking a colleague a question. Using an agent is like sending them on an errand.',
    example: '"Find three flights under $400, compare them and draft an email to my manager" is a job for an agent.',
    lesson: 'what-are-ai-agents',
  },
  'multi-agent-systems': {
    plain: 'A multi-agent system splits a big job across several AI agents, each with its own role.',
    analogy: 'Like a small team where a researcher, a writer and a reviewer each hand work to the next.',
    example: 'One agent gathers sources, another drafts a report, a third checks the facts before it reaches you.',
  },
  'computer-use': {
    plain: 'Computer use lets an AI operate software the way a person does: it looks at the screen, clicks, types and scrolls.',
    analogy: 'Like a temp who can only work through the same screens you use. They can do almost anything you can, but more slowly, and they will follow a misleading sign if they see one.',
    example: 'An AI that fills in a form on a website for you, step by step, while you watch, is using a computer.',
    lesson: 'computer-use-and-browser-agents',
  },
  memory: {
    plain: 'Memory lets an AI keep useful information between conversations instead of starting from zero each time.',
    analogy: 'Like a good assistant\'s notebook, where they jot down what matters from each conversation.',
    example: 'An assistant that remembers your preferred report format next week is using memory.',
    lesson: 'how-ai-agents-remember-memory-patterns',
  },
  planning: {
    plain: 'Planning is how an agent breaks a goal into steps and decides the order to do them in.',
    analogy: 'Like writing a to-do list before a project, then adjusting it when something unexpected comes up.',
    example: 'Asked to "prepare for Monday\'s board meeting", an agent first lists what to gather, then gathers it.',
  },

  // ── PRODUCTION ──────────────────────────────────────────
  evaluation: {
    plain: 'Evaluation is testing an AI system against real questions with known answers, so you know how often it is right.',
    analogy: 'Like a driving test: you check the AI can handle real roads before you hand over the keys.',
    example: 'Running 200 real customer questions through a support bot and scoring how many answers were correct.',
    lesson: 'how-to-evaluate-ai-systems',
  },
  'agent-evaluation': {
    plain: 'Agent evaluation is checking whether an AI agent actually got the job done, several times over, instead of taking its word for it.',
    analogy: 'Like checking a new hire\'s work by looking at the finished job and the receipts. You don\'t just ask them how it went, and you look at more than one day.',
    example: 'Giving an agent the same refund request ten times in a test system and counting how often the right refund really appears.',
    lesson: 'evaluating-ai-agents',
  },
  guardrails: {
    plain: 'Guardrails are the checks that keep an AI on task and stop harmful, off-topic or private information getting out.',
    analogy: 'Like the bumpers in a bowling lane, which keep the ball out of the gutter while it still rolls on its own.',
    example: 'A banking assistant that refuses to share another customer\'s balance, however the question is phrased.',
    lesson: 'guardrails-keeping-ai-systems-safe-and-on-task',
  },
  apis: {
    plain: 'An API is how one piece of software asks another for something. It is how apps talk to AI models and to each other.',
    analogy: 'Like a restaurant waiter: you order from the menu, and the waiter brings back what the kitchen made.',
    example: 'Your company\'s app sending a question to Claude or GPT and getting the answer back is an API call.',
  },
  orchestration: {
    plain: 'Orchestration is the logic that runs an AI workflow: which step happens when, what happens if one fails, and when a person signs off.',
    analogy: 'Like the conductor of an orchestra, who decides when each section comes in.',
    example: 'Read the invoice, check it against the PO, flag mismatches for a person, then post it: orchestration runs that sequence.',
  },
  'long-running-agents': {
    plain: 'A long-running agent keeps working on a job for hours in the background, saves its place as it goes, and stops to ask a person before anything important.',
    analogy: 'Like a night shift with a logbook. Each shift reads what the last one wrote, does its part, writes down where things stand, and leaves the big decisions for the manager in the morning.',
    example: 'Asking an assistant for a deep research report, closing the tab, and getting a notification when it is ready.',
    lesson: 'long-running-and-background-agents',
  },
  monitoring: {
    plain: 'Monitoring is watching an AI system after launch: how it is used, what it costs, and where it goes wrong.',
    analogy: 'Like the gauges on a car dashboard, which you keep an eye on for the whole trip.',
    example: 'A weekly report showing which questions the bot got wrong and how much each answer cost.',
  },
  'cost-and-latency': {
    plain: 'Cost and latency budgeting is deciding in advance how much money and time an AI agent may spend on one task, and what it should do when it runs out.',
    analogy: 'Like giving a contractor a spending limit and a deadline for a job, plus instructions to stop and call you if either is about to be exceeded.',
    example: 'An assistant that stops after a set number of steps and says "here is what I found so far" is working inside a budget.',
    lesson: 'cost-and-latency-budgets-for-agents',
  },
  security: {
    plain: 'Security is making sure an AI system only sees and does what it should, and can\'t be tricked into more.',
    analogy: 'Like giving a contractor a key to the one room they\'re working in, and logging when they come and go.',
    example: 'An AI agent that can read invoices but needs a person\'s approval before it pays one.',
  },
  'agent-sandboxing': {
    plain: 'Sandboxing and permissions are the limits around an AI agent: which files it can touch, which websites it can reach, and which actions need your OK first.',
    analogy: 'Like a workshop with a locked door and a sign-out sheet. The contractor can work freely inside, can\'t wander into the rest of the building, and has to ask before taking anything out.',
    example: 'When an AI coding tool asks "Allow this command?" before running something, that is its permission model at work.',
    lesson: 'agent-sandboxing-and-permissions',
  },
  deployment: {
    plain: 'Deployment is getting an AI system out of testing and into the hands of real users, safely.',
    analogy: 'Like a soft opening for a restaurant: a small crowd first, then wider once the kinks are worked out.',
    example: 'Releasing a new assistant to one team for two weeks before the whole company gets it.',
  },
};

/** Paths written for people building AI systems; these get the technical Deep Dive where one exists. */
const TECHNICAL_PATH_IDS = new Set(['builder', 'architect', 'domain-builder']);

/** The Deep Dive that serves as the full lesson for a concept, given the path it was opened from. */
export function lessonSlugFor(conceptId: string, pathId?: string | null): string | undefined {
  const entry = PLAIN_ENGLISH[conceptId];
  if (!entry) return undefined;
  if (pathId && TECHNICAL_PATH_IDS.has(pathId) && entry.advancedLesson) return entry.advancedLesson;
  return entry.lesson;
}

/** Whether a path should show the jargon-free versions of "Why it matters" and "Common mistakes". */
export function usesPlainWording(pathId?: string | null): boolean {
  return pathId === 'beginner';
}
