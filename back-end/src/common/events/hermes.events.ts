/** Hermes — event bus tipado (Nest EventEmitter2) */
export const HermesEvents = {
  AccountListed: 'accounts.listed',
  HealthChecked: 'health.checked',
  FinanceListed: 'finances.listed',
  FinanceCreated: 'finances.created',
  FinanceUpdated: 'finances.updated',
  FinanceDeleted: 'finances.deleted',
  FinancePaid: 'finances.paid',
  FinanceUnpaid: 'finances.unpaid',
  TaskSubmitted: 'tasks.submitted',
} as const

export type HermesEventName = (typeof HermesEvents)[keyof typeof HermesEvents]

export interface AccountListedPayload {
  count: number
}

export interface HealthCheckedPayload {
  status: 'ok' | 'degraded'
}

export interface FinanceListedPayload {
  count: number
}

export interface FinanceCreatedPayload {
  id: string
}

export interface FinanceUpdatedPayload {
  id: string
}

export interface FinanceDeletedPayload {
  id: string
}

export interface FinancePaidPayload {
  id: string
}

export interface FinanceUnpaidPayload {
  id: string
}

export interface TaskSubmittedPayload {
  assignedAgent: string
}
