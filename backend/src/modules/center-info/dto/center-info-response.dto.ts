import { CenterInfo } from '@prisma/client';
import { Decimal } from '@prisma/client/runtime/library';

export class CenterInfoResponseDto {
  id: string;
  name: string;
  slogan: string | null;
  aboutText: string;
  missionText: string | null;
  visionText: string | null;
  address: string;
  city: string;
  region: string;
  country: string;
  postalCode: string | null;
  phone: string;
  secondaryPhone: string | null;
  email: string;
  mapLatitude: number | null;
  mapLongitude: number | null;
  logoUrl: string | null;
  createdAt: Date;
  updatedAt: Date;

  constructor(centerInfo: CenterInfo) {
    this.id = centerInfo.id;
    this.name = centerInfo.name;
    this.slogan = centerInfo.slogan;
    this.aboutText = centerInfo.aboutText;
    this.missionText = centerInfo.missionText;
    this.visionText = centerInfo.visionText;
    this.address = centerInfo.address;
    this.city = centerInfo.city;
    this.region = centerInfo.region;
    this.country = centerInfo.country;
    this.postalCode = centerInfo.postalCode;
    this.phone = centerInfo.phone;
    this.secondaryPhone = centerInfo.secondaryPhone;
    this.email = centerInfo.email;
    this.mapLatitude = centerInfo.mapLatitude ? Number(centerInfo.mapLatitude) : null;
    this.mapLongitude = centerInfo.mapLongitude ? Number(centerInfo.mapLongitude) : null;
    this.logoUrl = centerInfo.logoUrl;
    this.createdAt = centerInfo.createdAt;
    this.updatedAt = centerInfo.updatedAt;
  }

  static fromEntity(centerInfo: CenterInfo): CenterInfoResponseDto {
    return new CenterInfoResponseDto(centerInfo);
  }
}

/**
 * Simplified public response for frontend display
 */
export class CenterInfoPublicResponseDto {
  name: string;
  slogan: string | null;
  aboutText: string;
  missionText: string | null;
  visionText: string | null;
  address: string;
  city: string;
  region: string;
  country: string;
  postalCode: string | null;
  phone: string;
  secondaryPhone: string | null;
  email: string;
  mapLatitude: number | null;
  mapLongitude: number | null;
  logoUrl: string | null;

  constructor(centerInfo: CenterInfo) {
    this.name = centerInfo.name;
    this.slogan = centerInfo.slogan;
    this.aboutText = centerInfo.aboutText;
    this.missionText = centerInfo.missionText;
    this.visionText = centerInfo.visionText;
    this.address = centerInfo.address;
    this.city = centerInfo.city;
    this.region = centerInfo.region;
    this.country = centerInfo.country;
    this.postalCode = centerInfo.postalCode;
    this.phone = centerInfo.phone;
    this.secondaryPhone = centerInfo.secondaryPhone;
    this.email = centerInfo.email;
    this.mapLatitude = centerInfo.mapLatitude ? Number(centerInfo.mapLatitude) : null;
    this.mapLongitude = centerInfo.mapLongitude ? Number(centerInfo.mapLongitude) : null;
    this.logoUrl = centerInfo.logoUrl;
  }

  static fromEntity(centerInfo: CenterInfo): CenterInfoPublicResponseDto {
    return new CenterInfoPublicResponseDto(centerInfo);
  }
}
