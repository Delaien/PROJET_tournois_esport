import prisma from '../config/prisma.js';

const isParticipant = (registration, userId) => {
  if (registration.playerId && registration.playerId === userId) {
    return true;
  }

  if (registration.team?.captainId && registration.team.captainId === userId) {
    return true;
  }

  return false;
};

export const createRegistration = async (tournamentId, body, user) => {
  const tournament = await prisma.tournament.findUnique({
    where: { id: tournamentId }
  });

  if (!tournament) {
    const err = new Error('Tournament not found');
    err.statusCode = 404;
    throw err;
  }

  if (tournament.status !== 'OPEN') {
    const err = new Error('Tournament is not open for registration');
    err.statusCode = 400;
    throw err;
  }

  if (tournament.format === 'SOLO') {
    if (body.teamId) {
      const err = new Error('Team registration not allowed for SOLO');
      err.statusCode = 400;
      throw err;
    }

    const existing = await prisma.registration.findFirst({
      where: { tournamentId, playerId: user.id }
    });

    if (existing) {
      const err = new Error('Player already registered');
      err.statusCode = 409;
      throw err;
    }

    const confirmedCount = await prisma.registration.count({
      where: { tournamentId, status: 'CONFIRMED' }
    });

    if (confirmedCount >= tournament.maxParticipants) {
      const err = new Error('Max participants reached');
      err.statusCode = 400;
      throw err;
    }

    return prisma.registration.create({
      data: {
        tournamentId,
        playerId: user.id,
        status: 'PENDING'
      }
    });
  }

  if (tournament.format === 'TEAM') {
    if (!body.teamId) {
      const err = new Error('teamId is required for TEAM registration');
      err.statusCode = 400;
      throw err;
    }

    const team = await prisma.team.findUnique({
      where: { id: body.teamId }
    });

    if (!team) {
      const err = new Error('Team not found');
      err.statusCode = 404;
      throw err;
    }

    if (team.captainId !== user.id) {
      const err = new Error('Only team captain can register');
      err.statusCode = 403;
      throw err;
    }

    const existing = await prisma.registration.findFirst({
      where: { tournamentId, teamId: body.teamId }
    });

    if (existing) {
      const err = new Error('Team already registered');
      err.statusCode = 409;
      throw err;
    }

    const confirmedCount = await prisma.registration.count({
      where: { tournamentId, status: 'CONFIRMED' }
    });

    if (confirmedCount >= tournament.maxParticipants) {
      const err = new Error('Max participants reached');
      err.statusCode = 400;
      throw err;
    }

    return prisma.registration.create({
      data: {
        tournamentId,
        teamId: body.teamId,
        status: 'PENDING'
      }
    });
  }

  const err = new Error('Invalid tournament format');
  err.statusCode = 400;
  throw err;
};

export const listRegistrations = async (tournamentId, user) => {
  const tournament = await prisma.tournament.findUnique({
    where: { id: tournamentId }
  });

  if (!tournament) {
    const err = new Error('Tournament not found');
    err.statusCode = 404;
    throw err;
  }

  const isOrganizer = tournament.organizerId === user.id;
  const isAdmin = user.role === 'ADMIN';

  if (isOrganizer || isAdmin) {
    return prisma.registration.findMany({
      where: { tournamentId },
      include: { player: true, team: true }
    });
  }

  const captainTeams = await prisma.team.findMany({
    where: { captainId: user.id },
    select: { id: true }
  });

  const teamIds = captainTeams.map((team) => team.id);

  return prisma.registration.findMany({
    where: {
      tournamentId,
      OR: [{ playerId: user.id }, { teamId: { in: teamIds } }]
    },
    include: { player: true, team: true }
  });
};

export const updateRegistrationStatus = async (
  tournamentId,
  registrationId,
  status,
  user
) => {
  const registration = await prisma.registration.findFirst({
    where: { id: registrationId, tournamentId },
    include: {
      tournament: true,
      team: true
    }
  });

  if (!registration) {
    const err = new Error('Registration not found');
    err.statusCode = 404;
    throw err;
  }

  const isOrganizer = registration.tournament.organizerId === user.id;
  const isAdmin = user.role === 'ADMIN';
  const isSelf = isParticipant(registration, user.id);

  if (!isOrganizer && !isAdmin && !isSelf) {
    const err = new Error('Forbidden');
    err.statusCode = 403;
    throw err;
  }

  if (!isOrganizer && !isAdmin && status !== 'WITHDRAWN') {
    const err = new Error('Only WITHDRAWN allowed for participants');
    err.statusCode = 403;
    throw err;
  }

  if (status === 'CONFIRMED' && registration.status !== 'CONFIRMED') {
    const confirmedCount = await prisma.registration.count({
      where: { tournamentId, status: 'CONFIRMED' }
    });

    if (confirmedCount >= registration.tournament.maxParticipants) {
      const err = new Error('Max participants reached');
      err.statusCode = 400;
      throw err;
    }
  }

  return prisma.registration.update({
    where: { id: registrationId },
    data: {
      status,
      confirmedAt: status === 'CONFIRMED' ? new Date() : null
    }
  });
};

export const deleteRegistration = async (tournamentId, registrationId, user) => {
  const registration = await prisma.registration.findFirst({
    where: { id: registrationId, tournamentId },
    include: { tournament: true, team: true }
  });

  if (!registration) {
    const err = new Error('Registration not found');
    err.statusCode = 404;
    throw err;
  }

  const isOrganizer = registration.tournament.organizerId === user.id;
  const isAdmin = user.role === 'ADMIN';
  const isSelf = isParticipant(registration, user.id);

  if (!isOrganizer && !isAdmin && !isSelf) {
    const err = new Error('Forbidden');
    err.statusCode = 403;
    throw err;
  }

  if (registration.status !== 'PENDING') {
    const err = new Error('Only PENDING registrations can be deleted');
    err.statusCode = 400;
    throw err;
  }

  return prisma.registration.delete({ where: { id: registrationId } });
};
