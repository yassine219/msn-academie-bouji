/**
 * Admin Contacts API
 */

import type {
  ContactResponseDto,
  ContactListResponseDto,
  ContactQueryDto,
} from '@/lib/types/admin';
import { adminFetch, adminPatch, adminDelete } from './config';

/**
 * Get all contacts (admin)
 */
export async function getContacts(query?: ContactQueryDto): Promise<ContactListResponseDto> {
  return adminFetch<ContactListResponseDto>('/contacts', query as Record<string, string | number | boolean | undefined>);
}

/**
 * Get contact by ID
 */
export async function getContactById(id: string): Promise<ContactResponseDto> {
  return adminFetch<ContactResponseDto>(`/contacts/${id}`);
}

/**
 * Mark contact as read
 */
export async function markContactAsRead(id: string): Promise<ContactResponseDto> {
  return adminPatch<ContactResponseDto>(`/contacts/${id}/read`);
}

/**
 * Mark contact as unread
 */
export async function markContactAsUnread(id: string): Promise<ContactResponseDto> {
  return adminPatch<ContactResponseDto>(`/contacts/${id}/unread`);
}

/**
 * Delete contact
 */
export async function deleteContact(id: string): Promise<void> {
  return adminDelete(`/contacts/${id}`);
}
