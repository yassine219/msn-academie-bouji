import {
  IsUrl,
  IsEnum,
  IsInt,
  IsBoolean,
  IsOptional,
  Min,
  MaxLength,
} from 'class-validator';
import { SocialPlatform } from './create-social-link.dto';

export class UpdateSocialLinkDto {
  @IsEnum(SocialPlatform)
  @IsOptional()
  platform?: SocialPlatform;

  @IsUrl()
  @IsOptional()
  @MaxLength(500)
  url?: string;

  @IsInt()
  @IsOptional()
  @Min(0)
  order?: number;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
