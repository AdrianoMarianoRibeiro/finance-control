export type RepeatType = "none" | "fixed" | "forever";

export type Finance = {
  id: string;
  description: string;
  amount: string;
  due_date: string;
  repeat_type: RepeatType;
  repeat_count: number | null;
  installment_number: number | null;
  total_to_pay: string;
  balance_to_pay: string;
  is_paid: boolean;
  paid_at: string | null;
  created_at?: string | null;
  updated_at?: string | null;
};

export type CreateFinanceInput = {
  description: string;
  amount: string;
  due_date: string;
  repeat_type: RepeatType;
  repeat_count?: number | null;
  installment_number?: number | null;
  total_to_pay: string;
  balance_to_pay: string;
  is_paid?: boolean;
};

export type UpdateFinanceInput = Partial<CreateFinanceInput>;

export function formatMoney(value: string | number): string {
  const n = typeof value === "string" ? Number.parseFloat(value) : value;
  if (Number.isNaN(n)) return "0.00";
  return n.toFixed(2);
}

/** Client-side totals for form preview (matches API string decimals). */
export function calculateFinanceTotals(input: {
  amount: string;
  repeat_type: RepeatType;
  repeat_count?: number | null;
  is_paid?: boolean;
}): { total_to_pay: string; balance_to_pay: string } {
  const amount = Number.parseFloat(input.amount);
  const safeAmount = Number.isNaN(amount) ? 0 : amount;

  let total = safeAmount;
  if (input.repeat_type === "fixed") {
    const count = input.repeat_count ?? 1;
    total = safeAmount * Math.max(1, count);
  } else if (input.repeat_type === "forever") {
    total = safeAmount;
  }

  const totalStr = formatMoney(total);
  const balanceStr = input.is_paid ? "0.00" : totalStr;
  return { total_to_pay: totalStr, balance_to_pay: balanceStr };
}
