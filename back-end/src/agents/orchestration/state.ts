/** Finance Control — LangGraph orchestration state */
export type FinanceIntent =
  | 'list_accounts'
  | 'health_check'
  | 'submit_task'
  | 'list_finances'
  | 'create_finance'
  | 'get_finance'
  | 'update_finance'
  | 'delete_finance'
  | 'mark_finance_paid'
  | 'mark_finance_unpaid'

export type AgentNucleus =
  | 'business-analyst-po'
  | 'software-architect'
  | 'ux-ui-designer'
  | 'backend-developer'
  | 'frontend-developer'
  | 'qa-engineer'
  | 'code-reviewer'

export interface FinanceGraphState {
  intent: FinanceIntent
  node: string
  result: Record<string, unknown>
  taskDescription?: string
  assignedAgent?: AgentNucleus
}

export const initialState = (
  intent: FinanceIntent,
  options?: { taskDescription?: string },
): FinanceGraphState => ({
  intent,
  node: 'router',
  result: {},
  taskDescription: options?.taskDescription,
})
