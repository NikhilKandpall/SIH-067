# OceanXplorer — Production Deployment Guide

## 1. Static Production Build

Build the optimized production bundles:

```bash
# 1. Build frontend distribution
npm run build:frontend

# 2. Build backend distribution
npm run build:backend
```

The frontend outputs to `frontend/dist/`, which can be served by Nginx, Caddy, Cloudflare Pages, AWS S3 / CloudFront, or directly through Express static file serving.

---

## 2. Docker Container Deployment

Create a `Dockerfile` for single-container deployment:

```dockerfile
# Multi-stage Dockerfile
FROM node:22-alpine AS builder

WORKDIR /app
COPY package*.json ./
COPY frontend/package*.json frontend/
COPY backend/package*.json backend/

RUN npm install && npm run install:all

COPY . .
RUN npm run build:frontend && npm run build:backend

FROM node:22-alpine AS runner
WORKDIR /app

COPY --from=builder /app/backend/dist ./backend/dist
COPY --from=builder /app/backend/node_modules ./backend/node_modules
COPY --from=builder /app/backend/package.json ./backend/package.json
COPY --from=builder /app/frontend/dist ./frontend/dist

ENV NODE_ENV=production
ENV PORT=3001

EXPOSE 3001
CMD ["node", "backend/dist/index.js"]
```

---

## 3. Environment Configuration

| Variable | Default | Description |
|:---|:---|:---|
| `PORT` | `3001` | Backend HTTP listening port. |
| `NODE_ENV` | `development` | Environment mode (`development` or `production`). |
| `CORS_ORIGIN` | `*` | Allowed CORS origin for API requests. |
