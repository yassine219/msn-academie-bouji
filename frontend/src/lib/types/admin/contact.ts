/**
 * Contact Admin types - Exact mirror of backend DTOs
 * DO NOT add fields that don't exist in backend
 */

/**
 * Contact admin response - returned by admin endpoints
 */
export interface ContactResponseDto {
  id: string;
  fullName: string;
  email: string;
  phone: string | null;
  subject: string | null;
  message: string;
  isRead: boolean;
  createdAt: string;
}

/**
 * Contact list response with pagination
 */
export interface ContactListResponseDto {
  data: ContactResponseDto[];
  total: number;
}

/**
 * Contact query filters
 */
export interface ContactQueryDto {
  isRead?: boolean;
  page?: number;
  limit?: number;
}
