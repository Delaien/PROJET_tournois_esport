/**
 * @swagger
 * x-internal: true
 * description: Attache l'utilisateur courant à partir du cookie JWT sans bloquer en cas d'erreur.
 */

import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export const attachUser = (req, res, next) => {
  res.locals.currentUser = null;
  req.user = undefined;

  const token = req.cookies?.auth_token;

  if (!token) {
    return next();
  }

  try {
    const decoded = jwt.verify(token, env.JWT_SECRET);
    req.user = decoded;
    res.locals.currentUser = decoded;
  } catch (error) {
    req.user = undefined;
    res.locals.currentUser = null;
  }

  next();
};
