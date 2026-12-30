// Access logging for protected-data accountability.
// Logs ONLY shop domain, action name, and timestamp.
// Never log customer names, emails, order contents, or any personal data values.
export function logDataAccess(shop, action) {
  const safeShop = typeof shop === "string" ? shop : "unknown-shop";
  const safeAction = typeof action === "string" ? action : "unknown-action";
  console.log(
    JSON.stringify({
      type: "data_access",
      shop: safeShop,
      action: safeAction,
      at: new Date().toISOString(),
    }),
  );
}
