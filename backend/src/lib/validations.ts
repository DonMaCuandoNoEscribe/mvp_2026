import { z } from 'zod';

export const createRegistrationSchema = z.object({
  game_id: z
    .string({ message: 'ID de partido inválido' })
    .uuid('ID de partido inválido'),
  name: z
    .string({ message: 'Ingresa tu nombre' })
    .min(1, 'Ingresa tu nombre')
    .max(100, 'El nombre no puede tener más de 100 caracteres')
    .transform((v) => v.trim()),
  whatsapp: z
    .string({ message: 'Ingresa un número válido (9 dígitos)' })
    .regex(/^9\d{8}$/, 'El número debe comenzar con 9 y tener 9 dígitos'),
  skill_level: z
    .number({ message: 'Selecciona tu nivel (1-5)' })
    .int('Selecciona tu nivel (1-5)')
    .min(1, 'Selecciona tu nivel (1-5)')
    .max(5, 'Selecciona tu nivel (1-5)'),
});

export const createGameSchema = z.object({
  title: z
    .string({ message: 'Ingresa un título' })
    .min(1, 'Ingresa un título')
    .max(200, 'El título no puede tener más de 200 caracteres'),
  date: z
    .string({ message: 'Selecciona una fecha' })
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Formato de fecha inválido (YYYY-MM-DD)'),
  start_time: z
    .string({ message: 'Selecciona hora de inicio' })
    .regex(/^\d{2}:\d{2}$/, 'Formato de hora inválido (HH:mm)'),
  end_time: z
    .string({ message: 'Selecciona hora de fin' })
    .regex(/^\d{2}:\d{2}$/, 'Formato de hora inválido (HH:mm)'),
  max_players: z
    .number({ message: 'Ingresa el máximo de jugadores' })
    .int()
    .min(2, 'Mínimo 2 jugadores')
    .max(50, 'Máximo 50 jugadores'),
  price_cents: z
    .number({ message: 'Ingresa el precio' })
    .int()
    .min(0, 'El precio no puede ser negativo')
    .max(100000, 'El precio no puede ser mayor a S/1000'),
  location: z
    .string()
    .max(500, 'La ubicación no puede tener más de 500 caracteres')
    .optional(),
  notes: z
    .string()
    .max(1000, 'Las notas no pueden tener más de 1000 caracteres')
    .optional(),
});

export const updateGameSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  start_time: z.string().regex(/^\d{2}:\d{2}$/).optional(),
  end_time: z.string().regex(/^\d{2}:\d{2}$/).optional(),
  max_players: z.number().int().min(2).max(50).optional(),
  price_cents: z.number().int().min(0).max(100000).optional(),
  location: z.string().max(500).optional(),
  notes: z.string().max(1000).optional(),
  status: z.enum(['open', 'cancelled', 'completed']).optional(),
});

export const adminLoginSchema = z.object({
  email: z
    .string({ message: 'Ingresa tu email' })
    .email('Email inválido'),
  password: z
    .string({ message: 'Ingresa tu contraseña' })
    .min(1, 'Ingresa tu contraseña'),
});

/**
 * Extract Zod errors as a field-level details map for the API error response.
 */
export function formatZodErrors(error: z.ZodError): Record<string, string> {
  const details: Record<string, string> = {};
  for (const issue of error.issues) {
    const field = issue.path.join('.');
    if (!details[field]) {
      details[field] = issue.message;
    }
  }
  return details;
}
