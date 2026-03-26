/**
 * Global TypeScript types.
 * Domain-specific types should live next to their domain (e.g., src/lib/db/schema/).
 */

export type ApiResponse<T> =
  | { success: true; data: T }
  | { success: false; error: string; code?: string };

export type PaginatedResponse<T> = {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
};

export type ActionResult<T = void> =
  | { success: true; data: T }
  | { success: false; error: string };
