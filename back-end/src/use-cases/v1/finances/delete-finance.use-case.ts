import { Injectable, NotFoundException } from '@nestjs/common'
import { EventEmitter2 } from '@nestjs/event-emitter'
import {
  type FinanceDeletedPayload,
  HermesEvents,
} from '@/common/events/hermes.events'
import { FinancesRepository } from '@/database/repositories/finances.repository'

export interface DeleteFinanceUseCaseRequest {
  id: string
}

export interface DeleteFinanceUseCaseResponse {
  deleted: boolean
}

@Injectable()
export class DeleteFinanceUseCase {
  constructor(
    private readonly finances: FinancesRepository,
    private readonly events: EventEmitter2,
  ) {}

  async execute(
    input: DeleteFinanceUseCaseRequest,
  ): Promise<DeleteFinanceUseCaseResponse> {
    const deleted = await this.finances.softDelete(input.id)
    if (!deleted) throw new NotFoundException('Finance not found')

    this.events.emit(HermesEvents.FinanceDeleted, {
      id: input.id,
    } satisfies FinanceDeletedPayload)

    return { deleted: true }
  }
}
