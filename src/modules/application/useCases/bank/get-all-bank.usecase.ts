import type { BankEntity } from "@/modules/domain/entities/bank.entity";
import type { BankRepository } from "@/modules/domain/repository/bank.repository";
import type { PaginatedResult, PaginationParams } from "@/modules/shared/pagination";

export class GetAllBankUseCase {
  constructor(private readonly bankRepository: BankRepository) {}

  async execute(
    params: PaginationParams,
    includeDeleted: boolean = false
  ): Promise<PaginatedResult<BankEntity>> {
    return await this.bankRepository.findAll(params, includeDeleted);
  }
}
