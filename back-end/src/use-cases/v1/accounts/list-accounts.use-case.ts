import { Injectable } from '@nestjs/common'
import { EventEmitter2 } from '@nestjs/event-emitter'
import {
  type AccountListedPayload,
  HermesEvents,
} from '@/common/events/hermes.events'
import { AccountsRepository } from '@/database/repositories/accounts.repository'
import {
  type AccountSummaryDto,
  toAccountSummaryList,
} from '@/use-cases/mappers/v1/account-summary.mapper'

export interface ListAccountsUseCaseResponse {
  items: AccountSummaryDto[]
}

@Injectable()
export class ListAccountsUseCase {
  constructor(
    private readonly accounts: AccountsRepository,
    private readonly events: EventEmitter2,
  ) {}

  async execute(): Promise<ListAccountsUseCaseResponse> {
    const rows = await this.accounts.listAll()
    const items = toAccountSummaryList(rows)

    this.events.emit(HermesEvents.AccountListed, {
      count: items.length,
    } satisfies AccountListedPayload)

    return { items }
  }
}
