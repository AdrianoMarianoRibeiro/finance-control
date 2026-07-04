import { Injectable, type OnModuleDestroy } from "@nestjs/common";
import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { EnvService } from "@/common/env/env.service";

export type Database = NodePgDatabase;

@Injectable()
export class DrizzleService implements OnModuleDestroy {
  private readonly pool: Pool;
  readonly db: Database;

  constructor(env: EnvService) {
    this.pool = new Pool({ connectionString: env.get("DATABASE_URL") });
    this.db = drizzle({ client: this.pool });
  }

  async onModuleDestroy() {
    await this.pool.end();
  }
}
