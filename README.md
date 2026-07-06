# Paylance

**Open-source freelance invoicing + escrow, settled in USDC on Stellar.**

Freelancers create invoices; clients pay into a Soroban escrow; funds release when work is accepted — or refund if not. Built for the Stellar ecosystem and structured for [GrantFox](https://grantfox.xyz) contributor campaigns.

## Monorepo

| Directory | Stack | Purpose |
| --- | --- | --- |
| [`paylance-contracts/`](./paylance-contracts) | Rust / Soroban | Escrow smart contract (fund → release / refund) |
| [`paylance-api/`](./paylance-api) | Fastify, Prisma, SQLite | Invoice CRUD API |
| [`paylance-web/`](./paylance-web) | React, Vite, Freighter | Freelancer dashboard + invoice UI |

## Quick start

Requires **Node ≥ 18**, **pnpm**, and **Rust** (for contracts).

```bash
pnpm install
pnpm db:push          # create SQLite DB for API
pnpm dev              # API on :3001, web on :5173
```

Open [http://localhost:5173](http://localhost:5173), connect **Freighter** (Testnet), create an invoice.

Contract tests:

```bash
pnpm contracts:test   # 5 escrow unit tests
```

## Product flow (v0.1)

1. Freelancer connects wallet → creates invoice (client address + USDC amount).
2. Freelancer sends invoice → status `SENT`.
3. **Next:** client funds Soroban escrow (contributor track + contract service).
4. Client approves → escrow releases USDC to freelancer.

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) and [BACKLOG.md](./BACKLOG.md). Most issues are frontend/backend — scoped for `good first issue` through advanced Soroban work.

## License

MIT
