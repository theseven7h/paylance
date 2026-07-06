# Paylance — Project Plan

**Open-source freelance invoicing + escrow, settled in USDC on Stellar.**

Grounded in the real GrantFox-approved pattern (product dApps split into `web` + `api` + `contracts`, e.g. StellarSpend, StellarAid), optimized for approval and steady, beginner-friendly contributor traffic.

---

## The product in one flow

1. A **freelancer** creates an invoice (client, line items, amount in USDC, optional milestones).
2. The **client** pays → funds are locked in a **Soroban escrow contract**.
3. Work is delivered → client **approves** (per milestone) → contract **releases** USDC to the freelancer.
4. If something goes wrong → **refund / dispute** path.

Why it's a strong fit: cross-border freelance payments in USDC is core to Stellar's financial-inclusion mission (easy approval), the escrow is a crisp Soroban showcase (advanced track), and the UI surface is huge (frontend = the biggest contributor pool → high traffic).

## Repo structure (proven shape)

Either three repos or one monorepo with three packages. Recommended repos for GrantFox (register each to a campaign):

```
paylance-contracts   Rust / Soroban   escrow smart contract
paylance-api         TypeScript       backend: invoices, auth, contract service
paylance-web         TypeScript       React frontend: dashboard, invoice builder, pay portal
```

## What the initial "solid core" includes (built by maintainer)

- **contracts:** working escrow contract — `initialize`, `fund`, `approve`, `release`, `refund` — using the SEP-41 token interface (USDC via the Stellar Asset Contract), with unit tests.
- **api:** invoice CRUD, Postgres schema (Prisma), a contract-interaction service skeleton, wallet-based auth stub.
- **web:** wallet connect, create-invoice page, invoice-detail page, client pay flow (testnet), status display.
- **root docs:** README, ARCHITECTURE, ROADMAP, CONTRIBUTING, BACKLOG, issue/PR templates.

## What is intentionally left out (→ the contributor backlog)

Disputes/arbitration UI, multi-milestone UI, PDF export, email/in-app notifications, recurring invoices, multi-asset support, analytics dashboard, i18n, a11y polish, most components, most tests, mobile layout, extra wallet adapters.

## Evergreen issue backlog (modeled on real approved issues)

**Frontend — `paylance-web` (good first issue, high volume)**
- Build the invoice list / dashboard page
- Build the "create invoice" form + line-item editor
- Invoice detail page with status timeline
- Client payment portal page
- `StatusBadge`, `InvoiceCard`, `MilestoneTracker`, `WalletConnect` components
- Empty states, responsive layout, dark mode, form validation, toasts
- PDF preview/export, i18n scaffolding, a11y pass

**Backend — `paylance-api`**
- Invoice CRUD endpoints + validation
- Wallet auth (SEP-10) endpoint
- Contract-service: submit fund/release/refund
- Webhooks + email notifications, PDF generation service
- Rate limiting, OpenAPI docs, endpoint tests

**Contracts — `paylance-contracts` (advanced)**
- Multi-milestone release logic
- Dispute + arbitration flow
- Emit events for indexing; TTL/rent management
- Fuzz/property tests; testnet deploy script

**Non-code:** logo/branding, docs, tutorials, QA checklist, accessibility audit.

**Infra:** CI (build+test on PR), testnet deploy workflow, Changesets/releases.

## Labels (match real GrantFox conventions)

Repo labels: `good first issue`, `frontend`, `backend`, `contracts`, `docs`, `bug`, `enhancement`, plus `area:*` / `milestone:*`.
Added at campaign time (by the maintainer / bot): `GrantFox OSS`, `Maybe Rewarded`, `Official Campaign`.
The `grantfox-oss` bot handles assignment + FoxPoints once the repo is registered to an active campaign.

## Build prerequisites (needed to verify)

- Node ≥ 18 + pnpm (web/api)
- Rust + `wasm32` target + the `stellar` CLI (contracts)
- Postgres (api; or SQLite for local dev)

> ⚠️ The build must be verified with a working terminal — especially the Rust/Soroban contract. See handoff note.
