import type { FinanceRepository } from '@/domain/finance/finance.repository'
import type {
  CreateFinanceInput,
  Finance,
  UpdateFinanceInput,
} from '@/domain/finance/finance.types'
import { apiRequest } from './api-client'

type FinanceItemResponse = { item: Finance }
type FinanceListResponse = { items: Finance[] }

export class FinanceHttpRepository implements FinanceRepository {
  async list(): Promise<Finance[]> {
    const data = await apiRequest<FinanceListResponse>('/v1/finances')
    return data.items
  }

  async getById(id: string): Promise<Finance> {
    const data = await apiRequest<FinanceItemResponse>(`/v1/finances/${id}`)
    return data.item
  }

  async create(input: CreateFinanceInput): Promise<Finance> {
    const data = await apiRequest<FinanceItemResponse>('/v1/finances', {
      method: 'POST',
      body: JSON.stringify(input),
    })
    return data.item
  }

  async update(id: string, input: UpdateFinanceInput): Promise<Finance> {
    const data = await apiRequest<FinanceItemResponse>(`/v1/finances/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(input),
    })
    return data.item
  }

  async delete(id: string): Promise<void> {
    await apiRequest<void>(`/v1/finances/${id}`, { method: 'DELETE' })
  }

  async markPaid(id: string): Promise<Finance> {
    const data = await apiRequest<FinanceItemResponse>(
      `/v1/finances/${id}/paid`,
      { method: 'PATCH' },
    )
    return data.item
  }

  async markUnpaid(id: string): Promise<Finance> {
    const data = await apiRequest<FinanceItemResponse>(
      `/v1/finances/${id}/unpaid`,
      { method: 'PATCH' },
    )
    return data.item
  }
}
