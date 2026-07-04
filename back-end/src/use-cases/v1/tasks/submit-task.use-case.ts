import { runFinanceOrchestration } from '@agents/orchestration/graph'
import { Injectable } from '@nestjs/common'
import { EventEmitter2 } from '@nestjs/event-emitter'
import {
  HermesEvents,
  type TaskSubmittedPayload,
} from '@/common/events/hermes.events'

export interface SubmitTaskUseCaseRequest {
  description: string
}

export interface SubmitTaskUseCaseResponse {
  description: string
  assigned_agent: string
  category: string
  routing: Record<string, unknown>
}

@Injectable()
export class SubmitTaskUseCase {
  constructor(private readonly events: EventEmitter2) {}

  async execute(
    input: SubmitTaskUseCaseRequest,
  ): Promise<SubmitTaskUseCaseResponse> {
    const out = await runFinanceOrchestration('submit_task', {
      taskDescription: input.description,
    })

    const assignedAgent = out.assignedAgent ?? 'business-analyst-po'

    this.events.emit(HermesEvents.TaskSubmitted, {
      assignedAgent,
    } satisfies TaskSubmittedPayload)

    return {
      description: input.description,
      assigned_agent: assignedAgent,
      category: out.result.category as string,
      routing: out.result,
    }
  }
}
