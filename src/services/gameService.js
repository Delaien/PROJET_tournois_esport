/**
 * @swagger
 * x-internal: true
 * description: Service de gestion des jeux (Game) - encapsule l'accès à la base via Prisma.
 */

import prisma from '../config/prisma.js';

export const listGames = async ({ genre, limit, offset } = {}) => {
  const take = Number.isNaN(parseInt(limit, 10)) ? 10 : parseInt(limit, 10);
  const skip = Number.isNaN(parseInt(offset, 10)) ? 0 : parseInt(offset, 10);

  const where = genre ? { genre } : undefined;

  const [total, games] = await Promise.all([
    prisma.game.count({ where }),
    prisma.game.findMany({
      where,
      skip,
      take,
      orderBy: { id: 'asc' }
    })
  ]);

  return {
    total,
    count: games.length,
    games
  };
};

export const getGameById = async (id) => {
  return prisma.game.findUnique({ where: { id } });
};

export const createGame = async (data) => {
  return prisma.game.create({ data });
};

export const updateGame = async (id, data) => {
  return prisma.game.update({
    where: { id },
    data
  });
};

export const deleteGame = async (id) => {
  return prisma.game.delete({
    where: { id }
  });
};
