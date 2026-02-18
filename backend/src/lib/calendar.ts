import type { Game } from '@/types';

function formatDateForGoogle(date: Date): string {
  return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
}

/**
 * Generate a Google Calendar "Add to Calendar" URL for a game.
 */
export function generateGoogleCalendarLink(game: Pick<Game, 'title' | 'date' | 'start_time' | 'end_time' | 'price_cents' | 'location'>): string {
  const startDate = new Date(`${game.date}T${game.start_time}:00`);
  const endDate = new Date(`${game.date}T${game.end_time}:00`);

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: game.title,
    dates: `${formatDateForGoogle(startDate)}/${formatDateForGoogle(endDate)}`,
    details: `Liga - ${game.title}\nPrecio: S/${game.price_cents / 100}`,
    location: game.location || '',
  });

  return `https://calendar.google.com/calendar/render?${params}`;
}
