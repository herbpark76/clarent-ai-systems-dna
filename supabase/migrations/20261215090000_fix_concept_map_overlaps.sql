/*
# Fix overlapping nodes on the concept map

Six concepts are moved so that no two nodes overlap at the map's node size
(130 x 48). Mirrors the x/y changes in src/data/concepts.ts.

1. Changes (ai_concepts.x_position, y_position)
   - vector-databases  425,510  ->  460,515
   - search            478,540  ->  540,590
   - metadata          402,568  ->  300,545
   - knowledge-graphs  357,610  ->  360,620
   - monitoring        975,522  ->  975,498
   - deployment       1158,442  -> 1172,478

Notes
   - Positions only. No content, relationships, or learning paths change.
   - Safe to re-run: each statement sets fixed values.
*/

UPDATE ai_concepts AS c
SET x_position = v.x_position,
    y_position = v.y_position,
    updated_at = now()
FROM (VALUES
  ('vector-databases',  460, 515),
  ('search',            540, 590),
  ('metadata',          300, 545),
  ('knowledge-graphs',  360, 620),
  ('monitoring',        975, 498),
  ('deployment',       1172, 478)
) AS v(slug, x_position, y_position)
WHERE c.slug = v.slug;
