export type InvoiceStatus =
  | "DRAFT"
  | "SENT"
  | "FUNDED"
  | "RELEASED"
  | "REFUNDED";

export interface Invoice {
  id: string;
  freelancerPublicKey: string;
  clientPublicKey: string;
  clientName: string | null;
  title: string;
  description: string | null;
  amount: string;
  currency: string;
  status: InvoiceStatus;
  escrowContractId: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateInvoicePayload {
  freelancerPublicKey: string;
  clientPublicKey: string;
  clientName?: string;
  title: string;
  description?: string;
  amount: string;
  currency?: string;
}
