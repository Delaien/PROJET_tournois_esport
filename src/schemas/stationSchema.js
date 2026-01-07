/**
 * @swagger
 * x-internal: true
 * description: Schéma Zod pour la validation des stations (status + specs).
 */

import { z } from 'zod';

export const STATION_STATUSES = ['available', 'occupied', 'maintenance'];

export const stationSchema = z.object({
  name: z
    .string({ required_error: 'Le nom de la station est obligatoire.' })
    .min(2, 'Le nom doit faire au moins 2 caractères.')
    .max(50, 'Le nom ne peut pas dépasser 50 caractères.'),

  status: z.enum(STATION_STATUSES, {
    errorMap: () => ({
      message: `Le statut doit être parmi : ${STATION_STATUSES.join(', ')}.`
    })
  }),

  specs: z
    .object({
      cpu: z
        .string()
        .min(2, 'Le CPU doit faire au moins 2 caractères.')
        .max(100, 'Le CPU ne peut pas dépasser 100 caractères.')
        .optional(),
      gpu: z
        .string()
        .min(2, 'Le GPU doit faire au moins 2 caractères.')
        .max(100, 'Le GPU ne peut pas dépasser 100 caractères.')
        .optional(),
      ram: z
        .string()
        .min(2, 'La RAM doit faire au moins 2 caractères.')
        .max(50, 'La RAM ne peut pas dépasser 50 caractères.')
        .optional(),
      storage: z
        .string()
        .min(2, 'Le stockage doit faire au moins 2 caractères.')
        .max(50, 'Le stockage ne peut pas dépasser 50 caractères.')
        .optional()
    })
    .strict()
    .optional()
});
