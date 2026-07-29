import { IsString, IsOptional, IsInt, IsBoolean, Min, MaxLength } from 'class-validator';
import { IsImagePath } from '../../../common/validators/is-image-path.validator';

export class UpdateGalleryImageDto {
  @IsOptional()
  @IsString()
  @MaxLength(255)
  title?: string;

  @IsOptional()
  @IsString()
  @MaxLength(255)
  altText?: string;

  @IsOptional()
  @IsString()
  @IsImagePath()
  @MaxLength(500)
  imageUrl?: string;

  @IsOptional()
  @IsString()
  @IsImagePath()
  @MaxLength(500)
  thumbnailUrl?: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  order?: number;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
