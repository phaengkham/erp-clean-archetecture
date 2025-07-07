import type { DocumentTypeEntity } from "@/modules/domain/entities/document-type.entities";
import type { DocumentTypeRepository } from "@/modules/domain/repository/document-type.repository";
import type { DocumentTypeCreate } from "@/modules/interfaces/document-types.interface";

export class CreateDocumentTypeUseCase {
  constructor(private readonly documentTypeRepositoy: DocumentTypeRepository) {}

  async excute(documentTypeData: DocumentTypeCreate): Promise<DocumentTypeEntity> {
    const existingCode = await this.documentTypeRepositoy.findByCode(documentTypeData.code);
    if (existingCode) {
      throw new Error(`code ${documentTypeData.code} already exists`);
    }
    return await this.documentTypeRepositoy.create(documentTypeData);
  }
}
