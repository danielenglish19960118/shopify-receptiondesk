import { PrismaClient } from "@prisma/client";
import databaseUrl from "./lib/database-url.cjs";

const { withPublicSchema } = databaseUrl;

// Singleton Prisma client (avoids exhausting connections on hot reload in dev).
// Shared Recoverly Postgres, public schema; table is prefixed
// receptiondesk_session via @@map (no separate schema, fixes P3014).
const url = withPublicSchema(process.env.DATABASE_URL);
const prisma =
  global.prismaGlobal ??
  new PrismaClient(url ? { datasources: { db: { url } } } : undefined);

if (process.env.NODE_ENV !== "production") {
  global.prismaGlobal = prisma;
}

export default prisma;
