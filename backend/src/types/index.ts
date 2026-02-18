// ============================================================
// Liga MVP — Type Definitions
// Matches API_Contracts.md exactly
// ============================================================

// --- Game ---

export type GameStatus = 'open' | 'full' | 'cancelled' | 'completed';

export interface Game {
  id: string;
  title: string;
  sport: 'volleyball';
  date: string;
  start_time: string;
  end_time: string;
  max_players: number;
  current_players: number;
  confirmed_players: number;
  price_cents: number;
  location: string | null;
  notes: string | null;
  status: GameStatus;
  yape_number: string | null;
  plin_number: string | null;
  created_at: string;
  updated_at: string;
}

// --- Registration ---

export type SkillLevel = 1 | 2 | 3 | 4 | 5;
export type PaymentStatus = 'pending' | 'confirmed' | 'refunded';

export interface Registration {
  id: string;
  game_id: string;
  name: string;
  whatsapp: string;
  skill_level: SkillLevel;
  payment_status: PaymentStatus;
  hold_expires_at: string | null;
  payment_reminder_sent: boolean;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

// --- Admin ---

export interface AdminUser {
  id: string;
  email: string;
  created_at: string;
}

// --- API Responses ---

export interface ErrorResponse {
  error: string;
  code: string;
  details?: Record<string, string>;
}

export interface GamesListResponse {
  games: Game[];
  count: number;
}

export interface GameDetailResponse {
  game: Game;
}

export interface CreateRegistrationResponse {
  registration: Registration;
  payment_info: {
    amount_cents: number;
    yape_number: string;
    plin_number: string;
    hold_expires_at: string;
  };
}

export interface RegistrationDetailResponse {
  registration: Registration;
  game: Pick<Game, 'id' | 'title' | 'date' | 'start_time' | 'end_time' | 'location'>;
  payment_info: {
    amount_cents: number;
    yape_number: string;
    plin_number: string;
    qr_image_url: string;
  };
}

// --- Admin API Responses ---

export interface AdminLoginResponse {
  user: AdminUser;
  token: string;
  expires_at: string;
}

export interface AdminGamesListResponse {
  games: Game[];
  total: number;
  limit: number;
  offset: number;
}

export interface CreateGameResponse {
  game: Game;
}

export interface UpdateGameResponse {
  game: Game;
}

export interface GameRegistrationsResponse {
  game: Game;
  registrations: Registration[];
  summary: {
    total: number;
    pending: number;
    confirmed: number;
    refunded: number;
  };
}

export interface UpdateRegistrationResponse {
  registration: Registration;
}

// --- Request Types ---

export interface CreateRegistrationRequest {
  game_id: string;
  name: string;
  whatsapp: string;
  skill_level: SkillLevel;
}

export interface CreateGameRequest {
  title: string;
  date: string;
  start_time: string;
  end_time: string;
  max_players: number;
  price_cents: number;
  location?: string;
  notes?: string;
}

export interface UpdateGameRequest {
  title?: string;
  date?: string;
  start_time?: string;
  end_time?: string;
  max_players?: number;
  price_cents?: number;
  location?: string;
  notes?: string;
  status?: 'open' | 'cancelled' | 'completed';
}

export interface AdminLoginRequest {
  email: string;
  password: string;
}

export interface UpdateRegistrationRequest {
  payment_status?: PaymentStatus;
}

// --- Error Codes ---

export const ERROR_CODES = {
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  GAME_NOT_FOUND: 'GAME_NOT_FOUND',
  GAME_FULL: 'GAME_FULL',
  ALREADY_REGISTERED: 'ALREADY_REGISTERED',
  REGISTRATION_NOT_FOUND: 'REGISTRATION_NOT_FOUND',
  PAST_DATE_NOT_ALLOWED: 'PAST_DATE_NOT_ALLOWED',
  UNAUTHORIZED: 'UNAUTHORIZED',
  FORBIDDEN: 'FORBIDDEN',
  INTERNAL_ERROR: 'INTERNAL_ERROR',
} as const;
