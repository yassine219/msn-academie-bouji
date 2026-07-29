/**
 * Center Info Admin types - Exact mirror of backend DTOs
 * DO NOT add fields that don't exist in backend
 */

/**
 * Create center info request - sent to POST /center-info
 */
export interface CreateCenterInfoDto {
  name: string;
  slogan?: string;
  aboutText: string;
  missionText?: string;
  visionText?: string;
  address: string;
  city: string;
  region: string;
  country?: string;
  postalCode?: string;
  phone: string;
  secondaryPhone?: string;
  email: string;
  mapLatitude?: number;
  mapLongitude?: number;
  logoUrl?: string;
}

/**
 * Update center info request - sent to PUT /center-info/:id
 * All fields optional and can be null
 */
export interface UpdateCenterInfoDto {
  name?: string | null;
  slogan?: string | null;
  aboutText?: string | null;
  missionText?: string | null;
  visionText?: string | null;
  address?: string | null;
  city?: string | null;
  region?: string | null;
  country?: string | null;
  postalCode?: string | null;
  phone?: string | null;
  secondaryPhone?: string | null;
  email?: string | null;
  mapLatitude?: number | null;
  mapLongitude?: number | null;
  logoUrl?: string | null;
}

/**
 * Center info admin response - returned by admin endpoints
 */
export interface CenterInfoResponseDto {
  id: string;
  name: string;
  slogan: string | null;
  aboutText: string;
  missionText: string | null;
  visionText: string | null;
  address: string;
  city: string;
  region: string;
  country: string | null;
  postalCode: string | null;
  phone: string;
  secondaryPhone: string | null;
  email: string;
  mapLatitude: number | null;
  mapLongitude: number | null;
  logoUrl: string | null;
  createdAt: string;
  updatedAt: string;
}
