/**
 * Admin Formations API
 */

import type {
  FormationResponseDto,
  CreateFormationDto,
  UpdateFormationDto,
  FormationQueryDto,
  ReorderFormationDto,
} from '@/lib/types/admin';
import { adminFetch, adminPost, adminPut, adminPatch, adminDelete } from './config';

/**
 * Get all formations (admin)
 */
export async function getFormations(query?: FormationQueryDto): Promise<FormationResponseDto[]> {
  return adminFetch<FormationResponseDto[]>('/formations', query as Record<string, string | number | boolean | undefined>);
}

/**
 * Get formation by ID
 */
export async function getFormationById(id: string): Promise<FormationResponseDto> {
  return adminFetch<FormationResponseDto>(`/formations/${id}`);
}

/**
 * Create formation
 */
export async function createFormation(data: CreateFormationDto): Promise<FormationResponseDto> {
  return adminPost<FormationResponseDto, CreateFormationDto>('/formations', data);
}

/**
 * Update formation
 */
export async function updateFormation(id: string, data: UpdateFormationDto): Promise<FormationResponseDto> {
  return adminPut<FormationResponseDto, UpdateFormationDto>(`/formations/${id}`, data);
}

/**
 * Delete formation
 */
export async function deleteFormation(id: string): Promise<void> {
  return adminDelete(`/formations/${id}`);
}

/**
 * Publish formation
 */
export async function publishFormation(id: string): Promise<FormationResponseDto> {
  return adminPatch<FormationResponseDto>(`/formations/${id}/publish`);
}

/**
 * Archive formation
 */
export async function archiveFormation(id: string): Promise<FormationResponseDto> {
  return adminPatch<FormationResponseDto>(`/formations/${id}/archive`);
}

/**
 * Set formation to draft
 */
export async function draftFormation(id: string): Promise<FormationResponseDto> {
  return adminPatch<FormationResponseDto>(`/formations/${id}/draft`);
}

/**
 * Reorder formations
 */
export async function reorderFormations(data: ReorderFormationDto): Promise<FormationResponseDto[]> {
  return adminPost<FormationResponseDto[], ReorderFormationDto>('/formations/reorder', data);
}
