# syntax=docker/dockerfile:1

# ---- Stage 1: build the static site ----
FROM node:22-alpine AS build
WORKDIR /app

# Install dependencies from lockfile for reproducible builds
COPY package.json package-lock.json ./
RUN npm ci

# Build. VITE_* vars are baked in at build time, so pass it as a build arg:
#   docker build --build-arg VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/xxxx .
ARG VITE_FORMSPREE_ENDPOINT
ENV VITE_FORMSPREE_ENDPOINT=${VITE_FORMSPREE_ENDPOINT}

COPY . .
RUN npm run build

# ---- Stage 2: serve with nginx ----
FROM nginx:1.27-alpine AS runtime

# SPA-friendly config (falls back to index.html)
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
