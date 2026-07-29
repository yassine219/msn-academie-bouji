import {
  IsEmail,
  IsOptional,
  IsString,
  IsUUID,
  IsBoolean,
} from 'class-validator';

/**
 * DTO for updating an admin user
 */
export class UpdateAdminUserDto {
  @IsOptional()
  @IsEmail({}, { message: 'Invalid email format' })
  email?: string;

  @IsOptional()
  @IsString()
  firstName?: string;

  @IsOptional()
  @IsString()
  lastName?: string;

  @IsOptional()
  @IsUUID('4', { message: 'Invalid role ID format' })
  roleId?: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
