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

export class CreateCenterInfoDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  name: string;

  @IsString()
  @IsOptional()
  @MaxLength(500)
  slogan?: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(10000)
  aboutText: string;

  @IsString()
  @IsOptional()
  @MaxLength(10000)
  missionText?: string;

  @IsString()
  @IsOptional()
  @MaxLength(10000)
  visionText?: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  address: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  city: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  region: string;

  @IsString()
  @IsOptional()
  @MaxLength(100)
  country?: string;

  @IsString()
  @IsOptional()
  @MaxLength(20)
  postalCode?: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  phone: string;

  @IsString()
  @IsOptional()
  @MaxLength(50)
  secondaryPhone?: string;

  @IsEmail()
  @IsNotEmpty()
  @MaxLength(255)
  email: string;

  @IsNumber()
  @IsOptional()
  @Min(-90)
  @Max(90)
  mapLatitude?: number;

  @IsNumber()
  @IsOptional()
  @Min(-180)
  @Max(180)
  mapLongitude?: number;

  @IsUrl()
  @IsOptional()
  @MaxLength(500)
  logoUrl?: string;
}
