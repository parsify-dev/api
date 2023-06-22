FROM node:lts-alpine

USER node

WORKDIR /usr/src/app

COPY package.json pnpm-lock.yaml ./

RUN corepack enable && \
		corepack prepare pnpm@latest --activate && \
		pnpm i --frozen-lockfile

COPY . .

RUN pnpm build

CMD [ "node", "dist/main.js" ]