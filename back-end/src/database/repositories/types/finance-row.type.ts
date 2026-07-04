export type RepeatType = "none" | "fixed" | "forever";

export type FinanceRow = {
  uuid: string;
  description: string;
  amount: string;
  dueDate: string;
  repeatType: RepeatType;
  repeatCount: number | null;
  installmentNumber: number | null;
  totalToPay: string;
  balanceToPay: string;
  isPaid: boolean;
  paidAt: Date | null;
};

export type CreateFinanceInput = {
  description: string;
  amount: string;
  dueDate: string;
  repeatType: RepeatType;
  repeatCount?: number | null;
  installmentNumber?: number | null;
  totalToPay: string;
  balanceToPay: string;
  isPaid?: boolean;
  paidAt?: Date | null;
};

export type UpdateFinanceInput = Partial<CreateFinanceInput>;
