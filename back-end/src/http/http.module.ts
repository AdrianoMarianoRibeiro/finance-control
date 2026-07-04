import { Module } from "@nestjs/common";
import { APP_INTERCEPTOR } from "@nestjs/core";
import { TerminusModule } from "@nestjs/terminus";
import { EnvModule } from "@/common/env/env.module";
import { HermesModule } from "@/common/events/hermes.module";
import { DatabaseModule } from "@/database/database.module";
import { ListAccountsUseCase } from "@/use-cases/v1/accounts/list-accounts.use-case";
import { CreateFinanceUseCase } from "@/use-cases/v1/finances/create-finance.use-case";
import { DeleteFinanceUseCase } from "@/use-cases/v1/finances/delete-finance.use-case";
import { GetFinanceUseCase } from "@/use-cases/v1/finances/get-finance.use-case";
import { ListFinancesUseCase } from "@/use-cases/v1/finances/list-finances.use-case";
import { MarkFinancePaidUseCase } from "@/use-cases/v1/finances/mark-finance-paid.use-case";
import { MarkFinanceUnpaidUseCase } from "@/use-cases/v1/finances/mark-finance-unpaid.use-case";
import { UpdateFinanceUseCase } from "@/use-cases/v1/finances/update-finance.use-case";
import { CheckHealthUseCase } from "@/use-cases/v1/health/check-health.use-case";
import { GetAppInfoUseCase } from "@/use-cases/v1/app/get-app-info.use-case";
import { SubmitTaskUseCase } from "@/use-cases/v1/tasks/submit-task.use-case";
import { ListAccountsController } from "./controllers/v1/accounts/list-accounts.controller";
import { GetAppInfoController } from "./controllers/v1/app/get-app-info.controller";
import {
  CreateFinanceController,
  GetFinanceController,
  ListFinancesController,
} from "./controllers/v1/finances/list-create-get-finances.controller";
import {
  DeleteFinanceController,
  MarkFinancePaidController,
  MarkFinanceUnpaidController,
  UpdateFinanceController,
} from "./controllers/v1/finances/mutate-finances.controller";
import { HealthController } from "./controllers/v1/health/health.controller";
import { SubmitTaskController } from "./controllers/v1/tasks/submit-task.controller";
import { LoggingInterceptor } from "./interceptors/logging.interceptor";

/** Composition root HTTP — espelha Admin EID HttpModule */
@Module({
  imports: [EnvModule, HermesModule, DatabaseModule, TerminusModule],
  controllers: [
    HealthController,
    GetAppInfoController,
    ListAccountsController,
    ListFinancesController,
    CreateFinanceController,
    GetFinanceController,
    UpdateFinanceController,
    DeleteFinanceController,
    MarkFinancePaidController,
    MarkFinanceUnpaidController,
    SubmitTaskController,
  ],
  providers: [
    ListAccountsUseCase,
    CheckHealthUseCase,
    GetAppInfoUseCase,
    ListFinancesUseCase,
    CreateFinanceUseCase,
    GetFinanceUseCase,
    UpdateFinanceUseCase,
    DeleteFinanceUseCase,
    MarkFinancePaidUseCase,
    MarkFinanceUnpaidUseCase,
    SubmitTaskUseCase,
    { provide: APP_INTERCEPTOR, useClass: LoggingInterceptor },
  ],
})
export class HttpModule {}
