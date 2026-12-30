// Container start setup: prisma generate + migrate deploy, with
// DATABASE_URL forced to ?schema=receptiondesk (shared Recoverly Postgres).
const { execFileSync } = require("child_process");
const { withReceptionDeskSchema } = require("../app/lib/database-url.cjs");

const env = {
  ...process.env,
  DATABASE_URL: withReceptionDeskSchema(process.env.DATABASE_URL),
};
for (const args of [["generate"], ["migrate", "deploy"]]) {
  execFileSync("npx", ["prisma", ...args], { stdio: "inherit", env });
}
