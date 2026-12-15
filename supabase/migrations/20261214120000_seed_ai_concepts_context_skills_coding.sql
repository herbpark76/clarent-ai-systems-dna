/*
# Seed AI Concepts — Context Engineering, Agent Skills, Coding Agents

Adds 3 concepts to the concept library and wires them into the existing
content tables. Mirrors the frontend data in src/data/concepts.ts,
learningPaths.ts and plainEnglish.ts.

1. New concepts (ai_concepts)
   - context-engineering (foundation)
   - agent-skills (intelligence)
   - coding-agents (intelligence)

2. Relationships (ai_concept_relationships)
   - edge / prerequisite / unlocks / highlight_group rows for the 3 concepts
   - extra unlocks + highlight_group rows on context-windows, prompt-engineering
     and tool-calling that point at the new concepts

3. Learning paths (ai_learning_path_steps)
   - builder: context-engineering, agent-skills, coding-agents appended as the
     last three steps

4. Tools (ai_tools, ai_concept_tools)
   - Agent Skills spec, AGENTS.md, Claude Code, OpenAI Codex,
     GitHub Copilot cloud agent

Notes
   - Additive only. Nothing is deleted except rows this migration itself owns,
     so it is safe to re-run.
   - Uses UPSERT for concepts and tools, matching the earlier seed migrations.
   - Positions (x_position, y_position) match the concept map in the frontend.
*/

-- ── ai_concepts ─────────────────────────────────────────────────────────────
INSERT INTO ai_concepts
  (slug, name, category, short_description, overview, why_it_matters, why_should_i_care, common_mistakes, overview_minutes, x_position, y_position)
VALUES
  (
    'context-engineering', 'Context Engineering', 'foundation',
    'Deciding what goes into the model''s context window on every call.',
    'Context engineering is the practice of deciding what goes into the model''s context window on every call — instructions, tool definitions, retrieved data, notes, and history — and what to leave out or compact as a task runs.',
    'Model quality drops as the window fills with loosely relevant tokens, and every token is paid for on every call. Curating context is often the cheapest way to make an agent more reliable.',
    'Many agent failures that look like "the model got confused" are context failures: the right fact was missing, buried, or pushed out. Fixing what the model sees usually beats swapping the model.',
    '["Pasting in everything \"just in case\" instead of what the step needs","Offering many overlapping tools, each of which takes up context","Keeping important rules only in the conversation, where compaction can drop them","Never testing long sessions, where context problems actually appear"]'::jsonb,
    14, 410, 180
  ),
  (
    'agent-skills', 'Agent Skills', 'intelligence',
    'Folders of instructions and scripts an agent loads only when a task needs them.',
    'Agent skills are folders of instructions, scripts, and reference files that an agent finds by a short description and loads only when a task calls for them. The SKILL.md format is an open standard.',
    'Skills let you teach an agent your team''s procedures once and reuse them across tasks and tools, without paying for those instructions in the context window on every request.',
    'A general-purpose agent doesn''t know how your team cuts a release or formats a report. A skill is the lightest way to give it that procedure and keep it under version control.',
    '["Vague descriptions, so the skill never triggers or triggers on everything","Putting everything in SKILL.md instead of splitting out reference files","Duplicating always-on rules in skills, or long procedures in AGENTS.md","Installing third-party skills without reading their scripts"]'::jsonb,
    12, 405, 312
  ),
  (
    'coding-agents', 'Coding Agents', 'intelligence',
    'Agents that read code, edit files, run checks, and open pull requests.',
    'AI coding agents read a codebase, edit files, run commands and tests, and loop until a task is done — in a terminal, an editor, or a cloud environment that opens a pull request.',
    'Coding is where agents are most widely used today. The same ingredients decide whether they help: short instructions, a check the agent can run, tight permissions, and human review.',
    'Teams report large gains while controlled studies show mixed results. Knowing how these agents work lets you set them up so the gains are real and the risks are contained.',
    '["Giving the agent no test or check to run, so \"looks done\" is its only signal","An instruction file so long that the rules that matter get lost","Relying on written rules for things that must never happen, instead of permissions and a sandbox","Reviewing agent pull requests less carefully than human ones"]'::jsonb,
    14, 525, 240
  )
ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  short_description = EXCLUDED.short_description,
  overview = EXCLUDED.overview,
  why_it_matters = EXCLUDED.why_it_matters,
  why_should_i_care = EXCLUDED.why_should_i_care,
  common_mistakes = EXCLUDED.common_mistakes,
  overview_minutes = EXCLUDED.overview_minutes,
  x_position = EXCLUDED.x_position,
  y_position = EXCLUDED.y_position,
  updated_at = now();

-- ── ai_concept_relationships ────────────────────────────────────────────────
-- Remove only the rows that involve the new concepts, then re-insert them.
DELETE FROM ai_concept_relationships
WHERE source_concept_slug IN ('context-engineering', 'agent-skills', 'coding-agents')
   OR target_concept_slug IN ('context-engineering', 'agent-skills', 'coding-agents');

INSERT INTO ai_concept_relationships (source_concept_slug, target_concept_slug, relationship_type) VALUES

-- Graph edges (used by the ConceptMap visualization)
('context-windows', 'context-engineering', 'edge'),
('context-engineering', 'agent-skills', 'edge'),
('context-engineering', 'coding-agents', 'edge'),
('agent-skills', 'coding-agents', 'edge'),
('tool-calling', 'coding-agents', 'edge'),

