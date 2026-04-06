import { z } from "zod";
import { RecordType } from "../../generated/prisma/enums";

export const createRecordSchema = z.object({
  body: z.object({
    amount: z.number().positive(),
    type: z.enum(RecordType),
    category: z.string().trim().min(1),
    date: z.iso.datetime().transform((val) => new Date(val)),
    notes: z.string().trim().min(1).optional(),
  }),
});

export const updateRecordSchema = z.object({
  body: z.object({
    amount: z.number().positive().optional(),
    type: z.enum(RecordType).optional(),
    category: z.string().trim().min(1).optional(),
    date: z.iso
      .datetime()
      .transform((val) => new Date(val))
      .optional(),
    notes: z.string().trim().min(1).optional(),
  }),
});

export const recordQuerySchema = z.object({
  query: z.object({
    page: z.coerce.number().int().positive().optional(),
    limit: z.coerce.number().int().positive().max(100).optional(),
    type: z.enum(RecordType).optional(),
    category: z.string().trim().min(1).optional(),
    fromDate: z.iso.datetime().optional(),
    toDate: z.iso.datetime().optional(),
    minAmount: z.coerce.number().positive().optional(),
    maxAmount: z.coerce.number().positive().optional(),
    search: z.string().trim().min(1).optional(),
    sortBy: z.enum(["date", "amount"]).optional(),
    sortOrder: z.enum(["asc", "desc"]).optional(),
  }),
});

export const recordIdParamSchema = z.object({
  params: z.object({
    id: z.uuid(),
  }),
});
