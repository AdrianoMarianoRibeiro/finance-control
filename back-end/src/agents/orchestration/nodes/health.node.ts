import type { FinanceGraphState } from '../state'

export function healthNode(
  _state: FinanceGraphState,
): Partial<FinanceGraphState> {
  return {
    node: 'health_agent',
    result: {
      action: 'health_check',
      status: 'delegated',
      use_case: 'CheckHealthUseCase.execute',
      http: 'GET /v1/health',
    },
  }
}
