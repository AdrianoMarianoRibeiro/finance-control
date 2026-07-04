import { applyDecorators, Controller, Get } from "@nestjs/common";
import { ApiOkResponse, ApiOperation, ApiTags } from "@nestjs/swagger";
import { ListAccountsUseCase } from "@/use-cases/v1/accounts/list-accounts.use-case";

export function ListAccountsControllerDocs() {
  return applyDecorators(ApiTags("Accounts"), Controller("v1/accounts"));
}

export function ListAccountsDocs() {
  return applyDecorators(
    ApiOperation({ summary: "List financial accounts" }),
    ApiOkResponse({ description: "Account list with public UUID ids" }),
  );
}

@ListAccountsControllerDocs()
export class ListAccountsController {
  constructor(private readonly listAccounts: ListAccountsUseCase) {}

  @Get()
  @ListAccountsDocs()
  handle() {
    return this.listAccounts.execute();
  }
}
