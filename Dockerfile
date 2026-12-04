# Stage 1: Backend base
FROM node:20-alpine AS backend-base

WORKDIR /app

COPY backend/package*.json ./

RUN npm ci --omit=dev --no-audit --no-fund \
  || (echo "npm ci retry..." && sleep 5 && npm ci --omit=dev --no-audit --no-fund)

COPY backend/ ./

# Export the product catalog from the database used by this environment.
# The deployment must expose DATABASE_URL (and optionally DB_SSL_INSECURE)
# as Docker build arguments.
FROM backend-base AS catalog-export

ARG DATABASE_URL
ARG DB_SSL_INSECURE

ENV NODE_ENV=production

RUN node -e \
  'if (!process.env.DATABASE_URL) { console.error("DATABASE_URL build argument is required to export the product catalog"); process.exit(1) }'

RUN node scripts/export-products.js


# Stage 2: Frontend static build
FROM node:20-alpine AS frontend-build

WORKDIR /app

COPY prod/package*.json ./

RUN npm ci --include=dev --no-audit --no-fund \
  || (echo "npm ci retry..." && sleep 5 && npm ci --include=dev --no-audit --no-fund)

COPY prod/ ./

COPY --from=catalog-export /prod/data/products.json ./data/products.json

ENV NODE_ENV=production

RUN npm run build


# Stage 3: Production application
FROM backend-base AS production

WORKDIR /app

COPY --from=frontend-build /app/out /app/public

EXPOSE 4000

HEALTHCHECK --interval=10s --timeout=5s --start-period=60s --retries=5 \
  CMD node -e "fetch('http://127.0.0.1:4000/api/health').then((r)=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

CMD ["node", "src/server.js"]