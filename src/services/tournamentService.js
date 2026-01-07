import prisma from '../config/prisma.js';

const toNumber = (value, fallback) => {
  const parsed = parseInt(value, 10);
  return Number.isNaN(parsed) ? fallback : parsed;
};

export const listTournaments = async ({ status, game, format, page, limit }) => {
  const take = toNumber(limit, 10);
  const currentPage = Math.max(1, toNumber(page, 1));
  const skip = (currentPage - 1) * take;

  const where = {
    ...(status ? { status } : {}),
    ...(game ? { game } : {}),
    ...(format ? { format } : {})
  };

  const [total, tournaments] = await Promise.all([
    prisma.tournament.count({ where }),
    prisma.tournament.findMany({
      where,
      skip,
      take,
      orderBy: { startDate: 'asc' },
      include: { organizer: true }
    })
  ]);

  return {
    total,
    count: tournaments.length,
    page: currentPage,
    limit: take,
    tournaments
  };
};

export const getTournamentById = async (id) => {
  return prisma.tournament.findUnique({
    where: { id },
    include: { organizer: true }
  });
};

export const getTournamentWithRegistrations = async (id) => {
  return prisma.tournament.findUnique({
    where: { id },
    include: {
      organizer: true,
      registrations: {
        include: {
          player: true,
          team: {
            include: { captain: true }
          }
        },
        orderBy: { registeredAt: 'desc' }
      }
    }
  });
};

export const createTournament = async (data, organizerId) => {
  const now = new Date();

  if (data.startDate <= now) {
    const err = new Error('startDate must be in the future');
    err.statusCode = 400;
    throw err;
  }

  if (data.endDate && data.endDate <= data.startDate) {
    const err = new Error('endDate must be after startDate');
    err.statusCode = 400;
    throw err;
  }

  return prisma.tournament.create({
    data: {
      ...data,
      status: 'DRAFT',
      organizerId
    }
  });
};

export const updateTournament = async (id, data) => {
  const tournament = await prisma.tournament.findUnique({ where: { id } });

  if (!tournament) {
    const err = new Error('Tournament not found');
    err.statusCode = 404;
    throw err;
  }

  if (['COMPLETED', 'CANCELLED'].includes(tournament.status)) {
    const err = new Error('Tournament cannot be modified');
    err.statusCode = 400;
    throw err;
  }

  if (data.startDate) {
    const now = new Date();
    if (data.startDate <= now) {
      const err = new Error('startDate must be in the future');
      err.statusCode = 400;
      throw err;
    }
  }

  const startDate = data.startDate ?? tournament.startDate;
  const endDate = data.endDate ?? tournament.endDate;
  if (endDate && endDate <= startDate) {
    const err = new Error('endDate must be after startDate');
    err.statusCode = 400;
    throw err;
  }

  return prisma.tournament.update({
    where: { id },
    data
  });
};

export const deleteTournament = async (id) => {
  const confirmedCount = await prisma.registration.count({
    where: {
      tournamentId: id,
      status: 'CONFIRMED'
    }
  });

  if (confirmedCount > 0) {
    const err = new Error('Tournament has confirmed registrations');
    err.statusCode = 400;
    throw err;
  }

  return prisma.tournament.delete({ where: { id } });
};

export const changeTournamentStatus = async (id, status, user) => {
  const tournament = await prisma.tournament.findUnique({
    where: { id }
  });

  if (!tournament) {
    const err = new Error('Tournament not found');
    err.statusCode = 404;
    throw err;
  }

  const isOrganizer = tournament.organizerId === user.id;
  const isAdmin = user.role === 'ADMIN';

  if (status === 'CANCELLED') {
    if (!isOrganizer && !isAdmin) {
      const err = new Error('Forbidden');
      err.statusCode = 403;
      throw err;
    }
  }

  if (status === 'OPEN') {
    if (tournament.status !== 'DRAFT') {
      const err = new Error('Invalid status transition');
      err.statusCode = 400;
      throw err;
    }

    if (tournament.startDate <= new Date()) {
      const err = new Error('startDate must be in the future to open');
      err.statusCode = 400;
      throw err;
    }
  }

  if (status === 'ONGOING') {
    if (tournament.status !== 'OPEN') {
      const err = new Error('Invalid status transition');
      err.statusCode = 400;
      throw err;
    }

    const confirmedCount = await prisma.registration.count({
      where: { tournamentId: id, status: 'CONFIRMED' }
    });

    if (confirmedCount < 2) {
      const err = new Error('At least 2 confirmed participants required');
      err.statusCode = 400;
      throw err;
    }
  }

  if (status === 'COMPLETED') {
    if (!isAdmin) {
      const err = new Error('Forbidden');
      err.statusCode = 403;
      throw err;
    }

    if (tournament.status !== 'ONGOING') {
      const err = new Error('Invalid status transition');
      err.statusCode = 400;
      throw err;
    }
  }

  if (
    !['OPEN', 'ONGOING', 'COMPLETED', 'CANCELLED'].includes(status) ||
    (status === 'CANCELLED' && tournament.status === 'CANCELLED')
  ) {
    const err = new Error('Invalid status transition');
    err.statusCode = 400;
    throw err;
  }

  return prisma.tournament.update({
    where: { id },
    data: { status }
  });
};
