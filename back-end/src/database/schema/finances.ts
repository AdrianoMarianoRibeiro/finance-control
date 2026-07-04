import {
  boolean,
  date,
  index,
  integer,
  numeric,
  pgEnum,
  pgTable,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";
import { tableId, tablePublicUuid, tableTimestamps } from "./columns";

export const repeatTypeEnum = pgEnum("repeat_type", [
  "none",
  "fixed",
  "forever",
]);

export const finances = pgTable(
  "finances",
  {
    id: tableId(),
    uuid: tablePublicUuid(),
    description: varchar("description", { length: 500 }).notNull(),
    amount: numeric("amount", { precision: 14, scale: 2 }).notNull(),
    dueDate: date("due_date").notNull(),
    repeatType: repeatTypeEnum("repeat_type").notNull().default("none"),
    repeatCount: integer("repeat_count"),
    installmentNumber: integer("installment_number"),
    totalToPay: numeric("total_to_pay", { precision: 14, scale: 2 }).notNull(),
    balanceToPay: numeric("balance_to_pay", {
      precision: 14,
      scale: 2,
    }).notNull(),
    isPaid: boolean("is_paid").notNull().default(false),
    paidAt: timestamp("paid_at", { withTimezone: true }),
    ...tableTimestamps(),
  },
  (table) => [
    index("finances_uuid_idx").on(table.uuid),
    index("finances_due_date_idx").on(table.dueDate),
    index("finances_deleted_at_idx").on(table.deletedAt),
  ],
);

export type Finance = typeof finances.$inferSelect;
export type NewFinance = typeof finances.$inferInsert;
