import { z } from 'zod';

const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
const usernameRegex = /^[A-Za-z0-9_]{3,20}$/;

export const registerSchema = z.object({
  email: z.string().email('Email invalide.'),
  username: z
    .string()
    .regex(
      usernameRegex,
      'Username: 3-20 caracteres, alphanumerique + underscore.'
    ),
  password: z
    .string()
    .regex(
      passwordRegex,
      'Password: 8 caracteres min, 1 majuscule, 1 minuscule, 1 chiffre.'
    )
});

export const loginSchema = z.object({
  email: z.string().email('Email invalide.'),
  password: z.string().min(1, 'Password requis.')
});
