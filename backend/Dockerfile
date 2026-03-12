FROM node:20-alpine AS base
WORKDIR /app

# Install dependencies
COPY package.json ./
COPY backend/package.json ./backend/
COPY shared/package.json ./shared/
RUN npm install --workspace=backend --workspace=shared

# Copy source
COPY tsconfig.base.json ./
COPY shared/tsconfig.json ./shared/
COPY shared/src ./shared/src
COPY backend/tsconfig.json ./backend/
COPY backend/src ./backend/src
COPY backend/migrations ./backend/migrations
COPY backend/database.json ./backend/

# Build shared first, then backend
RUN npm run build --workspace=shared
RUN npm run build --workspace=backend

WORKDIR /app/backend
CMD ["node", "dist/server.js"]
