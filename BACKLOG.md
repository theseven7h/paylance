# Contributor Backlog

A ready-to-publish set of issues, grouped by difficulty and type. When a GrantFox campaign is active, publish these as GitHub issues, add the **exact campaign label**, and assign as contributors apply.

Every item is intentionally **scoped, independent, and mergeable on its own** — so the backlog stays full and contributors of every level find a fit.

---

## 🟢 Good first issues (high volume, low barrier)

Great for attracting a large pool of contributors quickly.

1. **Add Albedo wallet adapter** — implement `WalletAdapter` for Albedo. `labels: good first issue, wallets`
2. **Add xBull wallet adapter** — `labels: good first issue, wallets`
3. **Add Rabet wallet adapter** — `labels: good first issue, wallets`
4. **Add Lobstr wallet adapter** — `labels: good first issue, wallets`
5. **Add Hana wallet adapter** — `labels: good first issue, wallets`
6. **`AccountBadge` component** — avatar + shortened address + copy button. `labels: good first issue, react`
7. **`BalanceCard` component** — render an account's balances in a card. `labels: good first issue, react`
8. **`QRReceive` component** — show a QR code for the connected address. `labels: good first issue, react`
9. **`CopyButton` component** — copy-to-clipboard with success state. `labels: good first issue, react`
10. **Recipe: "Fund a testnet account with friendbot"** — small example. `labels: good first issue, examples`
11. **Recipe: "Display all balances"** — small example. `labels: good first issue, examples`
12. **Docs: getting-started guide** — install → provider → connect → send. `labels: good first issue, docs`
13. **Docs: API reference for `@orbitkit/core`** — `labels: good first issue, docs`
14. **Add unit tests for `formatAmount` / `shortenAddress`** — `labels: good first issue, tests`

## 🟡 Intermediate

15. **`WalletModal` component** — list available adapters and connect on select. `labels: react, enhancement`
16. **`AssetSelector` component** — pick from an account's trustlines/assets. `labels: react`
17. **`TxStatus` component** — poll and display a transaction's status. `labels: react`
18. **`useTransactionHistory` hook** — paginated account payments from Horizon. `labels: react, core`
19. **`changeTrust` helper + `useTrustline` hook** — add/remove trustlines. `labels: core, react`
20. **SEP-10 web-auth helper** in `@orbitkit/core`. `labels: core, enhancement`
21. **Fee-bump transaction helper** — wrap a tx in a fee-bump. `labels: core`
22. **Next.js example app** (SSR-safe provider usage). `labels: examples`
23. **Set up Vitest + first test run in CI** — `labels: tests, infra`

## 🔴 Advanced

24. **`@orbitkit/soroban` package** — typed contract client over Soroban RPC. `labels: soroban, epic`
25. **`useContract` hook** — read / simulate / invoke a Soroban contract. `labels: soroban`
26. **SAC / SEP-41 token helpers** — interact with classic assets via the token interface. `labels: soroban, core`
27. **WalletConnect adapter** — support mobile wallets via WalletConnect. `labels: wallets`
28. **Path payment helpers** (strict-send / strict-receive). `labels: core`

## 🎨 Non-code (designers, writers, QA)

29. **Design an OrbitKit logo + brand palette.** `labels: design, good first issue`
30. **Write a "Build a tipping app in 10 minutes" tutorial.** `labels: docs`
31. **Accessibility audit of the demo + components.** `labels: a11y`
32. **Add i18n scaffolding to the demo.** `labels: i18n`
33. **Manual QA pass across wallets + write a test checklist.** `labels: qa, docs`

## 🏗️ Infrastructure

34. **GitHub Actions: typecheck + build on PR.** `labels: infra`
35. **Set up Changesets for versioned releases.** `labels: infra`
36. **Docs site with Nextra + deploy.** `labels: docs, infra, epic`
37. **Storybook for `@orbitkit/react` components.** `labels: react, infra`

---

### Suggested initial labels

`good first issue` · `wallets` · `react` · `core` · `soroban` · `examples` · `docs` · `tests` · `design` · `a11y` · `i18n` · `qa` · `infra` · `enhancement` · `bug` · `epic`
