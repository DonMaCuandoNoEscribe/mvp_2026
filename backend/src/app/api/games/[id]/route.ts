import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabase/server';
import { errorResponse } from '@/lib/utils';
import { ERROR_CODES } from '@/types';
import type { GameDetailResponse } from '@/types';

/**
 * GET /api/games/[id]
 * Get details for a single game (only open/full visible to public).
 */
export async function GET(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;

    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(id)) {
      return errorResponse(404, 'Partido no encontrado', ERROR_CODES.GAME_NOT_FOUND);
    }

    const supabase = createServerClient();

    const { data, error } = await supabase
      .from('games_with_counts')
      .select('*')
      .eq('id', id)
      .in('status', ['open', 'full'])
      .single();

    if (error || !data) {
      return errorResponse(404, 'Partido no encontrado', ERROR_CODES.GAME_NOT_FOUND);
    }

    const response: GameDetailResponse = { game: data };
    return NextResponse.json(response);
  } catch (err) {
    console.error('Unexpected error in GET /api/games/[id]:', err);
    return errorResponse(500, 'Error interno del servidor', ERROR_CODES.INTERNAL_ERROR);
  }
}
