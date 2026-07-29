/**
 * Contact types - Exact mirror of backend DTOs
 * DO NOT add fields that don't exist in backend requests
 */

/**
 * Create contact request - sent to POST /api/contacts
 */
export interface CreateContactDto {
  fullName: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}

/**
 * Contact submit response - returned by POST /api/contacts
 */
export interface ContactSubmitResponse {
  success: boolean;
  message: string;
}

/**
 * Contact response (admin use) - returned by admin endpoints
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
