import { authenticate } from "../shopify.server.js";
import db from "../db.server.js";
import { logDataAccess } from "../lib/access-log.server.js";

export const action = async ({ request }) => {
  const { shop, session, topic } = await authenticate.webhook(request);

  logDataAccess(shop, `webhook:${topic}`);

  // Webhook requests can trigger multiple times and after an app has already
  // been uninstalled. If this webhook already ran, the session may have been
  // deleted previously.
  if (session) {
    await db.session.deleteMany({ where: { shop } });
  }

  return new Response();
};
