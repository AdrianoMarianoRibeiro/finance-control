import type { FinanceRepository } from '@/domain/finance/finance.repository'
import type { Finance } from '@/domain/finance/finance.types'

export async function markFinanceUnpaid(
  repository: FinanceRepository,
  id: string,
): Promise<Finance> {
  return repository.markUnpaid(id)
}
