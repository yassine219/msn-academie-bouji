import { Exclude, Expose, Type } from 'class-transformer';
import { PaginationMeta } from '../../../common/types/pagination.types';

/**
 * Role info for response
 */
class RoleInfo {
  @Expose()
  id: string;

  @Expose()
  name: string;
}

/**
 * Response DTO for Admin User
 */
export class AdminUserResponseDto {
  @Expose()
  id: string;

  @Expose()
  email: string;

  @Expose()
  firstName: string;

  @Expose()
  lastName: string;

  @Expose()
  @Type(() => RoleInfo)
  role: RoleInfo;

  @Expose()
  isActive: boolean;

  @Expose()
  lastLoginAt: Date | null;

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;

  @Exclude()
  passwordHash: never;

  @Exclude()
  roleId: never;

  constructor(partial: Partial<AdminUserResponseDto>) {
    Object.assign(this, partial);
  }
}

/**
 * Response DTO for paginated admin users list
 */
export class AdminUserListResponseDto {
  @Expose()
  @Type(() => AdminUserResponseDto)
  data: AdminUserResponseDto[];

  @Expose()
  meta: PaginationMeta;

  constructor(data: AdminUserResponseDto[], meta: PaginationMeta) {
    this.data = data;
    this.meta = meta;
  }
}
