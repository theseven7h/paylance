import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { listInvoices } from "../api/client";
import { ConnectWallet } from "../components/ConnectWallet";
import { StatusBadge } from "../components/StatusBadge";
import { useWallet, shortenKey } from "../context/WalletContext";
import type { Invoice } from "../types/invoice";

export function DashboardPage() {
  const { publicKey } = useWallet();
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!publicKey) {
      setInvoices([]);
      return;
    }
    setLoading(true);
    setError(null);
    listInvoices({ freelancer: publicKey })
      .then(setInvoices)
      .catch((e) => setError(e instanceof Error ? e.message : "Failed to load"))
      .finally(() => setLoading(false));
  }, [publicKey]);

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>Your invoices</h1>
          <p className="muted">Freelance invoicing settled in USDC on Stellar.</p>
        </div>
        <div className="header-actions">
          {publicKey && (
            <Link to="/invoices/new" className="btn btn--primary">
              New invoice
            </Link>
          )}
          <ConnectWallet />
        </div>
      </header>

      {!publicKey ? (
        <div className="card empty">
          <p>Connect Freighter (Testnet) to create and manage invoices.</p>
        </div>
      ) : loading ? (
        <p className="muted">Loading…</p>
      ) : error ? (
        <p className="err">{error}</p>
      ) : invoices.length === 0 ? (
        <div className="card empty">
          <p>No invoices yet.</p>
          <Link to="/invoices/new" className="btn btn--primary">
            Create your first invoice
          </Link>
        </div>
      ) : (
        <ul className="invoice-list">
          {invoices.map((inv) => (
            <li key={inv.id}>
              <Link to={`/invoices/${inv.id}`} className="invoice-card">
                <div className="invoice-card__top">
                  <strong>{inv.title}</strong>
                  <StatusBadge status={inv.status} />
                </div>
                <div className="invoice-card__meta muted">
                  {inv.amount} {inv.currency} · Client{" "}
                  {shortenKey(inv.clientPublicKey, 4)}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
