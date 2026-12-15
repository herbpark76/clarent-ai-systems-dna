/*
# Seed AI Concepts — Agent Evaluation, Cost & Latency

Adds 2 concepts to the concept library and wires them into the existing
content tables. Mirrors the frontend data in src/data/concepts.ts,
learningPaths.ts and plainEnglish.ts.

1. New concepts (ai_concepts)
   - agent-evaluation (intelligence)
   - cost-and-latency (production)

2. Relationships (ai_concept_relationships)
   - edge / prerequisite / unlocks / highlight_group rows for the 2 concepts
   - extra unlocks + highlight_group rows on evaluation, apis and tokens that
     point at the new concepts

3. Learning paths (ai_learning_path_steps)
   - architect: agent-evaluation inserted after evaluation,
     cost-and-latency after monitoring

4. Tools (ai_tools, ai_concept_tools)
   - τ-bench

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
    'agent-evaluation', 'Agent Evaluation', 'intelligence',
    'Testing multi-step agents by outcome, trajectory, and repeated trials.',
    'Agent evaluation tests a multi-step agent by running it on defined tasks in a clean environment, grading the outcome it produced, checking its trajectory for rule-breaking, and repeating each task to measure reliability.',
    'An agent can sound successful without having done the job, and can succeed once without being dependable. Outcome grading and repeated trials are how you find out.',
    'Before an agent acts on your systems you need to know how often it gets the task right, how often it does so every time, and what each success costs.',
    '["Grading the agent''s own summary instead of the state of the system","Running each task once, which hides unreliability","Requiring an exact sequence of tool calls, which fails valid solutions","Reporting accuracy with no steps, cost, or time beside it"]'::jsonb,
    14, 735, 672
  ),
  (
    'cost-and-latency', 'Cost & Latency', 'production',
    'Per-task budgets for the steps, tokens, spend, and time an agent may use.',
    'Cost and latency budgeting sets limits on the steps, tokens, spend, and time an agent may use for one task, and applies the levers — fewer steps, smaller context, caching, model choice — that keep runs inside them.',
    'An agent re-sends a growing history at every step, so cost and waiting time rise much faster than for a single call. Without a budget, one looping run can outspend a day of normal use.',
    'Whether an agent is worth deploying comes down to what a successful task costs and how long people wait for it. Both can be measured and designed for.',
    '["Estimating cost from one call instead of a whole run","No cap on steps, spend, or time","Using the largest model at full effort for every step","Tracking cost per call instead of cost per successful task"]'::jsonb,
    13, 1060, 200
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
WHERE source_concept_slug IN ('agent-evaluation', 'cost-and-latency')
   OR target_concept_slug IN ('agent-evaluation', 'cost-and-latency');

INSERT INTO ai_concept_relationships (source_concept_slug, target_concept_slug, relationship_type) VALUES

-- Graph edges (used by the ConceptMap visualization)
('evaluation', 'agent-evaluation', 'edge'),
('apis', 'cost-and-latency', 'edge'),

-- Prerequisites (source concept requires these concepts first)
('agent-evaluation', 'agents', 'prerequisite'),
('agent-evaluation', 'evaluation', 'prerequisite'),
('cost-and-latency', 'tokens', 'prerequisite'),
('cost-and-latency', 'agents', 'prerequisite'),
('cost-and-latency', 'apis', 'prerequisite'),

-- Unlocks (source concept opens up these concepts)
('evaluation', 'agent-evaluation', 'unlocks'),
('tokens', 'cost-and-latency', 'unlocks'),
('apis', 'cost-and-latency', 'unlocks'),
('agent-evaluation', 'monitoring', 'unlocks'),
('agent-evaluation', 'guardrails', 'unlocks'),
('cost-and-latency', 'monitoring', 'unlocks'),
('cost-and-latency', 'deployment', 'unlocks'),

-- Highlight group (concepts lit up when hovering source on map)
('evaluation', 'agent-evaluation', 'highlight_group'),
('apis', 'cost-and-latency', 'highlight_group'),
('agent-evaluation', 'evaluation', 'highlight_group'),
('agent-evaluation', 'agents', 'highlight_group'),
('agent-evaluation', 'monitoring', 'highlight_group'),
('agent-evaluation', 'guardrails', 'highlight_group'),
('cost-and-latency', 'apis', 'highlight_group'),
('cost-and-latency', 'tokens', 'highlight_group'),
('cost-and-latency', 'agents', 'highlight_group'),
('cost-and-latency', 'monitoring', 'highlight_group'),
('cost-and-latency', 'deployment', 'highlight_group');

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
      ('architect', 'agent-evaluation', 'evaluation', 'Evaluating Agents',      14),
      ('architect', 'cost-and-latency', 'monitoring', 'Cost & Latency Budgets', 13)
    ) AS t(path_slug, concept_slug, after_slug, lesson_title, estimated_minutes)
  LOOP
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

-- Keep the path total in line with its steps.
UPDATE ai_learning_paths p
SET estimated_minutes = s.total
FROM (
  SELECT path_slug, SUM(estimated_minutes)::int AS total
  FROM ai_learning_path_steps
  WHERE path_slug = 'architect'
  GROUP BY path_slug
) AS s
WHERE p.slug = s.path_slug;

-- ── ai_tools ────────────────────────────────────────────────────────────────
INSERT INTO ai_tools (slug, name, category, open_source, pricing_model) VALUES
  ('tau-bench', 'τ-bench', 'benchmark', true, 'free')
ON CONFLICT (slug) DO UPDATE SET
  name = EXCLUDED.name,
  category = EXCLUDED.category,
  open_source = EXCLUDED.open_source,
  pricing_model = EXCLUDED.pricing_model;

-- ── ai_concept_tools ────────────────────────────────────────────────────────
DELETE FROM ai_concept_tools
WHERE concept_slug IN ('agent-evaluation', 'cost-and-latency');

INSERT INTO ai_concept_tools (concept_slug, tool_slug, relationship_type) VALUES
  -- Agent Evaluation
  ('agent-evaluation', 'tau-bench',  'evaluation'),
  ('agent-evaluation', 'langsmith',  'observability'),
  ('agent-evaluation', 'braintrust', 'implementation'),
  -- Cost & Latency
  ('cost-and-latency', 'opentelemetry', 'implementation'),
  ('cost-and-latency', 'openai-api',    'example'),
  ('cost-and-latency', 'anthropic-api', 'example');
