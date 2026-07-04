import {
  applyDecorators,
  Body,
  Controller,
  Get,
  Param,
  Post,
} from "@nestjs/common";
import {
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from "@nestjs/swagger";
import { ZodValidationPipe } from "@/http/pipes/zod-validation.pipe";
import {
  type CreateFinanceBody,
  createFinanceSchema,
  type FinanceIdParam,
  financeIdParamSchema,
} from "@/http/schemas/finance.schema";
import { CreateFinanceUseCase } from "@/use-cases/v1/finances/create-finance.use-case";
import { GetFinanceUseCase } from "@/use-cases/v1/finances/get-finance.use-case";
import { ListFinancesUseCase } from "@/use-cases/v1/finances/list-finances.use-case";

export function FinancesControllerDocs() {
  return applyDecorators(ApiTags("Finances"), Controller("v1/finances"));
}

@FinancesControllerDocs()
export class ListFinancesController {
  constructor(private readonly listFinances: ListFinancesUseCase) {}

  @Get()
  @ApiOperation({ summary: "List finances" })
  @ApiOkResponse({ description: "Finance list with public UUID ids" })
  handle() {
    return this.listFinances.execute();
  }
}

@FinancesControllerDocs()
export class CreateFinanceController {
  constructor(private readonly createFinance: CreateFinanceUseCase) {}

  @Post()
  @ApiOperation({ summary: "Create finance entry" })
  @ApiCreatedResponse({ description: "Finance created" })
  handle(
    @Body(new ZodValidationPipe(createFinanceSchema)) body: CreateFinanceBody,
  ) {
    return this.createFinance.execute(body);
  }
}

@FinancesControllerDocs()
export class GetFinanceController {
  constructor(private readonly getFinance: GetFinanceUseCase) {}

  @Get(":id")
  @ApiOperation({ summary: "Get finance by id" })
  @ApiOkResponse({ description: "Finance detail" })
  handle(
    @Param(new ZodValidationPipe(financeIdParamSchema)) params: FinanceIdParam,
  ) {
    return this.getFinance.execute({ id: params.id });
  }
}
