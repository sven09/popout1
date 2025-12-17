FROM node:22-alpine AS base
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
ENV COREPACK_ENABLE_DOWNLOAD_PROMPT=0
RUN corepack enable

FROM base AS builder
RUN apk add --no-cache libc6-compat
RUN apk update
WORKDIR /app
RUN pnpm add -g turbo
COPY . .
RUN turbo prune @repo/web --docker

FROM base AS installer
RUN apk add --no-cache libc6-compat
RUN apk update
WORKDIR /app

# Build arguments for environment variables
ARG BETTER_AUTH_SECRET
ARG MAIL_HOST
ARG MAIL_PORT
ARG MAIL_USER
ARG MAIL_PASS
ARG NEXT_PUBLIC_SITE_URL
ARG STRIPE_SECRET_KEY
ARG STRIPE_WEBHOOK_SECRET
ARG NEXT_PUBLIC_PRICE_ID_STARTER_MONTHLY
ARG NEXT_PUBLIC_PRICE_ID_STARTER_YEARLY
ARG NEXT_PUBLIC_PRICE_ID_PRO_MONTHLY
ARG NEXT_PUBLIC_PRICE_ID_PRO_YEARLY
ARG NEXT_PUBLIC_GOOGLE_ANALYTICS_ID
ARG S3_ACCESS_KEY_ID
ARG S3_SECRET_ACCESS_KEY
ARG S3_ENDPOINT
ARG S3_REGION
ARG NEXT_PUBLIC_AVATARS_BUCKET_NAME
ARG NEXT_PUBLIC_API_URL
ARG NEXT_PUBLIC_DEPLOYED_API_URL
ARG OPENAI_API_KEY
ARG BUILD_DATE
ARG COMMIT_SHA
# DATABASE_URL is only needed at runtime, but we provide a dummy value for build time
ARG DATABASE_URL=postgresql://dummy:dummy@localhost:5432/dummy

# Set environment variables for build
ENV NEXT_PUBLIC_SITE_URL=${NEXT_PUBLIC_SITE_URL}
ENV NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL}
ENV NEXT_PUBLIC_DEPLOYED_API_URL=${NEXT_PUBLIC_DEPLOYED_API_URL}
ENV STRIPE_SECRET_KEY=${STRIPE_SECRET_KEY}
ENV STRIPE_WEBHOOK_SECRET=${STRIPE_WEBHOOK_SECRET}
ENV NEXT_PUBLIC_PRICE_ID_STARTER_MONTHLY=${NEXT_PUBLIC_PRICE_ID_STARTER_MONTHLY}
ENV NEXT_PUBLIC_PRICE_ID_STARTER_YEARLY=${NEXT_PUBLIC_PRICE_ID_STARTER_YEARLY}
ENV NEXT_PUBLIC_PRICE_ID_PRO_MONTHLY=${NEXT_PUBLIC_PRICE_ID_PRO_MONTHLY}
ENV NEXT_PUBLIC_PRICE_ID_PRO_YEARLY=${NEXT_PUBLIC_PRICE_ID_PRO_YEARLY}
ENV NEXT_PUBLIC_GOOGLE_ANALYTICS_ID=${NEXT_PUBLIC_GOOGLE_ANALYTICS_ID}
ENV S3_ACCESS_KEY_ID=${S3_ACCESS_KEY_ID}
ENV S3_SECRET_ACCESS_KEY=${S3_SECRET_ACCESS_KEY}
ENV S3_ENDPOINT=${S3_ENDPOINT}
ENV S3_REGION=${S3_REGION}
ENV NEXT_PUBLIC_AVATARS_BUCKET_NAME=${NEXT_PUBLIC_AVATARS_BUCKET_NAME}
ENV OPENAI_API_KEY=${OPENAI_API_KEY}
ENV NEXT_PUBLIC_BUILD_DATE=${BUILD_DATE}
ENV NEXT_PUBLIC_COMMIT_SHA=${COMMIT_SHA}
# DATABASE_URL is set to a dummy value during build (only needed at runtime)
ENV DATABASE_URL=${DATABASE_URL}

COPY .gitignore .gitignore
COPY --from=builder /app/out/json/ .
COPY --from=builder /app/out/pnpm-lock.yaml ./pnpm-lock.yaml
ENV CYPRESS_INSTALL_BINARY=0
RUN pnpm install

COPY --from=builder /app/out/full/ .
COPY turbo.json turbo.json

RUN pnpm turbo run build --filter=@repo/web...

FROM base AS runner
WORKDIR /app

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs
USER nextjs

COPY --from=installer /app/apps/web/next.config.ts .
COPY --from=installer /app/apps/web/package.json .

COPY --from=installer --chown=nextjs:nodejs /app/apps/web/.next/standalone ./
COPY --from=installer --chown=nextjs:nodejs /app/apps/web/.next/static ./apps/web/.next/static
COPY --from=installer --chown=nextjs:nodejs /app/apps/web/public ./apps/web/public

USER nextjs

EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

# Runtime environment variables
# These can be overridden when running the container
ARG DEPLOYED_API_URL
ENV DEPLOYED_API_URL=${DEPLOYED_API_URL}

ARG INTERNAL_BASE_URL
ENV INTERNAL_BASE_URL=${INTERNAL_BASE_URL}

CMD ["node", "apps/web/server.js"]
