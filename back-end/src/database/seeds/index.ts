import 'dotenv/config'
import { drizzle } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'
import { parseEnv } from '@/common/env/env.schema'
import { seedAccounts } from './accounts.seed'
import { seedFinances } from './finances.seed'

async function main() {
  const env = parseEnv()
  const pool = new Pool({ connectionString: env.DATABASE_URL })
  const db = drizzle({ client: pool })

  await seedAccounts(db)
  await seedFinances(db)
  console.log('Seed completed')
  await pool.end()
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
