import { IsString, IsOptional, IsInt, Min, MaxLength } from 'class-validator';
import { IsImagePath } from '../../../common/validators/is-image-path.validator';

export class CreateGalleryImageDto {
  @IsOptional()
  @IsString()
  @MaxLength(255)
  title?: string;

  @IsString()
  @MaxLength(255)
  altText: string;

  @IsString()
  @IsImagePath()
  @MaxLength(500)
  imageUrl: string;

  @IsOptional()
  @IsString()
  @IsImagePath()
  @MaxLength(500)
  thumbnailUrl?: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  order?: number;
}
