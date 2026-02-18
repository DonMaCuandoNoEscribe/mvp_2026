-- ============================================================
-- Liga MVP — Migration 003: Row-Level Security
-- ============================================================

-- Enable RLS on tables
ALTER TABLE games ENABLE ROW LEVEL SECURITY;
ALTER TABLE registrations ENABLE ROW LEVEL SECURITY;

-- Public can view open/full games
CREATE POLICY "Public can view games" ON games
  FOR SELECT
  USING (status IN ('open', 'full'));

-- Public can insert registrations
CREATE POLICY "Public can register" ON registrations
  FOR INSERT
  WITH CHECK (true);

-- Public can view registrations (simplified for MVP)
CREATE POLICY "Public can view registrations" ON registrations
  FOR SELECT
  USING (true);

-- Note: Service role key bypasses RLS for all admin operations
