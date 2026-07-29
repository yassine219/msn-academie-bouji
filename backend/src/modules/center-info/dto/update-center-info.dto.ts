import {
  IsString,
  IsNotEmpty,
  MaxLength,
  IsOptional,
  IsEmail,
  IsNumber,
  Min,
  Max,
  IsUrl,
} from 'class-validator';

export class UpdateCenterInfoDto {
  @IsString()
  @IsOptional()
  @IsNotEmpty()
  @MaxLength(255)
  name?: string;

  @IsString()
  @IsOptional()
  @MaxLength(500)
  slogan?: string | null;

  @IsString()
  @IsOptional()
  @IsNotEmpty()
  @MaxLength(10000)
  aboutText?: string;

  @IsString()
  @IsOptional()
  @MaxLength(10000)
  missionText?: string | null;

  @IsString()
  @IsOptional()
  @MaxLength(10000)
  visionText?: string | null;

  @IsString()
  @IsOptional()
  @IsNotEmpty()
  @MaxLength(500)
  address?: string;

  @IsString()
  @IsOptional()
  @IsNotEmpty()
  @MaxLength(100)
  city?: string;

  @IsString()
  @IsOptional()
  @IsNotEmpty()
  @MaxLength(100)
  region?: string;

  @IsString()
  @IsOptional()
  @MaxLength(100)
  country?: string;

  @IsString()
  @IsOptional()
  @MaxLength(20)
  postalCode?: string | null;

  @IsString()
  @IsOptional()
  @IsNotEmpty()
  @MaxLength(50)
  phone?: string;

  @IsString()
  @IsOptional()
  @MaxLength(50)
  secondaryPhone?: string | null;

  @IsEmail()
  @IsOptional()
  @IsNotEmpty()
  @MaxLength(255)
  email?: string;

  @IsNumber()
  @IsOptional()
  @Min(-90)
  @Max(90)
  mapLatitude?: number | null;

  @IsNumber()
  @IsOptional()
  @Min(-180)
  @Max(180)
  mapLongitude?: number | null;

  @IsUrl()
  @IsOptional()
  @MaxLength(500)
  logoUrl?: string | null;
}
