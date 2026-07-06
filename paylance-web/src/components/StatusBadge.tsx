import type { InvoiceStatus } from "../types/invoice.js";

const LABELS: Record<InvoiceStatus, string> = {
  DRAFT: "Draft",
  SENT: "Sent",
  FUNDED: "Funded",
  RELEASED: "Released",
  REFUNDED: "Refunded",
};

export function StatusBadge({ status }: { status: InvoiceStatus }) {
  return (
    <span className={`badge badge--${status.toLowerCase()}`}>
      {LABELS[status]}
    </span>
  );
}
