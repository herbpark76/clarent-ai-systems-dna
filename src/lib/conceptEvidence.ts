// Which concept-map ideas a Signal Desk story actually shows.
//
// A story only belongs on a concept page ("Latest from Signal Desk") if its
// own text mentions the idea. Tags used to be filled in from the story's
// system layer when nothing matched (every Data & Context story became "rag"),
// which put unrelated stories on lesson pages.
//
// The block between the markers is copied word for word into
// supabase/functions/process-newsletter/index.ts (Deno can't import from src).
// conceptEvidence.test.ts fails if the two copies differ.

// <concept-evidence>
const CONCEPT_EVIDENCE: Array<{ id: string; patterns: RegExp }> = [
  { id: 'llms', patterns: /\b(llms?|(large )?language models?|foundation models?|frontier models?|open[- ]weights?|open[- ]source models?|reasoning models?|model (release|family|weights|launch)|fine[- ]?tun\w+|new (ai )?models?|ai models?|(releases?|launch(es|ed)?|unveils?|ships?|debuts?) [\w.,' -]{0,60}\bmodels?)\b/i },
  { id: 'tokens', patterns: /\b(tokens?|tokeni[sz]\w+)\b/i },
  { id: 'context-windows', patterns: /\b(context (windows?|length|limits?)|long[- ]context|\d+[km][- ]token)\b/i },
  { id: 'embeddings', patterns: /\bembeddings?\b/i },
  { id: 'prompt-engineering', patterns: /\b(prompts?|prompting|few[- ]shot|chain[- ]of[- ]thought)\b/i },
  { id: 'context-engineering', patterns: /\b(context engineering|context files?|about me file|claude\.md|agents\.md|(project|custom) instructions)\b/i },
  { id: 'vector-databases', patterns: /\b(vector (db|databases?|stores?|search|index\w*)|pinecone|weaviate|qdrant|pgvector)\b/i },
  { id: 'knowledge-graphs', patterns: /\b(knowledge graphs?|graphrag|neo4j|ontolog\w+)\b/i },
  { id: 'rag', patterns: /\b(rag|retrieval|retriev(e|es|ed|ing)|grounded in|grounding|knowledge bases?|searchable (archive|library|index)|cit(es|ed|ing) (its |the |their )?sources|(answers?|answering|questions?) (from|about|over|across) (your|its|their|the|a|his|her|our|my) (own |company |internal |uploaded )?(documents?|docs|files?|notes|data|handbook|pdfs?|records|transcripts?))\b/i },
  { id: 'chunking', patterns: /\bchunk(s|ed|ing)?\b/i },
  { id: 'metadata', patterns: /\bmetadata\b/i },
  { id: 'search', patterns: /\b((web|ai|semantic|hybrid|enterprise|vector) search|search (engines?|index\w*|results|rankings?|mode)|bm25|rerank\w*|deep research)\b/i },
  { id: 'tool-calling', patterns: /\b(tool[- ]?(calls?|calling|use)|function call\w*|connectors?|integrat(es?|ed|ions?)|plug-?ins?|(uses?|using|calls?|calling) (external |its |their )?tools)\b/i },
  { id: 'mcp', patterns: /\b(mcp|model context protocol)\b/i },
  { id: 'agent-skills', patterns: /\b((agent|claude|reusable|custom) skills?|skill packs?|skill\.md)\b/i },
  { id: 'coding-agents', patterns: /\b(coding (agents?|assistants?)|claude code|codex|vibe[- ]cod\w+|pull requests?)\b/i },
  { id: 'agents', patterns: /\b(agents?|agentic)\b/i },
  { id: 'multi-agent-systems', patterns: /\b(multi[- ]?agents?|sub-?agents?|agent teams?|teams? of (ai )?agents|agent swarms?)\b/i },
  { id: 'computer-use', patterns: /\b(computer use|browser agents?|(controls?|operates?|drives?) (the|your|a) (browser|computer|desktop|screen))\b/i },
  { id: 'memory', patterns: /\b(memory|memories|remembers?)\b/i },
  { id: 'planning', patterns: /\b(plan(ning)? mode|plans? (and|then) (execut\w+|acts?)|task decomposition|multi[- ]step (plans?|reasoning|tasks?)|breaks? [\w ]{0,30} into (steps|subtasks|smaller tasks))\b/i },
  { id: 'evaluation', patterns: /\b(evals?|evaluat\w+|benchmark\w*|leaderboards?|accuracy|scor(es|ed) \d|test(s|ed|ing) (the |each |which |whether |ai |a |several |six |five |four |three |two )?(models?|tools?|assistants?|answers?|outputs?))\b/i },
  { id: 'agent-evaluation', patterns: /\b(agent (evals?|evaluations?|benchmarks?)|time horizons?|swe-bench|os-?world)\b/i },
  { id: 'guardrails', patterns: /\b(guardrails?|content (filters?|moderation)|safety (filters?|classifiers?|measures|rules|checks|layers?|systems?)|refus(es|ed|als?|ing)|jailbreak\w*|safeguards?)\b/i },
  { id: 'apis', patterns: /\b(apis?|sdks?|endpoints?|developer platform)\b/i },
  { id: 'orchestration', patterns: /\b(orchestrat\w+|pipelines?|langgraph|n8n|zapier|automations?|automated workflows?|workflow automation|scheduled (tasks?|workflows?|runs?))\b/i },
  { id: 'long-running-agents', patterns: /\b(long[- ]running|background agents?|(runs?|works?|working) (for|over) (hours|days)|overnight)\b/i },
  { id: 'monitoring', patterns: /\b(monitor(s|ed|ing)?|observab\w+|telemetry|tracing|audit (logs?|trails?)|usage (logs?|dashboards?))\b/i },
  { id: 'cost-and-latency', patterns: /\b(latency|per million tokens|inference costs?|token costs?|usage limits?|cheaper models?)\b/i },
  { id: 'security', patterns: /\b(security|cyber\w*|prompt injection|data (leaks?|breach\w*)|breach(es|ed)?|hack(s|ed|ers?|ing)?|vulnerabilit\w+|malware|ransomware|phishing|scams?|fraud\w*|deepfakes?|adversar\w+|exploit(s|ed|ing)?|passwords?|encrypt\w+)\b/i },
  { id: 'agent-sandboxing', patterns: /\b(sandbox\w*|permission (modes?|prompts?|settings?)|approval (modes?|prompts?|steps?)|least privilege)\b/i },
  { id: 'deployment', patterns: /\b(deploy(s|ed|ing|ments?)?|self[- ]host\w*|on[- ]prem\w*|on[- ]device|(runs?|running) (locally|offline|on (a|one|your) (laptop|workstation|phone))|data cent(er|re)s?|inference (chips?|servers?|capacity|providers?)|kubernetes|docker|serverless)\b/i },
];

type ConceptText = {
  title?: string | null;
  summary?: string | null;
  why_it_matters?: string | null;
  how_its_built?: string | null;
  tags?: string[] | null;
};

/** Concept ids whose idea the story's own text mentions, in concept-map order. */
function conceptsWithEvidence(entry: ConceptText): string[] {
  const haystack = [entry.title, entry.summary, entry.why_it_matters, entry.how_its_built, (entry.tags || []).join(' ')]
    .filter(Boolean)
    .join(' ');
  return CONCEPT_EVIDENCE.filter(({ patterns }) => patterns.test(haystack)).map(({ id }) => id);
}

/**
 * Final tags for a story, at most three. `suggested` is the model's pick (or
 * the tags already stored): only those the text backs up are kept, so an empty
 * pick stays empty. With no pick at all (null), the first concepts the text
 * mentions. Never a guess from the story's system layer.
 */
function supportedConcepts(entry: ConceptText, suggested?: readonly unknown[] | null): string[] {
  const evidence = conceptsWithEvidence(entry);
  if (!Array.isArray(suggested)) return evidence.slice(0, 3);
  const wanted = suggested.map((c) => String(c).toLowerCase().trim());
  return [...new Set(wanted)].filter((id) => evidence.includes(id)).slice(0, 3);
}
// </concept-evidence>

export { CONCEPT_EVIDENCE, conceptsWithEvidence, supportedConcepts };
export type { ConceptText };
