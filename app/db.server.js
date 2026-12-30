import { PrismaClient } from "@prisma/client";
import databaseUrl from "./lib/database-url.cjs";

const { withReceptionDeskSchema } = databaseUrl;

// Singleton Prisma client (avoids exhausting connections on hot reload in dev).
// DATABASE_URL points at the shared Recoverly Postgres; force
// ?schema=receptiondesk so sessions live in our own schema.
const url = withReceptionDeskSchema(process.env.DATABASE_URL);
const prisma =
  global.prismaGlobal ??
  new PrismaClient(url ? { datasources: { db: { url } } } : undefined);

if (process.env.NODE_ENV !== "production") {
  global.prismaGlobal = prisma;
}

export default prisma;
