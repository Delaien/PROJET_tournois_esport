import { asyncHandler } from '../utils/asyncHandler.js';
import { success, created } from '../utils/responseHelper.js';
import * as tournamentService from '../services/tournamentService.js';

const parseId = (value) => {
  const parsed = parseInt(value, 10);
  return Number.isNaN(parsed) ? null : parsed;
};

export const listTournaments = asyncHandler(async (req, res) => {
  const { status, game, format, page, limit } = req.query;
  const result = await tournamentService.listTournaments({
    status,
    game,
    format,
    page,
    limit
  });

  res.json(success(result));
});

export const getTournament = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);

  if (!id) {
    const err = new Error('Invalid tournament id');
    err.statusCode = 400;
    throw err;
  }

  const tournament = await tournamentService.getTournamentById(id);

  if (!tournament) {
    const err = new Error('Tournament not found');
    err.statusCode = 404;
    throw err;
  }

  res.json(success(tournament));
});

export const createTournament = asyncHandler(async (req, res) => {
  const tournament = await tournamentService.createTournament(
    req.body,
    req.user.id
  );

  res.status(201).json(created(tournament));
});

export const updateTournament = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);

  if (!id) {
    const err = new Error('Invalid tournament id');
    err.statusCode = 400;
    throw err;
  }

  const tournament = await tournamentService.updateTournament(id, req.body);

  res.json(success(tournament));
});

export const deleteTournament = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);

  if (!id) {
    const err = new Error('Invalid tournament id');
    err.statusCode = 400;
    throw err;
  }

  await tournamentService.deleteTournament(id);

  res.json(success({ deleted: true }));
});

export const updateTournamentStatus = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);

  if (!id) {
    const err = new Error('Invalid tournament id');
    err.statusCode = 400;
    throw err;
  }

  const tournament = await tournamentService.changeTournamentStatus(
    id,
    req.body.status,
    req.user
  );

  res.json(success(tournament));
});
