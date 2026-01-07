/**
 * @swagger
 * x-internal: true
 * description: Service de gestion des utilisateurs (admin).
 */

import prisma from '../config/prisma.js';

export const listUsers = async () => {
  return prisma.user.findMany({
    orderBy: { id: 'asc' },
    select: {
      id: true,
      email: true,
      username: true,
      role: true,
      createdAt: true,
      updatedAt: true
    }
  });
};

export const deleteUser = async (id) => {
  return prisma.user.delete({
    where: { id }
  });
};

export const getUserById = async (id) => {
  return prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      email: true,
      username: true,
      role: true,
      createdAt: true,
      updatedAt: true
    }
  });
};
