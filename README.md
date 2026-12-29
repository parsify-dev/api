# Parsify API

The API behind Parsify Desktop, built with [Nest.js](https://nestjs.com). It checked license keys, served exchange rates, and forwarded feedback until December 2026, when a much smaller version replaced it.

Parsify Desktop is now free and open source. You can read more about it in [the announcement](https://github.com/parsify-dev/desktop/issues/104).

## Endpoints

| Endpoint             | Allowed method(s) | Purpose                                                                                       |
|----------------------|-------------------|-----------------------------------------------------------------------------------------------|
| `/api/feedback/send` | POST              | Receiving user feedback sent via Parsify and forwarding it via to us by e-mail.               |
| `/api/health`        | GET               | Performing various health checks, including memory and disk usage, and database connectivity. |
| `/api/licenses`      | POST              | Adding newly create Lemon Squeezy license keys to the database.                               |
| `/api/rates`         | GET               | Getting the latest exchange rates.                                                            |
| `/api/status/:key`   | GET               | Validating license keys.                                                                      |

## Tech stack

This project is written fully in [TypeScript](https://www.typescriptlang.org/).

| Name                                                 | Purpose                                                                                                           |
|------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------|
| [Nest.js](https://nestjs.com/)                       | Base framework used to build the whole API.                                                                       |
| [Fastify](https://fastify.dev/)                      | High-performance web server, running underneath Nest through an adapter.                                          |
| [TypeORM](https://typeorm.io/)                       | Mature Object Relational Mapper (ORM) with first-class TypeScript support, used to communicate with the database. |
| ‎                                                     | ‎                                                                                                                  |
| [SWC](https://docs.nestjs.com/recipes/swc)           | Alternative, faster compiler.                                                                                     |
| [Vitest](https://docs.nestjs.com/recipes/swc#vitest) | Fast unit test framework, powered by [Vite](https://vitejs.dev/).                                                 |

## License

Parsify API is licensed under the [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0).
