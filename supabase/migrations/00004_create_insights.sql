CREATE TABLE insights (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  parent_id UUID REFERENCES insights(id) ON DELETE SET NULL,
  content TEXT NOT NULL,
  category TEXT CHECK (category IN ('value', 'fear', 'pattern', 'contradiction', 'shadow')),
  depth INTEGER DEFAULT 0,
  confidence REAL DEFAULT 0.5,
  source_session_id UUID REFERENCES sessions(id),
  source_message_id UUID REFERENCES messages(id),
  explored BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX idx_insights_user_parent ON insights(user_id, parent_id);
CREATE INDEX idx_insights_user_category ON insights(user_id, category);

ALTER TABLE insights ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users read own insights" ON insights
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users insert own insights" ON insights
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users update own insights" ON insights
  FOR UPDATE USING (auth.uid() = user_id);

-- Recursive function to fetch insight tree
CREATE OR REPLACE FUNCTION get_insight_tree(p_user_id UUID, p_root_id UUID DEFAULT NULL)
RETURNS TABLE(
  id UUID,
  parent_id UUID,
  content TEXT,
  category TEXT,
  depth INT,
  confidence REAL,
  explored BOOLEAN,
  children_count BIGINT
)
LANGUAGE SQL STABLE AS $$
  WITH RECURSIVE tree AS (
    SELECT i.id, i.parent_id, i.content, i.category, i.depth, i.confidence, i.explored
    FROM insights i
    WHERE i.user_id = p_user_id
      AND (
        (p_root_id IS NULL AND i.parent_id IS NULL)
        OR i.id = p_root_id
      )
    UNION ALL
    SELECT c.id, c.parent_id, c.content, c.category, c.depth, c.confidence, c.explored
    FROM insights c
    INNER JOIN tree t ON c.parent_id = t.id
  )
  SELECT t.*, (SELECT COUNT(*) FROM insights ch WHERE ch.parent_id = t.id) AS children_count
  FROM tree t;
$$;
