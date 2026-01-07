import prisma from '../config/prisma.js';

export const listTeams = async () => {
  return prisma.team.findMany({
    orderBy: { id: 'asc' }
  });
};

export const listTeamsByCaptain = async (captainId) => {
  return prisma.team.findMany({
    where: { captainId },
    orderBy: { id: 'asc' }
  });
};

export const getTeamById = async (id) => {
  return prisma.team.findUnique({
    where: { id },
    include: { captain: true }
  });
};

export const createTeam = async ({ name, tag }, userId) => {
  const user = await prisma.user.findUnique({ where: { id: userId } });

  if (!user) {
    const err = new Error('User not found');
    err.statusCode = 404;
    throw err;
  }

  if (user.role !== 'PLAYER') {
    const err = new Error('Only PLAYER can be captain');
    err.statusCode = 403;
    throw err;
  }

  if (user.teamId) {
    const err = new Error('User already has a team');
    err.statusCode = 400;
    throw err;
  }

  const existing = await prisma.team.findFirst({
    where: { OR: [{ name }, { tag }] }
  });

  if (existing?.name === name) {
    const err = new Error('Team name already exists');
    err.statusCode = 409;
    throw err;
  }

  if (existing?.tag === tag) {
    const err = new Error('Team tag already exists');
    err.statusCode = 409;
    throw err;
  }

  return prisma.$transaction(async (tx) => {
    const team = await tx.team.create({
      data: {
        name,
        tag,
        captainId: userId
      }
    });

    await tx.user.update({
      where: { id: userId },
      data: { teamId: team.id }
    });

    return team;
  });
};

export const updateTeam = async (id, data, userId) => {
  const team = await prisma.team.findUnique({ where: { id } });

  if (!team) {
    const err = new Error('Team not found');
    err.statusCode = 404;
    throw err;
  }

  if (team.captainId !== userId) {
    const err = new Error('Forbidden');
    err.statusCode = 403;
    throw err;
  }

  if (data.name || data.tag) {
    const existing = await prisma.team.findFirst({
      where: {
        OR: [
          data.name ? { name: data.name } : undefined,
          data.tag ? { tag: data.tag } : undefined
        ].filter(Boolean)
      }
    });

    if (existing?.id && existing.id !== id) {
      const err = new Error('Team name or tag already exists');
      err.statusCode = 409;
      throw err;
    }
  }

  return prisma.team.update({
    where: { id },
    data
  });
};

export const deleteTeam = async (id, userId) => {
  const team = await prisma.team.findUnique({ where: { id } });

  if (!team) {
    const err = new Error('Team not found');
    err.statusCode = 404;
    throw err;
  }

  if (team.captainId !== userId) {
    const err = new Error('Forbidden');
    err.statusCode = 403;
    throw err;
  }

  const activeRegistrations = await prisma.registration.count({
    where: {
      teamId: id,
      tournament: {
        status: { in: ['OPEN', 'ONGOING'] }
      }
    }
  });

  if (activeRegistrations > 0) {
    const err = new Error('Team is registered in an active tournament');
    err.statusCode = 400;
    throw err;
  }

  return prisma.$transaction(async (tx) => {
    await tx.user.updateMany({
      where: { teamId: id },
      data: { teamId: null }
    });

    return tx.team.delete({ where: { id } });
  });
};
