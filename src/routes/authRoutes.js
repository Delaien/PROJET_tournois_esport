/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: Endpoints d'authentification (JWT)
 */

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Inscription d'un nouvel utilisateur
 *     tags: [Auth]
 *
 * /api/auth/login:
 *   post:
 *     summary: Connexion d'un utilisateur existant
 *     tags: [Auth]
 *
 * /api/auth/profile:
 *   get:
 *     summary: Récupère le profil de l'utilisateur connecté
 *     tags: [Auth]
 */

import { Router } from 'express';
import { register, login, profile } from '../controllers/authController.js';
import { authenticate } from '../middlewares/authenticate.js';
import validate from '../middlewares/validate.js';
import { registerSchema, loginSchema } from '../schemas/authSchema.js';

const router = Router();

router.post('/register', validate(registerSchema), register);
router.post('/login', validate(loginSchema), login);
router.get('/profile', authenticate, profile);

export default router;
