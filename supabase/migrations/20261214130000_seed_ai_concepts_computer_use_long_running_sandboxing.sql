/*
# Seed AI Concepts — Computer Use, Long-Running Agents, Sandboxing & Permissions

Adds 3 concepts to the concept library and wires them into the existing
content tables. Mirrors the frontend data in src/data/concepts.ts,
learningPaths.ts and plainEnglish.ts.

1. New concepts (ai_concepts)
   - computer-use (intelligence)
   - long-running-agents (production)
   - agent-sandboxing (production)

2. Relationships (ai_concept_relationships)
   - edge / prerequisite / unlocks / highlight_group rows for the 3 concepts
   - extra unlocks + highlight_group rows on agents, multi-agent-systems and
     guardrails that point at the new concepts

3. Learning paths (ai_learning_path_steps)
   - builder: computer-use inserted after agents
   - architect: long-running-agents after multi-agent-systems,
     agent-sandboxing after guardrails
   - leader: agent-sandboxing after guardrails. The leader path exists in the
     frontend but was never seeded, so this step is skipped unless the path
     row is present.

4. Tools (ai_tools, ai_concept_tools)
   - Playwright MCP, OSWorld, bubblewrap

Notes
   - Additive only. Nothing is deleted except rows this migration itself owns,
     so it is safe to re-run.
   - Does not depend on any other December 2026 concept migration and can be
     applied before or after them.
   - Steps are inserted relative to an anchor concept, and later steps are
     renumbered, so the result is the same whatever else has been added to
     the path.
*/

-- ── ai_concepts ─────────────────────────────────────────────────────────────
INSERT INTO ai_concepts
  (slug, name, category, short_description, overview, why_it_matters, why_should_i_care, common_mistakes, overview_minutes, x_position, y_position)
