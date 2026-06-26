ARG NODE_VERSION=22.13.1
FROM node:${NODE_VERSION}-alpine

ENV NODE_ENV=production \
    PORT=2525 \
    TZ=Etc/UTC

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY . .

USER node
EXPOSE 2525
CMD ["node", "server.js"]

LABEL org.opencontainers.image.source="https://github.com/ashutoshqp/inbound-email"
