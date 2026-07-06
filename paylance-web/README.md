# paylance-web

React frontend for Paylance — connect Freighter, create invoices, send to clients.

## Run

From repo root (starts API + web):

```bash
pnpm install
pnpm db:push
pnpm dev
```

Or from this folder (API must be running on `:3001`):

```bash
pnpm dev
```

Open `http://localhost:5173`. Use Freighter on **Testnet**.

## Pages

- `/` — invoice dashboard (freelancer)
- `/invoices/new` — create invoice
- `/invoices/:id` — invoice detail + send to client

## Contributor tracks

- Client payment portal (fund escrow)
- `InvoiceCard`, `MilestoneTracker`, form validation, toasts
- Responsive layout, dark/light theme, i18n, a11y
