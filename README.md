# Parsify API

> Central application programming interface used by Parsify

![CI](https://github.com/parsify-dev/api/actions/workflows/preflight.yml/badge.svg) [![Coverage Status](https://coveralls.io/repos/github/parsify-dev/api/badge.svg)](https://coveralls.io/github/parsify-dev/api) ![License](https://img.shields.io/github/license/parsify-dev/api)

## Description

This API is used by [Parsify®](https://parsify.app) to perform a number of tasks, all of which are listed in a table below. We've decided to make it an open-source project for transparency.

## Endpoints

| Endpoint             | Allowed method(s) | Purpose                                                                                       |
|----------------------|-------------------|-----------------------------------------------------------------------------------------------|
| `/api/feedback/send` | POST              | Receiving user feedback sent via Parsify and forwarding it via to us by e-mail.               |
| `/api/health`        | GET               | Performing various health checks, including memory and disk usage, and database connectivity. |
| `/api/licenses`      | POST              | Adding newly create Lemon Squeezy license keys to the database.                               |
| `/api/status/:key`   | GET               | Validating license keys.                                                                      |

## Tech stack

## Infrastructure

Docker image of the Nest app is hosted on [Render](), alongside a managed PostgreSQL database which is only accessible via a private network. These instances are provisioned in the `render.yaml` file, which follows Render's Infrastructure as Code (IaC) specification — [Blueprints](https://render.com/docs/infrastructure-as-code).

## License

Parsify API is licensed under the [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0).
