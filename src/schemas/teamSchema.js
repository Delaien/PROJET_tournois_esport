import { z } from 'zod';

const tagRegex = /^[A-Z0-9]{3,5}$/;

export const createTeamSchema = z.object({
  name: z.string().min(3, 'name doit faire au moins 3 caracteres.').max(50),
  tag: z
    .string()
    .regex(tagRegex, 'tag: 3-5 caracteres, majuscules et chiffres.')
});

export const updateTeamSchema = createTeamSchema.partial();
