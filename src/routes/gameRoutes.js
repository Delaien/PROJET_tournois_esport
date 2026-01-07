/**
 * @swagger
 * tags:
 *   name: Games
 *   description: API de gestion des jeux vidéo
 */

/**
 * @swagger
 * /api/games:
 *   get:
 *     summary: Liste les jeux (avec filtres et pagination)
 *     tags: [Games]
 *     parameters:
 *       - in: query
 *         name: genre
 *         schema:
 *           type: string
 *         description: Filtre par genre (par exemple FPS ou RPG)
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Nombre de jeux à retourner
 *       - in: query
 *         name: offset
 *         schema:
 *           type: integer
 *         description: Décalage pour la pagination
 *     responses:
 *       200:
 *         description: Liste paginée de jeux
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/GameListResponse'
 *   post:
 *     summary: Crée un nouveau jeu (authentifié)
 *     tags: [Games]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/GameInput'
 *     responses:
 *       201:
 *         description: Jeu créé
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Game'
 *       400:
 *         description: Erreur de validation
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Non authentifié
 *
 * /api/games/{id}:
 *   get:
 *     summary: Récupère un jeu par son ID
 *     tags: [Games]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Jeu trouvé
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Game'
 *       400:
 *         description: ID invalide
 *       404:
 *         description: Jeu non trouvé
 *   put:
 *     summary: Met à jour un jeu existant (authentifié)
 *     tags: [Games]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/GameInput'
 *     responses:
 *       200:
 *         description: Jeu mis à jour
 *       400:
 *         description: Erreur de validation ou ID invalide
 *       401:
 *         description: Non authentifié
 *       404:
 *         description: Jeu non trouvé
 *   delete:
 *     summary: Supprime un jeu (authentifié)
 *     tags: [Games]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       204:
 *         description: Jeu supprimé
 *       400:
 *         description: ID invalide
 *       401:
 *         description: Non authentifié
 *       404:
 *         description: Jeu non trouvé
 */


import { Router } from 'express';
import validate from '../middlewares/validate.js';
import { gameSchema } from '../schemas/gameSchema.js';
import {
  listGames,
  getGame,
  createGame,
  updateGame,
  deleteGame
} from '../controllers/gameController.js';
import { authenticate } from '../middlewares/authenticate.js';

const router = Router();

router.get('/', listGames);
router.get('/:id', getGame);

router.post('/', authenticate, validate(gameSchema), createGame);
router.put('/:id', authenticate, validate(gameSchema), updateGame);
router.delete('/:id', authenticate, deleteGame);

export default router;
