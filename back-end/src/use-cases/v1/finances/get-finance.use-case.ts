import { Injectable, NotFoundException } from '@nestjs/common'
import { FinancesRepository } from '@/database/repositories/finances.repository'
import {
  type FinanceDto,
  toFinanceDto,
} from '@/use-cases/mappers/v1/finance.mapper'

export interface GetFinanceUseCaseRequest {
  id: string
}

export interface GetFinanceUseCaseResponse {
  item: FinanceDto
}

@Injectable()
export class GetFinanceUseCase {
  constructor(private readonly finances: FinancesRepository) {}

  async execute(
    input: GetFinanceUseCaseRequest,
  ): Promise<GetFinanceUseCaseResponse> {
    const row = await this.finances.findByUuid(input.id)
    if (!row) throw new NotFoundException('Finance not found')

    return { item: toFinanceDto(row) }
  }
}
