import type { DocumentTypeEntity } from "@/modules/domain/entities/document-type.entities";
import type { DocumentTypeRepository } from "@/modules/domain/repository/document-type.repository";

export class GetDocumentTypeByIdUsecase {
  constructor(private readonly documentTypeRepository: DocumentTypeRepository) {}

  async execute(id: string): Promise<DocumentTypeEntity | null> {
    return await this.documentTypeRepository.findById(id);
  }
}
