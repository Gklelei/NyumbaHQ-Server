import dotenv from 'dotenv';
import { PrismaClient } from '@/generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

dotenv.config();

const connectionString = `${process.env.DATABASE_URL}`;
const adapter = new PrismaPg({ connectionString });

export const db = new PrismaClient({ adapter, log: ['error', 'info', 'query', 'warn'] });
