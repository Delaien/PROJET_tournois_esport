import { asyncHandler } from '../utils/asyncHandler.js';
import { success, created } from '../utils/responseHelper.js';
import * as registrationService from '../services/registrationService.js';

const parseId = (value) => {
  const parsed = parseInt(value, 10);
  return Number.isNaN(parsed) ? null : parsed;
};

export const registerToTournament = asyncHandler(async (req, res) => {
  const tournamentId = parseId(req.params.tournamentId);

  if (!tournamentId) {
    const err = new Error('Invalid tournament id');
    err.statusCode = 400;
    throw err;
  }

  const registration = await registrationService.createRegistration(
    tournamentId,
    req.body,
    req.user
  );

  res.status(201).json(created(registration));
});

export const listRegistrations = asyncHandler(async (req, res) => {
  const tournamentId = parseId(req.params.tournamentId);

  if (!tournamentId) {
    const err = new Error('Invalid tournament id');
    err.statusCode = 400;
    throw err;
  }

  const registrations = await registrationService.listRegistrations(
    tournamentId,
    req.user
  );

  res.json(success(registrations));
});

export const updateRegistrationStatus = asyncHandler(async (req, res) => {
  const tournamentId = parseId(req.params.tournamentId);
  const registrationId = parseId(req.params.id);

  if (!tournamentId || !registrationId) {
    const err = new Error('Invalid registration id');
    err.statusCode = 400;
    throw err;
  }

  const registration = await registrationService.updateRegistrationStatus(
    tournamentId,
    registrationId,
    req.body.status,
    req.user
  );

  res.json(success(registration));
});

export const deleteRegistration = asyncHandler(async (req, res) => {
  const tournamentId = parseId(req.params.tournamentId);
  const registrationId = parseId(req.params.id);

  if (!tournamentId || !registrationId) {
    const err = new Error('Invalid registration id');
    err.statusCode = 400;
    throw err;
  }

  await registrationService.deleteRegistration(
    tournamentId,
    registrationId,
    req.user
  );

  res.json(success({ deleted: true }));
});
