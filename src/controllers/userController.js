/**
 * @swagger
 * x-internal: true
 * description: Contrôleur admin pour la gestion des utilisateurs.
 */

import { asyncHandler } from '../utils/asyncHandler.js';
import { success } from '../utils/responseHelper.js';
import * as userService from '../services/userService.js';

export const getAllUsers = asyncHandler(async (req, res) => {
  const users = await userService.listUsers();
  res.json(success(users, { count: users.length }));
});

export const deleteUser = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    const err = new Error('Invalid id');
    err.statusCode = 400;
    throw err;
  }

  const existing = await userService.getUserById(id);
  if (!existing) {
    const err = new Error('User not found');
    err.statusCode = 404;
    throw err;
  }

  await userService.deleteUser(id);

  res.status(204).send();
});
