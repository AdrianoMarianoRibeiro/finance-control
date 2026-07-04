import type { AccountRow } from './types/account-row.type'

export abstract class AccountsRepository {
  abstract listAll(): Promise<AccountRow[]>
}