VALUES
  (
    'computer-use', 'Computer Use', 'intelligence',
    'Agents that operate software through its screen: clicking, typing, and scrolling.',
    'Computer-use and browser agents operate software through its user interface — reading screenshots or page structure, then clicking, typing, and scrolling — so they can work with systems that have no API.',
    'A lot of business software can only be reached through a screen. Computer use extends agents to that software, at a real cost in speed and reliability.',
    'Everything on screen becomes input to the model, including text planted by someone else. These agents need tighter isolation and more human checkpoints than agents that call APIs.',
    '["Driving the screen when an API, MCP server, or command-line tool already exists","Running the agent in your own logged-in browser or desktop","Letting text on a page authorize actions","No step limit, and no check of the real outcome afterwards"]'::jsonb,
    13, 880, 668
  ),
  (
    'long-running-agents', 'Long-Running Agents', 'production',
    'Agents that work for hours in the background, with checkpoints and approval pauses.',
    'Long-running and background agents work on a task for minutes, hours, or days: they run off the request, save checkpoints, hand off between sessions with written notes, and pause for human approval.',
    'Over a long run the connection drops, the process restarts, and the context window fills. Without durable state and safe resumption, the work is lost or repeated.',
    'Background agents are where the larger payoffs are, and where an unattended mistake costs the most. Checkpoints, caps, and approval pauses are what make it safe to walk away.',
    '["Keeping the state of the task only in the conversation","In-memory checkpoints that disappear on restart","Side effects that are not safe to repeat when a run resumes","Approvals with no expiry, and runs with no cap on steps, spend, or time"]'::jsonb,
    14, 1135, 320
  ),
  (
    'agent-sandboxing', 'Sandboxing & Permissions', 'production',
    'Limits on what an agent can touch: permission rules plus a sandbox.',
    'Sandboxing and permission models limit what an agent can do: permission rules decide whether an action may run, and a sandbox restricts the files, network, and processes it can reach while it runs.',
    'Models can be mistaken or manipulated, and no filter stops that reliably. Limiting what a fooled agent can touch is the defense that holds.',
    'The question to ask before an agent touches your systems is what happens when it is wrong. Sandboxes, permissions, and scoped credentials are how you answer it.',
    '["Relying on approval prompts alone, which people stop reading","Assuming the sandbox covers every tool the agent has","Leaving network access open or credentials readable","Using full-access modes for convenience"]'::jsonb,
    13, 1040, 665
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
WHERE source_concept_slug IN ('computer-use', 'long-running-agents', 'agent-sandboxing')
   OR target_concept_slug IN ('computer-use', 'long-running-agents', 'agent-sandboxing');

INSERT INTO ai_concept_relationships (source_concept_slug, target_concept_slug, relationship_type) VALUES

-- Graph edges (used by the ConceptMap visualization)
('guardrails', 'computer-use', 'edge'),
('computer-use', 'agent-sandboxing', 'edge'),
('guardrails', 'agent-sandboxing', 'edge'),
('agent-sandboxing', 'security', 'edge'),
('multi-agent-systems', 'long-running-agents', 'edge'),
('long-running-agents', 'orchestration', 'edge'),

-- Prerequisites (source concept requires these concepts first)
('computer-use', 'agents', 'prerequisite'),
('computer-use', 'tool-calling', 'prerequisite'),
('long-running-agents', 'agents', 'prerequisite'),
('long-running-agents', 'planning', 'prerequisite'),
('long-running-agents', 'memory', 'prerequisite'),
('agent-sandboxing', 'agents', 'prerequisite'),
('agent-sandboxing', 'guardrails', 'prerequisite'),

-- Unlocks (source concept opens up these concepts)
('agents', 'computer-use', 'unlocks'),
('agents', 'long-running-agents', 'unlocks'),
('multi-agent-systems', 'long-running-agents', 'unlocks'),
('guardrails', 'agent-sandboxing', 'unlocks'),
('computer-use', 'agent-sandboxing', 'unlocks'),
('computer-use', 'security', 'unlocks'),
('long-running-agents', 'orchestration', 'unlocks'),
('long-running-agents', 'monitoring', 'unlocks'),
('agent-sandboxing', 'security', 'unlocks'),
('agent-sandboxing', 'deployment', 'unlocks'),

-- Highlight group (concepts lit up when hovering source on map)
('multi-agent-systems', 'long-running-agents', 'highlight_group'),
('guardrails', 'agent-sandboxing', 'highlight_group'),
('computer-use', 'agents', 'highlight_group'),
('computer-use', 'tool-calling', 'highlight_group'),
('computer-use', 'agent-sandboxing', 'highlight_group'),
('computer-use', 'guardrails', 'highlight_group'),
('computer-use', 'security', 'highlight_group'),
('long-running-agents', 'agents', 'highlight_group'),
('long-running-agents', 'multi-agent-systems', 'highlight_group'),
('long-running-agents', 'memory', 'highlight_group'),
('long-running-agents', 'orchestration', 'highlight_group'),
('long-running-agents', 'monitoring', 'highlight_group'),
('agent-sandboxing', 'guardrails', 'highlight_group'),
('agent-sandboxing', 'computer-use', 'highlight_group'),
('agent-sandboxing', 'agents', 'highlight_group'),
('agent-sandboxing', 'security', 'highlight_group'),
('agent-sandboxing', 'deployment', 'highlight_group');

-- ── ai_learning_path_steps ──────────────────────────────────────────────────
-- Insert each step directly after its anchor concept and renumber the steps
-- that follow. If the step is already present it is removed first (closing
-- the gap), so running this twice gives the same result.
DO $$
DECLARE
  r record;
  existing_order int;
  anchor_order int;
BEGIN
  FOR r IN
    SELECT * FROM (VALUES
      ('builder',   'computer-use',        'agents',              'Computer Use',             13),
      ('architect', 'long-running-agents', 'multi-agent-systems', 'Long-Running Agents',      14),
      ('architect', 'agent-sandboxing',    'guardrails',          'Sandboxing & Permissions', 13),
      ('leader',    'agent-sandboxing',    'guardrails',          'Sandboxing & Permissions', 13)
    ) AS t(path_slug, concept_slug, after_slug, lesson_title, estimated_minutes)
  LOOP
    -- Skip paths that were never seeded (for example the leader path).
    CONTINUE WHEN NOT EXISTS (SELECT 1 FROM ai_learning_paths WHERE slug = r.path_slug);

    SELECT step_order INTO existing_order
    FROM ai_learning_path_steps
    WHERE path_slug = r.path_slug AND concept_slug = r.concept_slug;

    IF FOUND THEN
      DELETE FROM ai_learning_path_steps
      WHERE path_slug = r.path_slug AND concept_slug = r.concept_slug;
      UPDATE ai_learning_path_steps
      SET step_order = step_order - 1
      WHERE path_slug = r.path_slug AND step_order > existing_order;
    END IF;

    SELECT step_order INTO anchor_order
    FROM ai_learning_path_steps
    WHERE path_slug = r.path_slug AND concept_slug = r.after_slug;

    IF NOT FOUND THEN
      SELECT COALESCE(MAX(step_order), 0) INTO anchor_order
      FROM ai_learning_path_steps
      WHERE path_slug = r.path_slug;
    END IF;

    UPDATE ai_learning_path_steps
    SET step_order = step_order + 1
    WHERE path_slug = r.path_slug AND step_order > anchor_order;

    INSERT INTO ai_learning_path_steps (path_slug, concept_slug, step_order, lesson_title, estimated_minutes)
    VALUES (r.path_slug, r.concept_slug, anchor_order + 1, r.lesson_title, r.estimated_minutes);
  END LOOP;
END $$;

-- Keep the path totals in line with their steps.
UPDATE ai_learning_paths p
SET estimated_minutes = s.total
FROM (
  SELECT path_slug, SUM(estimated_minutes)::int AS total
  FROM ai_learning_path_steps
  WHERE path_slug IN ('builder', 'architect', 'leader')
  GROUP BY path_slug
) AS s
WHERE p.slug = s.path_slug;

-- ── ai_tools ────────────────────────────────────────────────────────────────
INSERT INTO ai_tools (slug, name, category, open_source, pricing_model) VALUES
  ('playwright-mcp', 'Playwright MCP', 'browser-automation', true, 'free'),
  ('osworld',        'OSWorld',        'benchmark',          true, 'free'),
  ('bubblewrap',     'bubblewrap',     'sandbox',            true, 'free')
ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  open_source = EXCLUDED.open_source,
  pricing_model = EXCLUDED.pricing_model;

-- ── ai_concept_tools ────────────────────────────────────────────────────────
DELETE FROM ai_concept_tools
WHERE concept_slug IN ('computer-use', 'long-running-agents', 'agent-sandboxing');

INSERT INTO ai_concept_tools (concept_slug, tool_slug, relationship_type) VALUES
  -- Computer Use
  ('computer-use', 'playwright-mcp', 'implementation'),
  ('computer-use', 'osworld',        'evaluation'),
  -- Long-Running Agents
  ('long-running-agents', 'langgraph', 'framework'),
  ('long-running-agents', 'temporal',  'implementation'),
  -- Sandboxing & Permissions
  ('agent-sandboxing', 'bubblewrap', 'implementation'),
  ('agent-sandboxing', 'docker',     'infrastructure');
