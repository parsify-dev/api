FROM node:lts-alpine
USER node

WORKDIR /usr/src/app

COPY --chown=node:node package.json pnpm-lock.yaml ./

RUN corepack enable && \
		corepack prepare pnpm@latest --activate && \
		pnpm i --frozen-lockfile

COPY --chown=node:node . .

RUN pnpm build

CMD [ "node", "dist/main.js" ]