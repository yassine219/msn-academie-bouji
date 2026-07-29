import { IsBoolean, IsOptional, IsEnum } from 'class-validator';
import { Transform } from 'class-transformer';
import { SocialPlatform } from './create-social-link.dto';

export class SocialLinkQueryDto {
  @IsBoolean()
  @IsOptional()
  @Transform(({ value }) => value === 'true' || value === true)
  isActive?: boolean;

  @IsEnum(SocialPlatform)
  @IsOptional()
  platform?: SocialPlatform;
}
