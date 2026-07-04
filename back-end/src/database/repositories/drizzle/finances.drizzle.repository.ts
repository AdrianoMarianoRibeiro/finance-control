import { Injectable } from "@nestjs/common";
import { and, asc, eq, isNull } from "drizzle-orm";
import { DrizzleService } from "@/database/drizzle.service";
import { finances } from "@/database/schema";
import { activeOnly } from "@/database/soft-delete";
import { FinancesRepository } from "../finances.repository";
import type {
  CreateFinanceInput,
  FinanceRow,
  UpdateFinanceInput,
} from "../types/finance-row.type";

const financeSelect = {
  uuid: finances.uuid,
  description: finances.description,
  amount: finances.amount,
  dueDate: finances.dueDate,
  repeatType: finances.repeatType,
  repeatCount: finances.repeatCount,
  installmentNumber: finances.installmentNumber,
  totalToPay: finances.totalToPay,
  balanceToPay: finances.balanceToPay,
  isPaid: finances.isPaid,
  paidAt: finances.paidAt,
};

function mapRow(row: {
  uuid: string;
  description: string;
  amount: string;
  dueDate: string;
  repeatType: "none" | "fixed" | "forever";
  repeatCount: number | null;
  installmentNumber: number | null;
  totalToPay: string;
  balanceToPay: string;
  isPaid: boolean;
  paidAt: Date | null;
}): FinanceRow {
  return {
    uuid: row.uuid,
    description: row.description,
    amount: row.amount,
    dueDate: row.dueDate,
    repeatType: row.repeatType,
    repeatCount: row.repeatCount,
    installmentNumber: row.installmentNumber,
    totalToPay: row.totalToPay,
    balanceToPay: row.balanceToPay,
    isPaid: row.isPaid,
    paidAt: row.paidAt,
  };
}

@Injectable()
export class DrizzleFinancesRepository extends FinancesRepository {
  constructor(private readonly drizzle: DrizzleService) {
    super();
  }

  async listAll(): Promise<FinanceRow[]> {
    const rows = await this.drizzle.db
      .select(financeSelect)
      .from(finances)
      .where(activeOnly(finances.deletedAt))
      .orderBy(asc(finances.dueDate));

    return rows.map(mapRow);
  }

  async findByUuid(uuid: string): Promise<FinanceRow | null> {
    const [row] = await this.drizzle.db
      .select(financeSelect)
      .from(finances)
      .where(and(eq(finances.uuid, uuid), activeOnly(finances.deletedAt)))
      .limit(1);

    return row ? mapRow(row) : null;
  }

  async create(input: CreateFinanceInput): Promise<FinanceRow> {
    const [row] = await this.drizzle.db
      .insert(finances)
      .values({
        description: input.description,
        amount: input.amount,
        dueDate: input.dueDate,
        repeatType: input.repeatType,
        repeatCount: input.repeatCount ?? null,
        installmentNumber: input.installmentNumber ?? null,
        totalToPay: input.totalToPay,
        balanceToPay: input.balanceToPay,
        isPaid: input.isPaid ?? false,
        paidAt: input.paidAt ?? null,
      })
      .returning(financeSelect);

    return mapRow(row);
  }

  async update(
    uuid: string,
    input: UpdateFinanceInput,
  ): Promise<FinanceRow | null> {
    const [row] = await this.drizzle.db
      .update(finances)
      .set({
        ...(input.description !== undefined
          ? { description: input.description }
          : {}),
        ...(input.amount !== undefined ? { amount: input.amount } : {}),
        ...(input.dueDate !== undefined ? { dueDate: input.dueDate } : {}),
        ...(input.repeatType !== undefined
          ? { repeatType: input.repeatType }
          : {}),
        ...(input.repeatCount !== undefined
          ? { repeatCount: input.repeatCount }
          : {}),
        ...(input.installmentNumber !== undefined
          ? { installmentNumber: input.installmentNumber }
          : {}),
        ...(input.totalToPay !== undefined
          ? { totalToPay: input.totalToPay }
          : {}),
        ...(input.balanceToPay !== undefined
          ? { balanceToPay: input.balanceToPay }
          : {}),
        ...(input.isPaid !== undefined ? { isPaid: input.isPaid } : {}),
        ...(input.paidAt !== undefined ? { paidAt: input.paidAt } : {}),
      })
      .where(and(eq(finances.uuid, uuid), activeOnly(finances.deletedAt)))
      .returning(financeSelect);

    return row ? mapRow(row) : null;
  }

  async softDelete(uuid: string): Promise<boolean> {
    const [row] = await this.drizzle.db
      .update(finances)
      .set({ deletedAt: new Date() })
      .where(and(eq(finances.uuid, uuid), isNull(finances.deletedAt)))
      .returning({ uuid: finances.uuid });

    return Boolean(row);
  }

  async markPaid(uuid: string): Promise<FinanceRow | null> {
    const now = new Date();
    const [row] = await this.drizzle.db
      .update(finances)
      .set({ isPaid: true, paidAt: now, balanceToPay: "0" })
      .where(and(eq(finances.uuid, uuid), activeOnly(finances.deletedAt)))
      .returning(financeSelect);

    return row ? mapRow(row) : null;
  }

  async markUnpaid(uuid: string): Promise<FinanceRow | null> {
    const [existing] = await this.drizzle.db
      .select({ totalToPay: finances.totalToPay })
      .from(finances)
      .where(and(eq(finances.uuid, uuid), activeOnly(finances.deletedAt)))
      .limit(1);

    if (!existing) return null;

    const [row] = await this.drizzle.db
      .update(finances)
      .set({
        isPaid: false,
        paidAt: null,
        balanceToPay: existing.totalToPay,
      })
      .where(and(eq(finances.uuid, uuid), activeOnly(finances.deletedAt)))
      .returning(financeSelect);

    return row ? mapRow(row) : null;
  }
}
