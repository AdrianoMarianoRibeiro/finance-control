import { applyDecorators, Controller, Get } from "@nestjs/common";
import { ApiOkResponse, ApiOperation, ApiTags } from "@nestjs/swagger";
import { SkipThrottle } from "@nestjs/throttler";
import { GetAppInfoUseCase } from "@/use-cases/v1/app/get-app-info.use-case";

export function GetAppInfoControllerDocs() {
  return applyDecorators(ApiTags("App"), Controller("v1/app"), SkipThrottle());
}

export function GetAppInfoDocs() {
  return applyDecorators(
    ApiOperation({ summary: "Application metadata" }),
    ApiOkResponse({ description: "Application name and version" }),
  );
}

@GetAppInfoControllerDocs()
export class GetAppInfoController {
  constructor(private readonly getAppInfo: GetAppInfoUseCase) {}

  @Get("info")
  @GetAppInfoDocs()
  handle() {
    return this.getAppInfo.execute();
  }
}
