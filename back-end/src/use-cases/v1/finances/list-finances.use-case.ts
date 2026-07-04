import { Injectable } from '@nestjs/common'
import { EventEmitter2 } from '@nestjs/event-emitter'
import {
  type FinanceListedPayload,
  HermesEvents,
} from '@/common/events/hermes.events'
import { FinancesRepository } from '@/database/repositories/finances.repository'
import {
  type FinanceDto,
  toFinanceDtoList,
} from '@/use-cases/mappers/v1/finance.mapper'

export interface ListFinancesUseCaseResponse {
  items: FinanceDto[]
}

@Injectable()
export class ListFinancesUseCase {
  constructor(
    private readonly finances: FinancesRepository,
    private readonly events: EventEmitter2,
  ) {}

  async execute(): Promise<ListFinancesUseCaseResponse> {
    const rows = await this.finances.listAll()
    const items = toFinanceDtoList(rows)

    this.events.emit(HermesEvents.FinanceListed, {
      count: items.length,
    } satisfies FinanceListedPayload)

    return { items }
  }
}
