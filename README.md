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

## Infrastructure

The entire server infrastructure is hosted on [Fly](https://fly.io/). We chose this PaaS provider due to their excellent [architecture](https://fly.io/docs/reference/architecture/) and [security](https://fly.io/docs/about/healthcare/), as well as [good pricing](https://fly.io/docs/about/pricing/). All of our machines are hosted in Warsaw, Poland (see https://fly.io/docs/reference/regions/).

We use [HashiCorp's Terraform](https://www.terraform.io/) to manage everything¹ in code, with [Terraform Cloud](https://www.hashicorp.com/products/terraform) acting as a [remote state storage](https://developer.hashicorp.com/terraform/language/state/remote).

Most of the parts are deployed as [Docker](https://www.docker.com/) images for maximum compatibility.

We currently operate one, semi-managed² PostgreSQL database — it is not exposed to the internet.

As for the supporting services, we currently self-host our [Umami Analytics](https://umami.is/) instance, as well as [Uptime Kuma](https://uptime.kuma.pet/) — a monitoring tool (publicly available at https://parsifystatus.com). We also utilize [Prometheus](https://prometheus.io/) and [Grafana](https://grafana.com/) for metrics collection and visualization; these tools are [managed by Fly itself](https://fly.io/docs/reference/metrics/).

We rely on a few third-party services too:
- [LemonSqueezy](https://www.lemonsqueezy.com/) — for handling purchases;
- [Postmark](https://postmarkapp.com/) — for sending emails;

¹Unfortunately, due to the fact that [Fly's official Terraform provider]() does not yet support all the platform features, some of the parts are being managed via [Fly CLI](https://fly.io/docs/flyctl/). Take a look at the files inside the `./infrastructure/production` directory and read through the commented parts for more details. Once the missing features land in the provider, we will migrate everything to Terraform.\
²See https://fly.io/docs/postgres/getting-started/what-you-should-know/.

## License

Parsify API is licensed under the [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0).
