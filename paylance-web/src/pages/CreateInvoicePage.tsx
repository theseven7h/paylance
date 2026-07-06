import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { createInvoice } from "../api/client";
import { ConnectWallet } from "../components/ConnectWallet";
import { useWallet } from "../context/WalletContext";

export function CreateInvoicePage() {
  const { publicKey } = useWallet();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [clientPublicKey, setClientPublicKey] = useState("");
  const [clientName, setClientName] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!publicKey) return;
    setSubmitting(true);
    setError(null);
    try {
      const invoice = await createInvoice({
        freelancerPublicKey: publicKey,
        clientPublicKey,
        clientName: clientName || undefined,
        title,
        description: description || undefined,
        amount,
        currency: "USDC",
      });
      navigate(`/invoices/${invoice.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create invoice");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <Link to="/" className="back-link">
            ← Back
          </Link>
          <h1>New invoice</h1>
        </div>
        <ConnectWallet />
      </header>

      {!publicKey ? (
        <div className="card empty">
          <p>Connect your wallet to create an invoice.</p>
        </div>
      ) : (
        <form className="card form" onSubmit={onSubmit}>
          <label>
            Title
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Website redesign — March"
              required
            />
          </label>
          <label>
            Client Stellar address (G…)
            <input
              value={clientPublicKey}
              onChange={(e) => setClientPublicKey(e.target.value)}
              placeholder="G..."
              required
            />
          </label>
          <label>
            Client name (optional)
            <input
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              placeholder="Acme Corp"
            />
          </label>
          <label>
            Amount (USDC)
            <input
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="250.00"
              inputMode="decimal"
              required
            />
          </label>
          <label>
            Description (optional)
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              placeholder="Scope of work, deliverables, due date…"
            />
          </label>
          {error && <p className="err">{error}</p>}
          <button
            type="submit"
            className="btn btn--primary"
            disabled={submitting}
          >
            {submitting ? "Creating…" : "Create invoice"}
          </button>
        </form>
      )}
    </div>
  );
}
