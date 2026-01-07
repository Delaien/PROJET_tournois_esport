/**
 * @swagger
 * x-internal: true
 * description: Service de gestion des stations - encapsule l'accès à la base via Prisma.
 */

import prisma from '../config/prisma.js';

export const listStations = async ({ status } = {}) => {
  const where = status ? { status } : undefined;

  const stations = await prisma.station.findMany({
    where,
    orderBy: { id: 'asc' }
  });

  return {
    count: stations.length,
    stations
  };
};

export const getStationById = async (id) => {
  return prisma.station.findUnique({ where: { id } });
};

export const createStation = async (data) => {
  return prisma.station.create({ data });
};

export const updateStation = async (id, data) => {
  return prisma.station.update({
    where: { id },
    data
  });
};

export const deleteStation = async (id) => {
  return prisma.station.delete({
    where: { id }
  });
};
