# Parsify API

> Central application programming interface used by Parsify

![CI](https://github.com/parsify-dev/api/actions/workflows/preflight.yml/badge.svg) [![Coverage Status](https://coveralls.io/repos/github/parsify-dev/api/badge.svg)](https://coveralls.io/github/parsify-dev/api) [![License](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](https://opensource.org/licenses/Apache-2.0)

## Description

This API is used by [Parsify®](https://parsify.app) to perform a number of tasks, all of which are listed in a table below. It was designed from the ground up to serve as a production-ready, enterprise-grade project.

We've decided to make it an open-source project for transparency.

## Endpoints

| Endpoint             | Allowed method(s) | Purpose                                                                                       |
|----------------------|-------------------|-----------------------------------------------------------------------------------------------|
| `/api/feedback/send` | POST              | Receiving user feedback sent via Parsify and forwarding it via to us by e-mail.               |
| `/api/health`        | GET               | Performing various health checks, including memory and disk usage, and database connectivity. |
| `/api/licenses`      | POST              | Adding newly create Lemon Squeezy license keys to the database.                               |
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
