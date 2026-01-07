import { z } from 'zod';

export const TOURNAMENT_FORMATS = ['SOLO', 'TEAM'];
export const TOURNAMENT_STATUSES = [
  'DRAFT',
  'OPEN',
  'ONGOING',
  'COMPLETED',
  'CANCELLED'
];

const baseTournamentSchema = z.object({
  name: z.string().min(3, 'name doit faire au moins 3 caracteres.'),
  game: z.string().min(2, 'game est requis.'),
  format: z.enum(TOURNAMENT_FORMATS),
  maxParticipants: z.coerce.number().int().positive('maxParticipants invalide.'),
  prizePool: z.coerce.number().min(0, 'prizePool doit etre >= 0.'),
  startDate: z.coerce.date({ message: 'startDate invalide.' }),
  endDate: z.coerce.date({ message: 'endDate invalide.' }).optional()
});

export const createTournamentSchema = baseTournamentSchema.superRefine(
  (data, ctx) => {
    if (data.endDate && data.endDate <= data.startDate) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'endDate doit etre apres startDate.',
        path: ['endDate']
      });
    }
  }
);

export const updateTournamentSchema = baseTournamentSchema
  .partial()
  .superRefine((data, ctx) => {
    if (data.startDate && data.endDate && data.endDate <= data.startDate) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'endDate doit etre apres startDate.',
        path: ['endDate']
      });
    }
  });

export const updateTournamentStatusSchema = z.object({
  status: z.enum(TOURNAMENT_STATUSES)
});
