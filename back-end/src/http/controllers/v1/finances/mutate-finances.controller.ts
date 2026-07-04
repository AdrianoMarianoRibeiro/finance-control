import {
  applyDecorators,
  Body,
  Controller,
  Delete,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
} from "@nestjs/common";
import {
  ApiNoContentResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from "@nestjs/swagger";
import { ZodValidationPipe } from "@/http/pipes/zod-validation.pipe";
import {
  type FinanceIdParam,
  financeIdParamSchema,
  type UpdateFinanceBody,
  updateFinanceSchema,
} from "@/http/schemas/finance.schema";
import { DeleteFinanceUseCase } from "@/use-cases/v1/finances/delete-finance.use-case";
import { MarkFinancePaidUseCase } from "@/use-cases/v1/finances/mark-finance-paid.use-case";
import { MarkFinanceUnpaidUseCase } from "@/use-cases/v1/finances/mark-finance-unpaid.use-case";
import { UpdateFinanceUseCase } from "@/use-cases/v1/finances/update-finance.use-case";

export function FinancesMutationControllerDocs() {
  return applyDecorators(ApiTags("Finances"), Controller("v1/finances"));
}

@FinancesMutationControllerDocs()
export class UpdateFinanceController {
  constructor(private readonly updateFinance: UpdateFinanceUseCase) {}

  @Patch(":id")
  @ApiOperation({ summary: "Update finance entry" })
  @ApiOkResponse({ description: "Finance updated" })
  handle(
    @Param(new ZodValidationPipe(financeIdParamSchema)) params: FinanceIdParam,
    @Body(new ZodValidationPipe(updateFinanceSchema)) body: UpdateFinanceBody,
  ) {
    return this.updateFinance.execute({ id: params.id, ...body });
  }
}

@FinancesMutationControllerDocs()
export class DeleteFinanceController {
  constructor(private readonly deleteFinance: DeleteFinanceUseCase) {}

  @Delete(":id")
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: "Soft delete finance entry" })
  @ApiNoContentResponse({ description: "Finance deleted" })
  async handle(
    @Param(new ZodValidationPipe(financeIdParamSchema)) params: FinanceIdParam,
  ) {
    await this.deleteFinance.execute({ id: params.id });
  }
}

@FinancesMutationControllerDocs()
export class MarkFinancePaidController {
  constructor(private readonly markFinancePaid: MarkFinancePaidUseCase) {}

  @Patch(":id/paid")
  @ApiOperation({ summary: "Mark finance as paid" })
  @ApiOkResponse({ description: "Finance marked paid" })
  handle(
    @Param(new ZodValidationPipe(financeIdParamSchema)) params: FinanceIdParam,
  ) {
    return this.markFinancePaid.execute({ id: params.id });
  }
}

@FinancesMutationControllerDocs()
export class MarkFinanceUnpaidController {
  constructor(private readonly markFinanceUnpaid: MarkFinanceUnpaidUseCase) {}

  @Patch(":id/unpaid")
  @ApiOperation({ summary: "Mark finance as unpaid" })
  @ApiOkResponse({ description: "Finance marked unpaid" })
  handle(
    @Param(new ZodValidationPipe(financeIdParamSchema)) params: FinanceIdParam,
  ) {
    return this.markFinanceUnpaid.execute({ id: params.id });
  }
}
