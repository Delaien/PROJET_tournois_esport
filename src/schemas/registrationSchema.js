import { z } from 'zod';

export const REGISTRATION_STATUSES = [
  'PENDING',
  'CONFIRMED',
  'REJECTED',
  'WITHDRAWN'
];

export const createRegistrationSchema = z.object({
  teamId: z.coerce.number().int().positive().optional()
});

export const updateRegistrationStatusSchema = z.object({
  status: z.enum(REGISTRATION_STATUSES)
});
