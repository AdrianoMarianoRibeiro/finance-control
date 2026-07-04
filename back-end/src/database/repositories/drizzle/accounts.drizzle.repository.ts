import { Injectable } from "@nestjs/common";
import { asc } from "drizzle-orm";
import { DrizzleService } from "@/database/drizzle.service";
import { accounts } from "@/database/schema";
import { activeOnly } from "@/database/soft-delete";
import { AccountsRepository } from "../accounts.repository";
import type { AccountRow } from "../types/account-row.type";

@Injectable()
export class DrizzleAccountsRepository extends AccountsRepository {
  constructor(private readonly drizzle: DrizzleService) {
    super();
  }

  async listAll(): Promise<AccountRow[]> {
    return this.drizzle.db
      .select({
        uuid: accounts.uuid,
        name: accounts.name,
        type: accounts.type,
        currency: accounts.currency,
        balance: accounts.balance,
      })
      .from(accounts)
      .where(activeOnly(accounts.deletedAt))
      .orderBy(asc(accounts.name));
  }
}
