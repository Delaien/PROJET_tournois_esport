/**
 * @swagger
 * tags:
 *   name: Tournaments
 *   description: Gestion des tournois et inscriptions
 */
/**
 * @swagger
 * /api/tournaments:
 *   get:
 *     summary: Liste des tournois
 *     tags: [Tournaments]
 *     parameters:
 *       - in: query
 *         name: status
 *         schema: { type: string }
 *       - in: query
 *         name: game
 *         schema: { type: string }
 *       - in: query
 *         name: format
 *         schema: { type: string }
 *       - in: query
 *         name: page
 *         schema: { type: integer }
 *       - in: query
 *         name: limit
 *         schema: { type: integer }
 *   post:
 *     summary: Creer un tournoi
 *     tags: [Tournaments]
 *     security: [{ bearerAuth: [] }]
 * /api/tournaments/{id}:
 *   get:
 *     summary: Detail d'un tournoi
 *     tags: [Tournaments]
 *   put:
 *     summary: Modifier un tournoi
 *     tags: [Tournaments]
 *     security: [{ bearerAuth: [] }]
 *   delete:
 *     summary: Supprimer un tournoi
 *     tags: [Tournaments]
 *     security: [{ bearerAuth: [] }]
 * /api/tournaments/{id}/status:
 *   patch:
 *     summary: Changer le statut d'un tournoi
 *     tags: [Tournaments]
 *     security: [{ bearerAuth: [] }]
 * /api/tournaments/{tournamentId}/register:
 *   post:
 *     summary: Inscription a un tournoi
 *     tags: [Tournaments]
 *     security: [{ bearerAuth: [] }]
 * /api/tournaments/{tournamentId}/registrations:
 *   get:
 *     summary: Liste des inscriptions d'un tournoi
 *     tags: [Tournaments]
 *     security: [{ bearerAuth: [] }]
 * /api/tournaments/{tournamentId}/registrations/{id}:
 *   patch:
 *     summary: Modifier le statut d'une inscription
 *     tags: [Tournaments]
 *     security: [{ bearerAuth: [] }]
 *   delete:
 *     summary: Supprimer une inscription (si PENDING)
 *     tags: [Tournaments]
 *     security: [{ bearerAuth: [] }]
 */
import { Router } from 'express';
import {
  listTournaments,
  getTournament,
  createTournament,
  updateTournament,
  deleteTournament,
  updateTournamentStatus
} from '../controllers/tournamentController.js';
import {
  registerToTournament,
  listRegistrations,
  updateRegistrationStatus,
  deleteRegistration
} from '../controllers/registrationController.js';
import { authenticate } from '../middlewares/authenticate.js';
import { authorize } from '../middlewares/authorize.js';
import validate from '../middlewares/validate.js';
import {
  createTournamentSchema,
  updateTournamentSchema,
  updateTournamentStatusSchema
} from '../schemas/tournamentSchema.js';
import {
  createRegistrationSchema,
  updateRegistrationStatusSchema
} from '../schemas/registrationSchema.js';

const router = Router();

router.get('/', listTournaments);
router.get('/:id', getTournament);

router.post(
  '/',
  authenticate,
  authorize('ORGANIZER', 'ADMIN'),
  validate(createTournamentSchema),
  createTournament
);

router.put(
  '/:id',
  authenticate,
  authorize('ORGANIZER', 'ADMIN'),
  validate(updateTournamentSchema),
  updateTournament
);

router.delete(
  '/:id',
  authenticate,
  authorize('ORGANIZER', 'ADMIN'),
  deleteTournament
);

router.patch(
  '/:id/status',
  authenticate,
  authorize('ORGANIZER', 'ADMIN'),
  validate(updateTournamentStatusSchema),
  updateTournamentStatus
);

router.post(
  '/:tournamentId/register',
  authenticate,
  validate(createRegistrationSchema),
  registerToTournament
);

router.get(
  '/:tournamentId/registrations',
  authenticate,
  listRegistrations
);

router.patch(
  '/:tournamentId/registrations/:id',
  authenticate,
  validate(updateRegistrationStatusSchema),
  updateRegistrationStatus
);

router.delete(
  '/:tournamentId/registrations/:id',
  authenticate,
  deleteRegistration
);

export default router;
