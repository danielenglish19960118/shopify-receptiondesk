import { PrismaClient } from "@prisma/client";

// Singleton Prisma client (avoids exhausting connections on hot reload in dev).
const prisma =
  global.prismaGlobal ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  global.prismaGlobal = prisma;
}

export default prisma;
