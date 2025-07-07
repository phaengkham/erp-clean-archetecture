import type { CurrencyEntity } from "@/modules/domain/entities/currency.entity";
import type { CurrencyRepository } from "@/modules/domain/repository/currency.repository";
import type { UpdateCurrencyDTO } from "../../dtos/currency.dto";

export class UpdateCurrencyUseCase {
  constructor(private readonly currencyRepository: CurrencyRepository) {}

  async execute(id: string, input: UpdateCurrencyDTO): Promise<CurrencyEntity> {
    const currency = await this.currencyRepository.findById(id);
    if (!currency) {
      throw new Error(`Currency with id ${id} not found`);
    }
    currency.updateCurrency(input.name, input.code);
    return await this.currencyRepository.update(id, currency);
  }
}
