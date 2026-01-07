/**
 * @swagger
 * x-internal: true
 * description: Contrôleur d'authentification (register, login, profile).
 */

import { asyncHandler } from '../utils/asyncHandler.js';
import { success, created } from '../utils/responseHelper.js';
import * as authService from '../services/authService.js';

export const register = asyncHandler(async (req, res) => {
  const { email, username, password } = req.body;

  if (!email || !username || !password) {
    const err = new Error('email, username and password are required');
    err.statusCode = 400;
    throw err;
  }

  const user = await authService.register({ email, username, password });
  const token = authService.generateToken(user);

  const { password: _ignored, ...safeUser } = user;

  res.status(201).json(
    created({
      user: safeUser,
      token
    })
  );
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    const err = new Error('email and password are required');
    err.statusCode = 400;
    throw err;
  }

  const { user, token } = await authService.login({ email, password });

  const { password: _ignored, ...safeUser } = user;

  res.json(
    success({
      user: safeUser,
      token
    })
  );
});

export const profile = asyncHandler(async (req, res) => {
  const userId = req.user?.id;

  const user = await authService.getUserById(userId);

  if (!user) {
    const err = new Error('User not found');
    err.statusCode = 404;
    throw err;
  }

  const { password: _ignored, ...safeUser } = user;

  res.json(success(safeUser));
});
