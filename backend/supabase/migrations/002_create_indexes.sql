-- ============================================================
-- Liga MVP — Migration 002: Indexes
-- ============================================================

CREATE INDEX idx_games_date ON games(date);
CREATE INDEX idx_games_status ON games(status);

CREATE INDEX idx_registrations_game_id ON registrations(game_id);
CREATE INDEX idx_registrations_payment_status ON registrations(payment_status);
CREATE INDEX idx_registrations_hold_expires ON registrations(hold_expires_at)
  WHERE hold_expires_at IS NOT NULL;

-- One registration per phone number per game
CREATE UNIQUE INDEX idx_registrations_unique ON registrations(game_id, whatsapp);
