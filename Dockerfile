# Sitio de Elevator Labs: HTML estático prerenderizado (Angular) servido con static-web-server en la raíz del dominio.
ARG NODE_VERSION=24

FROM node:${NODE_VERSION}-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM joseluisq/static-web-server:2.44.1-alpine
COPY --from=build /app/dist/elevatorlabs-landing/browser /srv/web
COPY sws.toml /etc/sws.toml
ENV SERVER_PORT=80 SERVER_ROOT=/srv/web SERVER_LOG_LEVEL=warn SERVER_CONFIG_FILE=/etc/sws.toml
# Comprobación con el wget de busybox (la imagen corre sin root y no deja instalar paquetes).
HEALTHCHECK --interval=15s --timeout=4s --start-period=5s --retries=5 CMD wget -q -O /dev/null http://127.0.0.1/ || exit 1
