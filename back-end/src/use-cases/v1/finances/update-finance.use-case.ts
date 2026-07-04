import { Injectable, NotFoundException } from "@nestjs/common";
import { EventEmitter2 } from "@nestjs/event-emitter";
import {
  type FinanceUpdatedPayload,
  HermesEvents,
} from "@/common/events/hermes.events";
import { FinancesRepository } from "@/database/repositories/finances.repository";
import type { RepeatType } from "@/database/repositories/types/finance-row.type";
import {
  type FinanceDto,
  toFinanceDto,
} from "@/use-cases/mappers/v1/finance.mapper";

export interface UpdateFinanceUseCaseRequest {
  id: string;
  description?: string;
  amount?: string;
  due_date?: string;
  repeat_type?: RepeatType;
  repeat_count?: number | null;
  installment_number?: number | null;
  total_to_pay?: string;
  balance_to_pay?: string;
  is_paid?: boolean;
}

export interface UpdateFinanceUseCaseResponse {
  item: FinanceDto;
}

@Injectable()
export class UpdateFinanceUseCase {
  constructor(
    private readonly finances: FinancesRepository,
    private readonly events: EventEmitter2,
  ) {}

  async execute(
    input: UpdateFinanceUseCaseRequest,
  ): Promise<UpdateFinanceUseCaseResponse> {
    const row = await this.finances.update(input.id, {
      description: input.description,
      amount: input.amount,
      dueDate: input.due_date,
      repeatType: input.repeat_type,
      repeatCount: input.repeat_count,
      installmentNumber: input.installment_number,
      totalToPay: input.total_to_pay,
      balanceToPay: input.balance_to_pay,
      isPaid: input.is_paid,
    });

    if (!row) throw new NotFoundException("Finance not found");

    const item = toFinanceDto(row);

    this.events.emit(HermesEvents.FinanceUpdated, {
      id: item.id,
    } satisfies FinanceUpdatedPayload);

    return { item };
  }
}
