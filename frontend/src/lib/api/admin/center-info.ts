/**
 * Admin Center Info API
 */

import type {
  CenterInfoResponseDto,
  CreateCenterInfoDto,
  UpdateCenterInfoDto,
} from '@/lib/types/admin';
import { adminFetch, adminPost, adminPut } from './config';

/**
 * Get center info
 */
export async function getCenterInfo(): Promise<CenterInfoResponseDto | null> {
  try {
    return await adminFetch<CenterInfoResponseDto>('/center-info');
  } catch {
    // Returns null if no center info exists
    return null;
  }
}

/**
 * Create center info
 */
export async function createCenterInfo(data: CreateCenterInfoDto): Promise<CenterInfoResponseDto> {
  return adminPost<CenterInfoResponseDto, CreateCenterInfoDto>('/center-info', data);
}

/**
 * Update center info
 */
export async function updateCenterInfo(data: UpdateCenterInfoDto): Promise<CenterInfoResponseDto> {
  return adminPut<CenterInfoResponseDto, UpdateCenterInfoDto>('/center-info', data);
}
