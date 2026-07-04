import { config } from 'dotenv'
import { existsSync } from 'node:fs'
import { join } from 'node:path'

const envPath = join(__dirname, '../../../.env')

if (existsSync(envPath)) {
  config({ path: envPath })
}
