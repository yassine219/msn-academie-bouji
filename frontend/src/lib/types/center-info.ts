/**
 * Center Info types - Exact mirror of backend DTOs
 * DO NOT add fields that don't exist in backend responses
 */

/**
 * Center info public response - returned by GET /api/center-info/public
 */
export interface CenterInfoPublicResponseDto {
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
}
