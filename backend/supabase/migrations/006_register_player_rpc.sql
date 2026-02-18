-- ============================================================
-- Liga MVP — Migration 006: Atomic Registration RPC
-- Prevents race conditions when multiple players register
-- for the same game simultaneously.
-- ============================================================

CREATE OR REPLACE FUNCTION register_player(
  p_game_id UUID,
  p_name TEXT,
  p_whatsapp TEXT,
  p_skill_level INTEGER,
  p_hold_minutes INTEGER DEFAULT 15
)
RETURNS JSON
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_game RECORD;
  v_current_count INTEGER;
  v_existing RECORD;
  v_registration RECORD;
  v_hold_expires TIMESTAMPTZ;
BEGIN
  -- Lock the game row to prevent concurrent modifications
  SELECT * INTO v_game
  FROM games
  WHERE id = p_game_id
  FOR UPDATE;

  IF v_game IS NULL THEN
    RETURN json_build_object('error', 'GAME_NOT_FOUND');
  END IF;

  IF v_game.status != 'open' THEN
    RETURN json_build_object('error', 'GAME_NOT_FOUND');
  END IF;

  -- Check for duplicate registration
  SELECT * INTO v_existing
  FROM registrations
  WHERE game_id = p_game_id AND whatsapp = p_whatsapp;

  IF v_existing IS NOT NULL THEN
    RETURN json_build_object('error', 'ALREADY_REGISTERED');
  END IF;

  -- Count active spots (confirmed + active holds)
  SELECT COUNT(*) INTO v_current_count
  FROM registrations
  WHERE game_id = p_game_id
    AND (
      payment_status = 'confirmed'
      OR (payment_status = 'pending' AND hold_expires_at > NOW())
    );

  IF v_current_count >= v_game.max_players THEN
    RETURN json_build_object('error', 'GAME_FULL');
  END IF;

  -- Insert the registration
  v_hold_expires := NOW() + (p_hold_minutes || ' minutes')::INTERVAL;

  INSERT INTO registrations (game_id, name, whatsapp, skill_level, payment_status, hold_expires_at)
  VALUES (p_game_id, p_name, p_whatsapp, p_skill_level, 'pending', v_hold_expires)
  RETURNING * INTO v_registration;

  -- Update game status to 'full' if we just filled the last spot
  IF v_current_count + 1 >= v_game.max_players THEN
    UPDATE games SET status = 'full', updated_at = NOW() WHERE id = p_game_id;
  END IF;

  RETURN json_build_object(
    'registration', row_to_json(v_registration),
    'game_price_cents', v_game.price_cents,
    'game_yape_number', v_game.yape_number,
    'game_plin_number', v_game.plin_number
  );
END;
$$;
