import type { FinanceRepository } from '@/domain/finance/finance.repository'
import type { Finance } from '@/domain/finance/finance.types'

export async function markFinancePaid(
  repository: FinanceRepository,
  id: string,
): Promise<Finance> {
  return repository.markPaid(id)
}
