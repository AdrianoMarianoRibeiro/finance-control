import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import { finances } from "@/database/schema";

export async function seedFinances(db: NodePgDatabase) {
  await db.insert(finances).values([
    {
      description: "Monthly rent",
      amount: "1500.00",
      dueDate: "2026-07-10",
      repeatType: "fixed",
      repeatCount: 12,
      installmentNumber: 1,
      totalToPay: "1500.00",
      balanceToPay: "1500.00",
      isPaid: false,
    },
    {
      description: "Internet subscription",
      amount: "99.90",
      dueDate: "2026-07-15",
      repeatType: "forever",
      repeatCount: null,
      totalToPay: "99.90",
      balanceToPay: "0.00",
      isPaid: true,
      paidAt: new Date("2026-07-01T10:00:00.000Z"),
    },
  ]);
}
