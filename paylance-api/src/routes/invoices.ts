import type { FastifyInstance } from "fastify";
import { prisma } from "../db.js";
import {
  createInvoiceSchema,
  updateInvoiceSchema,
} from "../schemas/invoice.js";

export async function invoiceRoutes(app: FastifyInstance) {
  /** List invoices, optionally filtered by freelancer or client public key. */
  app.get("/invoices", async (request) => {
    const { freelancer, client, status } = request.query as {
      freelancer?: string;
      client?: string;
      status?: string;
    };

    return prisma.invoice.findMany({
      where: {
        ...(freelancer ? { freelancerPublicKey: freelancer } : {}),
        ...(client ? { clientPublicKey: client } : {}),
        ...(status ? { status: status as never } : {}),
      },
      orderBy: { createdAt: "desc" },
    });
  });

  app.get<{ Params: { id: string } }>("/invoices/:id", async (request, reply) => {
    const invoice = await prisma.invoice.findUnique({
      where: { id: request.params.id },
    });
    if (!invoice) return reply.status(404).send({ error: "Invoice not found" });
    return invoice;
  });

  app.post("/invoices", async (request, reply) => {
    const parsed = createInvoiceSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.status(400).send({
        error: "Validation failed",
        details: parsed.error.flatten(),
      });
    }

    const invoice = await prisma.invoice.create({
      data: {
        ...parsed.data,
        status: "DRAFT",
      },
    });
    return reply.status(201).send(invoice);
  });

  app.patch<{ Params: { id: string } }>(
    "/invoices/:id",
    async (request, reply) => {
      const parsed = updateInvoiceSchema.safeParse(request.body);
      if (!parsed.success) {
        return reply.status(400).send({
          error: "Validation failed",
          details: parsed.error.flatten(),
        });
      }

      try {
        const invoice = await prisma.invoice.update({
          where: { id: request.params.id },
          data: parsed.data,
        });
        return invoice;
      } catch {
        return reply.status(404).send({ error: "Invoice not found" });
      }
    },
  );

  /** Mark invoice as sent (ready for client to fund escrow). */
  app.post<{ Params: { id: string } }>(
    "/invoices/:id/send",
    async (request, reply) => {
      try {
        const invoice = await prisma.invoice.update({
          where: { id: request.params.id },
          data: { status: "SENT" },
        });
        return invoice;
      } catch {
        return reply.status(404).send({ error: "Invoice not found" });
      }
    },
  );
}
