import type { DocumentTypeRepository } from "@/modules/domain/repository/document-type.repository";

export class DeleteDocumentTypeUseCase {
  constructor(private readonly documentTypeRepository: DocumentTypeRepository) {}

  async excute(id: string): Promise<boolean> {
    const user = await this.documentTypeRepository.findById(id);
    if (!user) {
      throw new Error(`documentTypeRepository with id ${id} not found`);
    }
    if (user.isDeleted()) {
      throw new Error(`documentTypeRepository with id ${id} is already deleted`);
    }
    return await this.documentTypeRepository.delete(id);
  }
}
