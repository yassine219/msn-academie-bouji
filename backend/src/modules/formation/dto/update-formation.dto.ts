import {
  IsString,
  IsNotEmpty,
  MaxLength,
  IsOptional,
  IsInt,
  IsEnum,
  Min,
  Matches,
  IsNumber,
  IsUUID,
} from 'class-validator';
import { Transform } from 'class-transformer';
import { FormationStatus } from '@prisma/client';
import { IsImagePath } from '../../../common/validators/is-image-path.validator';

export class UpdateFormationDto {
  @IsString()
  @IsOptional()
  @IsNotEmpty()
  @MaxLength(255)
  title?: string;

  @IsString()
  @IsOptional()
  @MaxLength(255)
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
    message: 'Slug must be URL-safe: lowercase letters, numbers, and hyphens only',
  })
  slug?: string;

  @IsString()
  @IsOptional()
  @MaxLength(500)
  shortDescription?: string | null;

  @IsString()
  @IsOptional()
  @MaxLength(50000)
  description?: string;

  @IsImagePath()
  @IsOptional()
  @MaxLength(500)
  imageUrl?: string | null;

  @IsString()
  @IsOptional()
  @MaxLength(100)
  duration?: string | null;

  @IsString()
  @IsOptional()
  @MaxLength(10000)
  prerequisites?: string | null;

  @IsString()
  @IsOptional()
  @MaxLength(10000)
  objectives?: string | null;

  @IsString()
  @IsOptional()
  @MaxLength(10000)
  targetAudience?: string | null;

  @IsNumber({ maxDecimalPlaces: 2 })
  @IsOptional()
  @Min(0)
  price?: number;

  @IsString()
  @IsOptional()
  @MaxLength(10)
  currency?: string;

  @IsEnum(FormationStatus)
  @IsOptional()
  status?: FormationStatus;

  @IsInt()
  @IsOptional()
  @Min(0)
  order?: number;

  @Transform(({ value }) => (value === '' ? undefined : value))
  @IsString()
  @IsOptional()
  categoryId?: string | null;
}
