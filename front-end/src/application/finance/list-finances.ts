import type { FinanceRepository } from '@/domain/finance/finance.repository'
import type { Finance } from '@/domain/finance/finance.types'

export async function listFinances(
  repository: FinanceRepository,
): Promise<Finance[]> {
  return repository.list()
}
