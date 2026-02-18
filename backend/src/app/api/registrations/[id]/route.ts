import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabase/server';
import { errorResponse } from '@/lib/utils';
import { ERROR_CODES } from '@/types';
import type { RegistrationDetailResponse } from '@/types';

const YAPE_NUMBER = process.env.NEXT_PUBLIC_YAPE_NUMBER ?? '932250054';
const PLIN_NUMBER = process.env.NEXT_PUBLIC_PLIN_NUMBER ?? '932250054';
const QR_IMAGE_URL = '/images/yape-qr.png';

/**
 * GET /api/registrations/[id]
 * Get registration details with game info and payment instructions.
 */
export async function GET(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(id)) {
      return errorResponse(404, 'Registro no encontrado', ERROR_CODES.REGISTRATION_NOT_FOUND);
    }

    const supabase = createServerClient();

    // Fetch registration
    const { data: registration, error: regError } = await supabase
      .from('registrations')
      .select('*')
      .eq('id', id)
      .single();

    if (regError || !registration) {
      return errorResponse(404, 'Registro no encontrado', ERROR_CODES.REGISTRATION_NOT_FOUND);
    }

    // Fetch related game
    const { data: game, error: gameError } = await supabase
      .from('games')
      .select('id, title, date, start_time, end_time, location, price_cents, yape_number, plin_number')
      .eq('id', registration.game_id)
      .single();

    if (gameError || !game) {
      return errorResponse(404, 'Partido no encontrado', ERROR_CODES.GAME_NOT_FOUND);
    }

    const response: RegistrationDetailResponse = {
      registration,
      game: {
        id: game.id,
        title: game.title,
        date: game.date,
        start_time: game.start_time,
        end_time: game.end_time,
        location: game.location,
      },
      payment_info: {
        amount_cents: game.price_cents,
        yape_number: game.yape_number || YAPE_NUMBER,
        plin_number: game.plin_number || PLIN_NUMBER,
        qr_image_url: QR_IMAGE_URL,
      },
    };

    return NextResponse.json(response);
  } catch (err) {
    console.error('Unexpected error in GET /api/registrations/[id]:', err);
    return errorResponse(500, 'Error interno del servidor', ERROR_CODES.INTERNAL_ERROR);
  }
}
