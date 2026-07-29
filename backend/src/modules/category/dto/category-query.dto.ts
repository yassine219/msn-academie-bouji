import { IsEnum, IsOptional, IsString } from 'class-validator';
import { CategoryStatus } from '@prisma/client';

export class CategoryQueryDto {
  @IsEnum(CategoryStatus)
  @IsOptional()
  status?: CategoryStatus;

  @IsString()
  @IsOptional()
  search?: string;
}
