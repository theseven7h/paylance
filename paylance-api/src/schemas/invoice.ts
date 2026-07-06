import { z } from "zod";

const stellarPublicKey = z
  .string()
  .regex(/^G[A-Z2-7]{55}$/, "Invalid Stellar public key (must start with G)");

export const createInvoiceSchema = z.object({
  freelancerPublicKey: stellarPublicKey,
  clientPublicKey: stellarPublicKey,
  clientName: z.string().min(1).max(120).optional(),
  title: z.string().min(1).max(200),
  description: z.string().max(2000).optional(),
  amount: z
    .string()
    .regex(/^\d+(\.\d{1,7})?$/, "Amount must be a decimal with up to 7 places"),
  currency: z.string().default("USDC"),
});

export const updateInvoiceSchema = z.object({
  status: z.enum(["DRAFT", "SENT", "FUNDED", "RELEASED", "REFUNDED"]).optional(),
  title: z.string().min(1).max(200).optional(),
  description: z.string().max(2000).optional(),
  clientName: z.string().min(1).max(120).optional(),
  escrowContractId: z.string().optional(),
});

export type CreateInvoiceInput = z.infer<typeof createInvoiceSchema>;
export type UpdateInvoiceInput = z.infer<typeof updateInvoiceSchema>;
