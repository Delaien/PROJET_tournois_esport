/**
 * @swagger
 * x-internal: true
 * description: Instance Prisma partagée simple (SQLite via DATABASE_URL, sans adapter custom).
 */

import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export default prisma;
