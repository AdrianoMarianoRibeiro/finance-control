import type {
  CreateFinanceInput,
  FinanceRow,
  UpdateFinanceInput,
} from './types/finance-row.type'

export abstract class FinancesRepository {
  abstract listAll(): Promise<FinanceRow[]>
  abstract findByUuid(uuid: string): Promise<FinanceRow | null>
  abstract create(input: CreateFinanceInput): Promise<FinanceRow>
  abstract update(
    uuid: string,
    input: UpdateFinanceInput,
  ): Promise<FinanceRow | null>
  abstract softDelete(uuid: string): Promise<boolean>
  abstract markPaid(uuid: string): Promise<FinanceRow | null>
  abstract markUnpaid(uuid: string): Promise<FinanceRow | null>
}
