import { Injectable, NotFoundException } from '@nestjs/common'
import { EventEmitter2 } from '@nestjs/event-emitter'
import {
  type FinancePaidPayload,
  HermesEvents,
} from '@/common/events/hermes.events'
import { FinancesRepository } from '@/database/repositories/finances.repository'
import {
  type FinanceDto,
  toFinanceDto,
} from '@/use-cases/mappers/v1/finance.mapper'

export interface MarkFinancePaidUseCaseRequest {
  id: string
}

export interface MarkFinancePaidUseCaseResponse {
  item: FinanceDto
}

@Injectable()
export class MarkFinancePaidUseCase {
  constructor(
    private readonly finances: FinancesRepository,
    private readonly events: EventEmitter2,
  ) {}

  async execute(
    input: MarkFinancePaidUseCaseRequest,
  ): Promise<MarkFinancePaidUseCaseResponse> {
    const row = await this.finances.markPaid(input.id)
    if (!row) throw new NotFoundException('Finance not found')

    const item = toFinanceDto(row)

    this.events.emit(HermesEvents.FinancePaid, {
      id: item.id,
    } satisfies FinancePaidPayload)

    return { item }
  }
}
