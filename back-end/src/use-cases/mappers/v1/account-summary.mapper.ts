import type { AccountRow } from '@/database/repositories/types/account-row.type'

export type AccountSummaryDto = {
  id: string
  name: string
  type: string
  currency: string
  balance: string
}

export function toAccountSummaryList(rows: AccountRow[]): AccountSummaryDto[] {
  return rows.map((row) => ({
    id: row.uuid,
    name: row.name,
    type: row.type,
    currency: row.currency,
    balance: row.balance,
  }))
}
