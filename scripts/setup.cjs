// Container start: prisma generate + db push (NOT migrate deploy).
// db push needs no shadow database and creates no _prisma_migrations,
// avoiding P3014 on shared Postgres without CREATE SCHEMA permission.
// Session table is receptiondesk_session in public (@@map prefix).
const { execFileSync } = require("child_process");
const { withPublicSchema } = require("../app/lib/database-url.cjs");
const env = { ...process.env, DATABASE_URL: withPublicSchema(process.env.DATABASE_URL) };
execFileSync("npx", ["prisma", "generate"], { stdio: "inherit", env });
execFileSync("npx", ["prisma", "db", "push", "--skip-generate"], { stdio: "inherit", env });
