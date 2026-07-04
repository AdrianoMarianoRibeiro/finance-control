import { Injectable } from "@nestjs/common";
import { EventEmitter2 } from "@nestjs/event-emitter";
import {
  type FinanceCreatedPayload,
  HermesEvents,
} from "@/common/events/hermes.events";
import { FinancesRepository } from "@/database/repositories/finances.repository";
import type { RepeatType } from "@/database/repositories/types/finance-row.type";
import {
  type FinanceDto,
  toFinanceDto,
} from "@/use-cases/mappers/v1/finance.mapper";

export interface CreateFinanceUseCaseRequest {
  description: string;
  amount: string;
  due_date: string;
  repeat_type: RepeatType;
  repeat_count?: number | null;
  installment_number?: number | null;
  total_to_pay: string;
  balance_to_pay: string;
  is_paid?: boolean;
}

export interface CreateFinanceUseCaseResponse {
  item: FinanceDto;
}

@Injectable()
export class CreateFinanceUseCase {
  constructor(
    private readonly finances: FinancesRepository,
    private readonly events: EventEmitter2,
  ) {}

  async execute(
    input: CreateFinanceUseCaseRequest,
  ): Promise<CreateFinanceUseCaseResponse> {
    const row = await this.finances.create({
      description: input.description,
      amount: input.amount,
      dueDate: input.due_date,
      repeatType: input.repeat_type,
      repeatCount: input.repeat_count ?? null,
      installmentNumber:
        input.repeat_type === "fixed" ? (input.installment_number ?? 1) : null,
      totalToPay: input.total_to_pay,
      balanceToPay: input.balance_to_pay,
      isPaid: input.is_paid ?? false,
      paidAt: input.is_paid ? new Date() : null,
    });

    const item = toFinanceDto(row);

    this.events.emit(HermesEvents.FinanceCreated, {
      id: item.id,
    } satisfies FinanceCreatedPayload);

    return { item };
  }
}
