/**
 * @swagger
 * tags:
 *   name: AuthViews
 *   description: Routes de vues pour l'authentification (EJS).
 */

/**
 * @swagger
 * /register:
 *   get:
 *     summary: Affiche le formulaire d'inscription (EJS)
 *     tags: [AuthViews]
 *   post:
 *     summary: Traite l'inscription depuis le formulaire
 *     tags: [AuthViews]
 *
 * /login:
 *   get:
 *     summary: Affiche le formulaire de connexion (EJS)
 *     tags: [AuthViews]
 *   post:
 *     summary: Traite la connexion depuis le formulaire
 *     tags: [AuthViews]
 *
 * /logout:
 *   get:
 *     summary: Déconnecte l'utilisateur (supprime le token) et redirige
 *     tags: [AuthViews]
 */

import { Router } from 'express';
import {
  showRegisterPage,
  handleRegister,
  showLoginPage,
  handleLogin,
  logout
} from '../controllers/viewAuthController.js';

const router = Router();

router.get('/register', showRegisterPage);
router.post('/register', handleRegister);
router.get('/login', showLoginPage);
router.post('/login', handleLogin);
router.get('/logout', logout);

export default router;
