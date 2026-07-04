import type { FinanceRepository } from '@/domain/finance/finance.repository'
import type { Finance, UpdateFinanceInput } from '@/domain/finance/finance.types'

export async function updateFinance(
  repository: FinanceRepository,
  id: string,
  input: UpdateFinanceInput,
): Promise<Finance> {
  return repository.update(id, input)
}
