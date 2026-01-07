/**
 * @swagger
 * x-internal: true
 * description: Schéma Zod pour la validation des données Game (API + formulaires).
 */

import { z } from 'zod';

export const GAME_GENRES = ['FPS', 'MOBA', 'RPG', 'Battle Royale', 'Sport', 'Party', 'Coop', 'Puzzle'];

export const gameSchema = z.object({
  name: z
    .string({ required_error: 'Le nom est obligatoire.' })
    .min(2, 'Le nom doit faire au moins 2 caractères.')
    .max(100, 'Le nom ne peut pas dépasser 100 caractères.'),

  genre: z.enum(GAME_GENRES, {
    errorMap: () => ({
      message: `Le genre doit être parmi : ${GAME_GENRES.join(', ')}.`
    })
  }),

  maxPlayers: z.coerce
    .number({
      required_error: 'Le nombre maximum de joueurs est obligatoire.',
      invalid_type_error: 'maxPlayers doit être un nombre.'
    })
    .int('maxPlayers doit être un entier.')
    .min(1, 'Il doit y avoir au moins 1 joueur.')
    .max(100, 'Le nombre de joueurs ne peut pas dépasser 100.'),

  description: z
    .string()
    .max(500, 'La description ne peut pas dépasser 500 caractères.')
    .optional()
});
