/**
 * @swagger
 * x-internal: true
 * description: Contrôleur pour l'API Station (listage, détail, création, modification, suppression).
 */

import { asyncHandler } from '../utils/asyncHandler.js';
import { success, created } from '../utils/responseHelper.js';
import * as stationService from '../services/stationService.js';

export const listStations = asyncHandler(async (req, res) => {
  const { status } = req.query;

  const { count, stations } = await stationService.listStations({ status });

  res.json(success(stations, { count }));
});

export const getStation = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    const err = new Error('Invalid id');
    err.statusCode = 400;
    throw err;
  }

  const station = await stationService.getStationById(id);

  if (!station) {
    const err = new Error('Station not found');
    err.statusCode = 404;
    throw err;
  }

  res.json(success(station));
});

export const createStation = asyncHandler(async (req, res) => {
  const data = req.body;

  const newStation = await stationService.createStation(data);

  res.status(201).json(created(newStation));
});

export const updateStation = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    const err = new Error('Invalid id');
    err.statusCode = 400;
    throw err;
  }

  const existing = await stationService.getStationById(id);
  if (!existing) {
    const err = new Error('Station not found');
    err.statusCode = 404;
    throw err;
  }

  const updated = await stationService.updateStation(id, req.body);

  res.json(success(updated));
});

export const deleteStation = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    const err = new Error('Invalid id');
    err.statusCode = 400;
    throw err;
  }

  const existing = await stationService.getStationById(id);
  if (!existing) {
    const err = new Error('Station not found');
    err.statusCode = 404;
    throw err;
  }

  await stationService.deleteStation(id);

  res.status(204).send();
});
