import "server-only";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "@/generated/prisma/client";
import { dbPoolConfig } from "./db-config";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

/** True when a database is configured; the public site falls back to bundled content otherwise. */
export const hasDatabase = Boolean(process.env.DATABASE_URL);

export const db: PrismaClient =
  globalForPrisma.prisma ??
  new PrismaClient({ adapter: new PrismaMariaDb(dbPoolConfig(process.env.DATABASE_URL ?? "mysql://invalid@localhost/none")) });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;
