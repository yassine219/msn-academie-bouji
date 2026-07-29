import {
  IsString,
  IsNotEmpty,
  MaxLength,
  IsOptional,
  IsInt,
  IsEnum,
  Min,
  Matches,
} from 'class-validator';
import { CategoryStatus } from '@prisma/client';
import { IsImagePath } from '../../../common/validators/is-image-path.validator';

export class CreateCategoryDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  name: string;

  @IsString()
  @IsOptional()
  @MaxLength(150)
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
    message: 'Slug must be URL-safe: lowercase letters, numbers, and hyphens only',
  })
  slug?: string;

  @IsString()
  @IsOptional()
  @MaxLength(5000)
  description?: string;

  @IsImagePath()
  @IsOptional()
  @MaxLength(500)
  imageUrl?: string;

  @IsInt()
  @IsOptional()
  @Min(0)
  order?: number;

  @IsEnum(CategoryStatus)
  @IsOptional()
  status?: CategoryStatus;
}
