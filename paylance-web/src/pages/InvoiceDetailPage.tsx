import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getInvoice, sendInvoice } from "../api/client";
import { ConnectWallet } from "../components/ConnectWallet";
import { StatusBadge } from "../components/StatusBadge";
import { useWallet, shortenKey } from "../context/WalletContext";
import type { Invoice } from "../types/invoice";

export function InvoiceDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { publicKey } = useWallet();
  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    getInvoice(id)
      .then(setInvoice)
      .catch((e) => setError(e instanceof Error ? e.message : "Not found"))
      .finally(() => setLoading(false));
  }, [id]);

  const isFreelancer =
    publicKey && invoice && invoice.freelancerPublicKey === publicKey;
  const isClient =
    publicKey && invoice && invoice.clientPublicKey === publicKey;

  async function handleSend() {
    if (!invoice) return;
    setSending(true);
    setError(null);
    try {
      const updated = await sendInvoice(invoice.id);
      setInvoice(updated);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <Link to="/" className="back-link">
            ← Back
          </Link>
          <h1>Invoice</h1>
        </div>
        <ConnectWallet />
      </header>

      {loading ? (
        <p className="muted">Loading…</p>
      ) : error && !invoice ? (
        <p className="err">{error}</p>
      ) : invoice ? (
        <div className="card detail">
          <div className="detail__row">
            <h2>{invoice.title}</h2>
            <StatusBadge status={invoice.status} />
          </div>
          {invoice.description && (
            <p className="detail__desc">{invoice.description}</p>
          )}
          <dl className="detail-list">
            <div>
              <dt>Amount</dt>
              <dd>
                {invoice.amount} {invoice.currency}
              </dd>
            </div>
            <div>
              <dt>Freelancer</dt>
              <dd title={invoice.freelancerPublicKey}>
                {shortenKey(invoice.freelancerPublicKey, 6)}
              </dd>
            </div>
            <div>
              <dt>Client</dt>
              <dd title={invoice.clientPublicKey}>
                {invoice.clientName ?? shortenKey(invoice.clientPublicKey, 6)}
              </dd>
            </div>
            <div>
              <dt>Created</dt>
              <dd>{new Date(invoice.createdAt).toLocaleString()}</dd>
            </div>
          </dl>

          {error && <p className="err">{error}</p>}

          {isFreelancer && invoice.status === "DRAFT" && (
            <button
              type="button"
              className="btn btn--primary"
              disabled={sending}
              onClick={() => void handleSend()}
            >
              {sending ? "Sending…" : "Send to client"}
            </button>
          )}

          {isClient && invoice.status === "SENT" && (
            <div className="notice">
              <p>
                Escrow funding is coming next — contributors will wire the Soroban
                contract here. For now, this invoice is marked as sent.
              </p>
            </div>
          )}

          {!isFreelancer && !isClient && publicKey && (
            <p className="muted">
              You are viewing this invoice as a third party.
            </p>
          )}
        </div>
      ) : null}
    </div>
  );
}
