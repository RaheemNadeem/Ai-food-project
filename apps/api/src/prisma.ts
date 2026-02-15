import { PrismaClient } from '@prisma/client';

// Prisma reads DATABASE_URL from env.
export const prisma = new PrismaClient();
