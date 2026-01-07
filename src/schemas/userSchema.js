import { z } from 'zod';

export const USER_ROLES = ['PLAYER', 'ORGANIZER', 'ADMIN'];

export const userSchema = z.object({
  email: z.string().email('Email invalide.'),
  username: z
    .string()
    .min(3, 'Username trop court.')
    .max(20, 'Username trop long.'),
  role: z.enum(USER_ROLES).default('PLAYER')
});
