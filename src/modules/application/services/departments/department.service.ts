import type { DepartmentRepository } from "@/modules/domain/repository/departments/department.repository";
import type { DepartmentService } from "../../ports/input/departments/department.service";
import { CreateDepartmentUseCase } from "../../useCases/departments/departments/create-department.use-case";
import { DeleteDepartmentUseCase } from "../../useCases/departments/departments/delete-department.use-case";
import { GetAllDepartmentUseCase } from "../../useCases/departments/departments/get-department.use-case";
import { GetOneDepartmentUseCase } from "../../useCases/departments/departments/get-one-department.use-case";
import { UpdateDepartmentUseCase } from "../../useCases/departments/departments/update-department.use-case";
import type { DepartmentEntity } from "@/modules/domain/entities/departments/department.entity";
import type { createDepartmentDTO, UpdateDepartmentDTO } from "../../dtos/departments/department.dto";
import type { PaginationParams, PaginatedResult } from "@/modules/shared/pagination";

export class DepartmentServiceImpl implements DepartmentService {
  private readonly createDepartmentUseCase: CreateDepartmentUseCase;
  private readonly updateDepartmentUseCase: UpdateDepartmentUseCase
  private readonly deleteDepartmentUseCase: DeleteDepartmentUseCase;
  private readonly getOneDepartmentUseCase: GetOneDepartmentUseCase;
  private readonly getAllDepartmentUsecase: GetAllDepartmentUseCase;

  constructor(private readonly departmentRepository: DepartmentRepository) {
    this.createDepartmentUseCase = new CreateDepartmentUseCase(departmentRepository);
    this.updateDepartmentUseCase = new UpdateDepartmentUseCase(departmentRepository);
    this.deleteDepartmentUseCase = new DeleteDepartmentUseCase(departmentRepository);
    this.getOneDepartmentUseCase = new GetOneDepartmentUseCase(departmentRepository);
    this.getAllDepartmentUsecase = new GetAllDepartmentUseCase(departmentRepository);
  }

  async createDepartment(input: createDepartmentDTO): Promise<DepartmentEntity> {
    return await this.createDepartmentUseCase.execute(input);
  }

  async getDepartmentById(id: string): Promise<DepartmentEntity | null> {
    return await this.getOneDepartmentUseCase.execute(id);
  }

  async getAllDepartments(params: PaginationParams, includeDeleted?: boolean): Promise<PaginatedResult<DepartmentEntity>> {
    return await this.getAllDepartmentUsecase.execute(params, includeDeleted);
  }

  async updateDepartment(id: string, input: UpdateDepartmentDTO): Promise<DepartmentEntity> {
    return await this.updateDepartmentUseCase.execute(id, input);
  }

  async deleteDepartment(id: string): Promise<boolean> {
    return await this.deleteDepartmentUseCase.execute(id);
  }
}
