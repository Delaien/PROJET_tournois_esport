import { asyncHandler } from '../utils/asyncHandler.js';
import { success, created } from '../utils/responseHelper.js';
import * as teamService from '../services/teamService.js';

const parseId = (value) => {
  const parsed = parseInt(value, 10);
  return Number.isNaN(parsed) ? null : parsed;
};

export const listTeams = asyncHandler(async (req, res) => {
  const teams = await teamService.listTeams();
  res.json(success(teams));
});

export const getTeam = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);

  if (!id) {
    const err = new Error('Invalid team id');
    err.statusCode = 400;
    throw err;
  }

  const team = await teamService.getTeamById(id);

  if (!team) {
    const err = new Error('Team not found');
    err.statusCode = 404;
    throw err;
  }

  res.json(success(team));
});

export const createTeam = asyncHandler(async (req, res) => {
  const team = await teamService.createTeam(req.body, req.user.id);
  res.status(201).json(created(team));
});

export const updateTeam = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);

  if (!id) {
    const err = new Error('Invalid team id');
    err.statusCode = 400;
    throw err;
  }

  const team = await teamService.updateTeam(id, req.body, req.user.id);

  res.json(success(team));
});

export const deleteTeam = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);

  if (!id) {
    const err = new Error('Invalid team id');
    err.statusCode = 400;
    throw err;
  }

  await teamService.deleteTeam(id, req.user.id);

  res.json(success({ deleted: true }));
});
