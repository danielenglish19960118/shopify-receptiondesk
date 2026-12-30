// ReceptionDesk shares Recoverly Postgres (public schema only).
// Separate schema / shadow DB creation is denied (Prisma P3014), so
// isolation is by table prefix: Session -> receptiondesk_session
// (@@map in prisma/schema.prisma). Force schema=public, preserve other params.
function withPublicSchema(databaseUrl) {
  if (!databaseUrl) return databaseUrl;
  const url = new URL(databaseUrl);
  url.searchParams.set("schema", "public");
  return url.toString();
}
// Back-compat name.
const withReceptionDeskSchema = withPublicSchema;
module.exports = { withPublicSchema, withReceptionDeskSchema };
