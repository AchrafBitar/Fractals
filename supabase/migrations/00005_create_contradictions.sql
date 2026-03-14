CREATE TABLE contradictions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  insight_a_id UUID REFERENCES insights(id) ON DELETE CASCADE NOT NULL,
  insight_b_id UUID REFERENCES insights(id) ON DELETE CASCADE NOT NULL,
  description TEXT NOT NULL,
  resolved BOOLEAN DEFAULT FALSE,
  source_session_id UUID REFERENCES sessions(id),
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE contradictions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users read own contradictions" ON contradictions
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users insert own contradictions" ON contradictions
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users update own contradictions" ON contradictions
  FOR UPDATE USING (auth.uid() = user_id);
