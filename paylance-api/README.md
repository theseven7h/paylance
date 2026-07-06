# paylance-api

Backend API for Paylance — invoice CRUD and (future) Soroban escrow integration.

## Endpoints

| Method | Path | Description |
| --- | --- | --- |
| GET | `/health` | Health check |
| GET | `/api/invoices` | List invoices (`?freelancer=G...`, `?client=G...`, `?status=SENT`) |
| GET | `/api/invoices/:id` | Get one invoice |
| POST | `/api/invoices` | Create invoice |
| PATCH | `/api/invoices/:id` | Update invoice |
| POST | `/api/invoices/:id/send` | Mark invoice as sent |

## Setup

```bash
cp .env.example .env
pnpm install
pnpm db:push
pnpm dev
```

Runs on `http://localhost:3001` by default.

## Stack

Fastify, Prisma, SQLite (local dev). Swap to Postgres for production by changing `DATABASE_URL` and the Prisma provider.

## Contributor tracks

- SEP-10 wallet auth middleware
- Contract service: deploy/fund/release/refund escrow on testnet
- OpenAPI / Swagger docs
- Integration tests
- Postgres migration guide
