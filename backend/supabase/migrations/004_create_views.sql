-- ============================================================
-- Liga MVP — Migration 004: Views
-- ============================================================

-- Game with accurate player counts that respect 15-min hold expiration.
-- current_players = confirmed + active (non-expired) holds
-- confirmed_players = confirmed only
CREATE VIEW games_with_counts AS
SELECT
  g.*,
  COALESCE(COUNT(r.id) FILTER (
    WHERE r.payment_status = 'confirmed'
    OR (r.payment_status = 'pending' AND r.hold_expires_at > NOW())
  ), 0)::INTEGER AS current_players,
  COALESCE(COUNT(r.id) FILTER (
    WHERE r.payment_status = 'confirmed'
  ), 0)::INTEGER AS confirmed_players
FROM games g
LEFT JOIN registrations r ON g.id = r.game_id
GROUP BY g.id;
