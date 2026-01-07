/**
 * @swagger
 * tags:
 *   name: Users
 *   description: Routes d'administration des utilisateurs (admin uniquement)
 */

/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Liste tous les utilisateurs (admin uniquement)
 *     tags: [Users]
 *
 * /api/users/{id}:
 *   delete:
 *     summary: Supprime un utilisateur (admin uniquement)
 *     tags: [Users]
 */

import { Router } from 'express';
import { getAllUsers, deleteUser } from '../controllers/userController.js';
import { authenticate } from '../middlewares/authenticate.js';
import { authorize } from '../middlewares/authorize.js';

const router = Router();

router.get('/', authenticate, authorize('admin'), getAllUsers);
router.delete('/:id', authenticate, authorize('admin'), deleteUser);

export default router;
