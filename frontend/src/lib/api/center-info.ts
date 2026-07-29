/**
 * Center Info API
 * Fetch functions for center information
 */

import { apiFetch } from './config';
import type { CenterInfoPublicResponseDto } from '../types';

/**
 * GET /api/center-info/public
 * Fetch center information
 */
export async function getCenterInfo(): Promise<CenterInfoPublicResponseDto> {
  return apiFetch<CenterInfoPublicResponseDto>('/center-info/public');
}
