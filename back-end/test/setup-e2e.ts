import 'dotenv/config'
import { config } from 'dotenv'

config({ path: '.env' })
config({ path: '.env.test', override: true })

process.env.NODE_ENV = process.env.NODE_ENV ?? 'test'
