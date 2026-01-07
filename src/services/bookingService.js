/**
 * @swagger
 * x-internal: true
 * description: Service de gestion des réservations (Booking) avec Prisma.
 */

import prisma from '../config/prisma.js';

export const count = async () => {
  return prisma.booking.count();
};

export const findAll = async (filters = {}) => {
  const {
    limit,
    offset,
    userId,
    stationId,
    status
  } = filters;

  const take = Number.isNaN(parseInt(limit, 10)) ? 10 : parseInt(limit, 10);
  const skip = Number.isNaN(parseInt(offset, 10)) ? 0 : parseInt(offset, 10);

  const where = {};

  if (userId) {
    where.userId = Number(userId);
  }
  if (stationId) {
    where.stationId = Number(stationId);
  }
  if (status) {
    where.status = status;
  }

  const [total, bookings] = await Promise.all([
    prisma.booking.count({ where }),
    prisma.booking.findMany({
      where,
      skip,
      take,
      orderBy: { startTime: 'asc' },
      include: {
        user: true,
        station: true
      }
    })
  ]);

  return {
    total,
    count: bookings.length,
    bookings
  };
};

export const findAllSimple = async () => {
  return prisma.booking.findMany({
    orderBy: { startTime: 'asc' },
    include: {
      user: true,
      station: true
    }
  });
};

export const findById = async (id) => {
  return prisma.booking.findUnique({
    where: { id },
    include: {
      user: true,
      station: true
    }
  });
};

export const isStationAvailable = async (
  stationId,
  startTime,
  endTime,
  excludeBookingId = null
) => {
  const where = {
    stationId,
    status: 'confirmed',
    startTime: { lt: endTime },
    endTime: { gt: startTime }
  };

  if (excludeBookingId) {
    where.id = { not: excludeBookingId };
  }

  const conflicts = await prisma.booking.count({ where });

  return conflicts === 0;
};

export const create = async (data) => {
  const { stationId, startTime, endTime } = data;

  const available = await isStationAvailable(
    stationId,
    startTime,
    endTime
  );

  if (!available) {
    const err = new Error('Station already booked for this time range');
    err.statusCode = 409;
    throw err;
  }

  return prisma.booking.create({
    data,
    include: {
      user: true,
      station: true
    }
  });
};

export const update = async (id, data) => {
  const existing = await prisma.booking.findUnique({
    where: { id }
  });

  if (!existing) {
    const err = new Error('Booking not found');
    err.statusCode = 404;
    throw err;
  }

  const stationId = data.stationId ?? existing.stationId;
  const startTime = data.startTime ?? existing.startTime;
  const endTime = data.endTime ?? existing.endTime;

  const available = await isStationAvailable(
    stationId,
    startTime,
    endTime,
    id
  );

  if (!available) {
    const err = new Error('Station already booked for this time range');
    err.statusCode = 409;
    throw err;
  }

  return prisma.booking.update({
    where: { id },
    data,
    include: {
      user: true,
      station: true
    }
  });
};

export const remove = async (id) => {
  const existing = await prisma.booking.findUnique({
    where: { id }
  });

  if (!existing) {
    const err = new Error('Booking not found');
    err.statusCode = 404;
    throw err;
  }

  await prisma.booking.delete({
    where: { id }
  });
};
