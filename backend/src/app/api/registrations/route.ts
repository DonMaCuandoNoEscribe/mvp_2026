import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabase/server';
import { errorResponse } from '@/lib/utils';
import { createRegistrationSchema, formatZodErrors } from '@/lib/validations';
import { ERROR_CODES } from '@/types';
import type { CreateRegistrationResponse } from '@/types';

const YAPE_NUMBER = process.env.NEXT_PUBLIC_YAPE_NUMBER ?? '932250054';
const PLIN_NUMBER = process.env.NEXT_PUBLIC_PLIN_NUMBER ?? '932250054';

/**
 * POST /api/registrations
 * Register a player for a game with a 15-minute spot hold.
 * Uses an atomic RPC function to prevent race conditions.
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);

    if (!body) {
      return errorResponse(400, 'Cuerpo de solicitud inválido', ERROR_CODES.VALIDATION_ERROR);
    }

    // Validate input with Zod
    const parsed = createRegistrationSchema.safeParse(body);

    if (!parsed.success) {
      const details = formatZodErrors(parsed.error);
      const firstMessage = parsed.error.issues[0]?.message ?? 'Datos inválidos';
      return errorResponse(400, firstMessage, ERROR_CODES.VALIDATION_ERROR, details);
    }

    const { game_id, name, whatsapp, skill_level } = parsed.data;

    const supabase = createServerClient();

    // Atomic registration via RPC — handles concurrency, duplicate checks, and capacity
    const { data, error } = await supabase.rpc('register_player', {
      p_game_id: game_id,
      p_name: name,
      p_whatsapp: whatsapp,
      p_skill_level: skill_level,
      p_hold_minutes: 15,
    });

    if (error) {
      console.error('RPC error in register_player:', error);
      return errorResponse(500, 'Error al registrar jugador', ERROR_CODES.INTERNAL_ERROR);
    }

    // The RPC returns an error code string on business-rule failures
    if (data?.error) {
      const rpcError = data.error as string;

      switch (rpcError) {
        case 'GAME_NOT_FOUND':
          return errorResponse(404, 'Partido no encontrado', ERROR_CODES.GAME_NOT_FOUND);
        case 'GAME_FULL':
          return errorResponse(409, 'No hay cupos disponibles', ERROR_CODES.GAME_FULL);
        case 'ALREADY_REGISTERED':
          return errorResponse(
            409,
            'Este número de WhatsApp ya está registrado para este partido',
            ERROR_CODES.ALREADY_REGISTERED
          );
        default:
          return errorResponse(500, 'Error inesperado', ERROR_CODES.INTERNAL_ERROR);
      }
    }

    const registration = data.registration;
    const gamePriceCents = data.game_price_cents as number;
    const gameYape = (data.game_yape_number as string) || YAPE_NUMBER;
    const gamePlin = (data.game_plin_number as string) || PLIN_NUMBER;

    const response: CreateRegistrationResponse = {
      registration,
      payment_info: {
        amount_cents: gamePriceCents,
        yape_number: gameYape,
        plin_number: gamePlin,
        hold_expires_at: registration.hold_expires_at,
      },
    };

    return NextResponse.json(response, { status: 201 });
  } catch (err) {
    console.error('Unexpected error in POST /api/registrations:', err);
    return errorResponse(500, 'Error interno del servidor', ERROR_CODES.INTERNAL_ERROR);
  }
}
