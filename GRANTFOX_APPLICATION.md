# GrantFox Project Application — OrbitKit

Ready-to-paste answers for the maintainer project application on `maintainer.grantfox.xyz`.
Fill in the bracketed placeholders (repo URL, contact handle) before submitting.

---

### Project name
OrbitKit

### One-line description
The open-source toolkit for building Stellar & Soroban apps — wallet connectors, React hooks, and drop-in payment components.

### Project link (repository)
[https://github.com/<your-username>/orbitkit]

### Website / demo
Vite payment demo included in-repo (`examples/vite-payment-demo`). [Add a hosted demo URL once deployed — good first infra task.]

---

### Purpose & background
Every team building a dApp on Stellar re-implements the same plumbing: connect a wallet, read balances, build a payment, sign it, submit it, and track the result. That boilerplate is repetitive, error-prone, and a real barrier for newcomers — especially given Soroban's steep Rust learning curve and the ecosystem's thin tooling/examples.

OrbitKit packages this plumbing into small, composable, well-documented pieces so builders ship UI instead of boilerplate. It's split into three focused packages:
- `@orbitkit/core` — framework-agnostic helpers over `@stellar/stellar-sdk` (network config, a Horizon client, balances, payment build/submit).
- `@orbitkit/wallets` — a unified `WalletAdapter` interface + `WalletManager`, shipping with a Freighter adapter.
- `@orbitkit/react` — a provider, hooks (`useWallet`, `useAccount`, `useBalance`, `usePayment`), and an unstyled `ConnectButton`.

The architecture is deliberately pluggable: every wallet, component, and hook is an independent unit, so the library grows cleanly through community contributions.

### Current state & traction
- A **working core is already built and open source**: three packages, a wallet-agnostic interface with a fully wired Freighter adapter, React hooks/components, and a runnable payment demo (connect → read balance → send a testnet payment).
- Contributor-ready repository: README, CONTRIBUTING guide, ROADMAP, Code of Conduct, issue templates (wallet adapter / component / bug), and a PR template.
- A published, categorized backlog of ~37 scoped issues spanning good-first-issue to advanced.
- This is a newly launched project actively seeking its first contributors and its first campaign — the foundation is in place and the growth path is clearly mapped.

### What contributions are you looking for?
A steady mix across skill levels and disciplines, all scoped to single, mergeable units:
- **Wallet adapters** (good first issue): Albedo, xBull, Lobstr, Rabet, Hana, WalletConnect.
- **React components**: `WalletModal`, `AssetSelector`, `QRReceive`, `TxStatus`, `BalanceCard`, `AccountBadge`.
- **Core & hooks**: trustlines, SEP-10 web auth, fee-bump, path payments, transaction history.
- **Soroban track (advanced)**: `@orbitkit/soroban` typed contract client, `useContract`, SAC/SEP-41 helpers.
- **Non-code**: docs, tutorials, logo/branding, accessibility, i18n, QA.
- **Infra**: CI, Changesets, a Nextra docs site, Storybook.

The full list lives in `BACKLOG.md` and maps directly to `ROADMAP.md`.

### Why is OrbitKit a good fit for GrantFox & the Stellar ecosystem?
- **Directly serves Stellar builders.** Wallet + payment + (soon) Soroban integration is foundational infrastructure that nearly every Stellar app needs.
- **Lowers the barrier to entry.** By abstracting boilerplate and providing examples, OrbitKit helps more developers ship on Stellar faster — compounding ecosystem growth.
- **Perfect for structured collaboration.** The pluggable design produces a continuous stream of well-scoped, independent issues across every skill level, which is exactly what campaign-based contribution thrives on.
- **Broad contributor appeal.** Most issues are TypeScript/React/docs (a large contributor pool), while the Soroban track offers depth for advanced Rust/Stellar developers — attracting volume and expertise.

### Tech stack
TypeScript (ESM, strict), React, `@stellar/stellar-sdk`, `@stellar/freighter-api`, pnpm workspaces, tsup, Vite. Soroban RPC integration planned for the `@orbitkit/soroban` package.

### Roadmap (summary)
- **v0.1 (done):** core client, wallet interface + Freighter, React bindings, payment demo.
- **v0.2:** more wallet adapters, more components, core helpers (trustlines, SEP-10, fee-bump).
- **v0.3+:** `@orbitkit/soroban` (typed contract client, `useContract`, SAC/SEP-41), Vue/Svelte adapters, docs site, Storybook, CI + tests.
- **Always open:** docs, tutorials, a11y, i18n, example recipes.

Full detail in `ROADMAP.md`.

### Maintainer commitment
As maintainer I will keep issues clear and well-scoped, review applications and PRs promptly during campaigns, give constructive feedback, label issues by type and difficulty (including `good first issue`), and apply the exact campaign tag so contributions are tracked correctly. I'll also promote active issues across community channels to drive contributor traffic.

### License
MIT (open source).

### Contact / community
[Your preferred channel — e.g., Telegram/X handle, or a project Discussions link.]
