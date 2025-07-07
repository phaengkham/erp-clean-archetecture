import type { UserEntity } from "@/modules/domain/entities/user.entities";
import type { ChangePasswordDTO, CreateUserDTO } from "../../dtos/user.dto";
import type { PaginatedResult, PaginationParams } from "@/modules/shared/pagination";

export interface UserService {
  createUser(createUserDTO: CreateUserDTO): Promise<UserEntity>;
  getUserById(id: string): Promise<UserEntity | null>;
  getUserByName(username: string): Promise<UserEntity | null>;
  changePasswordUser(id: string, changePasswordUser: ChangePasswordDTO): Promise<UserEntity>;
  getAllUsers(
    params: PaginationParams,
    includeDeleted?: boolean
  ): Promise<PaginatedResult<UserEntity>>;
  updateUser(id: string, updateUserDTO: CreateUserDTO): Promise<UserEntity>;
  deleteUser(id: string): Promise<boolean>;
}
