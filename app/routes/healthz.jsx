import { json } from "@remix-run/node";

// Liveness probe for Northflank health checks. No auth, no DB, no secrets.
export const loader = async () => {
  return json({ ok: true, service: "garfield-receptiondesk" });
};
