import type { FinanceRow } from "@/database/repositories/types/finance-row.type";

export type FinanceDto = {
  id: string;
  description: string;
  amount: string;
  due_date: string;
  repeat_type: string;
  repeat_count: number | null;
  installment_number: number | null;
  total_to_pay: string;
  balance_to_pay: string;
  is_paid: boolean;
  paid_at: string | null;
};

export function toFinanceDto(row: FinanceRow): FinanceDto {
  return {
    id: row.uuid,
    description: row.description,
    amount: row.amount,
    due_date: row.dueDate,
    repeat_type: row.repeatType,
    repeat_count: row.repeatCount,
    installment_number: row.installmentNumber,
    total_to_pay: row.totalToPay,
    balance_to_pay: row.balanceToPay,
    is_paid: row.isPaid,
    paid_at: row.paidAt ? row.paidAt.toISOString() : null,
  };
}

export function toFinanceDtoList(rows: FinanceRow[]): FinanceDto[] {
  return rows.map(toFinanceDto);
}
