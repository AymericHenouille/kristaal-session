ARG NODE_VERSION=24

FROM node:${NODE_VERSION}-alpine AS install-dependencies
WORKDIR /application
COPY --chown=node:node ./package.json ./
COPY --chown=node:node ./package-lock.json ./
RUN npm clean-install

FROM node:${NODE_VERSION}-alpine AS build-project
WORKDIR /application
COPY --chown=node:node . .
COPY --chown=node:node --from=install-dependencies ./application/package.json ./
COPY --chown=node:node --from=install-dependencies ./application/package-lock.json ./
COPY --chown=node:node --from=install-dependencies ./application/node_modules ./node_modules
RUN npm run build

FROM node:${NODE_VERSION}-alpine AS install-runtime-dependencies
WORKDIR /application
COPY --chown=node:node --from=install-dependencies ./application/package.json ./
COPY --chown=node:node --from=install-dependencies ./application/package-lock.json ./
RUN npm install --omit=dev

FROM node:${NODE_VERSION}-alpine AS runtime
WORKDIR /application
COPY --chown=node:node --from=install-runtime-dependencies ./application/node_modules ./node_modules
COPY --chown=node:node --from=build-project ./application/dist ./dist

RUN apk add --no-cache tini
ENTRYPOINT ["/sbin/tini", "--"]

ARG PORT=7000
EXPOSE ${PORT}
HEALTHCHECK --interval=30s --timeout=3s --retries=3 --start-period=10s \
  CMD sh -c 'wget -q --spider "http://127.0.0.1:${PORT}/health" || exit 1'

ENV PORT=${PORT}
ENV NODE_ENV=production

USER node

CMD ["node", "dist/server.js"]
