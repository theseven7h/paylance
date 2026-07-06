import type { CreateInvoicePayload, Invoice } from "../types/invoice.js";

async function parseJson<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(
      (body as { error?: string }).error ?? `Request failed (${res.status})`,
    );
  }
  return res.json() as Promise<T>;
}

export async function listInvoices(params?: {
  freelancer?: string;
  client?: string;
}): Promise<Invoice[]> {
  const qs = new URLSearchParams();
  if (params?.freelancer) qs.set("freelancer", params.freelancer);
  if (params?.client) qs.set("client", params.client);
  const suffix = qs.toString() ? `?${qs}` : "";
  return parseJson(await fetch(`/api/invoices${suffix}`));
}

export async function getInvoice(id: string): Promise<Invoice> {
  return parseJson(await fetch(`/api/invoices/${id}`));
}

export async function createInvoice(
  payload: CreateInvoicePayload,
): Promise<Invoice> {
  return parseJson(
    await fetch("/api/invoices", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }),
  );
}

export async function sendInvoice(id: string): Promise<Invoice> {
  return parseJson(
    await fetch(`/api/invoices/${id}/send`, { method: "POST" }),
  );
}
