# paylance-contracts

Soroban smart contracts for Paylance. The `escrow` contract holds an invoice's
funds (a SEP-41 token such as USDC) and releases them to the freelancer on the
client's approval — or refunds the client.

## Contract: `escrow`

| Function | Who | Effect |
| --- | --- | --- |
| `initialize(client, freelancer, token, amount)` | deployer | Configure the escrow (once). |
| `fund()` | client | Transfer `amount` into escrow. |
| `release()` | client | Pay the freelancer. |
| `refund()` | client | Return funds to the client. |
| `get_state()` | anyone | Read current `Escrow` state. |

State machine: `Pending → Funded → Released | Refunded`.

## Build & test

Requires Rust **≥ 1.84** (MSRV for `soroban-sdk` 26.x).

```bash
# from paylance-contracts/
cargo test                 # run unit tests (native)
stellar contract build     # compile to wasm (needs stellar CLI + wasm target)
```

> **Note:** If `cargo test` fails with a `ChaCha20Rng` / `ed25519-dalek` error, delete
> `Cargo.lock` and re-run. The workspace pins `ed25519-dalek` to 2.x via
> `[patch.crates-io]` (tag `ed25519-2.1.1` on the `curve25519-dalek` monorepo).
>
> Fallback if you prefer not to use the git patch:
> ```bash
> rm -f Cargo.lock
> # remove the [patch.crates-io] block from Cargo.toml first
> cargo generate-lockfile
> cargo update -p ed25519-dalek@3.0.0 --precise 2.1.1
> cargo test
> ```

Deploy to testnet (example):

```bash
stellar contract deploy \
  --wasm target/wasm32v1-none/release/paylance_escrow.wasm \
  --source <your-key> --network testnet
```

## Contributor tracks (see ../ROADMAP once added)

- Multi-milestone release (partial releases)
- Dispute / arbitration flow with a third-party resolver
- Emit events for each state change (for indexing)
- TTL / storage-rent management
- Property/fuzz tests and a testnet deploy script
