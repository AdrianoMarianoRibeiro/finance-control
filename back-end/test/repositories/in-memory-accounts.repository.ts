import { AccountsRepository } from '@/database/repositories/accounts.repository'
import type { AccountRow } from '@/database/repositories/types/account-row.type'

export class InMemoryAccountsRepository extends AccountsRepository {
  constructor(private readonly rows: AccountRow[] = []) {
    super()
  }

  async listAll(): Promise<AccountRow[]> {
    return this.rows
  }
}
