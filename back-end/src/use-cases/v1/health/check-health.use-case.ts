import { Injectable } from '@nestjs/common'
import { EventEmitter2 } from '@nestjs/event-emitter'
import {
  type HealthCheckedPayload,
  HermesEvents,
} from '@/common/events/hermes.events'
import { DrizzleHealthIndicator } from '@/database/drizzle.health.indicator'

export interface CheckHealthUseCaseResponse {
  status: 'ok'
}

@Injectable()
export class CheckHealthUseCase {
  constructor(
    private readonly drizzleHealth: DrizzleHealthIndicator,
    private readonly events: EventEmitter2,
  ) {}

  async execute(): Promise<CheckHealthUseCaseResponse> {
    await this.drizzleHealth.isHealthy('database')

    this.events.emit(HermesEvents.HealthChecked, {
      status: 'ok',
    } satisfies HealthCheckedPayload)

    return { status: 'ok' }
  }
}
