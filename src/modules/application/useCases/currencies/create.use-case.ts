import { CurrencyEntity } from "@/modules/domain/entities/currency.entity";
import type { CurrencyRepository } from "@/modules/domain/repository/currency.repository";
import type { CreateCurrencyDTO } from "../../dtos/currency.dto";

export class CreateCurrencyUseCase {
  constructor(private readonly currrencyRepository: CurrencyRepository) {}

  async execute(inputs: CreateCurrencyDTO[]): Promise<CurrencyEntity[] | CurrencyEntity> {
    const currencys = inputs.map((input) => CurrencyEntity.create(input.name, input.code));
    return await this.currrencyRepository.create(currencys);
  }
}
