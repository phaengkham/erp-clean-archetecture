import type { DocumentTypeEntity } from "@/modules/domain/entities/document-type.entities";
import type { DocumentTypeRepository } from "@/modules/domain/repository/document-type.repository";
import type { DocumentTypeUpdate } from "@/modules/interfaces/document-types.interface";

export class UpdateDocumentTypeUseCase {
  constructor(private readonly documentTypeRepository: DocumentTypeRepository) {}

  async execute(id: string, documentTypeData: DocumentTypeUpdate): Promise<DocumentTypeEntity> {
    const documentType = await this.documentTypeRepository.findById(id);
    if (!documentType) {
      throw new Error(`documentType with id ${id} not found`);
    }
    if (documentType.isDeleted()) {
      throw new Error(`Cannot update deleted documentType with id ${id}`);
    }
    if (documentTypeData.code && documentTypeData.code !== documentType.getcode()) {
      const existingcode = await this.documentTypeRepository.findByCode(documentTypeData.code);
      if (existingcode && existingcode.getId() !== id) {
        throw new Error(`code ${documentTypeData.code} already exists`);
      }
    }
    return await this.documentTypeRepository.update(id, documentTypeData);
  }
}
