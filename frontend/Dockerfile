FROM node:20-alpine AS base
WORKDIR /app

# Install dependencies
COPY package.json ./
COPY frontend/package.json ./frontend/
COPY shared/package.json ./shared/
RUN npm install --workspace=frontend --workspace=shared

# Copy source
COPY tsconfig.base.json ./
COPY shared/tsconfig.json ./shared/
COPY shared/src ./shared/src
COPY frontend/tsconfig.json ./frontend/
COPY frontend/src ./frontend/src
COPY frontend/next.config.mjs ./frontend/
COPY frontend/tailwind.config.ts ./frontend/
COPY frontend/postcss.config.js ./frontend/
COPY frontend/.env.example ./frontend/.env.local

# Build shared, then frontend
RUN npm run build --workspace=shared
RUN npm run build --workspace=frontend

WORKDIR /app/frontend
EXPOSE 3000
CMD ["node_modules/.bin/next", "start"]
