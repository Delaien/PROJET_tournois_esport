import 'dotenv/config';
import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const SALT_ROUNDS = 10;

async function main() {
  console.log('Seed tournois e-sport...');

  await prisma.registration.deleteMany();
  await prisma.tournament.deleteMany();
  await prisma.team.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash('Password123', SALT_ROUNDS);

  const admin = await prisma.user.create({
    data: {
      username: 'admin',
      email: 'admin@example.com',
      password: passwordHash,
      role: 'ADMIN'
    }
  });

  const organizer = await prisma.user.create({
    data: {
      username: 'organizer',
      email: 'organizer@example.com',
      password: passwordHash,
      role: 'ORGANIZER'
    }
  });

  const player = await prisma.user.create({
    data: {
      username: 'player1',
      email: 'player1@example.com',
      password: passwordHash,
      role: 'PLAYER'
    }
  });

  const team = await prisma.team.create({
    data: {
      name: 'Alpha Squad',
      tag: 'ALP',
      captainId: player.id
    }
  });

  await prisma.user.update({
    where: { id: player.id },
    data: { teamId: team.id }
  });

  const now = new Date();
  const start = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
  const end = new Date(now.getTime() + 10 * 24 * 60 * 60 * 1000);

  const soloTournament = await prisma.tournament.create({
    data: {
      name: 'Solo Cup',
      game: 'Valorant',
      format: 'SOLO',
      maxParticipants: 16,
      prizePool: 1000,
      startDate: start,
      endDate: end,
      status: 'OPEN',
      organizerId: organizer.id
    }
  });

  const teamTournament = await prisma.tournament.create({
    data: {
      name: 'Team Clash',
      game: 'Rocket League',
      format: 'TEAM',
      maxParticipants: 8,
      prizePool: 2000,
      startDate: start,
      endDate: end,
      status: 'OPEN',
      organizerId: organizer.id
    }
  });

  await prisma.registration.create({
    data: {
      tournamentId: soloTournament.id,
      playerId: player.id,
      status: 'CONFIRMED',
      confirmedAt: new Date()
    }
  });

  await prisma.registration.create({
    data: {
      tournamentId: teamTournament.id,
      teamId: team.id,
      status: 'PENDING'
    }
  });

  console.log('Seed termine avec succes.');
}

main()
  .catch((error) => {
    console.error('Erreur pendant le seed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
