export interface CreateDepartmentDTO {
  name: string;
  code: string;
}

export interface UpdateDepartmentDTO {
  id: string;
  name: string;
  code: string;
}

export interface DepartmentDTO {
  id: string;
  code: string;
  name: string;
  create: string;
  updatedAt: string;
  deletedAt: string;
}
