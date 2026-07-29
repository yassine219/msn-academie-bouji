import { IsOptional, IsString, IsBoolean } from 'class-validator';
import { PaginationQueryDto } from '../../../common/dto/pagination.dto';

/**
 * Query DTO for filtering admin users
 */
export class AdminUserQueryDto extends PaginationQueryDto {
  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @IsOptional()
  @IsString()
  roleId?: string;

  @IsOptional()
  @IsString()
  sortBy?: 'email' | 'firstName' | 'lastName' | 'createdAt' | 'lastLoginAt' = 'createdAt';
}
