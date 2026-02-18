-- ============================================================
-- Liga MVP — Migration 005: Seed Data (Development Only)
-- ============================================================

-- Admin user: admin@liga.pe / admin123
-- bcrypt hash of "admin123" with 10 rounds
INSERT INTO admin_users (email, password_hash)
VALUES (
  'admin@liga.pe',
  '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy'
);

-- Sample games
INSERT INTO games (title, sport, date, start_time, end_time, max_players, price_cents, location, notes, status, yape_number, plin_number)
VALUES
  (
    'Vóley Pick-up Sábado',
    'volleyball',
    CURRENT_DATE + INTERVAL '3 days',
    '18:00',
    '20:00',
    12,
    2000,
    'Cancha Liga, Cusco',
    'Traer rodilleras. Cancha techada.',
    'open',
    '932250054',
    '932250054'
  ),
  (
    'Vóley Mixto Domingo',
    'volleyball',
    CURRENT_DATE + INTERVAL '4 days',
    '10:00',
    '12:00',
    12,
    1500,
    'Cancha Liga, Cusco',
    NULL,
    'open',
    '932250054',
    '932250054'
  ),
  (
    'Vóley Competitivo',
    'volleyball',
    CURRENT_DATE + INTERVAL '7 days',
    '19:00',
    '21:00',
    12,
    2500,
    'Cancha Liga, Cusco',
    'Nivel intermedio-avanzado.',
    'open',
    '932250054',
    '932250054'
  );

-- Sample registrations for the first game
INSERT INTO registrations (game_id, name, whatsapp, skill_level, payment_status, hold_expires_at)
SELECT
  g.id,
  'Carlos',
  '999123456',
  3,
  'confirmed',
  NULL
FROM games g WHERE g.title = 'Vóley Pick-up Sábado'
LIMIT 1;

INSERT INTO registrations (game_id, name, whatsapp, skill_level, payment_status, hold_expires_at)
SELECT
  g.id,
  'María',
  '998765432',
  4,
  'pending',
  NOW() + INTERVAL '15 minutes'
FROM games g WHERE g.title = 'Vóley Pick-up Sábado'
LIMIT 1;

INSERT INTO registrations (game_id, name, whatsapp, skill_level, payment_status, hold_expires_at)
SELECT
  g.id,
  'Jorge',
  '997654321',
  2,
  'confirmed',
  NULL
FROM games g WHERE g.title = 'Vóley Pick-up Sábado'
LIMIT 1;
