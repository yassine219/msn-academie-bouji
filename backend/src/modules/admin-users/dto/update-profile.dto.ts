import { IsOptional, IsString } from 'class-validator';

/**
 * DTO for updating own profile
 */
export class UpdateProfileDto {
  @IsOptional()
  @IsString()
  firstName?: string;

  @IsOptional()
  @IsString()
  lastName?: string;
}
