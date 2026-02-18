import { NextResponse } from 'next/server';
import type { ErrorResponse } from '@/types';

/**
 * Return a JSON error response following the API contract format.
 */
export function errorResponse(
  status: number,
  error: string,
  code: string,
  details?: Record<string, string>
): NextResponse<ErrorResponse> {
  const body: ErrorResponse = { error, code };
  if (details) body.details = details;
  return NextResponse.json(body, { status });
}

/**
 * Format price_cents to display string (e.g. 2000 → "S/20")
 */
export function formatPrice(priceCents: number): string {
  return `S/${(priceCents / 100).toFixed(priceCents % 100 === 0 ? 0 : 2)}`;
}

/**
 * Get today's date in ISO format (YYYY-MM-DD) using Lima timezone.
 */
export function getTodayISO(): string {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'America/Lima' });
}
