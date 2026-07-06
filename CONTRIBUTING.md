# Contributing to OrbitKit

Thanks for helping build OrbitKit! This project is designed to be **easy to contribute to** — most work is small, self-contained, and scoped to a single package. Whether you write Rust, TypeScript, docs, or design, there's a lane for you.

## Ways to contribute

- **Wallet adapters** — implement the `WalletAdapter` interface for a new wallet (Albedo, xBull, Lobstr, Rabet, Hana, WalletConnect…). Great first issue.
- **React components** — new drop-in components (`AssetSelector`, `QRReceive`, `TxStatus`, `BalanceCard`…).
- **Hooks & core helpers** — new hooks or additions to `@orbitkit/core`.
- **Examples & recipes** — small apps showing a single flow.
- **Docs** — guides, API references, tutorials.
- **Tests, a11y, i18n** — always welcome.

Browse [good first issues](https://github.com/OWNER/orbitkit/labels/good%20first%20issue) or check the [ROADMAP](./ROADMAP.md) for the bigger picture.

## Development setup

Requires **Node ≥ 18** and **pnpm**.

```bash
pnpm install
pnpm build       # build all packages
pnpm typecheck   # type-check everything
pnpm example     # run the Vite demo
```

The repo is a **pnpm workspace monorepo**:

```
packages/core     → @orbitkit/core     (framework-agnostic)
packages/wallets  → @orbitkit/wallets  (wallet adapters)
packages/react    → @orbitkit/react    (React bindings)
examples/*        → runnable demos
```

Packages depend on each other via `workspace:*`, so changes are picked up locally without publishing.

## Adding a wallet adapter (walkthrough)

1. Create `packages/wallets/src/adapters/<wallet>.ts`.
2. Implement the `WalletAdapter` interface (see `adapters/freighter.ts` as the reference).
3. Export it from `packages/wallets/src/index.ts`.
4. Add it to the demo's provider to verify it connects.
5. Open a PR and reference the issue: `Closes #<issue>`.

## Pull request checklist

- [ ] Code type-checks (`pnpm typecheck`) and builds (`pnpm build`).
- [ ] Changes are scoped to one issue; no unrelated edits.
- [ ] Public APIs have a short doc comment.
- [ ] The PR description links the issue with `Closes #ISSUE_NUMBER`.

> If you're contributing through a GrantFox campaign, make sure the issue carries the exact campaign label and that your PR is linked to it — that's how your work is tracked for rewards.

## Code style

- TypeScript, ESM, strict mode.
- Keep public APIs small and documented.
- Prefer composition over configuration; components ship unstyled.

## Communication

Be clear, kind, and responsive. If you're blocked or need scope clarified, comment on the issue — a quick update beats silence. See our [Code of Conduct](./CODE_OF_CONDUCT.md).
