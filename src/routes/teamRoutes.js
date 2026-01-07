/**
 * @swagger
 * tags:
 *   name: Teams
 *   description: Gestion des equipes
 */
/**
 * @swagger
 * /api/teams:
 *   get:
 *     summary: Liste des equipes
 *     tags: [Teams]
 *   post:
 *     summary: Creer une equipe
 *     tags: [Teams]
 *     security: [{ bearerAuth: [] }]
 * /api/teams/{id}:
 *   get:
 *     summary: Detail d'une equipe
 *     tags: [Teams]
 *   put:
 *     summary: Modifier une equipe
 *     tags: [Teams]
 *     security: [{ bearerAuth: [] }]
 *   delete:
 *     summary: Supprimer une equipe
 *     tags: [Teams]
 *     security: [{ bearerAuth: [] }]
 */
import { Router } from 'express';
import {
  listTeams,
  getTeam,
  createTeam,
  updateTeam,
  deleteTeam
} from '../controllers/teamController.js';
import { authenticate } from '../middlewares/authenticate.js';
import validate from '../middlewares/validate.js';
import { createTeamSchema, updateTeamSchema } from '../schemas/teamSchema.js';

const router = Router();

router.get('/', listTeams);
router.get('/:id', getTeam);

router.post('/', authenticate, validate(createTeamSchema), createTeam);
router.put('/:id', authenticate, validate(updateTeamSchema), updateTeam);
router.delete('/:id', authenticate, deleteTeam);

export default router;
