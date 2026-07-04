import "dotenv/config";
import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { Pool } from "pg";
import { parseEnv } from "../src/common/env/env.schema";

async function main() {
  const env = parseEnv();
  const pool = new Pool({ connectionString: env.DATABASE_URL });
  const db = drizzle({ client: pool });

  await migrate(db, { migrationsFolder: "./drizzle/migrations" });

  console.log("Migrations applied successfully");
  await pool.end();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
