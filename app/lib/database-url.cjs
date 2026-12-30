// ReceptionDesk shares the Recoverly Postgres database on Northflank.
// Force every connection (runtime + migrations) into the dedicated
// "receptiondesk" schema so its Session table and _prisma_migrations
// never collide with Recoverly's public-schema tables.
const RECEPTIONDESK_SCHEMA = "receptiondesk";

function withReceptionDeskSchema(databaseUrl) {
  if (!databaseUrl) return databaseUrl;
  const url = new URL(databaseUrl);
  url.searchParams.set("schema", RECEPTIONDESK_SCHEMA);
  return url.toString();
}

module.exports = { RECEPTIONDESK_SCHEMA, withReceptionDeskSchema };
