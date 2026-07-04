import { Injectable, NotFoundException } from '@nestjs/common'
import { EventEmitter2 } from '@nestjs/event-emitter'
import {
  type FinanceUnpaidPayload,
  HermesEvents,
} from '@/common/events/hermes.events'
import { FinancesRepository } from '@/database/repositories/finances.repository'
import {
  type FinanceDto,
  toFinanceDto,
} from '@/use-cases/mappers/v1/finance.mapper'

export interface MarkFinanceUnpaidUseCaseRequest {
  id: string
}

export interface MarkFinanceUnpaidUseCaseResponse {
  item: FinanceDto
}

@Injectable()
export class MarkFinanceUnpaidUseCase {
  constructor(
    private readonly finances: FinancesRepository,
    private readonly events: EventEmitter2,
  ) {}

  async execute(
    input: MarkFinanceUnpaidUseCaseRequest,
  ): Promise<MarkFinanceUnpaidUseCaseResponse> {
    const row = await this.finances.markUnpaid(input.id)
    if (!row) throw new NotFoundException('Finance not found')

    const item = toFinanceDto(row)

    this.events.emit(HermesEvents.FinanceUnpaid, {
      id: item.id,
    } satisfies FinanceUnpaidPayload)

    return { item }
  }
}
