import { index, numeric, pgEnum, pgTable, varchar } from 'drizzle-orm/pg-core'
import { tableId, tablePublicUuid, tableTimestamps } from './columns'

export const accountTypeEnum = pgEnum('account_type', [
  'checking',
  'savings',
  'credit',
  'investment',
  'cash',
])

export const accounts = pgTable(
  'accounts',
  {
    id: tableId(),
    uuid: tablePublicUuid(),
    name: varchar('name', { length: 120 }).notNull(),
    type: accountTypeEnum('type').notNull().default('checking'),
    currency: varchar('currency', { length: 3 }).notNull().default('BRL'),
    balance: numeric('balance', { precision: 14, scale: 2 })
      .notNull()
      .default('0'),
    ...tableTimestamps(),
  },
  (table) => [
    index('accounts_uuid_idx').on(table.uuid),
    index('accounts_name_idx').on(table.name),
    index('accounts_deleted_at_idx').on(table.deletedAt),
  ],
)

export type Account = typeof accounts.$inferSelect
export type NewAccount = typeof accounts.$inferInsert