-- Prerequisites (source concept requires these concepts first)
('context-engineering', 'context-windows', 'prerequisite'),
('context-engineering', 'prompt-engineering', 'prerequisite'),
('agent-skills', 'context-engineering', 'prerequisite'),
('agent-skills', 'tool-calling', 'prerequisite'),
('coding-agents', 'agents', 'prerequisite'),
('coding-agents', 'tool-calling', 'prerequisite'),
('coding-agents', 'context-engineering', 'prerequisite'),

-- Unlocks (source concept opens up these concepts)
('context-windows', 'context-engineering', 'unlocks'),
('prompt-engineering', 'context-engineering', 'unlocks'),
('tool-calling', 'coding-agents', 'unlocks'),
('context-engineering', 'agent-skills', 'unlocks'),
('context-engineering', 'coding-agents', 'unlocks'),
('context-engineering', 'agents', 'unlocks'),
('context-engineering', 'memory', 'unlocks'),
('agent-skills', 'coding-agents', 'unlocks'),
('coding-agents', 'evaluation', 'unlocks'),
('coding-agents', 'security', 'unlocks'),

-- Highlight group (concepts lit up when hovering source on map)
('context-windows', 'context-engineering', 'highlight_group'),
('prompt-engineering', 'context-engineering', 'highlight_group'),
('tool-calling', 'coding-agents', 'highlight_group'),
('context-engineering', 'context-windows', 'highlight_group'),
('context-engineering', 'prompt-engineering', 'highlight_group'),
('context-engineering', 'agent-skills', 'highlight_group'),
('context-engineering', 'coding-agents', 'highlight_group'),
('context-engineering', 'memory', 'highlight_group'),
('context-engineering', 'agents', 'highlight_group'),
('agent-skills', 'context-engineering', 'highlight_group'),
('agent-skills', 'coding-agents', 'highlight_group'),
('agent-skills', 'tool-calling', 'highlight_group'),
('agent-skills', 'mcp', 'highlight_group'),
('coding-agents', 'agents', 'highlight_group'),
('coding-agents', 'tool-calling', 'highlight_group'),
('coding-agents', 'context-engineering', 'highlight_group'),
('coding-agents', 'agent-skills', 'highlight_group'),
('coding-agents', 'evaluation', 'highlight_group'),
('coding-agents', 'security', 'highlight_group');

-- ── ai_learning_path_steps ──────────────────────────────────────────────────
-- Builder path: append the three concepts after the current last step.
-- Deleting first keeps the migration re-runnable; because these are the last
-- steps of the path, no other step numbers need to move.
DELETE FROM ai_learning_path_steps
WHERE path_slug = 'builder'
  AND concept_slug IN ('context-engineering', 'agent-skills', 'coding-agents');

INSERT INTO ai_learning_path_steps (path_slug, concept_slug, step_order, lesson_title, estimated_minutes)
SELECT 'builder', v.concept_slug, base.max_order + v.offset_n, v.lesson_title, v.estimated_minutes
FROM (
  VALUES
    ('context-engineering', 1, 'Context Engineering', 14),
    ('agent-skills',        2, 'Agent Skills',        12),
    ('coding-agents',       3, 'Coding Agents',       14)
) AS v(concept_slug, offset_n, lesson_title, estimated_minutes)
CROSS JOIN (
  SELECT COALESCE(MAX(step_order), 0) AS max_order
  FROM ai_learning_path_steps
  WHERE path_slug = 'builder'
) AS base
WHERE EXISTS (SELECT 1 FROM ai_learning_paths WHERE slug = 'builder');

-- Keep the path total in line with its steps.
UPDATE ai_learning_paths p
SET estimated_minutes = s.total
FROM (
  SELECT path_slug, SUM(estimated_minutes)::int AS total
  FROM ai_learning_path_steps
  WHERE path_slug = 'builder'
  GROUP BY path_slug
) AS s
WHERE p.slug = s.path_slug;

-- ── ai_tools ────────────────────────────────────────────────────────────────
INSERT INTO ai_tools (slug, name, category, open_source, pricing_model) VALUES
  ('agent-skills-spec',          'Agent Skills spec (SKILL.md)', 'agent-instructions', true,  'free'),
  ('agents-md',                  'AGENTS.md',                    'agent-instructions', true,  'free'),
  ('claude-code',                'Claude Code',                  'coding-agent',       false, 'paid'),
  ('openai-codex',               'OpenAI Codex',                 'coding-agent',       false, 'paid'),
  ('github-copilot-cloud-agent', 'GitHub Copilot cloud agent',   'coding-agent',       false, 'paid')
ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  open_source = EXCLUDED.open_source,
  pricing_model = EXCLUDED.pricing_model;

-- ── ai_concept_tools ────────────────────────────────────────────────────────
DELETE FROM ai_concept_tools
WHERE concept_slug IN ('context-engineering', 'agent-skills', 'coding-agents');

INSERT INTO ai_concept_tools (concept_slug, tool_slug, relationship_type) VALUES
  -- Context Engineering
  ('context-engineering', 'langchain',   'framework'),
  ('context-engineering', 'langgraph',   'framework'),
  ('context-engineering', 'claude-code', 'example'),
  -- Agent Skills
  ('agent-skills', 'agent-skills-spec',          'implementation'),
  ('agent-skills', 'agents-md',                  'implementation'),
  ('agent-skills', 'claude-code',                'client'),
  ('agent-skills', 'openai-codex',               'client'),
  ('agent-skills', 'github-copilot-cloud-agent', 'client'),
  -- Coding Agents
  ('coding-agents', 'claude-code',                'example'),
  ('coding-agents', 'openai-codex',               'example'),
  ('coding-agents', 'github-copilot-cloud-agent', 'example'),
  ('coding-agents', 'agents-md',                  'implementation');
