/**
 * @swagger
 * x-internal: true
 * description: Schéma de validation Zod pour les réservations (Booking).
 */

import { z } from 'zod';

export const BOOKING_STATUSES = ['confirmed', 'cancelled', 'completed'];

export const bookingSchema = z
  .object({
    userId: z.coerce.number().int().positive({
      message: 'userId doit être un entier positif.'
    }),
    stationId: z.coerce.number().int().positive({
      message: 'stationId doit être un entier positif.'
    }),
    startTime: z.coerce.date({
      message: 'startTime doit être une date valide.'
    }),
    endTime: z.coerce.date({
      message: 'endTime doit être une date valide.'
    }),
    status: z
      .enum(BOOKING_STATUSES, {
        message: 'status doit être parmi confirmed, cancelled, completed.'
      })
      .default('confirmed')
  })
  .refine((data) => data.endTime > data.startTime, {
    message: 'endTime doit être postérieure à startTime.',
    path: ['endTime']
  });
