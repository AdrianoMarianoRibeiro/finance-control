import { isNull, type SQL } from 'drizzle-orm'
import type { PgColumn } from 'drizzle-orm/pg-core'

/** Filtro padrão: registros não soft-deleted. */
export function activeOnly(deletedAtColumn: PgColumn): SQL {
  return isNull(deletedAtColumn)
}
