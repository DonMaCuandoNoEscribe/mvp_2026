import { NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabase/server';
import { errorResponse, getTodayISO } from '@/lib/utils';
import { ERROR_CODES } from '@/types';
import type { GamesListResponse } from '@/types';

/**
 * GET /api/games
 * List all open/full games with date >= today, sorted soonest first.
 */
export async function GET() {
  try {
    const supabase = createServerClient();
    const today = getTodayISO();

    const { data, error } = await supabase
      .from('games_with_counts')
      .select('*')
      .in('status', ['open', 'full'])
      .gte('date', today)
      .order('date', { ascending: true })
      .order('start_time', { ascending: true });

    if (error) {
      console.error('Error fetching games:', error);
      return errorResponse(500, 'Error al obtener partidos', ERROR_CODES.INTERNAL_ERROR);
    }

    const response: GamesListResponse = {
      games: data ?? [],
      count: data?.length ?? 0,
    };

    return NextResponse.json(response);
  } catch (err) {
    console.error('Unexpected error in GET /api/games:', err);
    return errorResponse(500, 'Error interno del servidor', ERROR_CODES.INTERNAL_ERROR);
  }
}
