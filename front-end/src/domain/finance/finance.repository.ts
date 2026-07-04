import type {
  CreateFinanceInput,
  Finance,
  UpdateFinanceInput,
} from './finance.types'

export interface FinanceRepository {
  list(): Promise<Finance[]>
  getById(id: string): Promise<Finance>
  create(input: CreateFinanceInput): Promise<Finance>
  update(id: string, input: UpdateFinanceInput): Promise<Finance>
  delete(id: string): Promise<void>
  markPaid(id: string): Promise<Finance>
  markUnpaid(id: string): Promise<Finance>
}
