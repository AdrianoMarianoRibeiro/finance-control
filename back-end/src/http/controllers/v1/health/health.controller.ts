import { applyDecorators, Controller, Get } from "@nestjs/common";
import { ApiOkResponse, ApiOperation, ApiTags } from "@nestjs/swagger";
import {
  HealthCheck,
  HealthCheckService,
  type HealthIndicatorResult,
} from "@nestjs/terminus";
import { SkipThrottle } from "@nestjs/throttler";
import { DrizzleHealthIndicator } from "@/database/drizzle.health.indicator";
import { CheckHealthUseCase } from "@/use-cases/v1/health/check-health.use-case";

export function HealthControllerDocs() {
  return applyDecorators(
    ApiTags("Health"),
    Controller("v1/health"),
    SkipThrottle(),
  );
}

export function HealthCheckDocs() {
  return applyDecorators(
    ApiOperation({ summary: "Health check" }),
    ApiOkResponse({ description: "Service and database health" }),
    HealthCheck(),
  );
}

@HealthControllerDocs()
export class HealthController {
  constructor(
    private readonly health: HealthCheckService,
    private readonly drizzleHealth: DrizzleHealthIndicator,
    private readonly checkHealth: CheckHealthUseCase,
  ) {}

  @Get()
  @HealthCheckDocs()
  async handle() {
    const result = await this.health.check([
      (): Promise<HealthIndicatorResult> =>
        this.drizzleHealth.isHealthy("database"),
    ]);

    await this.checkHealth.execute();
    return result;
  }
}
