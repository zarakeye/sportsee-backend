# API SportSee : Node 22, dépendances de production seulement, utilisateur sans droits root.
FROM node:22-alpine

RUN apk add --no-cache dumb-init \
 && addgroup -S appgroup && adduser -S appuser -G appgroup

WORKDIR /app
ENV NODE_ENV=production

COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile --production && yarn cache clean

COPY --chown=appuser:appgroup app ./app
COPY --chown=appuser:appgroup seed ./seed

USER appuser
EXPOSE 3000

# dumb-init : un PID 1 qui relaie les signaux (arrêt propre du conteneur).
CMD ["dumb-init", "node", "app/index.js"]
