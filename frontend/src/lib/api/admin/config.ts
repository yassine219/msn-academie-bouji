/**
 * Admin API Configuration
 * Authenticated fetch helpers for admin endpoints
 */

import { handleMockRequest } from '../mock-data';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

/**
 * Get auth token from cookie or localStorage
 */
export function getAuthToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('accessToken');
}

/**
 * Set auth token
 */
export function setAuthToken(token: string): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem('accessToken', token);
  }
}

/**
 * Remove auth token
 */
export function removeAuthToken(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('accessToken');
  }
}

/**
 * API Error
 */
export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public data?: unknown
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

/**
 * Build URL with query params
 */
function buildUrl(endpoint: string, params?: Record<string, string | number | boolean | undefined>): string {
  const url = new URL(`${API_BASE_URL}${endpoint}`);
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        url.searchParams.append(key, String(value));
      }
    });
  }
  return url.toString();
}

/**
 * Authenticated GET request
 */
export async function adminFetch<T>(
  endpoint: string,
  params?: Record<string, string | number | boolean | undefined>
): Promise<T> {
  const token = getAuthToken();
  if (!token) {
    throw new ApiError('No authentication token', 401);
  }

  const url = buildUrl(endpoint, params);
  let response: Response;
  try {
    response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });
  } catch {
    return handleMockRequest(endpoint, 'GET') as T;
  }

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new ApiError(
      errorData.message || `Request failed: ${response.statusText}`,
      response.status,
      errorData
    );
  }

  return response.json();
}

/**
 * Authenticated POST request
 */
export async function adminPost<T, D = unknown>(
  endpoint: string,
  data: D
): Promise<T> {
  const token = getAuthToken();
  if (!token) {
    throw new ApiError('No authentication token', 401);
  }

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
  } catch {
    return handleMockRequest(endpoint, 'POST', data) as T;
  }

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new ApiError(
      errorData.message || `Request failed: ${response.statusText}`,
      response.status,
      errorData
    );
  }

  return response.json();
}

/**
 * Authenticated PUT request
 */
export async function adminPut<T, D = unknown>(
  endpoint: string,
  data: D
): Promise<T> {
  const token = getAuthToken();
  if (!token) {
    throw new ApiError('No authentication token', 401);
  }

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
  } catch {
    return handleMockRequest(endpoint, 'PUT', data) as T;
  }

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new ApiError(
      errorData.message || `Request failed: ${response.statusText}`,
      response.status,
      errorData
    );
  }

  return response.json();
}

/**
 * Authenticated PATCH request
 */
export async function adminPatch<T, D = unknown>(
  endpoint: string,
  data?: D
): Promise<T> {
  const token = getAuthToken();
  if (!token) {
    throw new ApiError('No authentication token', 401);
  }

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: data ? JSON.stringify(data) : undefined,
    });
  } catch {
    return handleMockRequest(endpoint, 'PATCH', data) as T;
  }

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new ApiError(
      errorData.message || `Request failed: ${response.statusText}`,
      response.status,
      errorData
    );
  }

  return response.json();
}

/**
 * Authenticated DELETE request
 */
export async function adminDelete(endpoint: string): Promise<void> {
  const token = getAuthToken();
  if (!token) {
    throw new ApiError('No authentication token', 401);
  }

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });
  } catch {
    handleMockRequest(endpoint, 'DELETE');
    return;
  }

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new ApiError(
      errorData.message || `Request failed: ${response.statusText}`,
      response.status,
      errorData
    );
  }
}

/**
 * Public POST request (for login)
 */
export async function publicPost<T, D = unknown>(
  endpoint: string,
  data: D
): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
  } catch {
    return handleMockRequest(endpoint, 'POST', data) as T;
  }

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new ApiError(
      errorData.message || `Request failed: ${response.statusText}`,
      response.status,
      errorData
    );
  }

  return response.json();
}

/**
 * Upload entity type
 */
export type UploadEntity = 'formations' | 'categories' | 'galerie';

/**
 * Upload response
 */
export interface UploadResponse {
  path: string;
}

/**
 * Authenticated file upload (multipart/form-data)
 * Used for image uploads in admin forms
 *
 * @param entity - The entity type (formations, categories, galerie)
 * @param file - The File object to upload
 * @param onProgress - Optional progress callback (0-100)
 * @returns The uploaded file path
 */
export async function adminUploadFile(
  entity: UploadEntity,
  file: File,
  onProgress?: (percent: number) => void,
): Promise<UploadResponse> {
  const token = getAuthToken();
  if (!token) {
    throw new ApiError('No authentication token', 401);
  }

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API_BASE_URL}/admin/upload/${entity}`);
    xhr.setRequestHeader('Authorization', `Bearer ${token}`);

    // Track upload progress
    if (onProgress) {
      xhr.upload.addEventListener('progress', (event) => {
        if (event.lengthComputable) {
          const percent = Math.round((event.loaded / event.total) * 100);
          onProgress(percent);
        }
      });
    }

    xhr.addEventListener('load', () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          resolve(JSON.parse(xhr.responseText));
        } catch {
          reject(new ApiError('Invalid response from server', xhr.status));
        }
      } else {
        try {
          const errorData = JSON.parse(xhr.responseText);
          reject(new ApiError(errorData.message || `Upload failed: ${xhr.statusText}`, xhr.status, errorData));
        } catch {
          reject(new ApiError(`Upload failed: ${xhr.statusText}`, xhr.status));
        }
      }
    });

    xhr.addEventListener('error', () => {
      reject(new ApiError('Network error during upload', 0));
    });

    xhr.addEventListener('abort', () => {
      reject(new ApiError('Upload cancelled', 0));
    });

    const formData = new FormData();
    formData.append('file', file);
    xhr.send(formData);
  });
}

/**
 * Resolve an image path to a full displayable URL.
 * - External URLs (http/https) are returned as-is
 * - Local upload paths (/uploads/...) are prefixed with the backend origin
 * - Empty/null values return empty string
 */
export function resolveImageUrl(path: string | null | undefined): string {
  if (!path) return '';
  // External URL — return as-is
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  // Local upload path — served via Next.js rewrite proxy, keep as relative
  if (path.startsWith('/uploads/')) {
    return path;
  }
  return path;
}
