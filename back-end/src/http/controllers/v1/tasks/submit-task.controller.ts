import { applyDecorators, Body, Controller, Post } from "@nestjs/common";
import { ApiCreatedResponse, ApiOperation, ApiTags } from "@nestjs/swagger";
import { ZodValidationPipe } from "@/http/pipes/zod-validation.pipe";
import {
  type SubmitTaskBody,
  submitTaskSchema,
} from "@/http/schemas/task.schema";
import { SubmitTaskUseCase } from "@/use-cases/v1/tasks/submit-task.use-case";

export function TasksControllerDocs() {
  return applyDecorators(ApiTags("Tasks"), Controller("v1/tasks"));
}

@TasksControllerDocs()
export class SubmitTaskController {
  constructor(private readonly submitTask: SubmitTaskUseCase) {}

  @Post()
  @ApiOperation({ summary: "Submit task for agent routing" })
  @ApiCreatedResponse({ description: "Task classified and routed" })
  handle(@Body(new ZodValidationPipe(submitTaskSchema)) body: SubmitTaskBody) {
    return this.submitTask.execute(body);
  }
}
