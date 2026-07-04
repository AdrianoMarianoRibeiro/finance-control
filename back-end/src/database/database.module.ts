import { Module } from '@nestjs/common'
import { EnvModule } from '@/common/env/env.module'
import { DrizzleHealthIndicator } from './drizzle.health.indicator'
import { DrizzleService } from './drizzle.service'
import { AccountsRepository } from './repositories/accounts.repository'
import { DrizzleAccountsRepository } from './repositories/drizzle/accounts.drizzle.repository'
import { DrizzleFinancesRepository } from './repositories/drizzle/finances.drizzle.repository'
import { FinancesRepository } from './repositories/finances.repository'

@Module({
  imports: [EnvModule],
  providers: [
    DrizzleService,
    DrizzleHealthIndicator,
    { provide: AccountsRepository, useClass: DrizzleAccountsRepository },
    { provide: FinancesRepository, useClass: DrizzleFinancesRepository },
  ],
  exports: [
    DrizzleService,
    DrizzleHealthIndicator,
    AccountsRepository,
    FinancesRepository,
  ],
})
export class DatabaseModule {}
