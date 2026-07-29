/**
 * Contact API
 * Submit contact form
 */

import { apiPost } from './config';
import type { CreateContactDto, ContactSubmitResponse } from '../types';

/**
 * POST /api/contacts
 * Submit a contact form
 */
export async function submitContact(
  data: CreateContactDto
): Promise<ContactSubmitResponse> {
  return apiPost<ContactSubmitResponse, CreateContactDto>('/contacts', data);
}
