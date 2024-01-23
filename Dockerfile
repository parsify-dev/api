FROM node:lts-alpine
WORKDIR /usr/src/app

COPY package.json pnpm-lock.yaml ./

RUN corepack enable && \
		corepack prepare pnpm@latest --activate && \
		pnpm i --frozen-lockfile

COPY . .

RUN pnpm build

USER node
CMD [ "node", "dist/main.js" ]