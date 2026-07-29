import { IsOptional, IsString, IsEnum } from 'class-validator';
import { FormationStatus } from '@prisma/client';

export class FormationQueryDto {
  @IsEnum(FormationStatus)
  @IsOptional()
  status?: FormationStatus;

  @IsString()
  @IsOptional()
  search?: string;
}
