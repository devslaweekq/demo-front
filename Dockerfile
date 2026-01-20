FROM node:22.15.0-alpine AS dependencies

WORKDIR /app

COPY package*.json ./
COPY client/package*.json ./client/

RUN npm ci && \
    cd client && \
    npm ci && \
    cd .. && \
    npm cache clean --force

FROM dependencies AS builder

WORKDIR /app

COPY tsconfig*.json ./
COPY client/ ./client/

RUN npm run client:build

RUN ls -la /app/client/build

FROM node:22.15.0-alpine AS production

LABEL description="Demo Front - Admin panel for demo provider"
LABEL version="1.1.3"

WORKDIR /app

RUN apk add --no-cache curl

COPY --from=dependencies /app/package*.json ./
COPY --from=dependencies /app/client/package*.json ./client/
COPY --from=dependencies /app/node_modules ./node_modules
COPY --from=dependencies /app/client/node_modules ./client/node_modules
COPY --from=builder /app/client/build ./client/build
COPY --from=builder /app/client/vite.config.ts ./client/vite.config.ts

EXPOSE 4301

ENV NODE_ENV=production

WORKDIR /app/client

CMD ["npx", "vite", "preview", "--port", "4301", "--host", "0.0.0.0"]
