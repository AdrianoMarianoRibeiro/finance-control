import type { FinanceRepository } from '@/domain/finance/finance.repository'

export async function deleteFinance(
  repository: FinanceRepository,
  id: string,
): Promise<void> {
  return repository.delete(id)
}
