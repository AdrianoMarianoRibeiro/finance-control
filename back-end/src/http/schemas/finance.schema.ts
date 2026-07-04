import { z } from "zod";

export const repeatTypeSchema = z.enum(["none", "fixed", "forever"]);

export const createFinanceSchema = z.object({
  description: z.string().min(1).max(500),
  amount: z.string().regex(/^\d+(\.\d{1,2})?$/),
  due_date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  repeat_type: repeatTypeSchema.default("none"),
  repeat_count: z.number().int().positive().nullable().optional(),
  installment_number: z.number().int().positive().nullable().optional(),
  total_to_pay: z.string().regex(/^\d+(\.\d{1,2})?$/),
  balance_to_pay: z.string().regex(/^\d+(\.\d{1,2})?$/),
  is_paid: z.boolean().optional(),
});

export const updateFinanceSchema = createFinanceSchema.partial();

export const financeIdParamSchema = z.object({
  id: z.uuid(),
});

export type CreateFinanceBody = z.infer<typeof createFinanceSchema>;
export type UpdateFinanceBody = z.infer<typeof updateFinanceSchema>;
export type FinanceIdParam = z.infer<typeof financeIdParamSchema>;
