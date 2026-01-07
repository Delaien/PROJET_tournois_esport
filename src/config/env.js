/**
 * @swagger
 * x-internal: true
 * description: Validation des variables d'environnement pour le projet LAN Party.
 */

import 'dotenv/config';
import { z } from 'zod';

const envSchema = z.object({
  PORT: z.string().default('3000').transform(Number),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  DATABASE_URL: z.string().min(1, "DATABASE_URL est requis"),

  JWT_SECRET: z.string()
    .min(32, "JWT_SECRET doit contenir au minimum 32 caractères"),
  JWT_EXPIRES_IN: z.string().default("24h")
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error("Erreur de configuration des variables d'environnement :");
  console.error(parsed.error.issues);
  throw new Error("Variables d'environnement invalides");
}

export const env = parsed.data;
