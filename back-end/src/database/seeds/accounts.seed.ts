import type { Database } from '../drizzle.service'
import { accounts } from '../schema'

export async function seedAccounts(db: Database) {
  const existing = await db
    .select({ uuid: accounts.uuid })
    .from(accounts)
    .limit(1)
  if (existing.length > 0) return

  await db.insert(accounts).values([
    {
      name: 'Conta Corrente Principal',
      type: 'checking',
      currency: 'BRL',
      balance: '1500.00',
    },
    {
      name: 'Reserva de Emergência',
      type: 'savings',
      currency: 'BRL',
      balance: '5000.00',
    },
  ])
}
