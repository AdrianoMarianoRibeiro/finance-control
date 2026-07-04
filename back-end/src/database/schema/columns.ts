import { sql } from 'drizzle-orm'
import { bigint, timestamp, uuid } from 'drizzle-orm/pg-core'

/** PK interna — bigint identity. Usada só em FKs; nunca expor em API. */
export function tableId() {
  return bigint('id', { mode: 'number' })
    .primaryKey()
    .generatedAlwaysAsIdentity()
}

/** Identificador público — UUID v7. Único exposto em HTTP/respostas. */
export function tablePublicUuid() {
  return uuid('uuid').notNull().unique().default(sql`uuidv7()`)
}

/** Timestamps padrão + soft delete (deleted_at NULL = ativo). */
export function tableTimestamps() {
  return {
    createdAt: timestamp('created_at', { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  }
}
