import { agentToNodeId, classifyTask } from '../classify-task'
import type { FinanceGraphState } from '../state'

const DOMAIN_ROUTES: Record<string, string> = {
  list_accounts: 'accounts_agent',
  health_check: 'health_agent',
  list_finances: 'backend_developer',
  create_finance: 'backend_developer',
  get_finance: 'backend_developer',
  update_finance: 'backend_developer',
  delete_finance: 'backend_developer',
  mark_finance_paid: 'backend_developer',
  mark_finance_unpaid: 'backend_developer',
}

export function routerNode(
  state: FinanceGraphState,
): Partial<FinanceGraphState> {
  if (state.intent === 'submit_task' && state.taskDescription) {
    const classification = classifyTask(state.taskDescription)
    const node = agentToNodeId(classification.agent)

    return {
      node,
      assignedAgent: classification.agent,
      result: {
        routed: true,
        target: node,
        assigned_agent: classification.agent,
        category: classification.category,
        action: 'process_task',
      },
    }
  }

  const node = DOMAIN_ROUTES[state.intent] ?? 'unknown'

  return {
    node,
    result: { routed: true, target: node },
  }
}
