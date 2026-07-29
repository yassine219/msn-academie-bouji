import {
  PaginationMeta,
  calculatePaginationMeta,
  getPrismaSkip,
} from '@/common/types/pagination.types';

export { calculatePaginationMeta, getPrismaSkip };
export type { PaginationMeta };

/**
 * Default pagination values
 */
export const DEFAULT_PAGE = 1;
export const DEFAULT_LIMIT = 10;
export const MAX_LIMIT = 100;

/**
 * Normalize pagination parameters
 */
export function normalizePagination(page?: number, limit?: number): { page: number; limit: number } {
  return {
    page: Math.max(1, page || DEFAULT_PAGE),
    limit: Math.min(MAX_LIMIT, Math.max(1, limit || DEFAULT_LIMIT)),
  };
}
