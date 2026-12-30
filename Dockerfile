# Garfield ReceptionDesk — Northflank (Developer Sandbox) deployment image.
# Single stage on purpose: devDependencies (Remix/Vite build tools and the
# Prisma CLI) are needed to build, and the Prisma CLI is needed at container
# start to run `prisma migrate deploy` before serving. Do NOT use
# `npm install --omit=dev` here or the build/start steps will fail.
# Secrets are NEVER baked into the image; set them as Northflank env vars
# (see .env.example for names only).
FROM node:20-slim

# Prisma engines need OpenSSL + CA certificates on Debian slim.
RUN apt-get update -y \
  && apt-get install -y --no-install-recommends openssl ca-certificates \
  && rm -rf /var/lib/apt/lists/*

WORKDIR /app
# Northflank injects PORT; 3000 is the local/default fallback.
ENV PORT=3000
# NOTE: NODE_ENV must NOT be "production" during install/build, or npm
# omits devDependencies (@remix-run/dev provides the `remix` CLI, vite,
# and the Prisma CLI) and `npm run build` fails with "remix: not found".
# It is set to production only after the build, for runtime.

COPY package.json package-lock.json* ./
RUN if [ -f package-lock.json ]; then npm ci --include=dev; else npm install --include=dev; fi \
  && npm cache clean --force

COPY . .

# Generate Prisma client, then build the Remix app (build/server + build/client).
RUN npx prisma generate && npm run build

ENV NODE_ENV=production

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=40s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:'+(process.env.PORT||3000)+'/healthz').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

# docker-start = prisma generate + prisma migrate deploy + remix-serve.
# migrate deploy is idempotent and only applies committed migrations in
# prisma/migrations/. Keep a single replica while migrations run at start;
# move migrations to a Northflank job before scaling replicas.
CMD ["npm", "run", "docker-start"]
