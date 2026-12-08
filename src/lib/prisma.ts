import { PrismaClient } from "@prisma/client";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function sanitizeConnectionString(rawUrl: string | undefined, isLocal: boolean): string | undefined {
  if (!rawUrl) return undefined;
  if (process.env.NODE_ENV !== "production" || isLocal) return rawUrl;

  try {
    const parsed = new URL(rawUrl);
    // pg@8.22 parses sslmode=require from connectionString as ssl: {} and overwrites
    // explicit Pool ssl options, causing SELF_SIGNED_CERT_IN_CHAIN on Supabase/PgBouncer.
    parsed.searchParams.delete("sslmode");
    return parsed.toString();
  } catch {
    return rawUrl;
  }
}

const createPrismaClient = () => {
  const rawUrl =
    process.env.DATABASE_URL ||
    process.env.POSTGRES_PRISMA_URL ||
    process.env.POSTGRES_URL;
  const isLocal =
    Boolean(rawUrl?.includes("localhost")) ||
    Boolean(rawUrl?.includes("127.0.0.1"));
  const connectionString = sanitizeConnectionString(rawUrl, isLocal);

  const pool = new Pool({
    connectionString,
    ssl:
      process.env.NODE_ENV === "production" && !isLocal
        ? { rejectUnauthorized: false }
        : undefined,
  });
  const adapter = new PrismaPg(pool);

  return new PrismaClient({
    adapter,
    log:
      process.env.NODE_ENV === "development"
        ? ["query", "error", "warn"]
        : ["error"],
  });
};

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
