import type { FinanceRepository } from '@/domain/finance/finance.repository'
import type { CreateFinanceInput, Finance } from '@/domain/finance/finance.types'

export async function createFinance(
  repository: FinanceRepository,
  input: CreateFinanceInput,
): Promise<Finance> {
  return repository.create(input)
}
