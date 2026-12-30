# Submit pack — do NOT submit/pay without screenshot approval

1. Dev Dashboard: create NEW app "Garfield ReceptionDesk" (org Turtle English), Public distribution. Note: name carries Garfield trademark risk — if reviewer flags, fallback name "ReceptionDesk: Product Q&A & Lead Capture" (same build).
2. Deploy app (Northflank/Vercel Node host + Postgres), set env SHOPIFY_API_KEY/SECRET/APP_URL, SCOPES=read_products. Fill shopify.app.toml client_id + URLs.
3. CLI deploy (HOME=~/workspace/shopify-home trick from Recoverly) to release version WITH webhook subscriptions (app/uninstalled + compliance). Dashboard form has no webhook UI.
4. Install on dev store, interact embedded (App Bridge/session-token checks auto-run ~2h).
5. Listing: copy LISTING.md, upload listing-assets (icon/screenshots/feature/video), plans $19/$39/$79 handles starter/growth/scale, tutorial = demo video URL, fill optional fields truthfully.
6. Screenshot → user approval → Submit. $19 App Store registration already paid per Partner account (Recoverly) — verify no second charge before paying anything.
