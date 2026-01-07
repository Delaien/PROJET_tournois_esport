/**
 * @swagger
 * x-internal: true
 * description: Contrôleur pour l'API Game (listage, détail, création, modification, suppression).
 */

import { asyncHandler } from '../utils/asyncHandler.js';
import { success, created, error as errorBody } from '../utils/responseHelper.js';
import * as gameService from '../services/gameService.js';

export const listGames = asyncHandler(async (req, res) => {
  const { genre, limit, offset } = req.query;

  const { total, count, games } = await gameService.listGames({
    genre,
    limit,
    offset
  });

  res.json(success(games, { total, count }));
});

export const getGame = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    const err = new Error('Invalid id');
    err.statusCode = 400;
    throw err;
  }

  const game = await gameService.getGameById(id);

  if (!game) {
    const err = new Error('Game not found');
    err.statusCode = 404;
    throw err;
  }

  res.json(success(game));
});

export const createGame = asyncHandler(async (req, res) => {
  const gameData = req.body;

  const newGame = await gameService.createGame(gameData);

  res.status(201).json(created(newGame));
});

export const updateGame = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    const err = new Error('Invalid id');
    err.statusCode = 400;
    throw err;
  }

  const existing = await gameService.getGameById(id);
  if (!existing) {
    const err = new Error('Game not found');
    err.statusCode = 404;
    throw err;
  }

  const updated = await gameService.updateGame(id, req.body);

  res.json(success(updated));
});

export const deleteGame = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    const err = new Error('Invalid id');
    err.statusCode = 400;
    throw err;
  }

  const existing = await gameService.getGameById(id);
  if (!existing) {
    const err = new Error('Game not found');
    err.statusCode = 404;
    throw err;
  }

  await gameService.deleteGame(id);

  res.status(204).send();
});
