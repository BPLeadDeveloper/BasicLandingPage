# ---------- 1. Base image ----------
FROM node:20-alpine AS base

# ---------- 2. Dependencies stage ----------
FROM base AS deps
WORKDIR /app

# Copy only dependency files first (better caching)
COPY package.json package-lock.json ./
RUN npm ci

# ---------- 3. Build stage ----------
FROM base AS builder
WORKDIR /app

# Copy installed dependencies
COPY --from=deps /app/node_modules ./node_modules

# Copy the rest of the project
COPY . .

# Build Next.js app
RUN npm run build

# ---------- 4. Production runtime ----------
FROM node:20-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production

# Create non-root user for security
RUN addgroup -g 1001 -S nodejs \
  && adduser -S nextjs -u 1001

# Copy only required build output
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

USER nextjs

EXPOSE 3000

CMD ["npm", "start"]
