import { authenticate } from "../shopify.server.js";
import db from "../db.server.js";
import { logDataAccess } from "../lib/access-log.server.js";

// Mandatory GDPR compliance webhooks: customers/data_request,
// customers/redact, shop/redact (declared in shopify.app.toml).
// authenticate.webhook verifies the HMAC signature and throws a 401
// response on an invalid signature, as Shopify requires.
export const action = async ({ request }) => {
  const { topic, shop } = await authenticate.webhook(request);

  logDataAccess(shop, `compliance_webhook:${topic}`);

  // Garfield ReceptionDesk stores only Shopify sessions (see prisma/schema.prisma):
  // no card data and no customer records of its own. So there is no
  // customer data to export or erase beyond sessions, which are removed
  // on shop/redact (and on app/uninstalled).
  if (topic === "SHOP_REDACT") {
    await db.session.deleteMany({ where: { shop } });
  } else if (topic === "CUSTOMERS_DATA_REQUEST") {
    // No customer records stored; nothing to export.
  } else if (topic === "CUSTOMERS_REDACT") {
    // No customer records stored; nothing to erase.
  }

  return new Response();
};
