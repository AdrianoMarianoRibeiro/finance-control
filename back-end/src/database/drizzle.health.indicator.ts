import { Injectable } from "@nestjs/common";
import { HealthIndicator, type HealthIndicatorResult } from "@nestjs/terminus";
import { sql } from "drizzle-orm";
import { DrizzleService } from "./drizzle.service";

@Injectable()
export class DrizzleHealthIndicator extends HealthIndicator {
  constructor(private readonly drizzle: DrizzleService) {
    super();
  }

  async isHealthy(key: string): Promise<HealthIndicatorResult> {
    await this.drizzle.db.execute(sql`SELECT 1`);
    return this.getStatus(key, true);
  }
}
