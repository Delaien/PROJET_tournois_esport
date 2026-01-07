/**
 * @swagger
 * tags:
 *   name: Stations
 *   description: API de gestion des stations pour la LAN
 */

/**
 * @swagger
 * /api/stations:
 *   get:
 *     summary: Liste toutes les stations
 *     tags: [Stations]
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *         description: Filtre par statut (par exemple available ou maintenance)
 *     responses:
 *       200:
 *         description: Liste des stations
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/StationListResponse'
 *   post:
 *     summary: Crée une nouvelle station (authentifié)
 *     tags: [Stations]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/StationInput'
 *     responses:
 *       201:
 *         description: Station créée
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Station'
 *       400:
 *         description: Erreur de validation
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Non authentifié
 *
 * /api/stations/{id}:
 *   get:
 *     summary: Récupère une station par son ID
 *     tags: [Stations]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Station trouvée
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Station'
 *       400:
 *         description: ID invalide
 *       404:
 *         description: Station non trouvée
 *   put:
 *     summary: Met à jour une station (authentifié)
 *     tags: [Stations]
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
 *             $ref: '#/components/schemas/StationInput'
 *     responses:
 *       200:
 *         description: Station mise à jour
 *       400:
 *         description: Erreur de validation ou ID invalide
 *       401:
 *         description: Non authentifié
 *       404:
 *         description: Station non trouvée
 *   delete:
 *     summary: Supprime une station (authentifié)
 *     tags: [Stations]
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
 *         description: Station supprimée
 *       400:
 *         description: ID invalide
 *       401:
 *         description: Non authentifié
 *       404:
 *         description: Station non trouvée
 */


import { Router } from 'express';
import validate from '../middlewares/validate.js';
import { stationSchema } from '../schemas/stationSchema.js';
import {
  listStations,
  getStation,
  createStation,
  updateStation,
  deleteStation
} from '../controllers/stationController.js';
import { authenticate } from '../middlewares/authenticate.js';

const router = Router();

router.get('/', listStations);
router.get('/:id', getStation);

router.post('/', authenticate, validate(stationSchema), createStation);
router.put('/:id', authenticate, validate(stationSchema), updateStation);
router.delete('/:id', authenticate, deleteStation);

export default router;
