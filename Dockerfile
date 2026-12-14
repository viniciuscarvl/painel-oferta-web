# syntax=docker/dockerfile:1

# Etapa 1: build da aplicação Angular
FROM node:22-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

# Etapa 2: arquivos estáticos servidos pelo nginx, com /api encaminhado ao backend
FROM nginx:1.29-alpine
ENV API_URL=http://host.docker.internal:8080
COPY docker/nginx.conf.template /etc/nginx/templates/default.conf.template
COPY --from=build /app/dist/painel-oferta-web/browser /usr/share/nginx/html
EXPOSE 80
