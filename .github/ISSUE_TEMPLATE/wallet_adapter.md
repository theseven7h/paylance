---
name: New wallet adapter
about: Add support for a Stellar wallet
title: "Add <WalletName> wallet adapter"
labels: ["good first issue", "wallets", "enhancement"]
---

## Wallet

- Name:
- Docs / SDK:
- Install URL:

## Task

Implement a `WalletAdapter` for this wallet in `packages/wallets/src/adapters/`.

Use `adapters/freighter.ts` as the reference implementation.

## Acceptance criteria

- [ ] New adapter file implementing the `WalletAdapter` interface
- [ ] Exported from `packages/wallets/src/index.ts`
- [ ] `connect`, `getAccount`, `signTransaction`, `isAvailable` all work
- [ ] Verified in the Vite demo (connect + read balance)
- [ ] Short doc comment on the exported class/factory

## Notes

Signing must happen inside the wallet — never handle secret keys.
