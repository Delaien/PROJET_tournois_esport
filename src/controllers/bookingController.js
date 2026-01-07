/**
 * @swagger
 * x-internal: true
 * description: Contrôleur API pour les réservations (Bookings).
 */

import { asyncHandler } from '../utils/asyncHandler.js';
import { success, created } from '../utils/responseHelper.js';
import * as bookingService from '../services/bookingService.js';

export const getAll = asyncHandler(async (req, res) => {
  const result = await bookingService.findAll(req.query);

  res.json(
    success(result.bookings, {
      total: result.total,
      count: result.count
    })
  );
});

export const getById = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    const err = new Error('Invalid id');
    err.statusCode = 400;
    throw err;
  }

  const booking = await bookingService.findById(id);

  if (!booking) {
    const err = new Error('Booking not found');
    err.statusCode = 404;
    throw err;
  }

  res.json(success(booking));
});

export const create = asyncHandler(async (req, res) => {
  const data = req.body;

  const booking = await bookingService.create(data);

  res.status(201).json(created(booking));
});

export const update = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    const err = new Error('Invalid id');
    err.statusCode = 400;
    throw err;
  }

  const updated = await bookingService.update(id, req.body);

  res.json(success(updated));
});

export const remove = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    const err = new Error('Invalid id');
    err.statusCode = 400;
    throw err;
  }

  await bookingService.remove(id);

  res.status(204).send();
});
