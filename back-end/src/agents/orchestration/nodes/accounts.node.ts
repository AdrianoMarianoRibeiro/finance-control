import type { FinanceGraphState } from '../state'

export function accountsNode(
  _state: FinanceGraphState,
): Partial<FinanceGraphState> {
  return {
    node: 'accounts_agent',
    result: {
      action: 'list_accounts',
      status: 'delegated',
      use_case: 'ListAccountsUseCase.execute',
      http: 'GET /v1/accounts',
    },
  }
}
